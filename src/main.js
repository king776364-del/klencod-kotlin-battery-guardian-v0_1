import './style.css';

const state = {
  level: 78,
  charging: true,
  battery: null,
  activeTab: 'overview',
  powerMode: false,
};

const apps = [
  { name: 'خدمات Google Play', icon: 'G', color: '#4f7cff', usage: 18, time: 'ساعة و12 دقيقة' },
  { name: 'فيديو ومقاطع قصيرة', icon: '▶', color: '#f05252', usage: 14, time: '48 دقيقة' },
  { name: 'تطبيقات التواصل', icon: '◎', color: '#22b573', usage: 9, time: '36 دقيقة' },
  { name: 'الشاشة والسطوع', icon: '☼', color: '#f0a44b', usage: 7, time: 'ساعتان و5 دقائق' },
];

function batteryColor(level) {
  return level <= 20 ? '#ff6b6b' : level <= 45 ? '#f4bd5d' : '#5ee6a6';
}

function appMarkup() {
  return `
    <div class="shell">
      <header class="topbar">
        <div class="brand"><div class="brand-mark">⚡</div><div><strong>حارس البطارية</strong><span>تحكم أذكى، عمر أطول</span></div></div>
        <button class="icon-btn" id="refreshBtn" aria-label="تحديث">↻</button>
      </header>
      <main>
        <section class="hero card">
          <div class="hero-copy"><span class="eyebrow">الحالة الآن</span><h1>بطاريتك بحالة جيدة</h1><p id="chargeText">متصل بالشاحن • تقدير الوصول إلى 80% خلال 24 دقيقة</p><div class="status-pill"><i></i><span id="statusLabel">الشحن متوقف مؤقتًا عند 80%</span></div></div>
          <div class="battery-ring" style="--level:${state.level}; --color:${batteryColor(state.level)}"><div><b id="levelText">${state.level}%</b><span>متبقي</span></div></div>
        </section>

        <nav class="tabs" aria-label="التنقل"><button class="tab active" data-tab="overview">النظرة العامة</button><button class="tab" data-tab="apps">استهلاك التطبيقات</button><button class="tab" data-tab="tools">الأدوات</button></nav>

        <section id="overview" class="tab-panel active">
          <div class="metrics-grid">
            <article class="metric card"><span class="metric-icon green">♥</span><div><small>صحة البطارية</small><strong>92%</strong><em>ممتازة</em></div></article>
            <article class="metric card"><span class="metric-icon blue">◷</span><div><small>الوقت المتبقي</small><strong>6س 42د</strong><em>حسب استخدامك</em></div></article>
            <article class="metric card"><span class="metric-icon orange">℃</span><div><small>درجة الحرارة</small><strong>31°</strong><em>طبيعية</em></div></article>
            <article class="metric card"><span class="metric-icon purple">⌁</span><div><small>سعة البطارية</small><strong>4,620</strong><em>mAh تقريبًا</em></div></article>
          </div>
          <div class="section-heading"><div><span class="eyebrow">التوصيات</span><h2>تحسين سريع</h2></div><span class="muted">آخر فحص منذ دقيقة</span></div>
          <article class="recommendation card"><div class="rec-icon">✦</div><div><strong>فعّل الوضع المتوازن</strong><p>يقلل النشاط في الخلفية ويحافظ على الإشعارات المهمة.</p></div><button class="primary small" id="powerBtn">تفعيل</button></article>
          <article class="recommendation card"><div class="rec-icon amber">◉</div><div><strong>حد الشحن عند 80%</strong><p>هذه الميزة تحتاج دعم الجهاز أو صلاحية Shizuku.</p></div><label class="switch"><input type="checkbox" id="limitToggle" checked><span></span></label></article>
        </section>

        <section id="apps" class="tab-panel"><div class="section-heading"><div><span class="eyebrow">آخر 24 ساعة</span><h2>أكثر التطبيقات استنزافًا</h2></div><span class="muted">استهلاك تقديري</span></div><div class="apps-list">${apps.map((a) => `<article class="app-row card"><div class="app-icon" style="--app:${a.color}">${a.icon}</div><div class="app-info"><strong>${a.name}</strong><span>${a.time}</span><div class="bar"><i style="width:${a.usage * 3.8}%; background:${a.color}"></i></div></div><b class="usage">${a.usage}%</b></article>`).join('')}</div><div class="notice">ⓘ يعرض أندرويد الإحصائيات التفصيلية حسب إصدار النظام والصلاحيات المتاحة. لا يقرأ التطبيق محتوى تطبيقاتك.</div></section>

        <section id="tools" class="tab-panel"><div class="section-heading"><div><span class="eyebrow">تحكم متقدم</span><h2>Shizuku والصلاحيات</h2></div></div><article class="shizuku-card card"><div class="shizuku-head"><div class="shizuku-logo">S</div><div><strong>Shizuku-Next</strong><span id="shizukuState">غير متصل</span></div><span class="offline-dot"></span></div><p>يسمح للتطبيق بتنفيذ إعدادات آمنة بدون روت، مثل قراءة بعض معلومات النظام وتطبيق أوضاع الطاقة المدعومة.</p><div class="permission-list"><span>✓ قراءة معلومات البطارية</span><span>✓ تغيير وضع الطاقة</span><span class="locked">⌕ حد الشحن 80% — يعتمد على الجهاز</span></div><button class="primary" id="shizukuBtn">فحص الاتصال</button></article><div class="warning">تنبيه: لا يستطيع أي تطبيق إضافة شحن سريع غير مدعوم من الهاتف أو تجاوز قيود الشركة المصنّعة.</div></section>
      </main>
      <footer><span>حارس البطارية <b>•</b> إصدار تجريبي 0.1</span><span>يعمل بدون روت</span></footer>
    </div>`;
}

document.querySelector('#app').innerHTML = appMarkup();

function bind() {
  document.querySelectorAll('.tab').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === btn.dataset.tab));
  }));
  document.querySelector('#powerBtn').addEventListener('click', (e) => { state.powerMode = !state.powerMode; e.currentTarget.textContent = state.powerMode ? 'مفعل' : 'تفعيل'; e.currentTarget.classList.toggle('enabled', state.powerMode); });
  document.querySelector('#refreshBtn').addEventListener('click', () => { document.querySelector('#refreshBtn').classList.add('spin'); setTimeout(() => document.querySelector('#refreshBtn').classList.remove('spin'), 500); });
  document.querySelector('#shizukuBtn').addEventListener('click', (e) => { e.currentTarget.textContent = 'يتطلب تطبيق Shizuku'; e.currentTarget.classList.add('disabled'); });
}
bind();

if ('getBattery' in navigator) {
  navigator.getBattery().then((battery) => {
    state.battery = battery;
    const update = () => { state.level = Math.round(battery.level * 100); document.querySelector('#levelText').textContent = `${state.level}%`; document.querySelector('.battery-ring').style.setProperty('--level', state.level); document.querySelector('#statusLabel').textContent = battery.charging ? 'قيد الشحن' : 'يعمل على البطارية'; document.querySelector('#chargeText').textContent = battery.charging ? 'متصل بالشاحن • البيانات من جهازك' : 'غير متصل بالشاحن • البيانات من جهازك'; };
    ['levelchange', 'chargingchange'].forEach((event) => battery.addEventListener(event, update)); update();
  });
}
