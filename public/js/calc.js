/*
 * FarmEazy calculations. Pure functions only: no page access, no storage, no text.
 * Every amount is rounded to a whole rupee, so the breakdown a farmer sees
 * always adds up exactly.
 */
(function (root) {
  'use strict';

  var QUALITY_FACTOR = { good: 1.0, medium: 0.9, low: 0.75 };

  var VEHICLES = [
    { id: 'small', maxQuintals: 10, base: 300, perKm: 18 },
    { id: 'medium', maxQuintals: 40, base: 600, perKm: 28 },
    { id: 'large', maxQuintals: 100, base: 1000, perKm: 40 }
  ];

  var MIN_QUANTITY = 1;
  var MAX_QUANTITY = 100;
  var RANGE = 0.05;        // price may be 5% lower or higher
  var TIE = 0.03;          // options within 3% count as equal money
  var WAIT_DAYS = 7;
  var MAX_TREND = 0.10;    // never assume more than 10% change in a week
  var WAIT_MARGIN = 0.05;  // say "wait" only if it beats today by more than 5%

  function vehicleFor(quantity) {
    if (!(quantity > 0)) return null;
    for (var i = 0; i < VEHICLES.length; i++) {
      if (quantity <= VEHICLES[i].maxQuintals) return VEHICLES[i];
    }
    return null;
  }

  function isValidQuantity(quantity) {
    return typeof quantity === 'number' && isFinite(quantity) &&
      quantity >= MIN_QUANTITY && quantity <= MAX_QUANTITY;
  }

  /*
   * deal: { price, quality, quantity, distanceKm, commissionRate, loadingPerQuintal }
   * buyerPicksUp: true means the buyer brings the vehicle, so the farmer pays no transport.
   */
  function breakdown(deal) {
    var vehicle = vehicleFor(deal.quantity);
    if (!vehicle) throw new RangeError('No vehicle for quantity ' + deal.quantity);
    var cropValue = Math.round(deal.price * QUALITY_FACTOR[deal.quality] * deal.quantity);
    var transport = deal.buyerPicksUp ? 0 : Math.round(vehicle.base + deal.distanceKm * vehicle.perKm);
    var commission = Math.round(cropValue * deal.commissionRate);
    var loading = Math.round(deal.loadingPerQuintal * deal.quantity);
    return {
      cropValue: cropValue,
      transport: transport,
      commission: commission,
      loading: loading,
      netMoney: cropValue - transport - commission - loading,
      vehicleId: vehicle.id
    };
  }

  function withPrice(deal, price) {
    var copy = {};
    for (var k in deal) copy[k] = deal[k];
    copy.price = price;
    return copy;
  }

  function moneyRange(deal) {
    return {
      low: breakdown(withPrice(deal, deal.price * (1 - RANGE))).netMoney,
      high: breakdown(withPrice(deal, deal.price * (1 + RANGE))).netMoney
    };
  }

  /* Why a buyer cannot take this listing, or null when they can. */
  function rejectReason(buyer, listing) {
    if (!buyer.crops[listing.crop]) return 'crop';
    if (buyer.distance[listing.district] === undefined) return 'area';
    if (buyer.qualities.indexOf(listing.quality) === -1) return 'quality';
    if (listing.quantity < buyer.minQuantity) return 'quantity';
    return null;
  }

  function dealFor(buyer, listing) {
    return {
      price: buyer.crops[listing.crop].price,
      quality: listing.quality,
      quantity: listing.quantity,
      distanceKm: buyer.distance[listing.district],
      commissionRate: buyer.commissionRate,
      loadingPerQuintal: buyer.loadingPerQuintal
    };
  }

  function evaluate(buyer, listing) {
    var deal = dealFor(buyer, listing);
    var result = breakdown(deal);
    var range = moneyRange(deal);
    result.buyerId = buyer.id;
    result.type = buyer.type;
    result.demand = buyer.demand;
    result.price = deal.price;
    result.distanceKm = deal.distanceKm;
    result.commissionRate = deal.commissionRate;
    result.low = range.low;
    result.high = range.high;
    result.isLoss = result.netMoney < 0;
    return result;
  }

  /*
   * Highest money first. Each place in the list goes to the best of the options
   * within 3% of the highest remaining one: more demand, then shorter distance.
   */
  function rank(options) {
    var left = options.slice();
    var ranked = [];
    while (left.length) {
      var top = Math.max.apply(null, left.map(function (o) { return o.netMoney; }));
      var close = left.filter(function (o) {
        return o.netMoney === top || (top > 0 && top - o.netMoney <= top * TIE);
      });
      close.sort(function (a, b) {
        return b.demand - a.demand || a.distanceKm - b.distanceKm || b.netMoney - a.netMoney;
      });
      ranked.push(close[0]);
      left.splice(left.indexOf(close[0]), 1);
    }
    return ranked;
  }

  function findOptions(listing, buyers) {
    return rank(buyers
      .filter(function (b) { return rejectReason(b, listing) === null; })
      .map(function (b) { return evaluate(b, listing); }));
  }

  /* Why the first ranked option won. Returns { code, amount } for the page to put into words. */
  function explainBest(ranked) {
    var best = ranked[0];
    var others = ranked.slice(1);
    var richer = others.filter(function (o) { return o.netMoney > best.netMoney; });
    if (richer.length) {
      var moreDemand = richer.every(function (o) { return best.demand > o.demand; });
      return { code: moreDemand ? 'demand' : 'near', amount: 0 };
    }
    var top = others.reduce(function (a, o) { return !a || o.price > a.price ? o : a; }, null);
    if (!top || top.price < best.price) return { code: 'highest', amount: 0 };
    if (top.price === best.price) return { code: 'same', amount: 0 };
    var transport = top.transport > best.transport;
    var commission = top.commission > best.commission;
    return {
      code: transport && commission ? 'both' : transport ? 'transport' : 'commission',
      amount: top.price - best.price
    };
  }

  function trendOf(quote) {
    return (quote.price - quote.weekAgo) / quote.weekAgo;
  }

  function trendWord(quote) {
    var t = trendOf(quote);
    return t >= 0.01 ? 'up' : t <= -0.01 ? 'down' : 'steady';
  }

  /* store: { costPerQuintalDay, spoilage } where spoilage is the part lost in 7 days */
  function sellNowOrWait(buyer, listing, store) {
    var deal = dealFor(buyer, listing);
    var now = breakdown(deal).netMoney;
    var trend = Math.max(-MAX_TREND, Math.min(MAX_TREND, trendOf(buyer.crops[listing.crop])));
    // Spoiled crop earns nothing, but the farmer still pays to carry and load it all.
    var value = Math.round(deal.price * (1 + trend) * QUALITY_FACTOR[deal.quality] *
      deal.quantity * (1 - store.spoilage));
    var costs = breakdown(deal);
    var storage = Math.round(store.costPerQuintalDay * WAIT_DAYS * deal.quantity);
    var later = value - costs.transport - Math.round(value * deal.commissionRate) -
      costs.loading - storage;
    return {
      now: now,
      later: later,
      storage: storage,
      trend: trend,
      advice: later > 0 && later - now > Math.abs(now) * WAIT_MARGIN ? 'wait' : 'now'
    };
  }

  /*
   * Bulk buyer that this farmer is too small for alone. The group fills the
   * buyer's minimum, shares one vehicle, and splits the money by quantity.
   */
  function sellTogether(listing, buyers) {
    var offers = buyers
      .filter(function (b) { return rejectReason(b, listing) === 'quantity'; })
      .map(function (b) {
        var group = {
          crop: listing.crop, quality: listing.quality,
          district: listing.district, quantity: b.minQuantity
        };
        var total = evaluate(b, group);
        return {
          buyerId: b.id,
          type: b.type,
          price: total.price,
          distanceKm: total.distanceKm,
          groupQuantity: b.minQuantity,
          stillNeeded: Math.round((b.minQuantity - listing.quantity) * 10) / 10,
          groupMoney: total.netMoney,
          yourShare: Math.round(total.netMoney * listing.quantity / b.minQuantity)
        };
      })
      .filter(function (o) { return o.yourShare > 0; });
    offers.sort(function (a, b) { return b.yourShare - a.yourShare; });
    return offers[0] || null;
  }

  function vehicleCost(vehicleId, km) {
    var v = VEHICLES.filter(function (x) { return x.id === vehicleId; })[0];
    return Math.round(v.base + km * v.perKm);
  }

  function storageCost(costPerQuintalDay, quantity, days) {
    return Math.round(costPerQuintalDay * quantity * days);
  }

  /* Average price of one crop over all mandis, today and a week ago */
  function mandiAverage(crop, buyers) {
    var quotes = buyers.filter(function (b) { return b.type === 'mandi' && b.crops[crop]; })
      .map(function (b) { return b.crops[crop]; });
    function mean(key) {
      return Math.round(quotes.reduce(function (sum, q) { return sum + q[key]; }, 0) / quotes.length);
    }
    return { price: mean('price'), weekAgo: mean('weekAgo') };
  }

  var Calc = {
    trendOf: trendOf,
    vehicleCost: vehicleCost,
    storageCost: storageCost,
    mandiAverage: mandiAverage,
    QUALITY_FACTOR: QUALITY_FACTOR,
    VEHICLES: VEHICLES,
    MIN_QUANTITY: MIN_QUANTITY,
    MAX_QUANTITY: MAX_QUANTITY,
    WAIT_DAYS: WAIT_DAYS,
    vehicleFor: vehicleFor,
    isValidQuantity: isValidQuantity,
    breakdown: breakdown,
    moneyRange: moneyRange,
    rejectReason: rejectReason,
    evaluate: evaluate,
    rank: rank,
    findOptions: findOptions,
    explainBest: explainBest,
    trendWord: trendWord,
    sellNowOrWait: sellNowOrWait,
    sellTogether: sellTogether
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Calc;
  else root.Calc = Calc;
})(this);
