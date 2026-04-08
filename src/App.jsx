import { useMemo, useState } from 'react'

const stats = [
  {
    title: 'الورش العلمية التفاعلية',
    value: 15,
    note: 'ورش علمية تفاعلية أقيمت حتى الآن داخل المجمع.',
    icon: '🧠',
  },
  {
    title: 'المشاركات',
    value: '15+',
    note: 'مشاركات من الأقسام وأعضاء المجمع في منظومة الابتكار.',
    icon: '🤝',
  },
  {
    title: 'المبادرات المفعلة',
    value: 3,
    note: 'مبادرات تم اعتمادها وتفعيلها ضمن المسار التنفيذي.',
    icon: '🚀',
  },
  {
    title: 'المبادرات المستدامة',
    value: 3,
    note: 'مبادرات ذات أثر تشغيلي مستمر وقابلة للتوسع.',
    icon: '🌱',
  },
]

const initiativeCards = [
  {
    title: 'المبادرات المفعلة',
    value: 3,
    colorClass: 'blue',
    description: 'مبادرات انتقلت من الفكرة إلى التطبيق الفعلي داخل بيئة العمل.',
  },
  {
    title: 'المبادرات المستمرة',
    value: 2,
    colorClass: 'green',
    description: 'مبادرات ما زالت تعمل وتتم متابعتها تشغيليًا وتحسينيًا.',
  },
  {
    title: 'المبادرات المنتهية',
    value: 1,
    colorClass: 'amber',
    description: 'مبادرات اكتملت أهدافها وتم إغلاقها وفق المسار المحدد.',
  },
  {
    title: 'المبادرات المستدامة',
    value: 3,
    colorClass: 'teal',
    description: 'مبادرات قابلة للاستمرار وإعادة التكرار والتوسع المؤسسي.',
  },
]

const executiveMessages = [
  'الإدارة حققت حراكًا واضحًا في نشر ثقافة الإبداع والابتكار داخل المجمع.',
  'الورش العلمية التفاعلية أسهمت في تعزيز الوعي وبناء المشاركة بين الأقسام.',
  'تحولت المخرجات من الأنشطة إلى مبادرات مفعلة ذات قيمة تشغيلية حقيقية.',
  'المرحلة القادمة تركز على تعظيم الأثر ورفع المشاركة وبناء مبادرات نوعية مستدامة.',
]

