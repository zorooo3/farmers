/* FarmEazy shared helpers: saved data, language, number formats and small interface pieces. */
(function (root) {
  'use strict';

  var icon = Icons.icon;
  var KEY = 'farmeazy.v1';
  var ORDER_STEPS = ['confirmed', 'pickup', 'check', 'payment', 'completed'];
  var ORDER_ICONS = { confirmed: 'orders', pickup: 'truck', check: 'scale', payment: 'money', completed: 'check' };
  var DEMO = { crop: 'tomato', quantity: 10, quality: 'good', district: 'kolar' };

  /* ---------- Saving ---------- */
  var FE = { canSave: true, ORDER_STEPS: ORDER_STEPS, ORDER_ICONS: ORDER_ICONS, DEMO: DEMO };

  FE.emptyState = function (lang) {
    return { lang: lang, mode: 'farmer', listing: FE.emptyListing(), orders: [], needs: [], skipped: [] };
  };
  FE.emptyListing = function () { return { crop: null, qtyText: '10', quality: null, district: null }; };

  // An order from a buyer's need keeps its own copy of the name, so later edits cannot change it
  function isGoodSource(o) {
    return Data.byId(Data.NEEDS, o.needId) || (/^n\d+$/.test(o.needId) && typeof o.business === 'string' && o.business);
  }
  function isGoodOrder(o) {
    return o && Data.byId(Data.CROPS, o.crop) && (o.needId ? isGoodSource(o) : Data.byId(Data.BUYERS, o.buyerId)) &&
      Data.byId(Data.DISTRICTS, o.district) && Data.QUALITIES.indexOf(o.quality) !== -1 &&
      ORDER_STEPS[o.step] && [o.number, o.quantity, o.price, o.distanceKm, o.netMoney, o.low, o.high, o.time]
        .every(function (n) { return typeof n === 'number' && isFinite(n); });
  }

  function browserLanguage() {
    var wanted = (navigator.languages || [navigator.language || 'en'])
      .map(function (l) { return String(l).slice(0, 2).toLowerCase(); })
      .filter(function (l) { return I18n.LANGS.indexOf(l) !== -1; });
    return wanted[0] || 'en';
  }

  function load() {
    var clean = FE.emptyState(browserLanguage());
    var raw = null;
    try {
      raw = localStorage.getItem(KEY);
      localStorage.setItem(KEY + '.test', '1');
      localStorage.removeItem(KEY + '.test');
    } catch (e) { FE.canSave = false; }
    try {
      var saved = JSON.parse(raw) || {};
      if (I18n.LANGS.indexOf(saved.lang) !== -1) clean.lang = saved.lang;
      var l = saved.listing || {};
      if (Data.byId(Data.CROPS, l.crop)) clean.listing.crop = l.crop;
      if (Data.byId(Data.DISTRICTS, l.district)) clean.listing.district = l.district;
      if (Data.QUALITIES.indexOf(l.quality) !== -1) clean.listing.quality = l.quality;
      if (typeof l.qtyText === 'string') clean.listing.qtyText = l.qtyText.slice(0, 8);
      if (Array.isArray(saved.orders)) clean.orders = saved.orders.filter(isGoodOrder);
      if (saved.mode === 'buyer') clean.mode = 'buyer';
      if (Array.isArray(saved.needs)) clean.needs = saved.needs.filter(Needs.isGood);
      if (Array.isArray(saved.skipped)) clean.skipped = saved.skipped.filter(function (id) { return typeof id === 'string'; });
    } catch (e) { /* damaged data: start fresh */ }
    return clean;
  }

  FE.state = load();
  // Another tab of this browser changed the needs or orders. Keep this tab's own language, mode and form.
  FE.reload = function () {
    if (!FE.canSave) return; // nothing is saved, so keep what is on screen
    var now = load();
    ['orders', 'needs', 'skipped'].forEach(function (k) { FE.state[k] = now[k]; });
  };
  FE.KEY = KEY;
  FE.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(FE.state)); FE.canSave = true; }
    catch (e) { FE.canSave = false; }
    if (root.FECloud && root.FECloud.isSignedIn()) {
      root.FECloud.scheduleProfileSave(FE.state);
    }
  };
  // Choices that last only while the page is open
  FE.ui = {
    errors: {}, openCosts: {}, sort: 'money',
    prices: { q: '', crop: '', district: '' },
    move: { tab: 'vehicles', trip: '30', days: '7' },
    offers: { crop: '', place: '' },
    offer: null,   // what the farmer is entering for one buyer need
    need: null,    // what the buyer is typing
    closing: null, // need waiting for "Yes, close"
    flash: null,   // short message after something was saved
    reset: null    // 'ask' or 'done'
  };

  /* ---------- Text ---------- */
  function t(key, values) { return I18n.translate(FE.state.lang, key, values); }

  function number(n) { // Indian grouping: 1,25,000
    var parts = String(Math.abs(n)).split('.');
    var head = parts[0].slice(0, -3);
    var text = (head ? head.replace(/\B(?=(\d{2})+$)/g, ',') + ',' : '') + parts[0].slice(-3);
    return (n < 0 ? '\u2212' : '') + text + (parts[1] ? '.' + parts[1] : '');
  }
  function rupees(n) { return (n < 0 ? '\u2212' : '') + '₹' + number(Math.abs(n)); }

  FE.t = t;
  FE.number = number;
  FE.rupees = rupees;
  FE.quintals = function (n) { return number(n) + ' ' + t(n === 1 ? 'unit.quintal' : 'unit.quintals'); };
  FE.perQuintal = function (n) { return t('unit.perQuintal', { amt: rupees(n) }); };
  FE.away = function (n) { return t('unit.away', { n: n }); };
  FE.range = function (o) { return t('unit.range', { low: rupees(o.low), high: rupees(o.high) }); };
  FE.cropName = function (id) { return t('crop.' + id); };
  FE.buyerName = function (id) { return t('buyer.' + id); };
  FE.place = function (id) { return t('district.' + id); };
  FE.date = function (time) {
    var d = new Date(time);
    function two(n) { return (n < 10 ? '0' : '') + n; }
    return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear();
  };
  FE.esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };

  FE.parse = Needs.number;
  FE.quantity = function () { return FE.parse(FE.state.listing.qtyText, Calc.MIN_QUANTITY, Calc.MAX_QUANTITY); };

  /* The finished listing, or null while an answer is missing */
  FE.listing = function () {
    var l = FE.state.listing;
    var quantity = FE.quantity();
    if (!l.crop || !l.quality || !l.district || isNaN(quantity)) return null;
    return { crop: l.crop, quantity: quantity, quality: l.quality, district: l.district };
  };

  /* ---------- Cloud labels (EN / HI / KN) ---------- */
  var CLOUD_TEXT = {
    signIn: { en: 'Sign in with email', hi: 'ईमेल से साइन इन करें', kn: 'ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್' },
    signOut: { en: 'Sign out', hi: 'साइन आउट', kn: 'ಸೈನ್ ಔಟ್' },
    live: { en: 'Live', hi: 'लाइव', kn: 'ಲೈವ್' },
    emailTitle: { en: 'Sign in with email', hi: 'ईमेल से साइन इन करें', kn: 'ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್' },
    emailConfirmTitle: { en: 'Confirm your email', hi: 'अपना ईमेल पुष्टि करें', kn: 'ನಿಮ್ಮ ಇಮೇಲ್ ದೃಢೀಕರಿಸಿ' },
    emailHelp: { en: 'Enter your email and we will send you a sign-in link. No password needed.', hi: 'अपना ईमेल दर्ज करें, हम आपको साइन-इन लिंक भेजेंगे। पासवर्ड की ज़रूरत नहीं।', kn: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ, ನಾವು ಸೈನ್-ಇನ್ ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತೇವೆ. ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ.' },
    emailConfirmHelp: { en: 'Enter the same email address to finish signing in.', hi: 'साइन इन पूरा करने के लिए वही ईमेल दर्ज करें।', kn: 'ಸೈನ್ ಇನ್ ಪೂರ್ಣಗೊಳಿಸಲು ಅದೇ ಇಮೇಲ್ ನಮೂದಿಸಿ.' },
    emailLabel: { en: 'Email address', hi: 'ईमेल पता', kn: 'ಇಮೇಲ್ ವಿಳಾಸ' },
    emailSend: { en: 'Send sign-in link', hi: 'साइन-इन लिंक भेजें', kn: 'ಸೈನ್-ಇನ್ ಲಿಂಕ್ ಕಳುಹಿಸಿ' },
    emailFinish: { en: 'Finish sign in', hi: 'साइन इन पूरा करें', kn: 'ಸೈನ್ ಇನ್ ಪೂರ್ಣಗೊಳಿಸಿ' },
    emailCancel: { en: 'Cancel', hi: 'रद्द करें', kn: 'ರದ್ದುಮಾಡಿ' },
    emailSent: { en: 'Sign-in link sent! Check your inbox (and spam folder) and tap the link.', hi: 'साइन-इन लिंक भेज दिया गया है! अपना इनबॉक्स (और स्पैम फ़ोल्डर) देखें।', kn: 'ಸೈನ್-ಇನ್ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ (ಮತ್ತು ಸ್ಪ್ಯಾಮ್ ಫೋಲ್ಡರ್) ಪರಿಶೀಲಿಸಿ.' },
    emailInvalid: { en: 'Please enter a valid email address.', hi: 'कृपया सही ईमेल पता दर्ज करें।', kn: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.' },
    emailDisabled: { en: 'Email link sign-in is not enabled yet in Firebase Console.', hi: 'Firebase Console में ईमेल लिंक साइन-इन अभी चालू नहीं है।', kn: 'Firebase Console ನಲ್ಲಿ ಇಮೇಲ್ ಲಿಂಕ್ ಸೈನ್-ಇನ್ ಇನ್ನೂ ಆನ್ ಆಗಿಲ್ಲ.' },
    emailError: { en: 'Could not send the sign-in link. Please try again.', hi: 'साइन-इन लिंक नहीं भेजा जा सका। फिर से कोशिश करें।', kn: 'ಸೈನ್-ಇನ್ ಲಿಂಕ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
    emailLinkBad: { en: 'That sign-in link is invalid or expired. Request a new one.', hi: 'यह साइन-इन लिंक अमान्य या पुराना है। नया लिंक मंगाएँ।', kn: 'ಆ ಸೈನ್-ಇನ್ ಲಿಂಕ್ ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸ ಲಿಂಕ್ ಪಡೆಯಿರಿ.' },
    cloudError: { en: 'Could not save to the cloud. Please try again.', hi: 'क्लाउड में सेव नहीं हो सका। फिर से कोशिश करें।', kn: 'ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
    needGone: { en: 'This offer was just filled or closed.', hi: 'यह ऑर्डर अभी भर गया या बंद हो गया।', kn: 'ಈ ಆಫರ್ ಈಗಷ್ಟೇ ಪೂರ್ಣಗೊಂಡಿದೆ ಅಥವಾ ಮುಚ್ಚಿದೆ.' }
  };
  FE.cloudText = function (key) {
    var row = CLOUD_TEXT[key];
    return row ? (row[FE.state.lang] || row.en) : key;
  };
  FE.cloudOn = function () { return !!(root.FECloud && root.FECloud.isSignedIn()); };
  FE.myNeeds = function () { return FE.cloudOn() ? root.FECloud.getMyNeeds() : FE.state.needs; };
  FE.buyerOrders = function () { return FE.cloudOn() ? root.FECloud.getBuyerOrders() : FE.state.orders; };

  /* ---------- Buyer needs ---------- */
  FE.allNeeds = function () {
    var mine = FE.cloudOn() ? root.FECloud.getAllNeeds() : FE.state.needs;
    return mine.concat(Needs.samples());
  };
  FE.findNeed = function (id) { return Data.byId(FE.allNeeds(), id); };
  FE.left = function (need) { return Needs.left(need, FE.state.orders); };
  FE.needStatus = function (need) { return Needs.status(need, FE.state.orders); };
  FE.farmerPlace = function () { return FE.state.listing.district || DEMO.district; };
  FE.isSkipped = function (id) { return FE.state.skipped.indexOf(id) !== -1; };
  /* What we know about the farmer's crop for this need. Another crop's quantity and quality say nothing about this one. */
  FE.startFarm = function (n) {
    var l = FE.state.listing, same = !l.crop || l.crop === n.crop, have = same ? FE.quantity() : NaN;
    return { quantity: Math.min(isNaN(have) ? 10 : have, FE.left(n)), quality: (same && l.quality) || '', district: l.district || '' };
  };
  /* Why the farmer cannot accept this need, or null. Counts with good quality until they say otherwise. */
  FE.offerBlock = function (n) {
    var farm = FE.startFarm(n);
    return Needs.blocked(n, { quantity: farm.quantity, quality: farm.quality || 'good', district: FE.farmerPlace() }, FE.state.orders);
  };
  /* Open needs: the ones the farmer can accept first, then nearest first */
  FE.openNeeds = function () {
    var here = FE.farmerPlace();
    function last(n) { return FE.offerBlock(n) ? 1 : 0; }
    return FE.allNeeds().filter(function (n) { return FE.needStatus(n) === 'open'; })
      .sort(function (a, b) { return last(a) - last(b) || Data.distance(here, a.district) - Data.distance(here, b.district); });
  };
  /* Plain text. Put it through FE.esc before it goes into a page: a buyer typed it. */
  FE.needBuyer = function (x) { return x.business || t('need.' + (x.needId || x.id)); };
  FE.orderBuyer = function (o) { return o.needId ? FE.needBuyer(o) : FE.buyerName(o.buyerId); };
  FE.day = function (text) { return text.split('-').reverse().join('/'); };

  /* ---------- Small interface pieces ---------- */
  FE.img = function (file, w, h, alt, cls, now) {
    return '<img src="assets/' + file + '.webp" width="' + w + '" height="' + h + '" alt="' + FE.esc(alt) + '"' +
      (cls ? ' class="' + cls + '"' : '') + (now ? '' : ' loading="lazy"') + ' decoding="async">';
  };
  FE.cropImg = function (id, cls, now) { return FE.img('crops/' + id, 560, 420, '', cls, now); };
  FE.link = function (to, cls, text, ic) {
    return '<a class="btn ' + cls + '" href="#/' + to + '">' + (ic ? icon(ic) : '') + '<span>' + text + '</span></a>';
  };
  FE.sample = function () { return '<span class="sample">' + t('common.sample') + '</span>'; };
  FE.row = function (label, value, cls) {
    return '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + label + '</dt><dd>' + value + '</dd></div>';
  };
  FE.options = function (list, chosen, name, first) {
    return (first ? '<option value="">' + first + '</option>' : '') + list.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === chosen ? ' selected' : '') + '>' + name(x.id) + '</option>';
    }).join('');
  };
  FE.change = function (quote) {
    var word = Calc.trendWord(quote);
    var pct = Math.round(Math.abs(Calc.trendOf(quote)) * 1000) / 10;
    return '<span class="trend ' + word + '">' + icon(word) + '<span class="sr">' + t('trend.' + word) + ' </span>' + pct + '%</span>';
  };
  FE.storageNotice = function () {
    return FE.canSave ? '' : '<p class="notice">' + icon('warning') + '<span>' + t('common.notSaved') + '</span></p>';
  };
  FE.listenBtn = function () { return '<button type="button" class="btn ghost listen" data-do="listen" hidden></button>'; };

  /* One horizontal bar: money in hand, then each cost. All bars with the same max can be compared by length. */
  FE.moneyBar = function (o, max) {
    var parts = [['hand', Math.max(0, o.netMoney)], ['transport', o.transport], ['commission', o.commission], ['loading', o.loading]];
    var label = [t('results.money') + ' ' + rupees(o.netMoney), t('calc.transport') + ' ' + rupees(o.transport),
      t('calc.commission') + ' ' + rupees(o.commission), t('calc.loading') + ' ' + rupees(o.loading)].join(', ');
    return '<div class="bar" role="img" aria-label="' + label + '">' + parts.map(function (p) {
      return p[1] ? '<i class="' + p[0] + '" style="width:' + (p[1] / max * 100).toFixed(2) + '%"></i>' : '';
    }).join('') + '</div>';
  };
  FE.barMax = function (o) { return Math.max(o.cropValue, o.transport + o.commission + o.loading); };

  FE.costList = function (o, l) {
    var cut = l.quality === 'good' ? '' : '<small>' + t('calc.qualityCut', {
      quality: t('quality.' + l.quality), pct: Math.round(Calc.QUALITY_FACTOR[l.quality] * 100)
    }) + '</small>';
    function line(cls, name, note, amount, minus) {
      return '<div class="' + cls + '"><dt><i class="key"></i><span>' + name + (note ? ' <small>' + note + '</small>' : '') + '</span></dt><dd>' +
        (minus ? '<span class="sr">' + t('calc.minus') + ' </span><span aria-hidden="true">\u2212 </span>' : '') + amount + '</dd></div>';
    }
    return '<dl class="costs">' +
      line('value', t('calc.cropValue'), rupees(o.price) + ' × ' + FE.quintals(l.quantity), rupees(o.cropValue)).replace('</span></dt>', cut + '</span></dt>') +
      line('transport', t('calc.transport'), t('unit.km', { n: o.distanceKm }), rupees(o.transport), true) +
      line('commission', t('calc.commission'), Math.round(o.commissionRate * 100) + '%', rupees(o.commission), true) +
      line('loading', t('calc.loading'), '', rupees(o.loading), true) +
      line('hand', t('results.money'), '', rupees(o.netMoney)) + '</dl>';
  };

  FE.field = function (id, label, control, error) {
    return '<div class="field"><label for="' + id + '">' + label + '</label>' + control +
      '<p class="error" id="' + id + '-error" role="alert">' + (error ? icon('warning') + '<span>' + error + '</span>' : '') + '</p></div>';
  };

  root.FE = FE;
})(this);
