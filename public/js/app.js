/* FarmEazy: moving between pages, taps, typing, language, menu and the Listen button. */
(function () {
  'use strict';

  var t = FE.t, icon = Icons.icon, state = FE.state, ui = FE.ui;
  var main = document.getElementById('main');
  var top = document.getElementById('top');
  var foot = document.getElementById('foot');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var trail = [];        // pages visited, so Back matches the phone's back button
  var speakText = '';
  var drawnFoot = null;

  function $(id) { return document.getElementById(id); }
  function route() { return location.hash.replace(/^#\/?/, '') || 'home'; }
  function go(to) {
    if (route() === to) render(false); else location.hash = '#/' + to;
  }
  function swap(to) { location.replace('#/' + to); }

  /* ---------- Drawing a page ---------- */
  function applyLink(parts) {
    // #/sell/onion/kolar opens the form with those already chosen
    // #/post/onion does the same for a buyer, and #/offers/onion shows only offers for onion
    var page = parts[0];
    if (['sell', 'post', 'offers'].indexOf(page) === -1 || !parts[1]) return;
    var crop = Data.byId(Data.CROPS, parts[1]) && parts[1], district = Data.byId(Data.DISTRICTS, parts[2]) && parts[2];
    if (page === 'offers') ui.offers = { crop: crop || '', place: '' };
    else if (page === 'post') Pages.startNeed(crop, district);
    else {
      if (crop) state.listing.crop = crop;
      if (district) state.listing.district = district;
      FE.save();
    }
    history.replaceState(null, '', '#/' + page);
    trail[trail.length - 1] = page;
  }

  var FARMER_PAGES = ['home', 'sell', 'results', 'confirm', 'orders', 'order', 'transport', 'offers', 'offer', 'accept'];
  var BUYER_PAGES = ['needs', 'post', 'edit'];
  var SHARED_PAGES = ['prices', 'how'];

  function homePage() { return state.mode === 'buyer' ? 'needs' : 'home'; }
  function canOpen(page) {
    return SHARED_PAGES.indexOf(page) !== -1 || (state.mode === 'buyer' ? BUYER_PAGES : FARMER_PAGES).indexOf(page) !== -1;
  }

  function render(samePage) {
    var parts = route().split('/');
    var known = canOpen(parts[0]);
    if (!samePage && known) applyLink(parts);
    var view = known ? Pages[parts[0]](parts[1]) : { redirect: parts[0] === 'about' ? 'how' : homePage() };
    if (view.redirect) { swap(view.redirect); return; }

    var open = {};
    if (samePage) [].forEach.call(main.querySelectorAll('details[id]'), function (d) { open[d.id] = d.open; });
    stopSpeech();
    document.documentElement.lang = state.lang;
    document.title = view.title ? view.title + ' | FarmEazy' : 'FarmEazy';
    main.innerHTML = view.html;
    main.className = 'p-' + parts[0];
    Object.keys(open).forEach(function (id) { if ($(id)) $(id).open = open[id]; });

    top.innerHTML = Pages.header(parts[0]);
    top.classList.remove('open');
    if (drawnFoot !== state.lang + state.mode) { foot.innerHTML = Pages.footer(); drawnFoot = state.lang + state.mode; }
    $('skip').textContent = t('common.skip');
    fitHeader();
    speakText = view.speak || '';
    updateListen();

    if (samePage) return;
    window.scrollTo(0, 0);
    countUp();
    if (parts[0] === 'how' && (parts[1] === 'status' || parts[1] === 'reset')) $(parts[1]).scrollIntoView();
  }

  /*
   * When the full menu does not fit, whatever the language, first leave out the orange button, then use the mobile menu.
   * To measure, the full menu has to be laid out for a moment. "still" switches off the menu's fade during that,
   * otherwise every page change would show the mobile menu fading out.
   */
  function fitHeader() {
    var rowEl = top.querySelector('.top-row');
    function tooWide() { return rowEl.scrollWidth > rowEl.clientWidth + 1; }
    top.classList.add('still');
    top.classList.remove('compact', 'tight');
    if (window.innerWidth < 900) top.classList.add('compact');
    else if (tooWide()) {
      top.classList.add('tight');
      if (tooWide()) top.classList.replace('tight', 'compact');
    }
    void window.getComputedStyle($('menu')).opacity; // settle the final look before fading is allowed again
    top.classList.remove('still');
  }
  window.addEventListener('resize', fitHeader);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitHeader);

  function countUp() {
    var el = main.querySelector('[data-count]');
    if (!el || calm.matches || document.hidden) return;
    var to = Number(el.dataset.count), start = null, final = el.textContent;
    function frame(now) {
      if (!el.isConnected) return;
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / 650);
      el.textContent = p === 1 ? final : FE.rupees(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener('hashchange', function () {
    if (location.hash === '#main') { // skip link
      history.replaceState(null, '', '#/' + (trail[trail.length - 1] || 'home'));
      main.focus();
      return;
    }
    var here = route();
    if (trail.length > 1 && trail[trail.length - 2] === here) trail.pop();
    else if (trail[trail.length - 1] !== here) trail.push(here);
    ui.errors = {};
    ui.openCosts = {};
    ui.closing = ui.reset = null;
    if (here !== 'needs') ui.flash = null;
    if (ui.need && ui.need.id && here !== 'edit/' + ui.need.id) ui.need = null; // an edit that was left unfinished
    render(false);
    var h = main.querySelector('h1');
    if (h && here.indexOf('how/') !== 0) h.focus({ preventScroll: true });
  });

  /* ---------- Menu ---------- */
  function closeMenu() {
    top.classList.remove('open');
    if ($('burger')) $('burger').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && top.classList.contains('open')) { closeMenu(); $('burger').focus(); }
    if (e.target.getAttribute && e.target.getAttribute('role') === 'tab' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      showTab(ui.move.tab === 'vehicles' ? 'stores' : 'vehicles');
    }
  });
  document.addEventListener('click', function (e) {
    if (top.classList.contains('open') && (!top.contains(e.target) || e.target.closest('.menu a'))) closeMenu();
  });

  /* ---------- Listen ---------- */
  var speech = window.speechSynthesis;
  var speaking = null;

  function voice() {
    if (!speech) return null;
    var found = speech.getVoices().filter(function (v) { return v.lang.toLowerCase().slice(0, 2) === state.lang; });
    return found.filter(function (v) { return /[-_]in/i.test(v.lang); })[0] || found[0] || null;
  }
  function updateListen() {
    var b = main.querySelector('.listen');
    if (!b) return;
    b.hidden = !speakText || !voice();
    b.innerHTML = icon(speaking ? 'stop' : 'speaker') + '<span>' + t(speaking ? 'common.stop' : 'common.listen') + '</span>';
  }
  function stopSpeech() {
    speaking = null;
    if (speech) speech.cancel();
  }
  function listen() {
    if (speaking) { stopSpeech(); updateListen(); return; }
    var v = voice();
    if (!v) return;
    var u = new SpeechSynthesisUtterance(speakText.replace(/₹([\d,]+)/g, function (m, n) { return t('unit.rupees', { n: n.replace(/,/g, '') }); }));
    u.voice = v;
    u.lang = v.lang.replace('_', '-');
    u.rate = 0.9;
    u.onend = u.onerror = function () { if (speaking === u) { speaking = null; updateListen(); } };
    speaking = u;
    speech.cancel();
    speech.speak(u);
    updateListen();
  }
  if (speech && speech.addEventListener) speech.addEventListener('voiceschanged', updateListen);
  window.addEventListener('pagehide', stopSpeech);

  /* ---------- Updating parts of a page while someone types ---------- */
  function showError(id, key, values) {
    var box = $(id + '-error'), input = $(id);
    if (box) box.innerHTML = key ? icon('warning') + '<span>' + t(key, values) + '</span>' : '';
    if (input) input.setAttribute('aria-invalid', String(!!key));
  }
  function refresh() {
    if ($('sellSummary')) { $('sellSummary').innerHTML = Pages.sellSummary(); $('sellProgress').innerHTML = Pages.sellProgress(); }
    if ($('moveList')) $('moveList').innerHTML = Pages.moveList();
    if ($('offerList')) $('offerList').innerHTML = Pages.offerList();
  }
  function qtyInput() { return main.querySelector('[data-in="qty"]'); }
  function checkQty(show) {
    var bad = isNaN(FE.quantity());
    if (show || !bad) { ui.errors.qty = bad ? 'sell.qtyError' : null; showError(qtyInput().id, ui.errors.qty); }
    return !bad;
  }
  function jumpTo(id) {
    var part = $(id);
    part.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
    part.querySelector('button, input, select').focus({ preventScroll: true });
  }
  function showTab(name) {
    ui.move.tab = name;
    render(true);
    $('tab-' + name).focus({ preventScroll: true });
  }

  function addOrder(order) {
    order.number = state.orders.reduce(function (m, x) { return Math.max(m, x.number); }, 1000) + 1;
    order.step = 0;
    order.time = Date.now();
    state.orders.unshift(order);
    return order;
  }

  /* ---------- Buyer needs ---------- */
  function focusOn(el) { if (el) el.focus({ preventScroll: true }); }
  function step(text, by, min, max) { // plus and minus buttons, kept between min and max
    var now = Needs.number(text, min, max);
    var next = isNaN(now) ? (Number(text) > max ? max : min) : now + by;
    return String(Math.round(Math.min(max, Math.max(min, next)) * 10) / 10);
  }
  function offerNeed() { return FE.findNeed(ui.offer.id); }
  function checkOffer(field, id) {
    var e = Pages.offerState(offerNeed()).errors[field];
    ui.errors[field] = e;
    showError(id, e && e[0], e && e[1]);
    $('offerMoney').innerHTML = Pages.offerMoney(offerNeed());
  }
  function editedNeed() { return ui.need.id ? Data.byId(FE.myNeeds(), ui.need.id) : null; }
  function checkNeed() {
    var old = editedNeed();
    return Needs.check(ui.need, old ? Needs.filled(old, FE.buyerOrders()) : 0);
  }
  /* While typing, only take an error away or update it. New errors appear after the button is tapped. */
  function recheckNeed(field) {
    if (!ui.errors[field]) return;
    var e = ui.errors[field] = checkNeed().errors[field];
    showError('need-' + field, e && e[0], e && e[1]);
  }
  function setSkipped(id, yes) {
    state.skipped = state.skipped.filter(function (x) { return x !== id; });
    if (yes) state.skipped.push(id);
    FE.save();
  }

  function closeEmailModal() {
    var m = $('email-modal');
    if (m) m.remove();
  }
  function openEmailModal(confirmMode, initialMsg) {
    closeEmailModal();
    var titleKey = confirmMode ? 'emailConfirmTitle' : 'emailTitle';
    var helpKey = confirmMode ? 'emailConfirmHelp' : 'emailHelp';
    var btnKey = confirmMode ? 'emailFinish' : 'emailSend';
    var wrap = document.createElement('div');
    wrap.id = 'email-modal';
    wrap.className = 'auth-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'email-modal-title');
    wrap.innerHTML = '<div class="auth-card panel">' +
      '<h2 id="email-modal-title">' + FE.esc(FE.cloudText(titleKey)) + '</h2>' +
      '<p class="auth-help">' + FE.esc(FE.cloudText(helpKey)) + '</p>' +
      '<form id="email-auth-form" novalidate>' +
      '<div class="field"><label for="auth-email">' + FE.esc(FE.cloudText('emailLabel')) + '</label>' +
      '<input id="auth-email" type="email" autocomplete="email" maxlength="120" required placeholder="you@example.com"></div>' +
      '<p id="auth-msg" class="auth-msg" role="status">' + (initialMsg ? FE.esc(initialMsg) : '') + '</p>' +
      '<div class="auth-btns">' +
      '<button type="submit" class="btn main small" id="auth-submit">' + FE.esc(FE.cloudText(btnKey)) + '</button>' +
      '<button type="button" class="btn line small" id="auth-cancel">' + FE.esc(FE.cloudText('emailCancel')) + '</button>' +
      '</div></form></div>';
    document.body.appendChild(wrap);
    var input = $('auth-email');
    var msg = $('auth-msg');
    var btn = $('auth-submit');
    if (initialMsg) msg.classList.add('err');
    if (input) input.focus();
    wrap.addEventListener('click', function (ev) { if (ev.target === wrap) closeEmailModal(); });
    $('auth-cancel').addEventListener('click', closeEmailModal);
    $('email-auth-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!window.FECloud || btn.disabled) return;
      var email = (input.value || '').trim();
      msg.className = 'auth-msg';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = FE.cloudText('emailInvalid');
        msg.classList.add('err');
        input.focus();
        return;
      }
      btn.disabled = true;
      var op = confirmMode ? window.FECloud.completeEmailLink(email) : window.FECloud.sendEmailLink(email);
      op.then(function () {
        if (confirmMode) {
          closeEmailModal();
        } else {
          msg.textContent = FE.cloudText('emailSent');
          msg.classList.add('ok');
          btn.disabled = false;
        }
      }).catch(function (err) {
        btn.disabled = false;
        var code = (err && err.code) || '';
        if (code === 'auth/operation-not-allowed') msg.textContent = FE.cloudText('emailDisabled');
        else if (code === 'auth/invalid-action-code' || code === 'auth/expired-action-code') msg.textContent = FE.cloudText('emailLinkBad');
        else msg.textContent = FE.cloudText('emailError');
        msg.classList.add('err');
      });
    });
  }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && $('email-modal')) closeEmailModal();
  });

  var actions = {
    signIn: function () {
      if (!window.FECloud) return;
      openEmailModal(window.FECloud.needsEmailConfirm(), '');
    },
    signOut: function (b) {
      if (!window.FECloud || b.disabled) return;
      b.disabled = true;
      window.FECloud.signOut().catch(function () {
        b.disabled = false;
      });
    },
    mode: function (b) {
      if (state.mode === b.dataset.mode) { closeMenu(); return; }
      state.mode = b.dataset.mode;
      ui.errors = {};
      FE.save();
      if (canOpen(route().split('/')[0])) { render(true); focusOn(top.querySelector('.mode-bar [aria-pressed="true"]')); }
      else go(homePage());
    },
    offerQty: function (b) {
      var most = FE.left(offerNeed());
      ui.offer.qtyText = $('o-qty').value = step(ui.offer.qtyText, Number(b.dataset.by), Needs.smallest(most), most);
      checkOffer('qty', 'o-qty');
    },
    skip: function (b) {
      setSkipped(b.dataset.need, true);
      if ($('offerList')) { refresh(); focusOn(main.querySelector('[data-do="unskip"][data-need="' + b.dataset.need + '"]')); }
      else go('offers');
    },
    unskip: function (b) {
      setSkipped(b.dataset.need, false);
      refresh();
      focusOn(main.querySelector('[data-do="skip"][data-need="' + b.dataset.need + '"]'));
    },
    clearOffers: function () { ui.offers = { crop: '', place: '' }; render(true); focusOn($('o-crop')); },
    takeOffer: function (b) {
      var n = FE.findNeed(b.dataset.need);
      if (!n || FE.needStatus(n) !== 'open') { swap('offers'); return; }
      var s = Pages.offerState(n), ids = { qty: 'o-qty', quality: 'o-quality', place: 'o-place' };
      Object.keys(ids).forEach(function (k) { var e = ui.errors[k] = s.errors[k]; showError(ids[k], e && e[0], e && e[1]); });
      var first = Object.keys(ids).filter(function (k) { return s.errors[k]; })[0];
      if (first) $(ids[first]).focus();
      else if (s.money.isLoss) $('offerMoney').scrollIntoView({ block: 'center' });
      else go('accept/' + n.id);
    },
    acceptOffer: function (b) {
      if (b.disabled) return;
      if (!FE.cloudOn()) {
        FE.reload(); // another tab may have changed this need a moment ago
        var nLocal = FE.findNeed(b.dataset.need);
        if (Needs.blocked(nLocal, Pages.offerState(nLocal).farm, state.orders)) { render(false); return; }
        b.disabled = true;
        var orderLocal = addOrder(Pages.offerDeal(nLocal));
        ui.offer = null;
        setSkipped(nLocal.id, false);
        swap('order/' + orderLocal.number);
        return;
      }
      var n = FE.findNeed(b.dataset.need);
      if (Needs.blocked(n, Pages.offerState(n).farm, state.orders)) { render(false); return; }
      b.disabled = true;
      var deal = Pages.offerDeal(n);
      deal.number = state.orders.reduce(function (m, x) { return Math.max(m, x.number); }, 1000) + 1;
      window.FECloud.createOrder(deal).then(function (created) {
        state.orders = window.FECloud.getFarmerOrders();
        if (!state.orders.some(function (x) { return x.id === created.id; })) state.orders.unshift(created);
        ui.offer = null;
        setSkipped(n.id, false);
        swap('order/' + created.number);
      }).catch(function (err) {
        b.disabled = false;
        var msg = err && ['NEED_GONE', 'NEED_CLOSED', 'NEED_FULL'].indexOf(err.message) !== -1
          ? FE.cloudText('needGone') : FE.cloudText('cloudError');
        showInlineError(msg);
      });
    },
    needQty: function (b) {
      var old = editedNeed(), min = Math.max(Calc.MIN_QUANTITY, old ? Needs.filled(old, FE.buyerOrders()) : 0);
      ui.need.qtyText = $('need-qty').value = step(ui.need.qtyText, Number(b.dataset.by), min, Calc.MAX_QUANTITY);
      recheckNeed('qty');
    },
    needPick: function (b) {
      var field = b.dataset.field;
      ui.need[field] = b.dataset.value;
      [].forEach.call(main.querySelectorAll('[data-field="' + field + '"]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      recheckNeed(field);
    },
    closeAsk: function (b) { ui.closing = b.dataset.need; ui.flash = null; render(true); focusOn(main.querySelector('[data-do="closeNo"]')); },
    closeNo: function (b) { ui.closing = null; render(true); focusOn(main.querySelector('[data-do="closeAsk"][data-need="' + b.dataset.need + '"]')); },
    closeYes: function (b) {
      var id = b.dataset.need;
      ui.closing = null;
      if (FE.cloudOn()) {
        b.disabled = true;
        window.FECloud.closeNeed(id).then(function () {
          ui.flash = 'need.closedDone';
          render(true);
          focusOn(main.querySelector('h1'));
        }).catch(function () {
          b.disabled = false;
          showInlineError(FE.cloudText('cloudError'));
        });
        return;
      }
      FE.reload();
      Data.byId(state.needs, id).closed = true;
      ui.flash = 'need.closedDone';
      FE.save();
      render(true);
      focusOn(main.querySelector('h1'));
    },
    resetAsk: function () { ui.reset = 'ask'; render(true); focusOn(main.querySelector('[data-do="resetNo"]')); },
    resetNo: function () { ui.reset = null; render(true); focusOn(main.querySelector('[data-do="resetAsk"]')); },
    resetYes: function () { // back to the start, in the same language
      Object.assign(state, FE.emptyState(state.lang));
      ui.offer = ui.need = ui.flash = null;
      ui.offers = { crop: '', place: '' };
      ui.reset = 'done';
      FE.save();
      render(true);
      focusOn(main.querySelector('[data-do="resetAsk"]'));
    },
    menu: function () {
      $('burger').setAttribute('aria-expanded', String(top.classList.toggle('open')));
    },
    listen: listen,
    jump: function (b) { jumpTo(b.dataset.to); },
    tab: function (b) { showTab(b.dataset.tab); },
    choose: function (b) {
      var field = b.dataset.field;
      state.listing[field] = b.dataset.value;
      ui.errors[field] = null;
      FE.save();
      [].forEach.call(main.querySelectorAll('[data-field="' + field + '"]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      showError(field);
      refresh();
    },
    qty: function (b) {
      var now = FE.quantity(), min = Calc.MIN_QUANTITY, max = Calc.MAX_QUANTITY;
      var next = isNaN(now) ? (Number(state.listing.qtyText) > max ? max : min) : now + Number(b.dataset.by);
      state.listing.qtyText = String(Math.round(Math.min(max, Math.max(min, next)) * 10) / 10);
      FE.save();
      qtyInput().value = state.listing.qtyText;
      checkQty(true);
      refresh();
    },
    costs: function (b) {
      var id = b.dataset.buyer, open = !ui.openCosts[id];
      ui.openCosts[id] = open;
      b.setAttribute('aria-expanded', String(open));
      $('costs-' + id).hidden = !open;
    },
    allPrices: function () {
      ui.prices.all = true;
      $('priceTable').innerHTML = Pages.priceTable();
      main.querySelectorAll('.c-go a')[16].focus({ preventScroll: true });
    },
    clearPrices: function () {
      ui.prices = { q: '', crop: '', district: '' };
      render(true);
      $('p-q').focus({ preventScroll: true });
    },
    confirm: function (b) {
      var o = Pages.optionFor(b.dataset.buyer);
      if (!o || b.disabled) return;
      b.disabled = true;
      if (FE.cloudOn()) {
        var deal = Pages.deal(o);
        deal.number = state.orders.reduce(function (m, x) { return Math.max(m, x.number); }, 1000) + 1;
        window.FECloud.createOrder(deal).then(function (created) {
          state.orders = window.FECloud.getFarmerOrders();
          if (!state.orders.some(function (x) { return x.id === created.id; })) state.orders.unshift(created);
          var district = state.listing.district;
          state.listing = FE.emptyListing();
          state.listing.district = district;
          FE.save();
          swap('order/' + created.number);
        }).catch(function () {
          b.disabled = false;
          showInlineError(FE.cloudText('cloudError'));
        });
        return;
      }
      var order = addOrder(Pages.deal(o));
      var district = state.listing.district;
      state.listing = FE.emptyListing(); // next sale starts clean, in the same district
      state.listing.district = district;
      FE.save();
      swap('order/' + order.number);
    },
    advance: function (b) {
      var o = Pages.findOrder(b.dataset.order);
      var nextStep = Math.min(o.step + 1, FE.ORDER_STEPS.length - 1);
      if (FE.cloudOn() && o.cloud && o.id) {
        b.disabled = true;
        window.FECloud.advanceOrder(o.id, nextStep).then(function () {
          o.step = nextStep;
          render(true);
          (main.querySelector('[data-do="advance"]') || main.querySelector('h1')).focus({ preventScroll: true });
        }).catch(function () {
          b.disabled = false;
          showInlineError(FE.cloudText('cloudError'));
        });
        return;
      }
      o.step = nextStep;
      FE.save();
      render(true);
      (main.querySelector('[data-do="advance"]') || main.querySelector('h1')).focus({ preventScroll: true });
    }
  };

  function showInlineError(text) {
    var existingNotice = main.querySelector('.cloud-err');
    if (existingNotice) existingNotice.remove();
    var p = document.createElement('p');
    p.className = 'notice cloud-err';
    p.setAttribute('role', 'alert');
    p.innerHTML = icon('warning') + '<span>' + FE.esc(text) + '</span>';
    var wrapEl = main.querySelector('.wrap') || main;
    wrapEl.insertBefore(p, wrapEl.firstChild);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-do]');
    if (b) { actions[b.dataset.do](b); return; }
    var back = e.target.closest('[data-back]');
    if (back && trail.length > 1 && trail[trail.length - 2] === back.dataset.back) { e.preventDefault(); history.back(); }
  });

  var typed = {
    lang: function (v) {
      state.lang = v;
      FE.save();
      render(true);
      $('lang').focus({ preventScroll: true });
    },
    qty: function (v) { state.listing.qtyText = v; FE.save(); checkQty(!!$('moveList')); refresh(); },
    crop: function (v) { state.listing.crop = v; FE.save(); },
    district: function (v, el) { state.listing.district = v || null; FE.save(); if (v) showError(el.id); refresh(); },
    sort: function (v) { ui.sort = v; render(true); $('sort').focus({ preventScroll: true }); },
    trip: moveNumber, days: moveNumber,
    offerQty: function (v) { ui.offer.qtyText = v; checkOffer('qty', 'o-qty'); },
    offerField: function (v, el) {
      ui.offer[el.dataset.key] = v;
      checkOffer(el.dataset.key === 'quality' ? 'quality' : 'place', el.id);
    },
    offerCrop: function (v) { ui.offers.crop = v; refresh(); },
    offerPlace: function (v) { ui.offers.place = v; refresh(); },
    needQty: function (v) { ui.need.qtyText = v; recheckNeed('qty'); },
    need: function (v, el) { ui.need[el.dataset.key] = v; recheckNeed(el.dataset.key); },
    priceSearch: function (v) { filterPrices('q', v); },
    priceCrop: function (v) { filterPrices('crop', v); },
    pricePlace: function (v) { filterPrices('district', v); }
  };
  function moveNumber(v, el) {
    var lim = { min: Number(el.dataset.min), max: Number(el.dataset.max) };
    ui.move[el.dataset.in] = v;
    showError(el.id, isNaN(FE.parse(v, lim.min, lim.max)) ? 'move.check' : null, lim);
    refresh();
  }
  function filterPrices(key, v) {
    ui.prices[key] = v;
    $('priceTable').innerHTML = Pages.priceTable();
  }
  function onType(tag) {
    return function (e) {
      var el = e.target;
      if (el.tagName === tag && el.dataset.in) typed[el.dataset.in](el.value, el);
    };
  }
  document.addEventListener('input', onType('INPUT'));
  document.addEventListener('change', onType('SELECT'));

  function saveNeed() {
    if (!FE.cloudOn()) FE.reload(); // count orders another tab may have added
    var old = editedNeed();
    if (ui.need.id && (!old || FE.needStatus(old) !== 'open')) { swap('needs'); return; }
    var result = checkNeed();
    ui.errors = result.errors;
    var fields = ['business', 'district', 'crop', 'qty', 'quality', 'price', 'date', 'transport'];
    var bad = fields.filter(function (f) { var e = ui.errors[f]; showError('need-' + f, e && e[0], e && e[1]); return e; });
    if (bad.length) {
      var box = $('need-' + bad[0]);
      if (box.matches('div')) box = box.querySelector('button');
      box.scrollIntoView({ block: 'center' });
      focusOn(box);
      return;
    }
    if (FE.cloudOn()) {
      var submitBtn = main.querySelector('[data-form="need"] [type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      var op = old
        ? window.FECloud.updateNeed(old.id, result.need)
        : window.FECloud.createNeed(result.need);
      op.then(function () {
        ui.flash = old ? 'need.savedDone' : 'need.posted';
        ui.need = null;
        swap('needs');
      }).catch(function () {
        if (submitBtn) submitBtn.disabled = false;
        showInlineError(FE.cloudText('cloudError'));
      });
      return;
    }
    if (old) Object.assign(old, result.need);
    else state.needs.unshift(Object.assign({ id: Needs.nextId(state.needs, state.orders), closed: false }, result.need));
    ui.flash = old ? 'need.savedDone' : 'need.posted';
    ui.need = null;
    FE.save();
    swap('needs');
  }

  main.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.dataset.form === 'need') { saveNeed(); return; }
    var l = state.listing;
    if (e.target.dataset.form === 'quick') {
      l.crop = $('q-crop').value;
      l.district = $('q-place').value;
      l.quality = 'good';
      FE.save();
      if (checkQty(true)) go('results'); else qtyInput().focus();
      return;
    }
    ui.errors = {
      crop: l.crop ? null : 'form.errCrop', qty: isNaN(FE.quantity()) ? 'sell.qtyError' : null,
      quality: l.quality ? null : 'form.errQuality', place: l.district ? null : 'form.errPlace'
    };
    var bad = Object.keys(ui.errors).filter(function (k) { showError(k, ui.errors[k]); return ui.errors[k]; });
    if (bad.length) jumpTo('part-' + bad[0]); else go('results');
  });

  /* A buyer tab and a farmer tab can be open side by side: show the other tab's changes, but never redraw a form */
  window.addEventListener('storage', function (e) {
    if (FE.cloudOn()) return;
    if (e.key !== FE.KEY && e.key !== null) return;
    FE.reload();
    var parts = route().split('/'), n = FE.findNeed(parts[1]);
    if (['home', 'needs', 'offers', 'orders', 'order'].indexOf(parts[0]) !== -1) render(true);
    else if (['offer', 'accept', 'edit'].indexOf(parts[0]) !== -1 && !(n && FE.needStatus(n) === 'open')) render(false); // gone: leaves the page
  });

  /* Real-time Firebase auth and Firestore updates */
  window.addEventListener('fe:cloud', function (e) {
    var kind = (e.detail && e.detail.kind) || '';
    if (kind === 'email-link-pending') {
      openEmailModal(true, '');
      return;
    }
    if (kind === 'email-link-error') {
      openEmailModal(false, FE.cloudText('emailLinkBad'));
      return;
    }
    if (FE.cloudOn()) {
      if (kind === 'orders' || kind === 'auth') state.orders = window.FECloud.getFarmerOrders();
    } else if (kind === 'auth') {
      FE.reload();
    }
    top.innerHTML = Pages.header(route().split('/')[0]);
    fitHeader();
    if (kind === 'profile') {
      drawnFoot = null;
      render(true);
      return;
    }
    var parts = route().split('/'), n = FE.findNeed(parts[1]);
    if (['home', 'needs', 'offers', 'orders', 'order'].indexOf(parts[0]) !== -1) render(true);
    else if (['offer', 'accept', 'edit'].indexOf(parts[0]) !== -1 && kind === 'needs' && !(n && FE.needStatus(n) === 'open')) render(false);
  });

  /* ---------- Start ---------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  trail.push(route());
  render(false);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function (e) { console.warn('Offline mode not available', e); });
  }
})();
