"use client";

import { useEffect, useState } from "react";

type Language = "zh" | "ja" | "en";

const languageOptions: { code: Language; label: string; title: string }[] = [
  { code: "zh", label: "中", title: "切换为中文" },
  { code: "ja", label: "日", title: "日本語に切り替える" },
  { code: "en", label: "EN", title: "Switch to English" },
];

const translations = {
  zh: {
    languageLabel: "选择语言",
    nav: ["关于", "研究", "经历", "教学"],
    contact: "联系",
    location: "日本 · 东京 / 仙台",
    role: "环境系统与人工智能研究者",
    displayName: "王盛辉",
    nameReading: "Wáng Shènghuī",
    heroBefore: "利用",
    heroEmphasis: "数据、网络",
    heroAfter: "与人工智能探索可持续发展。",
    intro: "我研究复杂环境系统，在严谨研究、智能技术与现实行动之间建立连接。",
    explore: "探索我的研究",
    story: "了解我的故事",
    identityRole: "研究者 · 教育者 · 实践者",
    index: ["环境", "数据", "网络", "智能"],
    aboutLabel: "关于",
    aboutBefore: "我研究复杂环境系统如何运作，以及如何让它们",
    aboutHighlight: "更清晰、更智能、更具行动价值。",
    aboutP1: "我的研究连接环境科学、经济学、网络分析与人工智能。我利用数据理解区域、产业和供应链中的可持续发展挑战，并把证据转化为可用于决策的知识。",
    aboutP2: "我的视角来自中国与日本的学习、工作和生活。我相信环境研究不仅要解释问题，也应通过数据、系统思维与智能技术，帮助社会作出更好的决策。",
    capabilityLabel: "专业能力",
    capabilities: ["环境经济学", "多区域投入产出分析", "复杂网络分析", "机器学习", "可持续发展科学", "研究指导"],
    researchLabel: "研究",
    researchEyebrow: "研究兴趣",
    researchTitle: "从环境证据走向智能系统。",
    researchAreas: [
      { title: "环境系统", subtitle: "Environmental Systems", text: "理解区域、产业与人类活动之间的联系，以及这些联系所产生的环境影响。", tags: ["产业生态学", "碳中和", "MRIO"] },
      { title: "网络智能", subtitle: "Network Intelligence", text: "利用网络科学揭示复杂系统中的结构、责任与隐藏依赖关系。", tags: ["复杂网络", "数据分析", "供应链"] },
      { title: "可持续人工智能", subtitle: "AI for Sustainability", text: "探索机器学习与智能系统如何把环境证据转化为更好的现实决策。", tags: ["机器学习", "数字孪生", "工业AI"] },
    ],
    journeyLabel: "学术历程",
    journeyEyebrow: "教育与研究",
    journeyTitle: "跨越学科、文化与尺度持续学习。",
    education: [
      {
        year: "硕士",
        school: "东北大学",
        schoolSub: "环境科学研究科 · 先端环境创成学专攻",
        degree: "环境科学硕士",
        advisor: "导师 · 明日香壽川 教授",
        thesisLabel: "毕业论文",
        thesis: "日本自治体间交易中的内含CO₂转移研究",
        thesisOriginal: "日本自治体間の交易における内包CO₂移転に関する研究",
        methods: "多区域投入产出分析 · 复杂网络分析",
      },
      {
        year: "本科",
        school: "高崎经济大学",
        schoolSub: "地域政策学部 · 地域づくり学科",
        degree: "地域政策学学士",
        advisor: "导师 · 飯島明宏 教授",
        thesisLabel: "毕业论文",
        thesis: "不同环境教育背景下大学生环境友好行为的分类与比较——基于日本与中国大学生的问卷调查",
        thesisOriginal: "多変量解析による異なる環境教育における大学生の環境配慮行動の分類と比較",
        methods: "问卷调查 · 因子分析 · 聚类分析",
      },
    ],
    fieldEyebrow: "研究室之外",
    fieldTitle: "扎根于真实生活经验的研究。",
    fieldP1: "在学术道路之外，我曾在中国和日本从事塔吊操作、工厂流水线、餐饮、便利店、后厨、道路保安和搬家等一线工作。",
    fieldP2: "这些经历让我看到：环境问题从来不是孤立的技术问题，它与劳动、产业、城市和每个人的日常生活紧密相连。",
    fieldItems: ["建筑", "制造", "餐饮", "零售", "物流", "安保"],
    fieldLabel: "一线工作经历",
    teachingLabel: "教学",
    teachingEyebrow: "教育者与导师",
    teachingTitle: "帮助下一代找到真正值得研究的问题。",
    teachingP1: "我现任知日塾大学院部门环境学科负责人，组织研讨课程，并指导准备赴日攻读研究生的学生。",
    teachingP2: "我的工作包括环境学科教学、ゼミ组织、研究计划书指导与日本大学院升学准备，课程涵盖环境经济学、环境金融、环境管理等领域。",
    teachingTopics: ["环境经济学", "研究设计", "大学院升学指导", "学术表达"],
    contactEyebrow: "合作 / 联系",
    contactTitle: "让复杂的环境问题变得可以理解、可以行动。",
    contactCopy: "欢迎围绕环境系统、可持续人工智能、合作研究与研究生教育展开交流。",
    contactPending: "联系渠道将在确认后公开",
    backTop: "返回顶部",
    footerFocus: "环境系统 · 人工智能 · 可持续发展",
  },
  ja: {
    languageLabel: "言語を選択",
    nav: ["紹介", "研究", "経歴", "教育"],
    contact: "お問い合わせ",
    location: "日本 · 東京 / 仙台",
    role: "環境システム・AI研究者",
    displayName: "王　盛輝",
    nameReading: "おう　せいき",
    heroBefore: "",
    heroEmphasis: "データとネットワーク、AI",
    heroAfter: "から持続可能性を探究する。",
    intro: "複雑な環境システムを研究し、学術的知見、インテリジェント技術、そして社会での実践をつなぎます。",
    explore: "研究を見る",
    story: "私のストーリー",
    identityRole: "研究者 · 教育者 · 実践者",
    index: ["環境", "データ", "ネットワーク", "知能"],
    aboutLabel: "紹介",
    aboutBefore: "複雑な環境システムの仕組みを研究し、それを",
    aboutHighlight: "可視化し、知能化し、行動につながるものへ。",
    aboutP1: "環境科学、経済学、ネットワーク分析、人工知能を横断し、地域・産業・サプライチェーンにおける持続可能性の課題をデータから読み解きます。そして、得られた知見を意思決定に役立つ形へと翻訳します。",
    aboutP2: "中国と日本での学び、仕事、暮らしが私の視点を形づくりました。環境研究は問題を説明するだけでなく、データ、システム思考、インテリジェント技術によって、より良い社会的意思決定を支えるべきだと考えています。",
    capabilityLabel: "専門領域",
    capabilities: ["環境経済学", "多地域間産業連関分析", "複雑ネットワーク分析", "機械学習", "サステナビリティ学", "研究指導"],
    researchLabel: "研究",
    researchEyebrow: "研究関心",
    researchTitle: "環境のエビデンスから知的システムへ。",
    researchAreas: [
      { title: "環境システム", subtitle: "Environmental Systems", text: "地域、産業、人々のつながりが生み出す環境影響を理解します。", tags: ["産業エコロジー", "カーボンニュートラル", "MRIO"] },
      { title: "ネットワーク知能", subtitle: "Network Intelligence", text: "ネットワーク科学を用いて、複雑なシステムに潜む構造、責任、依存関係を明らかにします。", tags: ["複雑ネットワーク", "データ分析", "サプライチェーン"] },
      { title: "サステナビリティAI", subtitle: "AI for Sustainability", text: "機械学習とインテリジェントシステムが環境エビデンスをより良い意思決定へつなぐ可能性を探ります。", tags: ["機械学習", "デジタルツイン", "産業AI"] },
    ],
    journeyLabel: "学術経歴",
    journeyEyebrow: "教育と研究",
    journeyTitle: "分野、文化、スケールを越えて学ぶ。",
    education: [
      {
        year: "修士課程",
        school: "東北大学",
        schoolSub: "環境科学研究科 · 先端環境創成学専攻",
        degree: "環境科学修士",
        advisor: "指導教員 · 明日香壽川 教授",
        thesisLabel: "修士論文",
        thesis: "日本自治体間の交易における内包CO₂移転に関する研究",
        thesisOriginal: "Embodied CO₂ Transfers in Intermunicipal Trade in Japan",
        methods: "多地域間産業連関分析 · 複雑ネットワーク分析",
      },
      {
        year: "学士課程",
        school: "高崎経済大学",
        schoolSub: "地域政策学部 · 地域づくり学科",
        degree: "地域政策学士",
        advisor: "指導教員 · 飯島明宏 教授",
        thesisLabel: "卒業論文",
        thesis: "多変量解析による異なる環境教育における大学生の環境配慮行動の分類と比較",
        thesisOriginal: "日本・中国の大学生におけるアンケート調査から",
        methods: "アンケート調査 · 因子分析 · クラスター分析",
      },
    ],
    fieldEyebrow: "研究室の外で",
    fieldTitle: "現場での経験に根ざした研究。",
    fieldP1: "研究の道と並行して、中国と日本で建設、工場、飲食、コンビニ、調理、道路警備、引っ越しなど、さまざまな現場の仕事を経験しました。",
    fieldP2: "その経験から、環境問題は独立した技術課題ではなく、労働、産業、都市、そして一人ひとりの日常と深く結びついていることを学びました。",
    fieldItems: ["建設", "製造", "飲食", "小売", "物流", "警備"],
    fieldLabel: "現場経験",
    teachingLabel: "教育",
    teachingEyebrow: "教育者・メンター",
    teachingTitle: "次の世代が自分の研究課題を見つけるために。",
    teachingP1: "知日塾の大学院部門で環境学科責任者を務め、ゼミを運営し、日本の大学院進学を目指す学生を指導しています。",
    teachingP2: "環境学の授業、研究計画書の指導、大学院受験準備を担当し、環境経済学、環境金融、環境マネジメントなどを扱っています。",
    teachingTopics: ["環境経済学", "研究デザイン", "大学院進学指導", "アカデミック・コミュニケーション"],
    contactEyebrow: "共同研究 / お問い合わせ",
    contactTitle: "複雑な環境問題を、理解でき、行動できるものへ。",
    contactCopy: "環境システム、サステナビリティAI、共同研究、大学院教育についての対話を歓迎します。",
    contactPending: "連絡先は確認後に公開します",
    backTop: "トップへ戻る",
    footerFocus: "環境システム · AI · サステナビリティ",
  },
  en: {
    languageLabel: "Choose language",
    nav: ["About", "Research", "Journey", "Teaching"],
    contact: "Contact",
    location: "Tokyo / Sendai · Japan",
    role: "Environmental Systems & AI Researcher",
    displayName: "Shenghui Wang",
    nameReading: "",
    heroBefore: "Researching sustainability through",
    heroEmphasis: "data, networks",
    heroAfter: "and AI.",
    intro: "I study complex environmental systems and build bridges between rigorous research, intelligent technology and real-world action.",
    explore: "Explore my work",
    story: "My story",
    identityRole: "Researcher · Educator · Builder",
    index: ["Environment", "Data", "Networks", "Intelligence"],
    aboutLabel: "About",
    aboutBefore: "I study how complex environmental systems work — and how we can make them",
    aboutHighlight: "more visible, intelligent and actionable.",
    aboutP1: "My work connects environmental science, economics, network analysis and artificial intelligence. I use data to understand sustainability challenges across regions, industries and supply chains, then translate that evidence into knowledge people can act on.",
    aboutP2: "My perspective comes from studying, working and living across China and Japan. I believe environmental research should not only explain problems, but also help society make better decisions through data, systems thinking and intelligent technology.",
    capabilityLabel: "Capabilities",
    capabilities: ["Environmental Economics", "Multi-regional IO Analysis", "Complex Network Analysis", "Machine Learning", "Sustainability Science", "Research Mentoring"],
    researchLabel: "Research",
    researchEyebrow: "Research interests",
    researchTitle: "From environmental evidence to intelligent systems.",
    researchAreas: [
      { title: "Environmental Systems", subtitle: "环境系统", text: "Understanding the environmental consequences of how regions, industries and people are connected.", tags: ["Industrial Ecology", "Carbon Neutrality", "MRIO"] },
      { title: "Network Intelligence", subtitle: "网络智能", text: "Using network science to reveal structure, responsibility and hidden dependencies in complex systems.", tags: ["Complex Networks", "Data Analysis", "Supply Chains"] },
      { title: "AI for Sustainability", subtitle: "可持续人工智能", text: "Exploring how machine learning and intelligent systems can turn environmental evidence into better decisions.", tags: ["Machine Learning", "Digital Twins", "Industrial AI"] },
    ],
    journeyLabel: "Journey",
    journeyEyebrow: "Education & research",
    journeyTitle: "Learning across disciplines, cultures and scales.",
    education: [
      {
        year: "Master’s",
        school: "Tohoku University",
        schoolSub: "Graduate School of Environmental Studies · Advanced Environmental Studies",
        degree: "Master of Environmental Studies",
        advisor: "Supervisor · Prof. Jusen Asuka（明日香壽川 教授）",
        thesisLabel: "Thesis",
        thesis: "Embodied CO₂ Transfers in Intermunicipal Trade in Japan",
        thesisOriginal: "日本自治体間の交易における内包CO₂移転に関する研究",
        methods: "Multi-regional input–output analysis · Complex network analysis",
      },
      {
        year: "Bachelor’s",
        school: "Takasaki City University of Economics",
        schoolSub: "Faculty of Regional Policy · Department of Regional Development",
        degree: "Bachelor of Regional Policy",
        advisor: "Supervisor · Prof. Akihiro Iijima（飯島明宏 教授）",
        thesisLabel: "Thesis",
        thesis: "Comparing University Students’ Pro-environmental Behavior under Different Environmental Education",
        thesisOriginal: "多変量解析による異なる環境教育における大学生の環境配慮行動の分類と比較",
        methods: "Questionnaire research · Factor analysis · Cluster analysis",
      },
    ],
    fieldEyebrow: "Beyond the laboratory",
    fieldTitle: "Research grounded in lived experience.",
    fieldP1: "Before and alongside academia, I worked on construction sites, factory lines, in restaurants, convenience stores, kitchens, security and moving services across China and Japan.",
    fieldP2: "These experiences showed me that environmental problems are never isolated technical issues. They are inseparable from labor, industry, cities and everyday life.",
    fieldItems: ["Construction", "Manufacturing", "Food service", "Retail", "Logistics", "Security"],
    fieldLabel: "Selected frontline experience",
    teachingLabel: "Teaching",
    teachingEyebrow: "Educator & mentor",
    teachingTitle: "Helping the next generation find their research question.",
    teachingP1: "As Head of Environmental Studies in the graduate-school division at Zhinichi Juku, I lead seminars and mentor students preparing for graduate study in Japan.",
    teachingP2: "My teaching spans environmental economics, environmental finance and environmental management, with a focus on research design, proposal development and graduate-school preparation.",
    teachingTopics: ["Environmental Economics", "Research Design", "Graduate Mentoring", "Academic Communication"],
    contactEyebrow: "Collaboration / Contact",
    contactTitle: "Let’s make complex environmental problems understandable.",
    contactCopy: "Open to conversations about environmental systems, AI for sustainability, research collaboration and graduate education.",
    contactPending: "Contact channels will be published once confirmed",
    backTop: "Back to top",
    footerFocus: "Environmental Systems · AI · Sustainability",
  },
} as const;

