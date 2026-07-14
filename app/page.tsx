const researchAreas = [
  {
    number: "01",
    title: "Environmental Systems",
    zh: "环境系统",
    text: "Understanding the environmental consequences of how regions, industries and people are connected.",
    tags: ["Industrial Ecology", "Carbon Neutrality", "MRIO"],
  },
  {
    number: "02",
    title: "Network Intelligence",
    zh: "网络智能",
    text: "Using network science to reveal structure, responsibility and hidden dependencies in complex systems.",
    tags: ["Complex Networks", "Data Analysis", "Supply Chains"],
  },
  {
    number: "03",
    title: "AI for Sustainability",
    zh: "可持续人工智能",
    text: "Exploring how machine learning and intelligent systems can turn environmental evidence into better decisions.",
    tags: ["Machine Learning", "Digital Twins", "Industrial AI"],
  },
];

const education = [
  {
    year: "Master’s",
    school: "Tohoku University",
    schoolZh: "东北大学 · 环境科学研究科",
    detail: "Environmental Studies / 先端環境創成学専攻",
    advisor: "Supervisor · Prof. Jusen Asuka（明日香壽川 教授）",
    thesis: "Embodied CO₂ Transfers in Intermunicipal Trade in Japan",
    thesisJa: "日本自治体間の交易における内包CO₂移転に関する研究",
    methods: "Multi-regional input–output analysis · Complex network analysis",
  },
  {
    year: "Bachelor’s",
    school: "Takasaki City University of Economics",
    schoolZh: "高崎经济大学 · 地域政策学部",
    detail: "Regional Development / 地域づくり学科",
    advisor: "Supervisor · Prof. Akihiro Iijima（飯島明宏 教授）",
    thesis: "Comparing University Students’ Pro-environmental Behavior in Japan and China",
    thesisJa: "多変量解析による異なる環境教育における大学生の環境配慮行動の分類と比較",
    methods: "Questionnaire research · Factor analysis · Cluster analysis",
  },
];

