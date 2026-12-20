/* لوحة الطلبات — بيانات وهمية للعرض فقط */
(function () {
  'use strict';

  var STATUS = {
    new:   { label: 'جديد',          cls: 'st-new' },
    prep:  { label: 'تحت التنفيذ',    cls: 'st-prep' },
    ready: { label: 'جاهز للتسليم',   cls: 'st-ready' },
    done:  { label: 'اتسلّم',        cls: 'st-done' }
  };

  var orders = [
    { id: 'WJ-1042', name: 'منة ع.',      phone: '0100 ••• 41', items: [['بوكيه الورد الأحمر', 450], ['كارت مكتوب', 60]], occ: 'عيد ميلاد',   when: 'النهاردة 6 م',  area: 'سموحة',     status: 'new',   pay: 'فودافون كاش' },
    { id: 'WJ-1041', name: 'أحمد س.',     phone: '0111 ••• 08', items: [['بوكس الشوكولاتة والورد', 650]],                occ: 'تهنئة',       when: 'النهاردة 8 م',  area: 'سابا باشا', status: 'prep',  pay: 'إنستاباي' },
    { id: 'WJ-1040', name: 'سارة م.',     phone: '0122 ••• 76', items: [['سلة خوص', 750]],                              occ: 'شكر',         when: 'بكرة 12 ظ',     area: 'جليم',      status: 'ready', pay: 'إنستاباي' },
    { id: 'WJ-1039', name: 'نور هـ.',     phone: '0109 ••• 33', items: [['بوكيه كرافت أبيض', 380], ['بوكس شوكولاتة', 180]], occ: 'خطوبة',    when: 'بكرة 5 م',      area: 'الرمل',     status: 'prep',  pay: 'كاش' },
    { id: 'WJ-1038', name: 'كريم ف.',     phone: '0155 ••• 19', items: [['باقة العروسة', 1200]],                        occ: 'فرح',         when: 'السبت 4 م',     area: 'الإسكندرية', status: 'new',   pay: 'إنستاباي' },
    { id: 'WJ-1037', name: 'هبة ر.',      phone: '0106 ••• 55', items: [['كريزانثيم بينك', 520]],                       occ: 'عيد ميلاد',   when: 'النهاردة 2 م',  area: 'زيزينيا',   status: 'done',  pay: 'فودافون كاش' },
    { id: 'WJ-1036', name: 'مصطفى ع.',    phone: '0128 ••• 91', items: [['بيوني ماجنتا', 690], ['كارت مكتوب', 60]],       occ: 'تهنئة',       when: 'امبارح 7 م',    area: 'المعادي',   status: 'done',  pay: 'إنستاباي' },
    { id: 'WJ-1035', name: 'داليا ك.',    phone: '0114 ••• 27', items: [['تغليف جرائد', 350]],                          occ: 'من غير مناسبة', when: 'امبارح 5 م',  area: 'سيدي جابر', status: 'done',  pay: 'كاش' },
    { id: 'WJ-1034', name: 'يوسف ط.',     phone: '0101 ••• 64', items: [['عصفور الجنة', 475], ['فازة زجاج', 90]],        occ: 'شكر',         when: 'امبارح 1 ظ',    area: 'العجمي',    status: 'done',  pay: 'فودافون كاش' }
  ];

  var workshops = [
    { name: 'Sketch & Bloom — الإسكندرية', when: 'الخميس · 6 م', booked: 8, cap: 12 },
    { name: 'تنسيق زهور للمبتدئين',        when: 'السبت · 5 م',  booked: 11, cap: 12 },
    { name: 'ورشة الأطفال (11+)',          when: 'الجمعة · 11 ص', booked: 5, cap: 10 }
  ];

  function money(n) { return n.toLocaleString('en-US'); }
  function total(o) { return o.items.reduce(function (s, i) { return s + i[1]; }, 0); }

  var filter = 'all', query = '';

  function render() {
    var body = document.getElementById('ordersBody');
    var rows = orders.filter(function (o) {
      var okS = filter === 'all' || o.status === filter;
      var q = query.trim().toLowerCase();
      var okQ = !q || o.name.toLowerCase().indexOf(q) > -1 || o.id.toLowerCase().indexOf(q) > -1 || o.area.indexOf(q) > -1;
      return okS && okQ;
    });

    body.innerHTML = rows.map(function (o) {
      var st = STATUS[o.status];
      return '<tr data-id="' + o.id + '">' +
        '<td class="money">' + o.id + '</td>' +
        '<td class="who"><b>' + o.name + '</b><span class="num">' + o.phone + '</span></td>' +
        '<td>' + o.items.map(function (i) { return i[0]; }).join(' + ') + '</td>' +
        '<td>' + o.occ + '</td>' +
        '<td>' + o.when + '</td>' +
        '<td class="money">' + money(total(o)) + '</td>' +
        '<td><span class="status ' + st.cls + '">' + st.label + '</span></td>' +
        '</tr>';
    }).join('') || '<tr><td colspan="7" style="padding:26px; text-align:center; color:var(--ink-3)">مفيش طلبات بالفلتر ده</td></tr>';

    document.getElementById('kpiToday').textContent = orders.filter(function (o) { return o.when.indexOf('النهاردة') === 0; }).length;
    document.getElementById('kpiNew').textContent = orders.filter(function (o) { return o.status === 'new'; }).length;
    document.getElementById('kpiReady').textContent = orders.filter(function (o) { return o.status === 'ready'; }).length;
    document.getElementById('kpiTotal').textContent = money(orders.reduce(function (s, o) { return s + total(o); }, 0));
  }

  document.querySelectorAll('#dashFilters .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('#dashFilters .chip').forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      filter = chip.getAttribute('data-status');
      render();
    });
  });

  var search = document.getElementById('dashSearch');
  search.addEventListener('input', function () { query = search.value; render(); });

  /* الدرج */
  var drawer = document.getElementById('drawer');
  function openDrawer(o) {
    document.getElementById('dTitle').textContent = o.id + ' — ' + o.name;
    document.getElementById('dMeta').textContent = o.when + ' · ' + o.area + ' · ' + STATUS[o.status].label;
    document.getElementById('dFacts').innerHTML =
      '<dt>الموبايل</dt><dd class="num">' + o.phone + '</dd>' +
      '<dt>المناسبة</dt><dd>' + o.occ + '</dd>' +
      '<dt>الدفع</dt><dd>' + o.pay + '</dd>' +
      '<dt>الإجمالي</dt><dd class="num">' + money(total(o)) + ' ج.م</dd>';
    document.getElementById('dItems').innerHTML = o.items.map(function (i) {
      return '<li><span>' + i[0] + '</span><span class="num">' + money(i[1]) + '</span></li>';
    }).join('');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }
  document.getElementById('ordersBody').addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-id]');
    if (!tr) return;
    var o = orders.filter(function (x) { return x.id === tr.getAttribute('data-id'); })[0];
    if (o) openDrawer(o);
  });
  document.getElementById('drawerClose').addEventListener('click', function () {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  });

  /* الورش */
  document.getElementById('wsMini').innerHTML = workshops.map(function (w) {
    var free = w.cap - w.booked;
    return '<li><div><b>' + w.name + '</b><br><span>' + w.when + '</span></div>' +
      '<span class="seats">' + w.booked + '/' + w.cap + '</span>' +
      '<span class="status ' + (free <= 2 ? 'st-prep' : 'st-ready') + '">' + (free <= 2 ? 'آخر ' + free + ' مقاعد' : 'متاح') + '</span></li>';
  }).join('');

  /* الشريط */
  var demoClose = document.getElementById('demoClose');
  try { if (localStorage.getItem('wj-demo-bar') === 'off') document.body.classList.add('demo-hidden'); } catch (e) {}
  if (demoClose) {
    demoClose.addEventListener('click', function () {
      document.body.classList.add('demo-hidden');
      try { localStorage.setItem('wj-demo-bar', 'off'); } catch (e) {}
    });
  }

  render();
})();
