/*
 * Rules for buyer needs. Pure functions only: no page access, no storage, no text.
 *
 * need:  { id, business, crop, quantity, quality, price, district, date, transport, closed }
 *        quality is the lowest one accepted, date is 'YYYY-MM-DD', transport is 'pickup' or 'deliver'
 * order: a farmer's order. Orders made from a need carry its id in needId.
 *
 * The quantity left is always worked out from the orders, so the two can never disagree.
 */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var Calc = node ? require('./calc.js') : root.Calc;
  var Data = node ? require('./data.js') : root.Data;

  var MIN_PRICE = 100;
  var MAX_PRICE = 50000;
  var MAX_NAME = 40;
  var PICKUP_KM = 200; // a buyer who picks up comes no farther. Also written in i18n.js: how.offer2 and need.by.pickupHelp
  var TRANSPORT = ['pickup', 'deliver'];

  function round1(n) { return Math.round(n * 10) / 10; }

  /* Reads a typed number. Accepts Hindi and Kannada digits from a local keyboard. */
  function number(text, min, max) {
    var s = String(text).trim()
      .replace(/[\u0966-\u096F]/g, function (c) { return c.charCodeAt(0) - 0x0966; })
      .replace(/[\u0CE6-\u0CEF]/g, function (c) { return c.charCodeAt(0) - 0x0CE6; });
    if (!/^\d+(\.\d+)?$/.test(s)) return NaN;
    var n = Number(s);
    return n >= min && n <= max ? round1(n) : NaN;
  }

  /* ---------- Dates, always in the phone's own time zone ---------- */
  function day(addDays) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + (addDays || 0));
    function two(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  }
  function isDay(text) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (!m) return false;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]);
  }

  function samples() {
    return Data.NEEDS.map(function (n) {
      return { id: n.id, sample: true, crop: n.crop, quantity: n.quantity, quality: n.quality, price: n.price,
        district: n.district, date: day(n.inDays), transport: n.transport, closed: false };
    });
  }

  /* ---------- Quantity and status ---------- */
  function taken(need, orders) { return orders.filter(function (o) { return o.needId === need.id; }); }
  function filled(need, orders) {
    if (need && need.cloud && typeof need.filledQty === 'number') return round1(need.filledQty);
    return round1(taken(need, orders).reduce(function (sum, o) { return sum + o.quantity; }, 0));
  }
  function left(need, orders) { return Math.max(0, round1(need.quantity - filled(need, orders))); }
  function status(need, orders, today) {
    if (left(need, orders) === 0) return 'filled';
    if (need.closed) return 'closed';
    return need.date < (today || day()) ? 'expired' : 'open';
  }
  function smallest(leftNow) { return Math.min(Calc.MIN_QUANTITY, leftNow); } // the last half quintal can still be sold

  function qualityOk(need, quality) {
    var order = Data.QUALITIES; // best first
    return order.indexOf(quality) !== -1 && order.indexOf(quality) <= order.indexOf(need.quality);
  }

  /* ---------- What a farmer gets ---------- */
  /* farm: { quantity, quality, district } */
  function money(need, farm) {
    var km = Data.distance(farm.district, need.district);
    var r = Calc.breakdown({
      price: need.price, quality: farm.quality, quantity: farm.quantity, distanceKm: km,
      commissionRate: 0, loadingPerQuintal: Data.LOADING, buyerPicksUp: need.transport === 'pickup'
    });
    r.price = need.price;
    r.distanceKm = km;
    r.commissionRate = 0;
    r.isLoss = r.netMoney < 0;
    return r;
  }

  function tooFar(need, district) {
    return need.transport === 'pickup' && Data.distance(district, need.district) > PICKUP_KM;
  }

  /* Why this farmer cannot accept, or null when they can */
  function blocked(need, farm, orders, today) {
    if (!need || status(need, orders, today) !== 'open') return 'gone';
    var most = left(need, orders);
    if (!(farm.quantity >= smallest(most) && farm.quantity <= most)) return 'quantity';
    if (!qualityOk(need, farm.quality)) return 'quality';
    if (!Data.byId(Data.DISTRICTS, farm.district)) return 'district';
    if (tooFar(need, farm.district)) return 'far';
    return money(need, farm).isLoss ? 'loss' : null;
  }

  /* ---------- The buyer's form ---------- */
  function cleanName(text) {
    return String(text).replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /*
   * form: what the buyer typed. already: quintals farmers have accepted (0 for a new need).
   * Returns { errors: { field: [text key, values] }, need } where need is null while something is wrong.
   */
  function check(form, already, today) {
    var errors = {};
    var name = cleanName(form.business);
    var min = Math.max(Calc.MIN_QUANTITY, already || 0);
    var quantity = number(form.qtyText, min, Calc.MAX_QUANTITY);
    var price = Math.round(number(String(form.price).replace(/[₹,\s]/g, ''), MIN_PRICE, MAX_PRICE));

    if (name.length < 2 || !/\p{L}/u.test(name)) errors.business = ['need.errBusiness'];
    else if (name.length > MAX_NAME) errors.business = ['need.errLong', { n: MAX_NAME }];
    else if ((name.match(/\p{Nd}/gu) || []).length > 6) errors.business = ['need.errPhone'];
    if (!Data.byId(Data.CROPS, form.crop)) errors.crop = ['form.errCrop'];
    if (isNaN(quantity)) {
      errors.qty = already && !isNaN(number(form.qtyText, Calc.MIN_QUANTITY, Calc.MAX_QUANTITY))
        ? ['need.errAccepted', { n: already }] : ['sell.qtyError'];
    }
    if (Data.QUALITIES.indexOf(form.quality) === -1) errors.quality = ['need.errQuality'];
    if (isNaN(price)) errors.price = ['need.errPrice'];
    if (!Data.byId(Data.DISTRICTS, form.district)) errors.district = ['form.errPlace'];
    if (!isDay(form.date)) errors.date = ['need.errDate'];
    else if (form.date < (today || day())) errors.date = ['need.errPast'];
    if (TRANSPORT.indexOf(form.transport) === -1) errors.transport = ['need.errTransport'];

    return {
      errors: errors,
      need: Object.keys(errors).length ? null : { business: name, crop: form.crop, quantity: quantity, quality: form.quality,
        price: price, district: form.district, date: form.date, transport: form.transport }
    };
  }

  /* A need read back from saved data */
  function isGood(n) {
    return !!n && /^n\d+$/.test(n.id) && typeof n.business === 'string' && cleanName(n.business) === n.business &&
      n.business.length > 0 && n.business.length <= MAX_NAME && !!Data.byId(Data.CROPS, n.crop) && Calc.isValidQuantity(n.quantity) &&
      Data.QUALITIES.indexOf(n.quality) !== -1 && typeof n.price === 'number' && n.price >= MIN_PRICE && n.price <= MAX_PRICE &&
      !!Data.byId(Data.DISTRICTS, n.district) && isDay(n.date) && TRANSPORT.indexOf(n.transport) !== -1 && typeof n.closed === 'boolean';
  }

  /* Never reuse a number, even if a need was lost: old orders must not attach to a new need */
  function nextId(needs, orders) {
    return 'n' + (needs.map(function (n) { return n.id; }).concat(orders.map(function (o) { return o.needId; }))
      .reduce(function (m, id) { var x = /^n(\d+)$/.exec(id || ''); return x ? Math.max(m, Number(x[1])) : m; }, 0) + 1);
  }

  var Needs = {
    MAX_NAME: MAX_NAME, PICKUP_KM: PICKUP_KM, tooFar: tooFar, number: number, day: day, isDay: isDay, samples: samples, taken: taken, filled: filled, left: left,
    status: status, smallest: smallest, qualityOk: qualityOk, money: money, blocked: blocked, check: check,
    cleanName: cleanName, isGood: isGood, nextId: nextId
  };
  if (node) module.exports = Needs;
  else root.Needs = Needs;
})(this);
