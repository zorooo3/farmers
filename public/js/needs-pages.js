/* Pages for buyer needs: Buyer Offers for farmers, Post a need and My Needs for buyers. Rules are in needs.js. */
(function (root) {
  'use strict';

  var t = FE.t, icon = Icons.icon, rupees = FE.rupees, quintals = FE.quintals;
  var cropName = FE.cropName, place = FE.place, row = FE.row;
  var ui = FE.ui, state = FE.state, part = Pages.parts;

  /* ---------- Pieces used by both sides ---------- */
  function minQuality(q) { return t('need.min.' + q); }
  /* Text typed by a buyer is always escaped, so it can only ever show as plain text */
  function typed(text) { return '<span class="typed">' + FE.esc(text) + '</span>'; }
  function source(need) {
    if (need.sample) return FE.sample();
    if (need.cloud) return '<span class="sample live">' + FE.esc(FE.cloudText('live')) + '</span>';
    return '<span class="sample own">' + t('need.onDevice') + '</span>';
  }
  function visibleOffers() { return FE.openNeeds().filter(function (n) { return !FE.isSkipped(n.id); }); }
  function needFacts(n, first) {
    return '<dl class="facts">' + first + row(t('field.price'), FE.perQuintal(n.price)) + row(t('need.quality'), minQuality(n.quality)) +
      row(t('need.date'), FE.day(n.date)) + row(t('calc.transport'), t('need.by.' + n.transport)) + '</dl>';
  }
  function openNeed(id) {
    var n = FE.findNeed(id);
    return n && FE.needStatus(n) === 'open' ? n : null;
  }

  /* ---------- Farmer: Buyer Offers ---------- */
  function offerCard(n, short) {
    var why = FE.offerBlock(n);
    var reason = why === 'far' ? t('offers.far') : why === 'quality' ? t('offers.errQuality', { quality: minQuality(n.quality) }) : why === 'loss' ? t('offers.loss') : '';
    var buyer = '<span class="sr"> ' + cropName(n.crop) + ', ' + FE.esc(FE.needBuyer(n)) + '</span>';
    return '<li class="offer">' + FE.cropImg(n.crop) + '<div class="offer-main"><p class="who">' + typed(FE.needBuyer(n)) + ' ' + source(n) + '</p>' +
      '<h3>' + t('offers.wants', { crop: cropName(n.crop) }) + '</h3><p class="rate"><strong>' + rupees(n.price) + '</strong> ' + t('unit.perQuintal', { amt: '' }).trim() + '</p>' +
      '<dl class="facts">' + row(t('offers.left'), quintals(FE.left(n))) + row(t('need.quality'), minQuality(n.quality)) +
      row(t('field.distance'), place(n.district) + ', ' + t('unit.km', { n: FE.number(Data.distance(FE.farmerPlace(), n.district)) })) +
      row(t('need.date'), FE.day(n.date)) + row(t('calc.transport'), t('offers.pays.' + n.transport)) + '</dl></div>' +
      (reason ? '<p class="cannot">' + icon('warning') + '<span>' + reason + '</span></p>' : '') +
      '<div class="two-btns">' + (why === 'far' ? '' : '<a class="btn line small" href="#/offer/' + n.id + '">' + t('offers.see') + buyer + '</a>') +
      (short ? '' : '<button type="button" class="btn line small" data-do="skip" data-need="' + n.id + '">' + t('offers.no') + buyer + '</button>') + '</div></li>';
  }

  Pages.homeOffers = function () {
    var all = visibleOffers(), can = all.filter(function (n) { return !FE.offerBlock(n); });
    if (!can.length) return '';
    return '<section class="home-offers"><div class="wrap"><div class="head"><h2>' + t('nav.offers') + '</h2><p>' + t('offers.homeText') + '</p></div>' +
      '<ul class="offers">' + can.slice(0, 3).map(function (n) { return offerCard(n, true); }).join('') + '</ul>' +
      '<div class="offers-end">' + FE.link('offers', 'line', t(all.length === 1 ? 'offers.seeOne' : 'offers.seeAll', { n: all.length })) +
      '<p>' + t('offers.distanceFrom', { place: place(FE.farmerPlace()) }) + '</p></div></div></section>';
  };

  Pages.offerList = function () {
    var f = ui.offers;
    var open = FE.openNeeds().filter(function (n) { return (!f.crop || n.crop === f.crop) && (!f.place || n.district === f.place); });
    var show = open.filter(function (n) { return !FE.isSkipped(n.id); });
    var skipped = open.filter(function (n) { return FE.isSkipped(n.id); });
    return (show.length
      ? '<p class="count">' + t(show.length === 1 ? 'offers.countOne' : 'offers.countAll', { n: show.length }) + '</p>' +
        '<ul class="offers">' + show.map(function (n) { return offerCard(n); }).join('') + '</ul>'
      : '<div class="nothing">' + icon('search') + '<p>' + t('offers.none') + '</p>' +
        (f.crop || f.place ? '<button type="button" class="btn line" data-do="clearOffers">' + t('prices.clear') + '</button>' : '') + '</div>') +
      (skipped.length ? '<section class="skipped"><h2>' + t('offers.skipped') + '</h2><ul>' + skipped.map(function (n) {
        return '<li><div>' + typed(FE.needBuyer(n)) + '<small>' + cropName(n.crop) + ', ' + FE.perQuintal(n.price) + '</small></div>' +
          '<button type="button" class="btn line small" data-do="unskip" data-need="' + n.id + '">' + t('offers.back') + '<span class="sr"> ' + FE.esc(FE.needBuyer(n)) + '</span></button></li>';
      }).join('') + '</ul></section>' : '');
  };

  Pages.offers = function () {
    var f = ui.offers;
    return {
      title: t('nav.offers'),
      html: part.banner(t('nav.offers'), t('offers.text'), ['group', 1200, 700], t('alt.group')) +
        '<div class="page up"><div class="wrap"><div class="filters three" role="search">' +
        '<div class="field"><label for="o-crop">' + t('field.crop') + '</label><select id="o-crop" data-in="offerCrop">' + FE.options(Data.CROPS, f.crop, cropName, t('prices.allCrops')) + '</select></div>' +
        '<div class="field"><label for="o-buyer">' + t('need.buyerPlace') + '</label><select id="o-buyer" data-in="offerPlace">' + FE.options(Data.DISTRICTS, f.place, place, t('prices.allDistricts')) + '</select></div>' +
        '<div class="field"><label for="o-here">' + t('offers.here') + '</label><select id="o-here" data-in="district">' + FE.options(Data.DISTRICTS, FE.farmerPlace(), place) + '</select></div></div>' +
        FE.storageNotice() + '<div id="offerList" aria-live="polite">' + Pages.offerList() + '</div></div></div>'
    };
  };

  /* Link on the results page. Counts only offers this farmer can accept. Buyer offers stay out of the ranking on purpose. */
  Pages.offersFor = function (crop) {
    var n = visibleOffers().filter(function (x) { return x.crop === crop && !FE.offerBlock(x); }).length;
    return n ? '<p class="offer-link"><a href="#/offers/' + crop + '">' + icon('people') + '<span>' +
      t(n === 1 ? 'offers.forCropOne' : 'offers.forCrop', { n: n, crop: cropName(crop).toLowerCase() }) + '</span>' + icon('next') + '</a></p>' : '';
  };

  /* What the farmer is entering. Starts from what they already said on Sell Crop. */
  function offerDraft(n) {
    if (!ui.offer || ui.offer.id !== n.id) {
      var farm = FE.startFarm(n);
      ui.offer = { id: n.id, qtyText: String(farm.quantity), quality: farm.quality, district: farm.district };
    }
    return ui.offer;
  }
  /* Returns { farm, errors, money }. money is null until every answer can be used. */
  Pages.offerState = function (n) {
    var d = offerDraft(n), most = FE.left(n), least = Needs.smallest(most);
    var farm = { quantity: Needs.number(d.qtyText, least, most), quality: d.quality, district: d.district };
    var errors = {};
    if (isNaN(farm.quantity)) errors.qty = ['offers.errQty', { min: FE.number(least), max: FE.number(most) }];
    if (!d.quality) errors.quality = ['form.errQuality'];
    else if (!Needs.qualityOk(n, d.quality)) errors.quality = ['offers.errQuality', { quality: minQuality(n.quality) }];
    if (!d.district) errors.place = ['form.errPlace'];
    else if (Needs.tooFar(n, d.district)) errors.place = ['offers.far'];
    return { farm: farm, errors: errors, money: Object.keys(errors).length ? null : Needs.money(n, farm) };
  };
  function payBox(s, n) {
    var m = s.money;
    return '<p>' + t('results.money') + ' ' + FE.sample() + '</p><strong>' + rupees(m.netMoney) + '</strong>' +
      (m.isLoss ? '<p class="loss">' + icon('warning') + '<span>' + t('offers.loss') + '</span></p>' : '') +
      FE.moneyBar(m, FE.barMax(m)) + FE.costList(m, s.farm) + '<p class="note">' + icon('truck') + '<span>' + t('offers.pays.' + n.transport) + '</span></p>';
  }
  Pages.offerMoney = function (n) {
    var s = Pages.offerState(n);
    if (s.farm.district && s.errors.place) return '<h2>' + t('results.money') + '</h2><p class="cannot">' + icon('warning') + '<span>' + t('offers.far') + '</span></p>';
    return s.money ? payBox(s, n) : '<h2>' + t('results.money') + '</h2><p class="pending">' + t('offers.pending') + '</p>';
  };

  Pages.offer = function (id) {
    var n = openNeed(id);
    if (!n) return { redirect: 'offers' };
    var d = offerDraft(n), s = Pages.offerState(n), title = t('offers.wants', { crop: cropName(n.crop) });
    if (d.quality && s.errors.quality) ui.errors.quality = s.errors.quality; // too low for this buyer: say it at once
    if (d.district && s.errors.place) ui.errors.place = s.errors.place; // too far: the same
    var error = part.error;
    return {
      title: title,
      speak: [FE.needBuyer(n), title, t('offers.left'), quintals(FE.left(n)), FE.perQuintal(n.price), minQuality(n.quality), t('offers.pays.' + n.transport)].join('. '),
      html: '<div class="page tint"><div class="wrap">' + part.back('offers', t('nav.offers')) + '<div class="page-head">' + part.h1(title) + FE.listenBtn() + '</div>' +
        '<div class="with-side"><div class="panel deal">' + FE.cropImg(n.crop, 'wide', true) + '<h2>' + typed(FE.needBuyer(n)) + ' ' + source(n) + '</h2>' +
        needFacts(n, row(t('offers.left'), quintals(FE.left(n))) + row(t('need.buyerPlace'), place(n.district))) +
        '<div class="supply"><h2>' + t('offers.yours') + '</h2><p class="help">' + t('offers.part') + '</p>' +
        FE.field('o-qty', t('sell.qtyLabel'), part.qtyControl('o-qty', 'offerQty', d.qtyText), error('qty')) +
        FE.field('o-quality', t('field.quality'), '<select id="o-quality" data-in="offerField" data-key="quality">' +
          FE.options(Data.QUALITIES.map(function (q) { return { id: q }; }), d.quality, function (q) { return t('quality.' + q); }, t('need.selectQuality')) + '</select>', error('quality')) +
        FE.field('o-place', t('field.place'), '<select id="o-place" data-in="offerField" data-key="district">' + FE.options(Data.DISTRICTS, d.district, place, t('form.selectPlace')) + '</select>', error('place')) + '</div></div>' +
        '<aside class="side panel paybox"><div id="offerMoney" aria-live="polite">' + Pages.offerMoney(n) + '</div>' +
        '<div class="two-btns"><button type="button" class="btn line" data-do="takeOffer" data-need="' + n.id + '">' + t('offers.yes') + '</button>' +
        '<button type="button" class="btn line" data-do="skip" data-need="' + n.id + '">' + t('offers.no') + '</button></div></aside></div></div></div>'
    };
  };

  /* The order a farmer gets. It copies everything, so editing the need later changes nothing here. */
  Pages.offerDeal = function (n) {
    var s = Pages.offerState(n), m = s.money, f = s.farm;
    var deal = { crop: n.crop, quantity: f.quantity, quality: f.quality, district: f.district, needId: n.id, buyerDistrict: n.district, transport: n.transport,
      price: n.price, distanceKm: m.distanceKm, netMoney: m.netMoney, low: m.netMoney, high: m.netMoney }; // the buyer fixed the price, so there is no range
    if (!n.sample) deal.business = n.business;
    return deal;
  };

  Pages.accept = function (id) {
    var n = openNeed(id);
    if (!n) return { redirect: 'offers' };
    var s = Pages.offerState(n);
    if (!s.money || s.money.isLoss) return { redirect: 'offer/' + id };
    return {
      title: t('confirm.title'),
      speak: [t('confirm.title'), cropName(n.crop), quintals(s.farm.quantity), FE.needBuyer(n), t('results.money'), rupees(s.money.netMoney)].join('. '),
      html: '<div class="page tint"><div class="wrap">' + part.back('offer/' + id, t('offers.change')) + '<div class="page-head">' + part.h1(t('confirm.title')) + FE.listenBtn() + '</div>' +
        '<div class="with-side"><div class="panel deal">' + FE.cropImg(n.crop, 'wide', true) + '<h2>' + cropName(n.crop) + ', ' + quintals(s.farm.quantity) + '</h2>' + part.dealFacts(Pages.offerDeal(n)) + '</div>' +
        '<aside class="side panel paybox">' + payBox(s, n) + FE.storageNotice() +
        '<button type="button" class="btn main wide" data-do="acceptOffer" data-need="' + id + '">' + t('confirm.button') + '</button>' +
        '<p class="note">' + icon('info') + '<span>' + t('confirm.note') + '</span></p></aside></div></div></div>'
    };
  };

  /* ---------- Buyer: post or edit a need ---------- */
  function emptyNeed() {
    var last = FE.myNeeds()[0] || {};
    return { id: null, business: last.business || '', crop: '', qtyText: '10', quality: '', price: '', district: last.district || '', date: '', transport: '' };
  }
  Pages.startNeed = function (crop, district) {
    if (!ui.need || ui.need.id) ui.need = emptyNeed();
    if (crop) ui.need.crop = crop;
    if (district) ui.need.district = district;
  };

  function needForm(title, text, submit, already) {
    var d = ui.need, error = part.error;
    function help(words) { return '<p class="help">' + words + '</p>'; }
    function input(field, attrs) {
      return '<input id="need-' + field + '" data-in="need" data-key="' + field + '" ' + attrs + ' autocomplete="off" value="' + FE.esc(d[field]) +
        '" aria-invalid="' + !!ui.errors[field] + '" aria-describedby="need-' + field + '-error">';
    }
    function select(field, options, off) {
      return '<select id="need-' + field + '" data-in="need" data-key="' + field + '"' + (off ? ' disabled' : '') + '>' + options + '</select>';
    }
    function choice(field, label, values, key) {
      var e = error(field);
      return '<div class="field full" id="need-' + field + '"><p class="label" id="need-' + field + '-label">' + label + '</p>' +
        '<div class="pick-quality' + (values.length === 2 ? ' two' : '') + '" role="group" aria-labelledby="need-' + field + '-label">' + values.map(function (v) {
          return '<button type="button" data-do="needPick" data-field="' + field + '" data-value="' + v + '" aria-pressed="' + (d[field] === v) + '">' +
            '<strong>' + t(key + v) + '</strong><span>' + t(key + v + 'Help') + '</span>' + icon('check', 'tick') + '</button>';
        }).join('') + '</div><p class="error" id="need-' + field + '-error" role="alert">' + (e ? icon('warning') + '<span>' + e + '</span>' : '') + '</p></div>';
    }
    return {
      title: title,
      html: '<div class="page tint"><div class="wrap narrow">' + part.back('needs', t('nav.needs')) + '<div class="page-head"><div>' + part.h1(title) + '<p>' + text + '</p></div></div>' + FE.storageNotice() +
        '<form class="panel need-form" data-form="need" novalidate>' +
        FE.field('need-business', t('need.business'), input('business', 'type="text" maxlength="60"') + help(t('need.businessHelp')), error('business')) +
        FE.field('need-district', t('need.district'), select('district', FE.options(Data.DISTRICTS, d.district, place, t('form.selectPlace'))), error('district')) +
        FE.field('need-crop', t('field.crop'), select('crop', FE.options(Data.CROPS, d.crop, cropName, t('need.selectCrop')), already) + (already ? help(t('need.cropLocked')) : ''), error('crop')) +
        FE.field('need-qty', t('sell.qtyLabel'), part.qtyControl('need-qty', 'needQty', d.qtyText) + (already ? help(t('need.already', { qty: quintals(already) })) : ''), error('qty')) +
        choice('quality', t('need.quality'), Data.QUALITIES, 'need.min.') +
        FE.field('need-price', t('need.price'), input('price', 'type="text" inputmode="numeric" maxlength="9"') + help(t('need.priceHelp')), error('price')) +
        FE.field('need-date', t('need.date'), input('date', 'type="date" min="' + Needs.day() + '" max="9999-12-31"'), error('date')) +
        choice('transport', t('need.transport'), ['pickup', 'deliver'], 'need.by.') +
        '<div class="full"><button type="submit" class="btn main wide">' + submit + '</button><p class="note">' + icon('info') + '<span>' + t('need.note') + '</span></p></div></form></div></div>'
    };
  }

  Pages.post = function () {
    Pages.startNeed();
    return needForm(t('need.post'), t('need.postText'), t('need.submit'), 0);
  };
  Pages.edit = function (id) {
    var n = Data.byId(FE.myNeeds(), id);
    if (!n || FE.needStatus(n) !== 'open') return { redirect: 'needs' };
    if (!ui.need || ui.need.id !== id) {
      ui.need = { id: id, business: n.business, crop: n.crop, qtyText: String(n.quantity), quality: n.quality, price: String(n.price), district: n.district, date: n.date, transport: n.transport };
    }
    return needForm(t('need.editTitle'), t('need.editText'), t('need.save'), Needs.filled(n, FE.buyerOrders()));
  };

  /* ---------- Buyer: My Needs ---------- */
  var STATUS_ICON = { open: 'clock', filled: 'check', closed: 'close', expired: 'warning' };

  function needCard(n) {
    var bOrders = FE.buyerOrders();
    var orders = Needs.taken(n, bOrders), done = Needs.filled(n, bOrders), status = FE.needStatus(n);
    var takes = orders.map(function (o) {
      return '<li><p><strong>' + t('need.farmerFrom', { place: place(o.district) }) + '</strong><b>' + quintals(o.quantity) + '</b></p>' +
        '<p><span>' + t('field.quality') + ': ' + t('quality.' + o.quality) + '</span><span>' + FE.perQuintal(o.price) + '</span></p>' +
        '<p><span>' + t('orders.number', { n: o.number }) + ', ' + FE.date(o.time) + '</span><span>' + t('step.' + FE.ORDER_STEPS[o.step]) + '</span></p></li>';
    }).join('');
    var acts = status !== 'open' ? '' : ui.closing === n.id
      ? '<div class="sure" role="alert"><p>' + t('need.closeSure') + '</p><div class="btns"><button type="button" class="btn danger small" data-do="closeYes" data-need="' + n.id + '">' + t('need.closeYes') + '</button>' +
        '<button type="button" class="btn line small" data-do="closeNo" data-need="' + n.id + '">' + t('need.closeNo') + '</button></div></div>'
      : '<div class="btns"><a class="btn line small" href="#/edit/' + n.id + '">' + icon('edit') + t('results.edit') + '</a>' +
        '<button type="button" class="btn line small" data-do="closeAsk" data-need="' + n.id + '">' + icon('close') + t('need.close') + '</button></div>';
    return '<li class="panel need" id="need-' + n.id + '"><div class="need-top">' + FE.cropImg(n.crop, '', true) +
      '<div><h2>' + cropName(n.crop) + ', ' + quintals(n.quantity) + '</h2><p>' + typed(n.business) + ' ' + source(n) + '</p></div>' +
      '<span class="status ' + status + '">' + icon(STATUS_ICON[status]) + t('need.status.' + status) + '</span></div>' +
      '<div class="groupbar"><div class="track" aria-hidden="true"><i style="width:' + Math.min(100, done / n.quantity * 100).toFixed(1) + '%"></i></div>' +
      '<p><span><b>' + t('need.filled') + '</b> ' + quintals(done) + '</span><span><b>' + t('need.remaining') + '</b> ' + quintals(FE.left(n)) + '</span></p></div>' +
      '<div class="need-cols">' + needFacts(n, row(t('need.district'), place(n.district))) + '<div><h3>' + t('need.takes') + '</h3>' +
      (takes ? '<ul class="takes">' + takes + '</ul>' : '<p class="pending">' + t('need.noTakes') + '</p>') + '</div></div>' + acts + '</li>';
  }

  Pages.needs = function () {
    var list = FE.myNeeds();
    return {
      title: t('nav.needs'),
      html: '<div class="page tint"><div class="wrap"><div class="page-head"><div>' + part.h1(t('nav.needs')) + '<p>' + t('need.listText') + '</p></div>' + (list.length ? FE.link('post', 'main', t('need.post')) : '') + '</div>' +
        FE.storageNotice() + (ui.flash ? '<p class="flash" role="status">' + icon('check') + '<span>' + t(ui.flash) + '</span></p>' : '') +
        (list.length ? '<ul class="needs">' + list.map(needCard).join('') + '</ul>'
          : '<div class="empty">' + FE.img('mandi', 1200, 700, t('alt.mandi'), '', true) + '<div><h2>' + t('need.empty') + '</h2><p>' + t('need.emptyHelp') + '</p>' +
            FE.link('post', 'main', t('need.post')) + FE.link('prices', 'line', t('hero.prices')) + '</div></div>') + '</div></div>'
    };
  };
})(this);