const navTargets = ["about", "research", "journey", "teaching"];

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = translations[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("site-language") as Language | null;
    const browserLanguage = window.navigator.language.toLowerCase();
    const detected: Language = saved && saved in translations
      ? saved
      : browserLanguage.startsWith("ja")
        ? "ja"
        : browserLanguage.startsWith("zh")
          ? "zh"
          : "en";
    setLanguage(detected);
    document.documentElement.lang = detected === "zh" ? "zh-CN" : detected;
  }, []);

  const selectLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem("site-language", nextLanguage);
    document.documentElement.lang = nextLanguage === "zh" ? "zh-CN" : nextLanguage;
  };

  return (
    <main>
      <nav className="nav" aria-label={t.languageLabel}>
        <a className="monogram" href="#top" aria-label={`${t.displayName} — home`}>SW</a>
        <div className="nav-links">
          {t.nav.map((item, index) => <a href={`#${navTargets[index]}`} key={navTargets[index]}>{item}</a>)}
        </div>
        <div className="nav-actions">
          <div className="language-switcher" role="group" aria-label={t.languageLabel}>
            {languageOptions.map((option) => (
              <button
                className={language === option.code ? "active" : ""}
                key={option.code}
                onClick={() => selectLanguage(option.code)}
                title={option.title}
                type="button"
                aria-pressed={language === option.code}
              >
                {option.label}
              </button>
            ))}
          </div>
          <a className="nav-contact" href="#contact">{t.contact} <span aria-hidden="true">↗</span></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker"><span className="status-dot" aria-hidden="true" />{t.location}</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.role}</p>
            <h1>{t.heroBefore} <em>{t.heroEmphasis}</em> {t.heroAfter}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">{t.explore} <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#about">{t.story}</a>
            </div>
          </div>
          <div className="identity-card" aria-label={t.role}>
            <div className="identity-top">
              <div>
                <p className="identity-cn">{t.displayName}</p>
                {t.nameReading && <p className="identity-jp">{t.nameReading}</p>}
              </div>
              <span className="identity-mark">SW</span>
            </div>
            <div className="identity-orbit" aria-hidden="true">
              <span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit-core">S</span>
              <span className="orbit-node node-one" /><span className="orbit-node node-two" /><span className="orbit-node node-three" />
            </div>
            <div className="identity-bottom"><p>{t.identityRole}</p><span>{t.role}</span></div>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">{t.index.map((item) => <span key={item}>{item}</span>)}</div>
      </section>

      <section className="section about" id="about">
        <div className="section-label"><span>01</span><p>{t.aboutLabel}</p></div>
        <div className="about-content">
          <p className="statement">{t.aboutBefore} <span>{t.aboutHighlight}</span></p>
          <div className="about-columns"><p>{t.aboutP1}</p><p>{t.aboutP2}</p></div>
          <div className="capability-list" aria-label={t.capabilityLabel}>{t.capabilities.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="section research" id="research">
        <div className="section-label light"><span>02</span><p>{t.researchLabel}</p></div>
        <div className="research-heading"><p className="eyebrow light-text">{t.researchEyebrow}</p><h2>{t.researchTitle}</h2></div>
        <div className="research-grid">
          {t.researchAreas.map((area, index) => (
            <article className="research-card" key={area.title}>
              <div className="card-number">0{index + 1}</div>
              <div><p className="card-zh">{area.subtitle}</p><h3>{area.title}</h3><p className="card-text">{area.text}</p></div>
              <div className="card-tags">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-label"><span>03</span><p>{t.journeyLabel}</p></div>
        <div className="journey-content">
          <div className="journey-heading"><p className="eyebrow">{t.journeyEyebrow}</p><h2>{t.journeyTitle}</h2></div>
          <div className="timeline">
            {t.education.map((item) => (
              <article className="timeline-item" key={item.year}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-detail">
                  <h3>{item.school}</h3><p className="school-zh">{item.schoolSub}</p><p className="degree">{item.degree}</p><p className="advisor">{item.advisor}</p>
                  <div className="thesis-block"><span>{item.thesisLabel}</span><strong>{item.thesis}</strong><p>{item.thesisOriginal}</p></div>
                  <p className="methods">{item.methods}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="field-section" aria-labelledby="field-title">
        <div className="field-number" aria-hidden="true">08</div>
        <div className="field-copy"><p className="eyebrow light-text">{t.fieldEyebrow}</p><h2 id="field-title">{t.fieldTitle}</h2><p>{t.fieldP1}</p><p className="field-cn">{t.fieldP2}</p></div>
        <div className="field-list" aria-label={t.fieldLabel}>{t.fieldItems.map((item) => <span key={item}>{item}</span>)}</div>
      </section>

      <section className="section teaching" id="teaching">
        <div className="section-label"><span>04</span><p>{t.teachingLabel}</p></div>
        <div className="teaching-content">
          <div><p className="eyebrow">{t.teachingEyebrow}</p><h2>{t.teachingTitle}</h2></div>
          <div className="teaching-copy"><p>{t.teachingP1}</p><p>{t.teachingP2}</p><div className="teaching-topics">{t.teachingTopics.map((item) => <span key={item}>{item}</span>)}</div></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow light-text">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p className="contact-copy">{t.contactCopy}</p>
        <div className="contact-actions"><span>{t.contactPending}</span><a href="#top">{t.backTop} <span aria-hidden="true">↑</span></a></div>
      </section>

      <footer><p>© 2026 {t.displayName}</p><p>{t.footerFocus}</p><p>Tokyo / Sendai</p></footer>
    </main>
  );
}