const capabilities = [
  "Environmental Economics",
  "Multi-regional IO Analysis",
  "Complex Network Analysis",
  "Machine Learning",
  "Sustainability Science",
  "Research Mentoring",
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="monogram" href="#top" aria-label="Shenghui Wang — home">
          SW
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#journey">Journey</a>
          <a href="#teaching">Teaching</a>
        </div>
        <a className="nav-contact" href="#contact">
          Contact <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker reveal">
          <span className="status-dot" aria-hidden="true" />
          Tokyo / Sendai · Japan
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Environmental Systems &amp; AI Researcher</p>
            <h1>
              Researching sustainability through <em>data, networks</em> and AI.
            </h1>
            <p className="hero-intro">
              I study complex environmental systems and build bridges between
              rigorous research, intelligent technology and real-world action.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href="#about">
                我的故事
              </a>
            </div>
          </div>
          <div className="identity-card" aria-label="Identity and focus">
            <div className="identity-top">
              <div>
                <p className="identity-cn">王盛辉</p>
                <p className="identity-jp">王 盛辉（おう せいき）</p>
              </div>
              <span className="identity-mark">SW</span>
            </div>
            <div className="identity-orbit" aria-hidden="true">
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="orbit-core">S</span>
              <span className="orbit-node node-one" />
              <span className="orbit-node node-two" />
              <span className="orbit-node node-three" />
            </div>
            <div className="identity-bottom">
              <p>Shenghui Wang</p>
              <span>Researcher · Educator · Builder</span>
            </div>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>ENVIRONMENT</span>
          <span>DATA</span>
          <span>NETWORKS</span>
          <span>INTELLIGENCE</span>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-label">
          <span>01</span>
          <p>About / 关于</p>
        </div>
        <div className="about-content">
          <p className="statement">
            I study how complex environmental systems work — and how we can
            make them <span>more visible, intelligent and actionable.</span>
          </p>
          <div className="about-columns">
            <p>
              My work connects environmental science, economics, network
              analysis and artificial intelligence. I use data to understand
              sustainability challenges across regions, industries and supply
              chains, then translate that evidence into knowledge people can
              act on.
            </p>
            <p>
              我的视角来自中国与日本的学习、工作和生活。我相信环境研究不仅要解释问题，也应通过数据、系统思维与智能技术，帮助社会作出更好的决策。
            </p>
          </div>
          <div className="capability-list" aria-label="Capabilities">
            {capabilities.map((capability) => (
              <span key={capability}>{capability}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="section-label light">
          <span>02</span>
          <p>Research / 研究</p>
        </div>
        <div className="research-heading">
          <p className="eyebrow light-text">Research interests</p>
          <h2>From environmental evidence to intelligent systems.</h2>
        </div>
        <div className="research-grid">
          {researchAreas.map((area) => (
            <article className="research-card" key={area.number}>
              <div className="card-number">{area.number}</div>
              <div>
                <p className="card-zh">{area.zh}</p>
                <h3>{area.title}</h3>
                <p className="card-text">{area.text}</p>
              </div>
              <div className="card-tags">
                {area.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-label">
          <span>03</span>
          <p>Journey / 学术历程</p>
        </div>
        <div className="journey-content">
          <div className="journey-heading">
            <p className="eyebrow">Education &amp; research</p>
            <h2>Learning across disciplines, cultures and scales.</h2>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.year}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-detail">
                  <h3>{item.school}</h3>
                  <p className="school-zh">{item.schoolZh}</p>
                  <p className="degree">{item.detail}</p>
                  <p className="advisor">{item.advisor}</p>
                  <div className="thesis-block">
                    <span>Thesis</span>
                    <strong>{item.thesis}</strong>
                    <p>{item.thesisJa}</p>
                  </div>
                  <p className="methods">{item.methods}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="field-section" aria-labelledby="field-title">
        <div className="field-number" aria-hidden="true">08</div>
        <div className="field-copy">
          <p className="eyebrow light-text">Beyond the laboratory</p>
          <h2 id="field-title">Research grounded in lived experience.</h2>
          <p>
            Before and alongside academia, I worked on construction sites,
            factory lines, in restaurants, convenience stores, kitchens,
            security and moving services across China and Japan.
          </p>
          <p className="field-cn">
            这些一线经历让我看到：环境问题从来不是孤立的技术问题，它与劳动、产业、城市和每个人的日常生活紧密相连。
          </p>
        </div>
        <div className="field-list" aria-label="Selected frontline experience">
          <span>Construction</span>
          <span>Manufacturing</span>
          <span>Food service</span>
          <span>Retail</span>
          <span>Logistics</span>
          <span>Security</span>
        </div>
      </section>

      <section className="section teaching" id="teaching">
        <div className="section-label">
          <span>04</span>
          <p>Teaching / 教学</p>
        </div>
        <div className="teaching-content">
          <div>
            <p className="eyebrow">Educator &amp; mentor</p>
            <h2>Helping the next generation find their research question.</h2>
          </div>
          <div className="teaching-copy">
            <p>
              As Head of Environmental Studies in the graduate-school division
              at Zhinichi Juku, I lead seminars and mentor students preparing
              for graduate study in Japan.
            </p>
            <p>
              在知日塾大学院部门，我负责环境学科教学、ゼミ组织、研究计划书指导与日本大学院升学准备，课程涵盖环境经济学、环境金融、环境管理等领域。
            </p>
            <div className="teaching-topics">
              <span>Environmental Economics</span>
              <span>Research Design</span>
              <span>Graduate Mentoring</span>
              <span>Academic Communication</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow light-text">Collaboration / 联系</p>
        <h2>Let’s make complex environmental problems understandable.</h2>
        <p className="contact-copy">
          Open to conversations about environmental systems, AI for
          sustainability, research collaboration and graduate education.
        </p>
        <div className="contact-actions">
          <span>联系渠道将在确认后公开</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </section>

      <footer>
        <p>© 2026 Shenghui Wang</p>
        <p>Environmental Systems · AI · Sustainability</p>
        <p>Tokyo / Sendai</p>
      </footer>
    </main>
  );
}
