/* Every FarmEazy page. Each function returns { title, html, speak } or { redirect }. */
(function (root) {
  'use strict';

  var t = FE.t, icon = Icons.icon, rupees = FE.rupees, quintals = FE.quintals;
  var cropName = FE.cropName, buyerName = FE.buyerName, place = FE.place, row = FE.row;
  var Pages = {};

  function h1(text) { return '<h1 tabindex="-1">' + text + '</h1>'; }
  function wrap(html, cls) { return '<div class="wrap ' + (cls || '') + '">' + html + '</div>'; }
  function banner(title, text, photo, alt) {
    return '<section class="banner' + (photo ? ' has-photo' : '') + '">' +
      (photo ? FE.img(photo[0], photo[1], photo[2], alt, '', true) : '') +
      wrap('<div>' + h1(title) + '<p>' + text + '</p></div>') + '</section>';
  }
  function error(key) { // a text key, or [text key, values]
    var e = FE.ui.errors[key];
    return !e ? '' : Array.isArray(e) ? t(e[0], e[1]) : t(e);
  }
  function buying() { return FE.state.mode === 'buyer'; }

  /* name: what to call when it changes. Without it, this is the quantity of the farmer's own crop. */
  function qtyControl(id, name, value) {
    var bad = !!FE.ui.errors.qty;
    name = name || 'qty';
    return '<div class="stepper">' +
      '<button type="button" data-do="' + name + '" data-by="-1" aria-label="' + t('sell.less') + '">' + icon('minus') + '</button>' +
      '<input id="' + id + '" data-in="' + name + '" type="text" inputmode="decimal" autocomplete="off" maxlength="8" value="' + FE.esc(value === undefined ? FE.state.listing.qtyText : value) +
      '" aria-describedby="' + id + '-error" aria-invalid="' + bad + '">' +
      '<button type="button" data-do="' + name + '" data-by="1" aria-label="' + t('sell.more') + '">' + icon('plus') + '</button></div>';
  }

  /* ---------- Home ---------- */
  function hero() {
    var l = FE.state.listing;
    var quick = '<form class="quick" data-form="quick" novalidate><h2>' + t('quick.title') + '</h2><p>' + t('quick.text') + '</p>' +
      FE.field('q-crop', t('field.crop'), '<select id="q-crop" data-in="crop">' + FE.options(Data.CROPS, l.crop || FE.DEMO.crop, cropName) + '</select>') +
      FE.field('q-qty', t('sell.qtyLabel'), qtyControl('q-qty'), error('qty')) +
      FE.field('q-place', t('field.place'), '<select id="q-place" data-in="district">' + FE.options(Data.DISTRICTS, l.district || FE.DEMO.district, place) + '</select>') +
      '<button type="submit" class="btn main">' + t('quick.button') + '</button>' +
      '<p class="note">' + t('quick.note') + ' ' + FE.sample() + '</p></form>';
    return '<section class="hero"><picture><source media="(max-width: 720px)" srcset="assets/hero-800.webp" width="800" height="1000">' +
      '<img src="assets/hero-1600.webp" width="1600" height="900" alt="' + t('alt.hero') + '" fetchpriority="high"></picture>' +
      wrap('<div class="hero-text">' + h1(t('hero.title')) + '<p>' + t('hero.text') + '</p><div class="btns">' +
        FE.link('sell', 'main', t('hero.cta')) + FE.link('prices', 'light', t('hero.prices')) + '</div></div>' + quick) + '</section>';
  }

  function strip() {
    return '<section class="strip"><div class="wrap"><p>' + t('strip.title') + ' ' + FE.sample() + '</p>' +
      '<ul tabindex="0" aria-label="' + t('strip.title') + '">' + Data.CROPS.map(function (c) {
        var q = Calc.mandiAverage(c.id, Data.BUYERS);
        return '<li><span>' + cropName(c.id) + '</span><strong>' + rupees(q.price) + '</strong>' + FE.change(q) + '</li>';
      }).join('') + '</ul></div></section>';
  }

  function slimCosts(o, l) { return FE.costList(o, l).replace('class="costs"', 'class="costs slim"'); }

  function demoPair() {
    var all = Calc.findOptions(FE.DEMO, Data.BUYERS);
    function get(id) { return all.filter(function (o) { return o.buyerId === id; })[0]; }
    return { near: get('greenBasket'), far: get('bigBanyan') };
  }

  function trap() {
    var p = demoPair();
    var max = Math.max(p.near.cropValue, p.far.cropValue);
    function side(o, key, cls, badge) {
      return '<article class="' + cls + '"><header><p>' + t('trap.' + key) + '</p><h3>' + buyerName(o.buyerId) + '</h3>' +
        '<p class="big">' + rupees(o.price) + ' <small>' + t('unit.perQuintal', { amt: '' }).trim() + '</small></p></header>' +
        '<div class="body"><p class="cap">' + t('trap.bar') + '</p>' + FE.moneyBar(o, max) + slimCosts(o, FE.DEMO) +
        '<p class="result"><span>' + t('results.money') + '</span><strong>' + rupees(o.netMoney) + '</strong></p>' + (badge || '') + '</div></article>';
    }
    return '<section class="trap tint"><div class="wrap"><div class="head"><h2>' + t('trap.title') + '</h2><p>' + t('trap.text') + '</p></div>' +
      '<div class="versus">' + side(p.far, 'far', 'far') +
      side(p.near, 'near', 'near', '<p class="gain">' + t('trap.more', { amt: rupees(p.near.netMoney - p.far.netMoney) }) + '</p>') + '</div>' +
      '<div class="trap-end"><p>' + t('results.lesson') + '</p>' + FE.link('sell', 'line', t('trap.button')) + FE.sample() + '</div></div></section>';
  }

  function cropTiles() {
    return '<section class="crops"><div class="wrap"><div class="head"><h2>' + t('crops.title') + '</h2><p>' + t('crops.text') + '</p></div><div class="tiles">' +
      Data.CROPS.map(function (c) {
        return '<a href="#/sell/' + c.id + '">' + FE.cropImg(c.id) + '<span><strong>' + cropName(c.id) + '</strong><span>' +
          FE.perQuintal(Calc.mandiAverage(c.id, Data.BUYERS).price) + '</span></span></a>';
      }).join('') + '</div><p class="under">' + t('strip.title') + ' ' + FE.sample() + '</p></div></section>';
  }

  function steps() {
    return '<ol class="steps">' + [1, 2, 3, 4].map(function (n) {
      return '<li><b aria-hidden="true">' + n + '</b><h3>' + t('steps.' + n) + '</h3><p>' + t('steps.' + n + 't') + '</p></li>';
    }).join('') + '</ol>';
  }

  function example(l) { return '<p class="eg">' + t('can.example', { crop: cropName(l.crop), qty: quintals(l.quantity), place: place(l.district) }) + '</p>'; }

  function features() {
    var top = Calc.findOptions(FE.DEMO, Data.BUYERS).slice(0, 3);
    var max = Math.max.apply(null, top.map(FE.barMax));
    var rank = '<div class="ui">' + example(FE.DEMO) + '<ol class="mini-rank">' + top.map(function (o) {
      return '<li><span>' + buyerName(o.buyerId) + '</span><b>' + rupees(o.netMoney) + '</b>' + FE.moneyBar(o, max) + '</li>';
    }).join('') + '</ol></div>';

    var onion = { crop: 'onion', quantity: 10, quality: 'good', district: 'kolar' };
    var w = waitInfo(Calc.findOptions(onion, Data.BUYERS)[0], onion);
    var wait = '<div class="ui">' + example(onion) + '<p class="advice">' + icon(w.advice === 'wait' ? 'clock' : 'check') + t(w.advice === 'wait' ? 'wait.adviceWait' : 'wait.adviceNow') + '</p>' + waitBars(w) + '</div>';

    var g = Calc.sellTogether(FE.DEMO, Data.BUYERS);
    var group = '<div class="ui">' + example(FE.DEMO) + groupBar(g, FE.DEMO.quantity) +
      '<dl class="facts">' + row(t('group.share'), rupees(g.yourShare)) + '</dl></div>';

    var v = Calc.VEHICLES[0];
    var move = '<div class="ui move-mini">' + FE.img('pickup', 600, 450, '') + '<div><strong>' + t('vehicle.small') + '</strong><dl class="facts">' +
      row(t('move.capacity'), quintals(v.maxQuintals)) + row(t('move.rate'), t('move.vehicleCost', { base: rupees(v.base), rate: rupees(v.perKm) })) + '</dl></div></div>';

    function point(key, ui) {
      return '<div class="point"><h3>' + t('can.' + key) + '</h3><p>' + t('can.' + key + 'Text') + '</p>' + ui + '</div>';
    }
    return '<section class="can"><div class="wrap"><h2>' + t('can.title') + '</h2>' +
      '<div class="split">' + FE.img('porters', 900, 680, t('alt.porters'), 'photo') + '<div>' + point('net', rank) + point('wait', wait) + '</div></div>' +
      '<div class="split flip">' + FE.img('group', 1200, 700, t('alt.group'), 'photo') + '<div>' + point('group', group) + point('move', move) + '</div></div></div></section>';
  }

  function matters() {
    return '<section class="matter"><div class="wrap"><div><h2>' + t('matter.title') + '</h2><p class="figure">' + t('matter.figure') + '</p></div>' +
      '<div><p class="lead">' + t('matter.text') + '</p><p>' + t('matter.our') + '</p>' +
      '<a href="http://www.pib.gov.in/newsite/printrelease.aspx?relid=136922" target="_blank" rel="noopener">' + t('matter.source') + ' ' + icon('out') + '</a></div></div></section>';
  }

  function faq() {
    return '<section class="faq"><div class="wrap"><div><h2>' + t('faq.title') + '</h2>' + FE.img('mandi', 1200, 700, t('alt.mandi'), 'photo') + '</div><div>' + [1, 2, 3, 4, 5].map(function (n) {
      return '<details id="faq-' + n + '"' + (n === 1 ? ' open' : '') + '><summary>' + t('faq.q' + n) + icon('chevron') + '</summary><p>' + t('faq.a' + n) + '</p></details>';
    }).join('') + '</div></div></section>';
  }

  function finalCall() {
    return '<section class="final">' + FE.img('farmer', 1400, 800, t('alt.farmer')) + wrap('<div><h2>' + t(buying() ? 'need.finalTitle' : 'final.title') + '</h2><p>' + t(buying() ? 'need.finalText' : 'final.text') + '</p>' +
      (buying() ? FE.link('post', 'main', t('need.post')) : FE.link('sell', 'main', t('hero.cta'))) + '</div>') + '</section>';
  }

  Pages.home = function () {
    return {
      title: '',
      html: hero() + strip() + trap() + cropTiles() + Pages.homeOffers() +
        '<section class="how tint"><div class="wrap"><h2>' + t('steps.title') + '</h2>' + steps() + '</div></section>' +
        features() + matters() + faq() + finalCall()
    };
  };

  /* ---------- Sell Crop ---------- */
  var SELL_PARTS = ['crop', 'qty', 'quality', 'place'];
  var SELL_LABELS = { crop: 'field.crop', qty: 'field.quantity', quality: 'field.quality', place: 'field.place' };

  Pages.sellDone = function () {
    var l = FE.state.listing;
    return { crop: !!l.crop, qty: !isNaN(FE.quantity()), quality: !!l.quality, place: !!l.district };
  };

  Pages.sellProgress = function () {
    var done = Pages.sellDone();
    return SELL_PARTS.map(function (p, i) {
      return '<li class="' + (done[p] ? 'done' : '') + '"><button type="button" data-do="jump" data-to="part-' + p + '"><b>' + (done[p] ? icon('check') : i + 1) + '</b><span>' + t(SELL_LABELS[p]) +
        (done[p] ? '<span class="sr"> ' + t('state.done') + '</span>' : '') + '</span></button></li>';
    }).join('');
  };

  Pages.sellSummary = function () {
    var l = FE.state.listing, done = Pages.sellDone(), full = FE.listing();
    var none = '<span class="none">' + t('form.notChosen') + '</span>';
    var html = '<h2>' + t('form.summary') + '</h2>' + (l.crop ? FE.cropImg(l.crop, '', true) : '') + '<dl class="facts">' +
      row(t('field.crop'), l.crop ? cropName(l.crop) : none) + row(t('field.quantity'), done.qty ? quintals(FE.quantity()) : none) +
      row(t('field.quality'), l.quality ? t('quality.' + l.quality) : none) + row(t('field.place'), l.district ? place(l.district) : none) + '</dl>';
    if (!full) return html + '<p class="pending">' + t('form.pending') + '</p>';
    var best = Calc.findOptions(full, Data.BUYERS)[0];
    return html + '<div class="sofar"><p>' + t('form.best') + ' ' + FE.sample() + '</p><strong>' + rupees(best.netMoney) + '</strong><p>' +
      buyerName(best.buyerId) + ', ' + FE.away(best.distanceKm) + '</p></div>';
  };

  Pages.sell = function () {
    var l = FE.state.listing;
    function part(id, n, title, help, body) {
      return '<section class="part" id="part-' + id + '"><h2><b aria-hidden="true">' + n + '</b>' + title + '</h2><p class="help">' + help + '</p>' + body + '</section>';
    }
    function err(key) {
      var e = error(key);
      return '<p class="error" id="' + key + '-error" role="alert">' + (e ? icon('warning') + '<span>' + e + '</span>' : '') + '</p>';
    }
    var level = { good: 3, medium: 2, low: 1 };
    var crops = '<div class="pick-crops">' + Data.CROPS.map(function (c, i) {
      return '<button type="button" data-do="choose" data-field="crop" data-value="' + c.id + '" aria-pressed="' + (l.crop === c.id) + '">' +
        FE.cropImg(c.id, '', i < 4) + '<span>' + cropName(c.id) + '</span>' + icon('check', 'tick') + '</button>';
    }).join('') + '</div>';
    var quality = '<div class="pick-quality">' + Data.QUALITIES.map(function (q) {
      return '<button type="button" data-do="choose" data-field="quality" data-value="' + q + '" aria-pressed="' + (l.quality === q) + '">' +
        '<span class="level" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i' + (i <= level[q] ? ' class="on"' : '') + '></i>'; }).join('') + '</span>' +
        '<strong>' + t('quality.' + q) + '</strong><span>' + t('quality.' + q + 'Help') + '</span>' + icon('check', 'tick') + '</button>';
    }).join('') + '</div>';
    return {
      title: t('nav.sell'),
      speak: [t('form.title'), t('sell.cropTitle'), t('sell.qtyTitle'), t('sell.qualityTitle'), t('sell.placeTitle')].join('. '),
      html: '<div class="page tint"><div class="wrap"><div class="page-head"><div>' + h1(t('form.title')) + '<p>' + t('form.text') + '</p></div>' + FE.listenBtn() + '</div>' +
        '<ol class="progress" id="sellProgress">' + Pages.sellProgress() + '</ol>' +
        '<div class="with-side"><form class="panel" data-form="sell" novalidate>' +
        part('crop', 1, t('sell.cropTitle'), t('sell.cropHelp'), crops + err('crop')) +
        part('qty', 2, t('sell.qtyTitle'), t('sell.qtyHelp'), FE.field('qty', t('sell.qtyLabel'), qtyControl('qty'), error('qty'))) +
        part('quality', 3, t('sell.qualityTitle'), t('sell.qualityHelp'), quality + err('quality')) +
        part('place', 4, t('sell.placeTitle'), t('sell.placeHelp'), FE.field('place', t('field.place'),
          '<select id="place" data-in="district">' + FE.options(Data.DISTRICTS, l.district, place, t('form.selectPlace')) + '</select>', error('place'))) +
        '<button type="submit" class="btn main wide">' + t('form.submit') + '</button></form>' +
        '<aside class="side panel" id="sellSummary">' + Pages.sellSummary() + '</aside></div></div></div>'
    };
  };

  /* ---------- Results ---------- */
  function waitInfo(best, l) {
    return Calc.sellNowOrWait(Data.byId(Data.BUYERS, best.buyerId), l, Data.storageFor(l.crop));
  }
  function waitBars(w) {
    var max = Math.max(w.now, w.later, 1);
    function line(label, amount, cls) {
      return '<div class="' + cls + '"><span>' + label + '</span><b>' + rupees(amount) + '</b><i style="width:' + Math.max(1, amount / max * 100).toFixed(1) + '%"></i></div>';
    }
    return '<div class="twobars">' + line(t('wait.today'), w.now, w.advice === 'now' ? 'win' : '') + line(t('wait.later', { n: Calc.WAIT_DAYS }), w.later, w.advice === 'wait' ? 'win' : '') + '</div>';
  }
  function groupBar(g, have) {
    return '<div class="groupbar"><div class="track" aria-hidden="true"><i style="width:' + (have / g.groupQuantity * 100).toFixed(1) + '%"></i></div>' +
      '<p><span><b>' + t('group.you') + '</b> ' + quintals(have) + '</span><span><b>' + t('group.others') + '</b> + ' + quintals(g.stillNeeded) + '</span></p></div>';
  }

  Pages.sorted = function (options) {
    var s = FE.ui.sort;
    return s === 'money' ? options : options.slice().sort(function (a, b) {
      return s === 'price' ? b.price - a.price : a.distanceKm - b.distanceKm;
    });
  };

  Pages.results = function () {
    var l = FE.listing();
    if (!l) return { redirect: 'sell' };
    var options = Calc.findOptions(l, Data.BUYERS);
    var best = options[0];
    var why = Calc.explainBest(options);
    var whyText = t('reason.' + why.code, { amt: rupees(why.amount) });
    var topPrice = Math.max.apply(null, options.map(function (o) { return o.price; }));
    var max = Math.max.apply(null, options.map(FE.barMax));
    var w = waitInfo(best, l);
    var g = Calc.sellTogether(l, Data.BUYERS);
    var profit = best.netMoney > 0;

    function cell(label, html, cls) { return '<td data-label="' + label + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + html + '</td>'; }
    var rows = Pages.sorted(options.slice(profit ? 1 : 0)).map(function (o) {
      var diff = best.netMoney - o.netMoney;
      var open = !!FE.ui.openCosts[o.buyerId];
      var note = o.isLoss ? '<span class="loss">' + icon('warning') + t('results.loss', { amt: rupees(-o.netMoney) }) + '</span>'
        : !profit ? '' : '<span class="less">' + (diff > 0 ? t('results.lessThanBest', { amt: rupees(diff) }) : t('results.almostSame')) + '</span>';
      return '<tbody><tr><th scope="row"><strong>' + buyerName(o.buyerId) + '</strong><span>' + t('type.' + o.type) + '</span></th>' +
        cell(t('field.distance'), t('unit.km', { n: o.distanceKm })) +
        cell(t('field.price'), FE.perQuintal(o.price) + (o.price === topPrice && best.price < topPrice ? '<span class="tag">' + t('results.highestPrice') + '</span>' : '')) +
        cell(t('results.costs'), rupees(o.transport + o.commission + o.loading)) +
        cell(t('results.money'), '<strong class="net">' + rupees(o.netMoney) + '</strong>' + note, 'money') +
        '<td class="acts"><button type="button" class="text-btn" data-do="costs" data-buyer="' + o.buyerId + '" aria-expanded="' + open + '" aria-controls="costs-' + o.buyerId + '">' + t('results.seeCosts') + icon('chevron') + '</button>' +
        (o.isLoss ? '' : '<a class="btn line small" href="#/confirm/' + o.buyerId + '">' + t('results.choose') + '</a>') + '</td></tr>' +
        '<tr class="costs-row" id="costs-' + o.buyerId + '"' + (open ? '' : ' hidden') + '><td colspan="6">' + FE.moneyBar(o, max) + FE.costList(o, l) + '</td></tr></tbody>';
    }).join('');

    var top = profit
      ? '<section class="best"><div class="pay"><p class="flags"><b>' + icon('check') + t('results.best') + '</b><span>' + t('results.smart') + '</span></p>' +
        '<h2>' + buyerName(best.buyerId) + '</h2><ul class="meta"><li>' + icon(best.type) + t('type.' + best.type) + '</li><li>' + icon('pin') + FE.away(best.distanceKm) + '</li><li>' + icon('people') + t('demand.' + best.demand) + '</li></ul>' +
        '<p class="money"><span>' + t('results.money') + '</span><strong data-count="' + best.netMoney + '">' + rupees(best.netMoney) + '</strong></p><p>' + t('results.expected', { range: FE.range(best) }) + '</p>' +
        FE.link('confirm/' + best.buyerId, 'main', t('results.sellHere')) + '</div>' +
        '<div class="why"><h3>' + t('results.why') + '</h3><p class="lead">' + whyText + '</p>' + (best.price < topPrice ? '<p class="lesson">' + t('results.lesson') + '</p>' : '') +
        '<h3>' + t('trap.bar') + '</h3>' + FE.moneyBar(best, max) + slimCosts(best, l) + '</div></section>'
      : '<section class="all-loss"><h2>' + icon('warning') + t('results.allLossTitle') + '</h2><p>' + t('results.allLoss') + '</p>' + FE.link('sell', 'main', t('results.changeQty')) + '</section>';

    var wait = w.advice === 'wait';
    var gain = g ? g.yourShare - Math.max(0, best.netMoney) : 0;
    return {
      title: t('results.title'),
      speak: profit ? [t('results.best'), buyerName(best.buyerId), FE.away(best.distanceKm), t('results.money'), rupees(best.netMoney), t('results.expected', { range: FE.range(best) }), whyText].join('. ')
        : [t('results.allLossTitle'), t('results.allLoss')].join('. '),
      html: '<div class="sumbar"><div class="wrap">' + FE.cropImg(l.crop, '', true) + '<dl>' +
        row(t('field.crop'), cropName(l.crop)) + row(t('field.quantity'), quintals(l.quantity)) + row(t('field.quality'), t('quality.' + l.quality)) + row(t('field.place'), place(l.district)) +
        '</dl><a class="btn line small" href="#/sell">' + icon('edit') + '<span>' + t('results.edit') + '</span></a></div></div>' +
        '<div class="page"><div class="wrap"><div class="page-head"><div>' + h1(t('results.title')) + FE.sample() + '</div>' + FE.listenBtn() + '</div>' + top + Pages.offersFor(l.crop) +
        '<section class="options"><div class="bar-head"><h2>' + t('results.compare') + '</h2><label>' + t('results.sort') + ' <select data-in="sort" id="sort">' +
        ['money', 'price', 'distance'].map(function (s) {
          return '<option value="' + s + '"' + (s === FE.ui.sort ? ' selected' : '') + '>' + t('results.sort' + s.charAt(0).toUpperCase() + s.slice(1)) + '</option>';
        }).join('') + '</select></label></div><table class="cmp"><thead><tr>' +
        ['field.buyer', 'field.distance', 'field.price', 'results.costs', 'results.money'].map(function (k) { return '<th scope="col">' + t(k) + '</th>'; }).join('') + '<td></td></tr></thead>' + rows + '</table></section></div></div>' +
        '<section class="decide tint"><div class="wrap"><h2>' + t('results.decide') + '</h2><div class="pair' + (g ? '' : ' one') + '">' +
        '<div><h3>' + t('wait.title') + '</h3><p class="advice">' + icon(wait ? 'clock' : 'check') + t(wait ? 'wait.adviceWait' : 'wait.adviceNow') + '</p>' + waitBars(w) +
        '<p>' + (wait ? t('wait.whyWait', { amt: rupees(w.later - w.now) }) : t('wait.whyNow')) + '</p><p class="note">' + icon('info') + '<span>' + t('wait.note') + '</span></p></div>' +
        (g ? '<div><h3>' + t('group.title') + '</h3><p class="advice alt">' + icon('people') + t('group.needs') + '</p>' + groupBar(g, l.quantity) +
          '<p>' + t('group.text', { buyer: buyerName(g.buyerId), min: quintals(g.groupQuantity), have: quintals(l.quantity) }) + '</p>' +
          '<p class="share"><span>' + t('group.share') + '</span><strong>' + rupees(g.yourShare) + '</strong><span>' + (gain > 0 ? t('group.more', { amt: rupees(gain) }) : t('group.notMore')) + '</span></p></div>' : '') +
        '</div></div></section>'
    };
  };

  /* ---------- Confirm ---------- */
  Pages.optionFor = function (buyerId) {
    var l = FE.listing();
    return (l && Calc.findOptions(l, Data.BUYERS).filter(function (o) { return o.buyerId === buyerId && !o.isLoss; })[0]) || null;
  };
  function dealFacts(d) {
    return '<dl class="facts">' + row(t('field.crop'), cropName(d.crop)) + row(t('field.quantity'), quintals(d.quantity)) +
      row(t('field.quality'), t('quality.' + d.quality)) + row(t('field.place'), place(d.district)) + row(t('field.buyer'), '<span class="typed">' + FE.esc(FE.orderBuyer(d)) + '</span>') +
      (d.needId ? row(t('need.buyerPlace'), place(d.buyerDistrict)) + row(t('calc.transport'), t('need.by.' + d.transport)) : '') +
      row(t('field.distance'), t('unit.km', { n: d.distanceKm })) + row(t('field.price'), FE.perQuintal(d.price)) + (d.time ? row(t('orders.date'), FE.date(d.time)) : '') + '</dl>';
  }
  Pages.deal = function (o) {
    var l = FE.listing();
    return { crop: l.crop, quantity: l.quantity, quality: l.quality, district: l.district, buyerId: o.buyerId,
      price: o.price, distanceKm: o.distanceKm, netMoney: o.netMoney, low: o.low, high: o.high };
  };
  function back(to, text) { return '<a class="back" href="#/' + to + '" data-back="' + to + '">' + icon('back') + text + '</a>'; }

  Pages.confirm = function (buyerId) {
    var o = Pages.optionFor(buyerId);
    if (!o) return { redirect: 'results' };
    var l = FE.listing();
    return {
      title: t('confirm.title'),
      speak: [t('confirm.title'), cropName(l.crop), quintals(l.quantity), buyerName(buyerId), t('results.money'), rupees(o.netMoney)].join('. '),
      html: '<div class="page tint"><div class="wrap">' + back('results', t('results.title')) + '<div class="page-head">' + h1(t('confirm.title')) + FE.listenBtn() + '</div>' +
        '<div class="with-side"><div class="panel deal">' + FE.cropImg(l.crop, 'wide', true) + '<h2>' + cropName(l.crop) + ', ' + quintals(l.quantity) + '</h2>' + dealFacts(Pages.deal(o)) + '</div>' +
        '<aside class="side panel paybox"><p>' + t('results.money') + ' ' + FE.sample() + '</p><strong>' + rupees(o.netMoney) + '</strong><p>' + t('results.expected', { range: FE.range(o) }) + '</p>' +
        FE.moneyBar(o, FE.barMax(o)) + FE.costList(o, l) + FE.storageNotice() +
        '<button type="button" class="btn main wide" data-do="confirm" data-buyer="' + buyerId + '">' + t('confirm.button') + '</button>' +
        '<p class="note">' + icon('info') + '<span>' + t('confirm.note') + '</span></p></aside></div></div></div>'
    };
  };

  /* ---------- Orders ---------- */
  Pages.orders = function () {
    var list = FE.state.orders;
    var html = '<div class="page tint"><div class="wrap"><div class="page-head"><div>' + h1(t('home.orders')) + '<p>' + t('orders.text') + '</p></div>' +
      (list.length ? FE.link('sell', 'main', t('home.sell')) : '') + '</div>' + FE.storageNotice();
    html += list.length
      ? '<ul class="orders">' + list.map(function (o) {
        var s = FE.ORDER_STEPS[o.step];
        return '<li>' + FE.cropImg(o.crop, '', true) + '<div class="o-main"><p>' + t('orders.number', { n: o.number }) + ' · ' + FE.date(o.time) + '</p><h2>' + cropName(o.crop) + ', ' + quintals(o.quantity) + '</h2>' +
          '<p class="typed">' + FE.esc(FE.orderBuyer(o)) + '</p></div><div class="o-state"><span class="status ' + s + '">' + icon(FE.ORDER_ICONS[s]) + t('step.' + s) + '</span>' +
          '<span class="dots" aria-hidden="true">' + FE.ORDER_STEPS.map(function (x, i) { return '<i' + (i <= o.step ? ' class="on"' : '') + '></i>'; }).join('') + '</span></div>' +
          '<div class="o-pay"><span>' + t('results.money') + '</span><strong>' + rupees(o.netMoney) + '</strong>' + FE.sample() + '</div>' +
          '<a class="btn line small" href="#/order/' + o.number + '">' + t('orders.view') + '<span class="sr"> ' + o.number + '</span></a></li>';
      }).join('') + '</ul>'
      : '<div class="empty">' + FE.img('farmer', 1400, 800, t('alt.farmer'), '', true) + '<div><h2>' + t('orders.empty') + '</h2><p>' + t('orders.emptyHelp') + '</p>' + FE.link('sell', 'main', t('home.sell')) + FE.link('prices', 'line', t('hero.prices')) + '</div></div>';
    return { title: t('home.orders'), html: html + '</div></div>' };
  };

  Pages.findOrder = function (n) { return FE.state.orders.filter(function (o) { return o.number === Number(n); })[0]; };

  Pages.order = function (n) {
    var o = Pages.findOrder(n);
    if (!o) return { redirect: 'orders' };
    var last = FE.ORDER_STEPS.length - 1;
    var title = t('orders.number', { n: o.number });
    var now = FE.ORDER_STEPS[o.step];
    return {
      title: title,
      speak: [title, cropName(o.crop), t('step.' + now), t('step.' + now + 'Help')].join('. '),
      html: '<div class="page tint"><div class="wrap">' + back('orders', t('home.orders')) + '<div class="page-head">' + h1(title) + FE.listenBtn() + '</div>' +
        '<section class="panel"><div class="bar-head"><h2>' + t('orders.progress') + '</h2>' +
        (o.step < last ? '<button type="button" class="btn demo small" data-do="advance" data-order="' + o.number + '">' + t('orders.nextDemo') + '</button>' : '') + '</div>' +
        '<ol class="tracker">' + FE.ORDER_STEPS.map(function (s, i) {
          var st = i < o.step || o.step === last ? 'done' : i === o.step ? 'now' : 'later';
          return '<li class="' + st + '"' + (i === o.step ? ' aria-current="step"' : '') + '><span class="dot">' + icon(st === 'done' ? 'check' : FE.ORDER_ICONS[s]) + '</span>' +
            '<div><em>' + t('state.' + st) + '</em><strong>' + t('step.' + s) + '</strong><span>' + t('step.' + s + 'Help') + '</span></div></li>';
        }).join('') + '</ol></section>' + FE.storageNotice() +
        '<div class="with-side"><section class="panel deal"><h2>' + t('orders.details') + '</h2>' + dealFacts(o) + '</section>' +
        '<aside class="side panel paybox">' + FE.cropImg(o.crop, 'wide', true) + '<p>' + t('results.money') + ' ' + FE.sample() + '</p><strong>' + rupees(o.netMoney) + '</strong>' +
        (o.needId ? '' : '<p>' + t('results.expected', { range: FE.range(o) }) + '</p>') + '</aside></div></div></div>'
    };
  };

  /* ---------- Mandi Prices ---------- */
  function spark(points, word) {
    var lo = Math.min.apply(null, points), hi = Math.max.apply(null, points), span = Math.max(hi - lo, hi * 0.03);
    var xy = points.map(function (p, i) { return [4 + i * 14, 30 - (p - lo) / span * 24]; });
    return '<svg class="spark ' + word + '" viewBox="0 0 108 36" width="108" height="36" aria-hidden="true"><polyline points="' +
      xy.map(function (p) { return p[0] + ',' + p[1].toFixed(1); }).join(' ') + '"/><circle cx="' + xy[7][0] + '" cy="' + xy[7][1].toFixed(1) + '" r="3.500"/></svg>';
  }

  Pages.priceTable = function () {
    var f = FE.ui.prices, find = f.q.trim().toLowerCase();
    var rows = [];
    Data.BUYERS.forEach(function (b) {
      if (b.type !== 'mandi' || (f.district && b.distance[f.district] === undefined)) return;
      Data.CROPS.forEach(function (c) {
        if (!b.crops[c.id] || (f.crop && f.crop !== c.id)) return;
        var words = I18n.TEXT['buyer.' + b.id].concat(I18n.TEXT['crop.' + c.id], I18n.TEXT['district.' + b.near]).join(' ').toLowerCase();
        if (find && words.indexOf(find) === -1) return;
        rows.push({ b: b, c: c.id, q: b.crops[c.id] });
      });
    });
    var order = Data.CROPS.map(function (c) { return c.id; });
    rows.sort(function (x, y) { return order.indexOf(x.c) - order.indexOf(y.c) || y.q.price - x.q.price; });
    if (!f.crop) { // all crops together: the best mandi of every crop first, then the second best
      var seen = {};
      rows.forEach(function (r) { r.place = seen[r.c] = (seen[r.c] || 0) + 1; });
      rows.sort(function (x, y) { return x.place - y.place || order.indexOf(x.c) - order.indexOf(y.c); });
    }
    var total = rows.length;
    if (!f.all) rows = rows.slice(0, 16);
    if (!rows.length) return '<div class="nothing">' + icon('search') + '<p>' + t('prices.none') + '</p><button type="button" class="btn line" data-do="clearPrices">' + t('prices.clear') + '</button></div>';

    return '<p class="count">' + t('prices.count', { n: total }) + ' ' + FE.sample() + '</p><table class="ptable"><thead><tr>' +
      ['prices.mandi', 'field.crop', 'field.price', 'prices.change', 'prices.trend'].map(function (k) { return '<th scope="col">' + t(k) + '</th>'; }).join('') + '<td></td></tr></thead><tbody>' +
      rows.map(function (r) {
        var word = Calc.trendWord(r.q), diff = r.q.price - r.q.weekAgo;
        var where = f.district ? t('prices.from', { n: r.b.distance[f.district], place: place(f.district) }) : t('prices.near', { place: place(r.b.near) });
        return '<tr><th scope="row"><strong>' + buyerName(r.b.id) + '</strong><span>' + where + '</span></th>' +
          '<td class="c-crop">' + FE.cropImg(r.c) + cropName(r.c) + '</td><td class="c-price"><strong>' + rupees(r.q.price) + '</strong><span>' + t('unit.perQuintal', { amt: '' }).trim() + '</span></td>' +
          '<td class="c-change">' + FE.change(r.q) + '<span>' + (diff > 0 ? '+' : '') + rupees(diff) + '</span></td><td class="c-trend">' + spark(Data.weekOf(r.b.id, r.c), word) + '<span>' + t('trend.' + word) + '</span></td>' +
          '<td class="c-go"><a href="#/' + (buying() ? 'post/' : 'sell/') + r.c + (f.district ? '/' + f.district : '') + '">' + t(buying() ? 'need.postShort' : 'prices.profit') + icon('next') + '<span class="sr"> ' + cropName(r.c) + ', ' + buyerName(r.b.id) + '</span></a></td></tr>';
      }).join('') + '</tbody></table>' + (rows.length < total ? '<p class="more"><button type="button" class="btn line" data-do="allPrices">' + t('prices.all', { n: total }) + '</button></p>' : '');
  };

  Pages.prices = function () {
    var f = FE.ui.prices;
    return {
      title: t('nav.prices'),
      html: banner(t('prices.title'), t(buying() ? 'need.pricesText' : 'prices.text'), ['mandi', 1200, 700], t('alt.mandi')) +
        '<div class="page up"><div class="wrap"><div class="filters" role="search">' +
        '<div class="field"><label for="p-q">' + t('prices.search') + '</label><div class="search">' + icon('search') + '<input id="p-q" data-in="priceSearch" type="search" autocomplete="off" maxlength="40" value="' + FE.esc(f.q) + '"></div></div>' +
        '<div class="field"><label for="p-crop">' + t('field.crop') + '</label><select id="p-crop" data-in="priceCrop">' + FE.options(Data.CROPS, f.crop, cropName, t('prices.allCrops')) + '</select></div>' +
        '<div class="field"><label for="p-place">' + t('field.place') + '</label><select id="p-place" data-in="pricePlace">' + FE.options(Data.DISTRICTS, f.district, place, t('prices.allDistricts')) + '</select></div></div>' +
        '<div id="priceTable" aria-live="polite">' + Pages.priceTable() + '</div></div></div>'
    };
  };

  /* ---------- Transport & Storage ---------- */
  var VEHICLE_PHOTO = { small: ['pickup', 600, 450], medium: ['truck', 900, 680], large: ['lorry', 600, 450] };
  var STORE_PHOTO = { cold: ['cold', 600, 450], shed: ['shed', 600, 450], dry: ['godown', 600, 450] };

  Pages.moveList = function () {
    var m = FE.ui.move, here = FE.state.listing.district || FE.DEMO.district;
    var qty = FE.quantity(), trip = FE.parse(m.trip, 1, 500), days = FE.parse(m.days, 1, 180);
    function card(photo, kind, owner, good, facts, cost, costNote) {
      return '<li>' + FE.img(photo[0], photo[1], photo[2], kind) + '<div class="m-main"><h2>' + kind + '</h2><p>' + owner + ' ' + FE.sample() + '</p>' + good + '<dl class="facts">' + facts + '</dl></div>' +
        '<div class="m-cost"><span>' + t('move.estimate') + '</span><strong>' + cost + '</strong><span>' + costNote + '</span></div></li>';
    }
    if (m.tab === 'vehicles') {
      var fit = isNaN(qty) ? null : Calc.vehicleFor(qty).id;
      return '<ul class="movers">' + Data.VEHICLE_OWNERS.map(function (v) {
        var r = Data.byId(Calc.VEHICLES, v.vehicle);
        var good = fit === v.vehicle ? '<p class="fit">' + icon('check') + t('move.fits', { qty: quintals(qty) }) + '</p>'
          : qty > r.maxQuintals ? '<p class="unfit">' + icon('warning') + t('move.tooSmall', { qty: quintals(qty) }) + '</p>' : '';
        return card(VEHICLE_PHOTO[v.vehicle], t('vehicle.' + v.vehicle), t('owner.' + v.id), good,
          row(t('move.capacity'), quintals(r.maxQuintals)) + row(t('move.fromYou'), FE.away(v.distance[here])) + row(t('move.rate'), t('move.vehicleCost', { base: rupees(r.base), rate: rupees(r.perKm) })),
          isNaN(trip) ? '–' : rupees(Calc.vehicleCost(v.vehicle, trip)), isNaN(trip) ? '' : t('move.forTrip', { n: trip }));
      }).join('') + '</ul>';
    }
    var crop = Data.byId(Data.CROPS, FE.state.listing.crop);
    return '<ul class="movers">' + Data.STORES.map(function (s) {
      var crops = Data.CROPS.filter(function (c) { return c.storage === s.kind; }).map(function (c) { return cropName(c.id); }).join(', ');
      var ok = !isNaN(qty) && !isNaN(days);
      return card(STORE_PHOTO[s.kind], t('store.' + s.kind), t('owner.' + s.id),
        crop && crop.storage === s.kind ? '<p class="fit">' + icon('check') + t('move.goodFor') + ' ' + cropName(crop.id) + '</p>' : '',
        row(t('move.goodFor'), crops) + row(t('move.capacity'), quintals(s.capacity)) + row(t('move.fromYou'), FE.away(s.distance[here])) + row(t('move.rate'), t('move.storeCost', { rate: rupees(s.costPerQuintalDay) })),
        ok ? rupees(Calc.storageCost(s.costPerQuintalDay, qty, days)) : '–', ok ? t('move.forStore', { qty: quintals(qty), n: days }) : '');
    }).join('') + '</ul>';
  };

  Pages.transport = function () {
    var m = FE.ui.move, vehicles = m.tab === 'vehicles';
    function tab(id, ic, text) {
      return '<button type="button" role="tab" id="tab-' + id + '" data-do="tab" data-tab="' + id + '" aria-selected="' + (m.tab === id) + '" aria-controls="moveList"' + (m.tab === id ? '' : ' tabindex="-1"') + '>' + icon(ic) + text + '</button>';
    }
    function num(id, key, label, min, max) {
      var bad = isNaN(FE.parse(m[key], min, max));
      return FE.field(id, label, '<input id="' + id + '" data-in="' + key + '" data-min="' + min + '" data-max="' + max + '" type="text" inputmode="numeric" maxlength="4" autocomplete="off" value="' + FE.esc(m[key]) + '" aria-describedby="' + id + '-error" aria-invalid="' + bad + '">',
        bad ? t('move.check', { min: min, max: max }) : '');
    }
    return {
      title: t('home.transport'),
      html: banner(t('move.title'), t('move.text'), ['truck', 900, 680], t('alt.truck')) +
        '<div class="page up"><div class="wrap"><div class="filters move"><div class="tabs" role="tablist" aria-label="' + t('home.transport') + '">' + tab('vehicles', 'truck', t('move.vehicles')) + tab('stores', 'store', t('move.stores')) + '</div>' +
        '<div class="field"><label for="m-place">' + t('field.place') + '</label><select id="m-place" data-in="district">' + FE.options(Data.DISTRICTS, FE.state.listing.district || FE.DEMO.district, place) + '</select></div>' +
        FE.field('m-qty', t('sell.qtyLabel'), qtyControl('m-qty'), isNaN(FE.quantity()) ? t('sell.qtyError') : '') +
        (vehicles ? num('m-trip', 'trip', t('move.trip'), 1, 500) : num('m-days', 'days', t('move.days'), 1, 180)) + '</div>' +
        '<div id="moveList" role="tabpanel" aria-labelledby="tab-' + m.tab + '">' + Pages.moveList() + '</div><p class="note">' + icon('info') + '<span>' + t('move.note') + '</span></p></div></div>'
    };
  };

  /* ---------- How It Works / About ---------- */
  Pages.how = function () {
    var far = demoPair().far;
    function list(keys, tag) { tag = tag || 'ul'; return '<' + tag + '>' + keys.map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</' + tag + '>'; }
    function cost(key, amount) { return '<div class="' + key + '"><dt><i class="key"></i>' + t('calc.' + key) + '</dt><dd><strong>' + rupees(amount) + '</strong><span>' + t('how.' + key) + '</span></dd></div>'; }
    return {
      title: t('nav.how'),
      html: banner(t('how.title'), t('about.intro'), ['group', 1200, 700], t('alt.group')) +
        '<section class="problem"><div class="wrap split">' + '<div><h2>' + t('about.problemTitle') + '</h2><p class="lead">' + t('about.problem') + '</p><p class="lesson">' + t('results.lesson') + '</p></div>' + FE.img('porters', 900, 680, t('alt.porters'), 'photo') + '</div></section>' +
        '<section class="how tint"><div class="wrap"><h2>' + t('steps.title') + '</h2>' + steps() + '</div></section>' +
        '<section class="rules"><div class="wrap cols"><div><h2>' + t('how.rules') + '</h2>' + list(['about.how1', 'about.how2', 'about.how3', 'about.how4'], 'ol') + '<p class="note">' + icon('info') + '<span>' + t('about.howRule') + '</span></p></div>' +
        '<div class="panel"><h2>' + t('how.costs') + '</h2><p>' + t('how.costsText') + ' ' + FE.sample() + '</p>' + FE.moneyBar(far, far.cropValue) + '<dl class="cost-about">' +
        cost('transport', far.transport) + cost('commission', far.commission) + cost('loading', far.loading) + '</dl></div></div></section>' +
        '<section class="benefit"><div class="wrap"><h2>' + t('about.benefitTitle') + '</h2><div class="cols"><div><h3>' + t('how.farmers') + '</h3>' + list(['about.benefit1', 'about.benefit2', 'about.benefit4']) + '</div>' +
        '<div><h3>' + t('how.fpo') + '</h3>' + list(['how.fpo1', 'how.fpo2', 'how.fpo3']) + '</div></div></div></section>' +
        '<section class="buyer-how"><div class="wrap"><h2>' + t('how.offers') + '</h2><div class="cols"><div><h3>' + t('how.buyers') + '</h3>' + list(['how.buyer1', 'how.buyer2', 'how.buyer3']) + '</div>' +
        '<div><h3>' + t('how.farmers') + '</h3>' + list(['how.offer1', 'how.offer2', 'how.offer3']) + '</div></div></div></section>' +
        '<section class="status-now tint" id="status" tabindex="-1"><div class="wrap"><h2>' + t('how.status') + '</h2><div class="cols"><div><h3>' + t('about.todayTitle') + '</h3>' + list(['about.today1', 'about.today2', 'about.today3', 'about.today4']) + '</div>' +
        '<div><h3>' + t('about.plannedTitle') + '</h3>' + list(['about.planned1', 'about.planned2', 'about.planned3', 'about.planned5', 'about.planned4']) + '</div></div>' + resetBox() + '</div></section>' + finalCall()
    };
  };

  function resetBox() {
    var step = FE.ui.reset;
    return '<div class="reset" id="reset" tabindex="-1"><h3>' + t('reset.title') + '</h3><p>' + t('reset.text') + '</p>' + (step === 'ask'
      ? '<div class="sure" role="alert"><p>' + t('reset.sure') + '</p><div class="btns"><button type="button" class="btn danger small" data-do="resetYes">' + t('reset.yes') + '</button>' +
        '<button type="button" class="btn line small" data-do="resetNo">' + t('reset.no') + '</button></div></div>'
      : '<button type="button" class="btn line small" data-do="resetAsk">' + t('reset.button') + '</button>' +
        (step === 'done' ? '<p class="flash" role="status">' + icon('check') + '<span>' + t('reset.done') + '</span></p>' : '')) + '</div>';
  }

  /* ---------- Header and footer ---------- */
  var NAV = [['home', 'nav.home'], ['sell', 'nav.sell'], ['prices', 'nav.prices'], ['offers', 'nav.offers'], ['transport', 'nav.transport'], ['how', 'nav.how'], ['orders', 'nav.orders']];
  var BUYER_NAV = [['needs', 'nav.needs'], ['post', 'need.post'], ['prices', 'nav.prices'], ['how', 'nav.how']];
  var PARENT = { results: 'sell', confirm: 'sell', order: 'orders', offer: 'offers', accept: 'offers', edit: 'needs' };
  function nav() { return buying() ? BUYER_NAV : NAV; }
  function modeSwitch() {
    return '<div class="mode" role="group" aria-label="' + t('mode.label') + '"><span aria-hidden="true">' + t('mode.label') + '</span><div>' + ['farmer', 'buyer'].map(function (m) {
      return '<button type="button" data-do="mode" data-mode="' + m + '" aria-pressed="' + (FE.state.mode === m) + '">' + icon(m === 'farmer' ? 'leaf' : 'sell') + t('mode.' + m) + '</button>';
    }).join('') + '</div></div>';
  }
  function accountBox() {
    if (!root.FECloud) return '';
    var u = root.FECloud.getUser();
    if (!u) {
      return '<div class="account"><button type="button" class="acct-btn" data-do="signIn">' + FE.esc(FE.cloudText('signIn')) + '</button></div>';
    }
    var rawName = u.displayName || (u.email ? u.email.split('@')[0] : 'Account');
    var short = rawName.split(' ')[0].slice(0, 18);
    return '<div class="account signed-in"><span class="acct-name">' + FE.esc(short) + '</span>' +
      '<button type="button" class="acct-btn out" data-do="signOut">' + FE.esc(FE.cloudText('signOut')) + '</button></div>';
  }
  function logo() { return '<a class="logo" href="#/' + nav()[0][0] + '">' + icon('leaf') + '<span>Farm<b>Eazy</b></span></a>'; }

  Pages.header = function (page) {
    var here = PARENT[page] || page;
    var cta = buying() ? ['post', t('need.post')] : ['sell', t('home.sell')];
    var links = nav().map(function (n) {
      return '<li><a href="#/' + n[0] + '"' + (n[0] === here ? ' aria-current="page"' : '') + '>' + t(n[1]) + '</a></li>';
    }).join('');
    return '<div class="mode-bar"><div class="wrap">' + modeSwitch() + accountBox() + '</div></div><div class="top-row">' + logo() + '<nav class="menu" id="menu" aria-label="' + t('nav.main') + '"><ul>' + links + '</ul>' + modeSwitch() + FE.link(cta[0], 'main menu-cta', cta[1]) + '</nav>' +
      '<label class="lang">' + icon('globe') + '<span class="sr">' + t('common.language') + '</span><select id="lang" data-in="lang">' + I18n.LANGS.map(function (l) {
        return '<option value="' + l + '" lang="' + l + '"' + (l === FE.state.lang ? ' selected' : '') + '>' + I18n.LANG_NAMES[l] + '</option>';
      }).join('') + '</select></label>' + FE.link(cta[0], 'main small top-cta', cta[1]) +
      '<button type="button" class="burger" id="burger" data-do="menu" aria-expanded="false" aria-controls="menu">' + icon('menu') + icon('close') + '<span class="sr">' + t('nav.menu') + '</span></button></div>';
  };

  Pages.footer = function () {
    function li(to, text) { return '<li><a href="#/' + to + '">' + text + '</a></li>'; }
    return '<div class="wrap"><div class="foot-cols"><div class="foot-brand">' + logo() + '<p>' + t('foot.tagline') + '</p></div>' +
      '<div><h2>' + t('foot.links') + '</h2><ul>' + nav().map(function (n) { return li(n[0], t(n[1])); }).join('') + '</ul></div>' +
      '<div><h2>' + t('foot.crops') + '</h2><ul class="two">' + Data.CROPS.map(function (c) { return li((buying() ? 'post/' : 'sell/') + c.id, cropName(c.id)); }).join('') + '</ul></div>' +
      '<div><h2>' + t('foot.project') + '</h2><ul>' + li('how', t('foot.about')) + li('how/status', t('foot.demo')) + li('how/reset', t('reset.button')) + '<li><a href="CREDITS.md" target="_blank" rel="noopener">' + t('foot.credits') + '</a></li></ul></div></div>' +
      '<div class="foot-end"><p>' + FE.sample() + ' ' + t('foot.sample') + '</p><p><strong>' + t('foot.team') + '</strong></p></div></div>';
  };

  // Shared with needs-pages.js
  Pages.parts = { h1: h1, banner: banner, error: error, qtyControl: qtyControl, dealFacts: dealFacts, back: back };
  root.Pages = Pages;
})(this);
