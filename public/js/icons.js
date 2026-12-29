/* Inline SVG drawings. All are decorative: the text label next to them carries the meaning. */
(function (root) {
  'use strict';

  var LINE = {
    leaf: '<path d="M5 19C4 10 9 4 20 4c0 11-6 16-15 15zM5 20c2-5 5-8 9-10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
    edit: '<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500"/>',
    out: '<path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9"/>',
    sell: '<path d="M4 10h16l-1.600 9.200a1 1 0 0 1-1 .8H6.600a1 1 0 0 1-1-.8z"/><path d="M8 10l3-6M16 10l-3-6M9.500 14v2.500M14.500 14v2.500"/>',
    price: '<path d="M12.500 3H20a1 1 0 0 1 1 1v7.500L11.700 20.700a1 1 0 0 1-1.400 0l-7-7a1 1 0 0 1 0-1.400z"/><circle cx="16.500" cy="7.500" r="1.300"/>',
    truck: '<path d="M2 6h12v10H2zM14 10h4.500L22 13.500V16h-8z"/><circle cx="6.500" cy="17.500" r="2"/><circle cx="17.500" cy="17.500" r="2"/>',
    orders: '<path d="M6 4h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M9 2.800h6V6H9zM8.500 11.500l1.200 1.200 2-2.200M14 11.500h2M8.500 16.500l1.200 1.200 2-2.200M14 16.500h2"/>',
    back: '<path d="M20 12H5M11 5.500L4.500 12l6.500 6.500"/>',
    next: '<path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/>',
    speaker: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',
    stop: '<path d="M7 7h10v10H7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/>',
    check: '<path d="M5 12.500l4.500 4.500L19.500 7"/>',
    up: '<path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/>',
    down: '<path d="M12 4v15M5.500 12.500L12 19l6.500-6.500"/>',
    steady: '<path d="M4 9h16M4 15h16"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    mandi: '<path d="M4 9.500V20h16V9.500M3 9.500L5 4h14l2 5.500zM9 20v-6h6v6"/>',
    company: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
    processor: '<path d="M3 21V10l5.500 3.500V10l5.500 3.500V4h4l1 17zM7 17.500h2M12 17.500h2"/>',
    pin: '<path d="M12 21.500c4.500-5 7-8.500 7-11.800a7 7 0 0 0-14 0c0 3.300 2.500 6.800 7 11.800z"/><circle cx="12" cy="9.700" r="2.500"/>',
    people: '<circle cx="9" cy="8" r="3.200"/><path d="M3 20c0-4 2.500-6.500 6-6.500s6 2.500 6 6.500zM15.500 5.200a3 3 0 0 1 0 5.800M17.500 14c2.200 .7 3.500 2.800 3.500 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.800 2.500"/>',
    store: '<path d="M3 21V9.500L12 4l9 5.500V21zM7.500 21v-8h9v8M7.500 17h9"/>',
    warning: '<path d="M12 3.500L22 20.500H2zM12 10v4.500M12 17.500v.1"/>',
    scale: '<path d="M4 19.500h16M6 19.500l1-7h10l1 7M4 6.500h16M12 6.500v6"/>',
    money: '<path d="M2.500 6h19v12h-19z"/><circle cx="12" cy="12" r="2.800"/><path d="M6 12h.1M18 12h.1"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + LINE[name] + '</svg>';
  }

  root.Icons = { icon: icon };
})(this);
