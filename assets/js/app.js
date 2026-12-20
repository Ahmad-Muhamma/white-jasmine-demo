/* White Jasmine — demo site interactions */
(function () {
  'use strict';

  var WA_NUMBER = '201096567935'; // رقم المحل الرسمي (إنستجرام / فيسبوك)

  function wa(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- توست ---------- */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
  }

  /* ---------- كل أزرار واتساب ---------- */
  $$('[data-wa]').forEach(function (a) {
    a.setAttribute('href', wa(a.getAttribute('data-wa')));
  });

  /* ---------- الشريط التجريبي ---------- */
  var demoClose = $('#demoClose');
  try {
    if (localStorage.getItem('wj-demo-bar') === 'off') document.body.classList.add('demo-hidden');
  } catch (e) {}
  if (demoClose) {
    demoClose.addEventListener('click', function () {
      document.body.classList.add('demo-hidden');
      try { localStorage.setItem('wj-demo-bar', 'off'); } catch (e) {}
    });
  }

  /* ---------- قائمة الموبايل ---------- */
  var menuBtn = $('#menuBtn'), nav = $('#nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- فلترة التنسيقات ---------- */
  var chips = $$('#filters .chip');
  var cards = $$('#grid .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      var f = chip.getAttribute('data-filter');
      var shown = 0;
      cards.forEach(function (card) {
        var ok = f === 'all' || card.getAttribute('data-tag') === f;
        card.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      if (shown === 0) toast('مفيش تنسيقات في القسم ده دلوقتي');
    });
  });

  /* ---------- مودال المنتج ---------- */
  var pm = $('#productModal');
  var pmImg = $('#pmImg'), pmTitle = $('#pmTitle'), pmDesc = $('#pmDesc'), pmPrice = $('#pmPrice'), pmWa = $('#pmWa');
  var pmBase = 450, pmMult = 1, pmName = '';

  function money(n) { return Math.round(n / 5) * 5; }

  function openProduct(card) {
    pmName = card.getAttribute('data-name');
    pmBase = parseInt(card.getAttribute('data-price'), 10) || 450;
    pmMult = 1;
    pmTitle.textContent = pmName;
    pmDesc.textContent = card.getAttribute('data-desc') || '';
    pmImg.setAttribute('src', card.getAttribute('data-img'));
    pmImg.setAttribute('alt', pmName);
    $$('#pmSizes .opt').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mult') === '1' ? 'true' : 'false');
    });
    syncProduct();
    openModal(pm);
  }

  function sizeLabel() {
    var b = $('#pmSizes .opt[aria-pressed="true"]');
    return b ? b.textContent.trim() : 'وسط';
  }

  function syncProduct() {
    var p = money(pmBase * pmMult);
    pmPrice.textContent = p;
    pmWa.setAttribute('href', wa(
      'أهلاً White Jasmine، عايز أطلب: ' + pmName +
      ' — مقاس ' + sizeLabel() +
      ' — السعر التقديري من الموقع: ' + p + ' جنيه. ممكن نأكد الطلب؟'
    ));
  }

  $$('#pmSizes .opt').forEach(function (b) {
    b.addEventListener('click', function () {
      pmMult = parseFloat(b.getAttribute('data-mult')) || 1;
      $$('#pmSizes .opt').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      syncProduct();
    });
  });

  cards.forEach(function (card) {
    var quick = $('.card-quick', card);
    var order = $('.card-order', card);
    var media = $('.card-media', card);
    if (quick) quick.addEventListener('click', function (e) { e.stopPropagation(); openProduct(card); });
    if (media) media.addEventListener('click', function (e) {
      if (e.target.closest('.card-order')) return;
      openProduct(card);
    });
    if (order) order.addEventListener('click', function (e) {
      e.stopPropagation();
      var name = card.getAttribute('data-name');
      var price = card.getAttribute('data-price');
      window.open(wa('أهلاً White Jasmine، عايز أطلب: ' + name + ' — السعر التقديري من الموقع: ' + price + ' جنيه.'), '_blank', 'noopener');
    });
  });

  /* ---------- مودالات: فتح/قفل ---------- */
  var lastFocus = null;
  function openModal(m) {
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var focusable = m.querySelector('button, a, input, select');
    if (focusable) setTimeout(function () { focusable.focus(); }, 40);
  }
  function closeModal(m) {
    if (!m) return;
    m.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.modal').forEach(function (m) {
    $$('[data-close]', m).forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(m); });
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.modal.is-open').forEach(closeModal);
  });

  /* ---------- صانع البوكيه ---------- */
  var state = { occasion: 0, flower: 450, wrap: 0, size: 1, extra: 0 };
  var labels = {
    occasion: 'عيد ميلاد', flower: 'ورد أحمر', wrap: 'ورق كرافت', size: 'وسط', extra: 'من غير زيادة'
  };

  $$('.opts[data-group]').forEach(function (group) {
    var key = group.getAttribute('data-group');
    $$('button', group).forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('button', group).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var price = parseFloat(btn.getAttribute('data-price'));
        var mult = parseFloat(btn.getAttribute('data-mult'));
        if (key === 'size') {
          state.size = isNaN(mult) ? 1 : mult;
        } else if (!isNaN(price)) {
          state[key] = price;
        }
        labels[key] = (btn.getAttribute('data-label') || btn.textContent).trim();
        syncBuilder();
      });
    });
  });

  function syncBuilder() {
    var base = state.flower + state.occasion + state.wrap + state.extra;
    var total = money(base * state.size);
    $('#sumOccasion').textContent = labels.occasion;
    $('#sumFlower').textContent = labels.flower;
    $('#sumWrap').textContent = labels.wrap;
    $('#sumSize').textContent = labels.size;
    $('#sumExtra').textContent = labels.extra;
    $('#sumPrice').textContent = total;
    $('#builderWa').setAttribute('href', wa(
      'أهلاً White Jasmine، عايز أطلب بوكيه من الموقع:\n' +
      '• المناسبة: ' + labels.occasion + '\n' +
      '• الورد: ' + labels.flower + '\n' +
      '• التغليف: ' + labels.wrap + '\n' +
      '• المقاس: ' + labels.size + '\n' +
      '• زيادة: ' + labels.extra + '\n' +
      'السعر التقديري: ' + total + ' جنيه. ممكن نأكد؟'
    ));
  }
  syncBuilder();

  /* ---------- حجز الورشة ---------- */
  var bm = $('#bookingModal');
  $$('[data-book]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var session = $('#bkSession');
      var wanted = btn.getAttribute('data-book').replace(/&amp;/g, '&');
      if (session) {
        $$('option', session).forEach(function (o) {
          if (o.textContent.trim() === wanted) session.value = o.value;
        });
        session.value = wanted;
      }
      openModal(bm);
    });
  });

  var bookForm = $('#bookForm');
  if (bookForm) {
    bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = ($('#bkName').value || '').trim();
      var phone = ($('#bkPhone').value || '').trim();
      if (!name || phone.replace(/\D/g, '').length < 10) {
        toast('اكتب الاسم ورقم موبايل صح');
        return;
      }
      var seats = $('#bkSeats').value;
      var session = $('#bkSession').value;
      closeModal(bm);
      bookForm.reset();
      toast('تمام ' + name + ' — سجلنا ' + seats + ' مقعد في «' + session + '». (نموذج تجريبي، مفيش حجز حقيقي)');
    });
  }

  /* ---------- ظهور تدريجي ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + 'ms';
      io.observe(el);
    });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }
  // شبكة أمان: أي عنصر لسه مخفي بعد التحميل يظهر
  setTimeout(function () {
    $$('.reveal:not(.is-in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.2) el.classList.add('is-in');
    });
  }, 600);


  /* ---------- تنشيط اللينك الحالي ---------- */
  var navLinks = $$('#nav a');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