function TouchTabs({ page, setPage }) {
  const tabs = [
    { key: 'home', label: 'الرئيسية' },
    { key: 'initiatives', label: 'المبادرات' },
    { key: 'metrics', label: 'المؤشرات' },
  ]

  return (
    <nav className="nav-list" aria-label="التنقل بين الصفحات">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={page === tab.key ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setPage(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}

function ProgressBar({ label, value, total, tone = 'blue' }) {
  const percentage = Math.round((value / total) * 100)

  return (
    <div className="progress-card">
      <div className="progress-head">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="progress-track">
        <div className={`progress-fill ${tone}`} style={{ width: `${percentage}%` }} />
      </div>
      <div className="progress-foot">{percentage}% من إجمالي المبادرات المفعلة</div>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero-card executive-hero">
        <div className="hero-main">
          <p className="eyebrow">لوحة تنفيذية تفاعلية</p>
          <h1>إدارة الإبداع والابتكار</h1>
          <h2>مجمع إرادة والصحة النفسية بالطائف</h2>
          <p className="hero-text">
            واجهة عرض مهيأة للشاشات اللمسية وتقدم قراءة تنفيذية سريعة للمنجزات الحالية،
            مع إبراز المؤشرات والمبادرات والرسائل القيادية بشكل مناسب للعرض أمام الرئيس التنفيذي.
          </p>

          <div className="hero-pills">
            <span>عرض تفاعلي</span>
            <span>جاهز للشاشة اللمسية</span>
            <span>موجه للقيادات</span>
          </div>
        </div>

        <div className="logo-panel">
          <img src="/logo.png" alt="شعار مجمع إرادة والصحة النفسية بالطائف" className="hero-logo" />
          <div className="logo-caption">هوية بصرية للمجمع ضمن لوحة العرض التنفيذية</div>
        </div>
      </section>

      <section className="grid four-cards">
        {stats.map((item) => (
          <article className="stat-card" key={item.title}>
            <div className="stat-top">
              <div>
                <p className="stat-title">{item.title}</p>
                <div className="stat-value">{item.value}</div>
                <p className="stat-note">{item.note}</p>
              </div>
              <div className="stat-icon">{item.icon}</div>
            </div>
          </article>
        ))}
      </section>

      <section className="bottom-grid">
        <div className="panel-card">
          <div className="section-head">
            <h3>رسائل تنفيذية جاهزة للعرض</h3>
            <p>صياغات مختصرة يمكن استخدامها مباشرة في العرض الرسمي</p>
          </div>
          <div className="message-list">
            {executiveMessages.map((message, index) => (
              <div className="message-item" key={message}>
                <span className="message-number">0{index + 1}</span>
                <p>{message}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card accent-card gradient-summary">
          <div className="section-head">
            <h3>ملخص تنفيذي</h3>
            <p>الصورة الحالية للإدارة في مجال الإبداع والابتكار</p>
          </div>
          <div className="summary-metric">3</div>
          <div className="accent-content">
            <strong>مبادرات مفعلة ومستدامة</strong>
            <p>
              المؤشرات الحالية تعكس بناء قاعدة جيدة للنمو المؤسسي، مع فرص واضحة للتوسع في
              المشاركة وتحويل الأفكار إلى مشاريع ومبادرات أعلى أثرًا.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function InitiativesPage() {
  return (
    <section className="stack-layout">
      <div className="section-head panel-header">
        <div>
          <h3>حالة المبادرات</h3>
          <p>قراءة تفصيلية لوضع المبادرات الحالية داخل المجمع</p>
        </div>
      </div>

      <div className="grid initiative-grid">
        {initiativeCards.map((item) => (
          <article className={`initiative-card ${item.colorClass}`} key={item.title}>
            <div className="initiative-value">{item.value}</div>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="initiatives-layout">
        <div className="panel-card timeline-card">
          <div className="section-head">
            <h3>دورة المبادرة</h3>
            <p>تسلسل مبسط للمسار من الفكرة إلى الأثر</p>
          </div>
          <div className="timeline-flow">
            <div className="timeline-step">
              <strong>01</strong>
              <span>فكرة وطرح</span>
            </div>
            <div className="timeline-line" />
            <div className="timeline-step">
              <strong>02</strong>
              <span>تفعيل وتجربة</span>
            </div>
            <div className="timeline-line" />
            <div className="timeline-step">
              <strong>03</strong>
              <span>استدامة وأثر</span>
            </div>
          </div>
        </div>

        <div className="stack-layout compact-stack">
          <ProgressBar label="المبادرات المستمرة" value={2} total={3} tone="green" />
          <ProgressBar label="المبادرات المنتهية" value={1} total={3} tone="amber" />
          <ProgressBar label="المبادرات المستدامة" value={3} total={3} tone="teal" />
        </div>
      </div>
    </section>
  )
}

function MetricsPage() {
  const cards = useMemo(
    () => [
      { title: 'ورش علمية تفاعلية', value: 15, caption: 'تعكس النشاط المعرفي والتحفيز العملي داخل المجمع.' },
      { title: 'مشاركات من الأقسام والأعضاء', value: '15+', caption: 'تعكس اتساع نطاق التفاعل المؤسسي والمشاركة الداخلية.' },
      { title: 'مبادرات مستدامة', value: 3, caption: 'تعكس قابلية الاستمرار وإمكانية البناء عليها مستقبلًا.' },
    ],
    [],
  )

  return (
    <section className="stack-layout">
      <div className="section-head panel-header">
        <div>
          <h3>المؤشرات الرئيسية</h3>
          <p>قراءة تنفيذية سريعة للأرقام الحالية</p>
        </div>
      </div>

      <div className="metrics-highlight premium-highlight">
        <div>
          <span>القراءة العامة</span>
          <h4>الإبداع والابتكار في مرحلة نمو واعدة</h4>
          <p>
            تنوع الأنشطة والمشاركات والمبادرات الحالية يشير إلى وجود بيئة مناسبة للنمو، مع فرصة
            واضحة لتعظيم الأثر عبر التوسع في التفعيل وقياس النتائج بصورة أكثر انتظامًا.
          </p>
        </div>
      </div>

      <div className="grid three-cards">
        {cards.map((card) => (
          <article className="metric-card" key={card.title}>
            <p>{card.title}</p>
            <strong>{card.value}</strong>
            <span>{card.caption}</span>
          </article>
        ))}
      </div>

      <div className="panel-card recommendation-card">
        <div className="section-head">
          <h3>التوجه المقترح للمرحلة القادمة</h3>
          <p>نقاط مختصرة تدعم استكمال العرض التنفيذي</p>
        </div>
        <div className="recommendation-grid">
          <div>رفع عدد المبادرات النوعية المرتبطة بأثر تشغيلي واضح.</div>
          <div>تعزيز مشاركة الأقسام والأفراد عبر برامج تحفيز وتوثيق منظم.</div>
          <div>الربط بين الورش والمخرجات التنفيذية ومؤشرات الأداء.</div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app-shell" dir="rtl">
      <aside className="side-nav">
        <div className="side-top">
          <div className="brand-head">
            <img src="/logo.png" alt="شعار المجمع" className="brand-logo" />
            <div className="brand-text">
              <span>مجمع إرادة والصحة النفسية بالطائف</span>
              <strong>لوحة الإبداع والابتكار</strong>
            </div>
          </div>

          <TouchTabs page={page} setPage={setPage} />
        </div>

        <div className="side-note">
          مهيأة للعرض على شاشة لمس، وبأزرار كبيرة واضحة، ومناسبة للاجتماعات والزيارات القيادية.
        </div>
      </aside>

      <main className="content-area">
        {page === 'home' && <HomePage />}
        {page === 'initiatives' && <InitiativesPage />}
        {page === 'metrics' && <MetricsPage />}
      </main>
    </div>
  )
}
