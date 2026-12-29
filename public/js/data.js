/*
 * FarmEazy SAMPLE DATA. Every buyer, mandi, vehicle owner and price here is made up.
 * Names shown on screen live in i18n.js under "buyer.<id>", "crop.<id>" and so on.
 *
 * IMPORTANT FOR THE DEMO: tomato + 10 quintals + good + Kolar must show
 *   greenBasket  2,200 per quintal, 15 km,  0% commission  -> 21,230 in hand
 *   bigBanyan    2,400 per quintal, 120 km, 6% commission  -> 19,900 in hand
 * tests/test.js checks this.
 */
(function (root) {
  'use strict';

  var ALL = ['good', 'medium', 'low'];
  var LOADING = 20; // rupees per quintal

  // Crop -> which storage it needs and how much spoils in 7 days
  var CROPS = [
    { id: 'tomato', storage: 'cold', spoilage: 0.12 },
    { id: 'onion', storage: 'shed', spoilage: 0.02 },
    { id: 'potato', storage: 'cold', spoilage: 0.01 },
    { id: 'wheat', storage: 'dry', spoilage: 0.002 },
    { id: 'paddy', storage: 'dry', spoilage: 0.003 },
    { id: 'ragi', storage: 'dry', spoilage: 0.002 },
    { id: 'maize', storage: 'dry', spoilage: 0.005 },
    { id: 'chilli', storage: 'cold', spoilage: 0.08 }
  ];

  var DISTRICTS = [
    { id: 'kolar', state: 'karnataka', region: 'south' },
    { id: 'mandya', state: 'karnataka', region: 'south' },
    { id: 'belagavi', state: 'karnataka', region: 'south' },
    { id: 'raichur', state: 'karnataka', region: 'south' },
    { id: 'karnal', state: 'haryana', region: 'north' },
    { id: 'ludhiana', state: 'punjab', region: 'north' },
    { id: 'agra', state: 'uttarPradesh', region: 'north' },
    { id: 'jaipur', state: 'rajasthan', region: 'north' }
  ];

  /*
   * Sample road distance in km between two districts, for buyer needs.
   * Each pair is written once. Inside one district we count SAME_DISTRICT km.
   */
  var SAME_DISTRICT = 15;
  var DISTANCES = {
    kolar: { mandya: 150, belagavi: 570, raichur: 430, karnal: 2270, ludhiana: 2470, agra: 1920, jaipur: 2060 },
    mandya: { belagavi: 500, raichur: 440, karnal: 2330, ludhiana: 2530, agra: 1980, jaipur: 2080 },
    belagavi: { raichur: 225, karnal: 1850, ludhiana: 2030, agra: 1570, jaipur: 1560 },
    raichur: { karnal: 1790, ludhiana: 1990, agra: 1450, jaipur: 1570 },
    karnal: { ludhiana: 188, agra: 255, jaipur: 400 },
    ludhiana: { agra: 440, jaipur: 530 },
    agra: { jaipur: 228 }
  };

  function distance(from, to) {
    if (from === to) return SAME_DISTRICT;
    return (DISTANCES[from] && DISTANCES[from][to]) || (DISTANCES[to] && DISTANCES[to][from]);
  }

  /*
   * Sample needs posted by made-up buyers. Names are in i18n.js under "need.<id>".
   * quality is the lowest one accepted. inDays counts from today, so they never expire in a demo.
   */
  var NEEDS = [
    { id: 's1', crop: 'tomato', quantity: 40, quality: 'medium', price: 2100, district: 'kolar', inDays: 5, transport: 'pickup' },
    { id: 's2', crop: 'tomato', quantity: 25, quality: 'good', price: 2350, district: 'mandya', inDays: 8, transport: 'deliver' },
    { id: 's3', crop: 'onion', quantity: 60, quality: 'medium', price: 1920, district: 'belagavi', inDays: 12, transport: 'pickup' },
    { id: 's4', crop: 'paddy', quantity: 100, quality: 'low', price: 2420, district: 'raichur', inDays: 20, transport: 'deliver' },
    { id: 's5', crop: 'wheat', quantity: 80, quality: 'medium', price: 2640, district: 'karnal', inDays: 15, transport: 'pickup' },
    { id: 's6', crop: 'potato', quantity: 50, quality: 'good', price: 1620, district: 'agra', inDays: 10, transport: 'deliver' },
    { id: 's7', crop: 'maize', quantity: 90, quality: 'low', price: 2250, district: 'ludhiana', inDays: 18, transport: 'pickup' },
    { id: 's8', crop: 'chilli', quantity: 15, quality: 'good', price: 3980, district: 'jaipur', inDays: 7, transport: 'deliver' }
  ];

  // q(price today, price one week ago), both in rupees per quintal
  function q(price, weekAgo) { return { price: price, weekAgo: weekAgo }; }

  // distance: km from each district the buyer serves. A missing district is not served.
  var BUYERS = [
    /* ---------- Karnataka ---------- */
    {
      id: 'bigBanyan', type: 'mandi', near: 'mandya', commissionRate: 0.06, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { kolar: 120, mandya: 90 },
      crops: {
        tomato: q(2400, 2350), onion: q(2050, 1900), potato: q(1720, 1710), wheat: q(2680, 2660),
        paddy: q(2420, 2400), ragi: q(4550, 4300), maize: q(2340, 2290), chilli: q(4100, 4250)
      }
    },
    {
      id: 'greenBasket', type: 'company', near: 'kolar', commissionRate: 0, minQuantity: 0, demand: 3, qualities: ['good', 'medium'],
      distance: { kolar: 15, mandya: 130 },
      crops: {
        tomato: q(2200, 2190), onion: q(1900, 1750), potato: q(1580, 1580), chilli: q(3750, 3900)
      }
    },
    {
      id: 'redSoil', type: 'mandi', near: 'kolar', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { kolar: 28, mandya: 145 },
      crops: {
        tomato: q(2000, 2080), onion: q(1820, 1680), potato: q(1540, 1560), wheat: q(2520, 2510),
        paddy: q(2280, 2280), ragi: q(4400, 4020), maize: q(2200, 2150), chilli: q(3600, 3700)
      }
    },
    {
      id: 'lotusLake', type: 'mandi', near: 'mandya', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { mandya: 12, kolar: 160 },
      crops: {
        tomato: q(1950, 2050), onion: q(1800, 1700), potato: q(1500, 1490), wheat: q(2500, 2500),
        paddy: q(2350, 2320), ragi: q(4450, 4080), maize: q(2180, 2170), chilli: q(3550, 3560)
      }
    },
    {
      id: 'blackSoil', type: 'mandi', near: 'belagavi', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { belagavi: 18, raichur: 220 },
      crops: {
        tomato: q(2050, 2000), onion: q(1950, 1780), potato: q(1600, 1590), wheat: q(2600, 2580),
        paddy: q(2260, 2270), ragi: q(4250, 4240), maize: q(2260, 2070), chilli: q(3850, 3800)
      }
    },
    {
      id: 'stoneHill', type: 'mandi', near: 'raichur', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { raichur: 14, belagavi: 230 },
      crops: {
        tomato: q(1900, 1990), onion: q(1780, 1650), potato: q(1520, 1520), wheat: q(2540, 2530),
        paddy: q(2380, 2180), ragi: q(4200, 4150), maize: q(2240, 2200), chilli: q(4000, 3900)
      }
    },
    {
      id: 'goldenGrain', type: 'processor', near: 'raichur', commissionRate: 0.01, minQuantity: 5, demand: 3, qualities: ['good', 'medium'],
      distance: { kolar: 140, mandya: 110, belagavi: 95, raichur: 80 },
      crops: {
        wheat: q(2750, 2740), paddy: q(2480, 2450), ragi: q(4650, 4400), maize: q(2380, 2300)
      }
    },
    {
      id: 'redSpoon', type: 'processor', near: 'kolar', commissionRate: 0.02, minQuantity: 50, demand: 3, qualities: ['good', 'medium'],
      distance: { kolar: 60, mandya: 110, belagavi: 130, raichur: 120 },
      crops: {
        tomato: q(2350, 2330), onion: q(2080, 1960), chilli: q(4150, 4100)
      }
    },
    {
      id: 'fullCart', type: 'company', near: 'belagavi', commissionRate: 0, minQuantity: 40, demand: 2, qualities: ALL,
      distance: { kolar: 75, mandya: 45, belagavi: 60, raichur: 70 },
      crops: {
        potato: q(1760, 1750), wheat: q(2740, 2720), paddy: q(2470, 2450), ragi: q(4680, 4500), maize: q(2400, 2350)
      }
    },

    /* ---------- North India ---------- */
    {
      id: 'fiveWells', type: 'mandi', near: 'karnal', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { karnal: 14, ludhiana: 190, agra: 250 },
      crops: {
        tomato: q(2100, 2160), onion: q(2000, 1980), potato: q(1450, 1440), wheat: q(2620, 2400),
        paddy: q(2450, 2430), ragi: q(3900, 3890), maize: q(2210, 2200), chilli: q(3700, 3760)
      }
    },
    {
      id: 'neemTree', type: 'mandi', near: 'ludhiana', commissionRate: 0.05, minQuantity: 0, demand: 3, qualities: ALL,
      distance: { ludhiana: 16, karnal: 185 },
      crops: {
        tomato: q(2150, 2100), onion: q(2080, 2070), potato: q(1480, 1500), wheat: q(2640, 2430),
        paddy: q(2480, 2470), ragi: q(3850, 3850), maize: q(2260, 2240), chilli: q(3800, 3720)
      }
    },
    {
      id: 'oldBridge', type: 'mandi', near: 'agra', commissionRate: 0.06, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { agra: 20, jaipur: 225, karnal: 260 },
      crops: {
        tomato: q(2050, 2040), onion: q(1920, 1770), potato: q(1420, 1300), wheat: q(2580, 2560),
        paddy: q(2300, 2310), ragi: q(3800, 3790), maize: q(2190, 2180), chilli: q(3650, 3600)
      }
    },
    {
      id: 'sandDune', type: 'mandi', near: 'jaipur', commissionRate: 0.05, minQuantity: 0, demand: 2, qualities: ALL,
      distance: { jaipur: 17, agra: 230 },
      crops: {
        tomato: q(2200, 2260), onion: q(1880, 1740), potato: q(1550, 1540), wheat: q(2600, 2590),
        paddy: q(2240, 2240), ragi: q(3950, 3920), maize: q(2230, 2050), chilli: q(3900, 3880)
      }
    },
    {
      id: 'morningSun', type: 'company', near: 'karnal', commissionRate: 0, minQuantity: 2, demand: 3, qualities: ['good', 'medium'],
      distance: { karnal: 55, ludhiana: 95, agra: 70, jaipur: 85 },
      crops: {
        tomato: q(2250, 2240), onion: q(2060, 1950), potato: q(1560, 1540), wheat: q(2660, 2640),
        maize: q(2280, 2260), chilli: q(3950, 3990)
      }
    },
    {
      id: 'whiteFlour', type: 'processor', near: 'ludhiana', commissionRate: 0.01, minQuantity: 40, demand: 3, qualities: ['good', 'medium'],
      distance: { karnal: 70, ludhiana: 45, agra: 120, jaipur: 130 },
      crops: {
        wheat: q(2820, 2800), paddy: q(2620, 2600), ragi: q(4200, 4180), maize: q(2420, 2400)
      }
    },
    {
      id: 'tastySnack', type: 'processor', near: 'agra', commissionRate: 0.01, minQuantity: 30, demand: 3, qualities: ['good'],
      distance: { karnal: 120, ludhiana: 140, agra: 40, jaipur: 110 },
      crops: {
        potato: q(1780, 1760), tomato: q(2420, 2400), onion: q(2200, 2180), chilli: q(4150, 4120)
      }
    }
  ];
  BUYERS.forEach(function (b) { b.loadingPerQuintal = LOADING; });

  // Vehicle owners. Capacity and rates come from Calc.VEHICLES, so both screens always agree.
  var VEHICLE_OWNERS = [
    { id: 'blueElephant', vehicle: 'small', distance: { kolar: 4, mandya: 6, belagavi: 5, raichur: 3, karnal: 4, ludhiana: 6, agra: 5, jaipur: 7 } },
    { id: 'happyWheel', vehicle: 'medium', distance: { kolar: 9, mandya: 7, belagavi: 11, raichur: 8, karnal: 10, ludhiana: 8, agra: 12, jaipur: 9 } },
    { id: 'strongOx', vehicle: 'large', distance: { kolar: 16, mandya: 14, belagavi: 18, raichur: 15, karnal: 13, ludhiana: 12, agra: 17, jaipur: 19 } }
  ];

  var STORES = [
    { id: 'coolCloud', kind: 'cold', capacity: 5000, costPerQuintalDay: 6, distance: { kolar: 12, mandya: 18, belagavi: 15, raichur: 20, karnal: 11, ludhiana: 14, agra: 8, jaipur: 16 } },
    { id: 'airyRoof', kind: 'shed', capacity: 1200, costPerQuintalDay: 3, distance: { kolar: 7, mandya: 9, belagavi: 6, raichur: 10, karnal: 13, ludhiana: 12, agra: 9, jaipur: 8 } },
    { id: 'dryFloor', kind: 'dry', capacity: 8000, costPerQuintalDay: 2, distance: { kolar: 10, mandya: 8, belagavi: 12, raichur: 6, karnal: 5, ludhiana: 7, agra: 11, jaipur: 13 } }
  ];

  function byId(list, id) {
    return list.filter(function (x) { return x.id === id; })[0] || null;
  }

  function storageFor(cropId) {
    var crop = byId(CROPS, cropId);
    var store = STORES.filter(function (s) { return s.kind === crop.storage; })[0];
    return { costPerQuintalDay: store.costPerQuintalDay, spoilage: crop.spoilage };
  }

  /*
   * Eight sample points for the small trend line: the first is the price a week
   * ago, the last is today's price, and the days between move gently towards it.
   */
  function weekOf(buyerId, cropId) {
    var quote = byId(BUYERS, buyerId).crops[cropId];
    var seed = (buyerId + cropId).split('').reduce(function (n, c) { return (n * 31 + c.charCodeAt(0)) % 9973; }, 7);
    return [0, 1, 2, 3, 4, 5, 6, 7].map(function (day) {
      var line = quote.weekAgo + (quote.price - quote.weekAgo) * day / 7;
      var wobble = day === 0 || day === 7 ? 0 : Math.sin(seed + day * 2.1) * quote.price * 0.009;
      return Math.round(line + wobble);
    });
  }

  var Data = {
    weekOf: weekOf,
    CROPS: CROPS,
    QUALITIES: ALL,
    DISTRICTS: DISTRICTS,
    BUYERS: BUYERS,
    VEHICLE_OWNERS: VEHICLE_OWNERS,
    STORES: STORES,
    LOADING: LOADING,
    NEEDS: NEEDS,
    distance: distance,
    byId: byId,
    storageFor: storageFor
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Data;
  else root.Data = Data;
})(this);
