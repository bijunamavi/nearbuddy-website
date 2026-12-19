/* NearBuddy website interactions — vanilla JS, no dependencies, accessibility-first. */
(function () {
  'use strict';
  document.body.classList.add('site-js');

  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    var mobileNav = window.matchMedia('(max-width: 830px)');
    function setMenu(open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      setMenu(open);
      if (open) links.querySelector('a').focus();
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('pointerdown', function (event) {
      if (!event.target.closest('.nav') && links.classList.contains('open')) {
        if (links.contains(document.activeElement)) toggle.focus();
        setMenu(false);
      }
    });

    mobileNav.addEventListener('change', function () { setMenu(false); });
  }

  /* ---- accordions (category + nested Q/A). Only one category open at a time. ---- */
  function toggleItem(item, group, exclusive) {
    var open = item.classList.contains('open');
    if (exclusive && group) {
      group.forEach(function (g) { if (g !== item) { g.classList.remove('open'); var b = g.querySelector(':scope > .cat-head,:scope > .q-head'); if (b) b.setAttribute('aria-expanded', 'false'); } });
    }
    item.classList.toggle('open', !open);
    var btn = item.querySelector(':scope > .cat-head,:scope > .q-head');
    if (btn) btn.setAttribute('aria-expanded', !open ? 'true' : 'false');
  }
  var cats = Array.prototype.slice.call(document.querySelectorAll('.faq-cat'));
  cats.forEach(function (cat) {
    var head = cat.querySelector(':scope > .cat-head');
    if (head) head.addEventListener('click', function () { toggleItem(cat, cats, true); });
    var qas = Array.prototype.slice.call(cat.querySelectorAll('.qa'));
    qas.forEach(function (qa) {
      var qh = qa.querySelector(':scope > .q-head');
      if (qh) qh.addEventListener('click', function () { toggleItem(qa, qas, false); });
    });
  });

})();
