// The team. The team page, the ID card and the CV sheet all read from here.
//
//   gender      "m" or "f": picks the figure and the default portrait
//   photo       portrait under public/, e.g. "/team/menna.jpg" (square or 4:5). Empty shows the default portrait.
//   role        position, in Arabic and English (both are printed on the card)
//   demo        true while the CV below is placeholder content; shows a "Demo data" tag on the sheet
//   summary, experience, education, skills, languages, contact: the CV
const L = (ar, en) => ({ ar, en });
const DEMO_CONTACT = (id) => [
  { label: L("البريد", "Email"), value: id + "@example.com" },
  { label: L("المكتب", "Office"), value: "+966 11 000 0000" },
  { label: L("المدينة", "City"), value: L("الرياض", "Riyadh") },
];
const LANGS = [{ name: L("العربية", "Arabic"), level: L("اللغة الأم", "Native") }, { name: L("الإنجليزية", "English"), level: L("مهني", "Professional") }];

export const TEAM = [
  {
    id: "youssef", name: L("يوسف أبو حالي", "Youssef Abu Hali"), mark: "YA", tone: "#B99C16", gender: "m", photo: "/team/youssef.jpg", demo: true,
    role: L("ممثل الهيئة وقائد الفريق", "Authority Representative & Team Lead"),
    summary: L("ممثل الهيئة في المشروع وقائد الفريق كاملًا، بمن فيهم مديرو المشروع والحساب. يحدّد الأولويات والاتجاه، ويعتمد ما يُسلَّم، ويربط عمل الفريق بأهداف الهيئة وأصحاب القرار فيها.", "The Authority's representative on the project and the lead of the whole team, including the project and account managers. Sets the priorities and direction, approves what is delivered, and ties the team's work to the Authority's goals and its decision-makers."),
    experience: [
      { title: L("ممثل الهيئة وقائد الفريق", "Authority Representative & Team Lead"), place: L("الهيئة العامة للطرق", "Roads General Authority"), period: "2023 – الآن", periodEn: "2023 – now", note: L("قيادة فريق أنظمة الطرق، واعتماد النطاق والمخرجات، وعرض المنصة على قيادات الهيئة.", "Leads the Road Systems team, approves scope and deliverables, and presents the platform to the Authority's leadership.") },
      { title: L("مدير برامج التحول الرقمي", "Digital Transformation Programme Manager"), place: L("جهة حكومية", "Government entity"), period: "2018 – 2023", periodEn: "2018 – 2023", note: L("إدارة برامج أنظمة ومنصات رقمية، والحوكمة والمتابعة مع الجهات المنفّذة.", "Ran systems and digital platform programmes, with governance and follow-up of the delivery partners.") },
    ],
    education: [{ title: L("بكالوريوس هندسة", "BSc Engineering"), place: L("جامعة", "University"), period: "2012" }],
    skills: [{ name: "Leadership & direction", level: 96 }, { name: "Governance & approvals", level: 92 }, { name: "Stakeholder alignment", level: 94 }, { name: "Programme management", level: 90 }, { name: "Road sector operations", level: 88 }],
    languages: LANGS, contact: DEMO_CONTACT("youssef"),
  },
  {
    id: "amr", name: L("عمرو", "Amr"), mark: "AM", tone: "#4E738A", gender: "m", photo: "/team/amr.jpg", demo: true,
    role: L("مدير الحساب", "Account Manager"),
    summary: L("مدير حساب يتولّى العلاقة مع العميل: يفهم احتياجاته ويحوّلها إلى طلبات واضحة للفريق، ويتابع العقود والتجديدات ورضا المستفيدين. نقطة الاتصال الأولى بين الجهة المستفيدة وفريق المنصة.", "Account manager who owns the client relationship: understands the client's needs and turns them into clear requests for the team, and follows contracts, renewals and user satisfaction. The first point of contact between the client and the platform team."),
    experience: [
      { title: L("مدير الحساب", "Account Manager"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2023 – الآن", periodEn: "2023 – now", note: L("إدارة العلاقة مع الجهة المستفيدة، ومتابعة الطلبات والاعتمادات، وعرض ما يُنجَز على أصحاب القرار.", "Manages the relationship with the client, follows requests and approvals, and presents what is delivered to the decision-makers.") },
      { title: L("مسؤول حسابات العملاء", "Client Account Executive"), place: L("شركة تقنية", "Technology company"), period: "2018 – 2023", periodEn: "2018 – 2023", note: L("حسابات جهات حكومية: العروض والعقود، ومتابعة التسليم مع فرق التنفيذ.", "Government accounts: proposals and contracts, and following delivery with the implementation teams.") },
    ],
    education: [{ title: L("بكالوريوس إدارة الأعمال", "BBA Business Administration"), place: L("جامعة", "University"), period: "2018" }],
    skills: [{ name: "Client relationship management", level: 94 }, { name: "Requirements & expectations", level: 88 }, { name: "Contracts & renewals", level: 86 }, { name: "Presentations & communication", level: 92 }, { name: "Coordination with delivery teams", level: 88 }],
    languages: LANGS, contact: DEMO_CONTACT("amr"),
  },
  {
    id: "diab", name: L("دياب", "Diab"), mark: "DI", tone: "#35594f", gender: "m", photo: "/team/diab.jpg", demo: true,
    role: L("مدير المشروع", "Project Manager"),
    summary: L("مدير مشروع يقود تسليم المنصة من الخطة إلى التشغيل: نطاق العمل والجدول الزمني، توزيع المهام بين الفرق، ومتابعة المخاطر والتغييرات. يربط بين فريق التطوير وأصحاب المصلحة، ويحرص على أن يصل كل إصدار في موعده وبالجودة المطلوبة.", "Project manager leading the platform's delivery from plan to operation: scope and schedule, work across the teams, and tracking risks and changes. Connects the development team with the stakeholders and makes sure every release lands on time and at the expected quality."),
    experience: [
      { title: L("مدير المشروع", "Project Manager"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2023 – الآن", periodEn: "2023 – now", note: L("إدارة خطة المنصة ومراحل تسليمها، والتقارير الدورية لأصحاب المصلحة، وتنسيق العمل بين التطوير والبيانات والتصميم.", "Runs the platform plan and its delivery phases, the regular reports to stakeholders, and the coordination between development, data and design.") },
      { title: L("مدير مشاريع تقنية", "Technical Project Manager"), place: L("جهة استشارية", "Consultancy"), period: "2018 – 2023", periodEn: "2018 – 2023", note: L("تسليم مشاريع أنظمة حكومية: إدارة النطاق والتكلفة والمخاطر، واجتماعات المتابعة مع العميل.", "Delivered government systems projects: scope, cost and risk management, and follow-up meetings with the client.") },
      { title: L("منسّق مشاريع", "Project Coordinator"), place: L("جهة استشارية", "Consultancy"), period: "2015 – 2018", periodEn: "2015 – 2018", note: L("متابعة الجداول والمهام ومحاضر الاجتماعات، ودعم مدير المشروع في التقارير.", "Followed schedules, tasks and meeting minutes, and supported the project manager with reporting.") },
    ],
    education: [{ title: L("بكالوريوس نظم المعلومات", "BSc Information Systems"), place: L("جامعة", "University"), period: "2015" }],
    skills: [{ name: "Project planning & scheduling", level: 94 }, { name: "Stakeholder management", level: 92 }, { name: "Risk & change control", level: 88 }, { name: "Agile / Scrum delivery", level: 86 }, { name: "Reporting & governance", level: 90 }],
    languages: LANGS, contact: DEMO_CONTACT("diab"),
  },
  {
    id: "mohamed-sami", name: L("محمد سامي", "Mohamed Sami"), mark: "MS", tone: "#4D7F71", gender: "m", photo: "/team/mohamed-sami.jpg", demo: true,
    role: L("مطوّر Full-Stack", "Full-Stack Developer"),
    summary: L("مطوّر Full-Stack يبني الخدمات من قاعدة البيانات حتى الواجهة: واجهات REST بـ Node.js، خدمات التكامل مع الأنظمة الخارجية، وشاشات React التي تستهلكها. يهتم بالأداء، وبالمراقبة والتشغيل الموثوق في الإنتاج.", "Full-stack developer building services from the database to the screen: REST APIs in Node.js, integrations with external systems, and the React views that consume them. Cares about performance, monitoring and reliable operation in production."),
    experience: [
      { title: L("مطوّر Full-Stack", "Full-Stack Developer"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2024 – الآن", periodEn: "2024 – now", note: L("خدمة زمن الرحلة بين العدادات مع TomTom، وبوابة التكامل مع أنظمة العدّ والكاميرات، ولوحات المتابعة المرتبطة بها.", "Travel-time service between counters with TomTom, the integration gateway for counting and camera systems, and the dashboards on top of them.") },
      { title: L("مطوّر خلفيات وتكاملات", "Back-end & Integration Developer"), place: L("شركة حلول رقمية", "Digital solutions firm"), period: "2021 – 2024", periodEn: "2021 – 2024", note: L("خدمات مصغّرة وواجهات برمجية لمنصات حكومية، وربط أنظمة GIS بقواعد البيانات التشغيلية.", "Microservices and APIs for government platforms, connecting GIS systems to operational databases.") },
      { title: L("مطوّر ويب", "Web Developer"), place: L("شركة ناشئة", "Start-up"), period: "2019 – 2021", periodEn: "2019 – 2021", note: L("تطبيقات ويب كاملة بـ React و Node.js من التصميم حتى النشر.", "Complete web applications in React and Node.js, from design to deployment.") },
    ],
    education: [{ title: L("بكالوريوس هندسة الحاسبات", "BSc Computer Engineering"), place: L("جامعة", "University"), period: "2019" }],
    skills: [{ name: "Node.js / Express / NestJS", level: 92 }, { name: "React / TypeScript", level: 86 }, { name: "PostgreSQL / PostGIS", level: 84 }, { name: "REST, queues & integration", level: 88 }, { name: "Docker / CI-CD", level: 78 }],
    languages: LANGS, contact: DEMO_CONTACT("mohamed.sami"),
  },
  {
    id: "ahmed-darwish", name: L("أحمد درويش", "Ahmed Darwish"), mark: "AD", tone: "#B99C16", gender: "m", photo: "/team/ahmed-darwish.jpg", demo: true,
    role: L("مطوّر GIS وواجهات أمامية", "GIS & Front-end Developer"),
    summary: L("مطوّر GIS وواجهات أمامية يبني الخرائط التفاعلية ولوحات المعلومات الجغرافية على الويب. يجمع بين ArcGIS و MapLibre من جهة، و React و Three.js و GSAP من جهة أخرى، مع خلفية في تصميم تجربة المستخدم تجعل الواجهة واضحة ومتّسقة مع الهوية.", "GIS and front-end developer building interactive maps and geospatial dashboards for the web. Combines ArcGIS and MapLibre with React, Three.js and GSAP, with a UX design background that keeps interfaces clear and true to the identity."),
    experience: [
      { title: L("مطوّر GIS وواجهات أمامية", "GIS & Front-end Developer"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2026 – الآن", periodEn: "2026 – now", note: L("مركز التوثيق، شجرة أصول الطرق التفاعلية، خريطة التقسيمات الإدارية، ومرجع زمن الرحلة بين العدادات.", "This docs hub, the interactive road assets tree, the administrative boundaries map, and the travel-time reference.") },
      { title: L("مطوّر واجهات وخرائط ويب", "Front-end & Web Mapping Developer"), place: L("منصات حكومية", "Government platforms"), period: "2022 – 2026", periodEn: "2022 – 2026", note: L("منصات خدمات ولوحات معلومات جغرافية، ومكوّن خريطة موحّد يعمل عبر الخدمات.", "Service platforms and GIS dashboards, and a unified map component shared across services.") },
      { title: L("مصمم ومطوّر واجهات", "UI Designer & Developer"), place: L("مشاريع مستقلة", "Independent projects"), period: "2020 – 2022", periodEn: "2020 – 2022", note: L("مواقع وتطبيقات تفاعلية من التصميم حتى النشر.", "Interactive sites and applications from design to deployment.") },
    ],
    education: [{ title: L("بكالوريوس", "Bachelor's degree"), place: L("جامعة", "University"), period: "—" }],
    skills: [{ name: "React / TypeScript", level: 92 }, { name: "ArcGIS JS / Experience Builder", level: 88 }, { name: "MapLibre / web mapping", level: 86 }, { name: "Three.js / GSAP", level: 88 }, { name: "UI/UX & design systems", level: 90 }],
    languages: LANGS, contact: DEMO_CONTACT("ahmed.darwish"),
  },
  {
    id: "menna", name: L("منة", "Menna"), mark: "MN", tone: "#B99C16", gender: "f", photo: "/team/menna.jpg", demo: true,
    role: L("مصممة تجربة وواجهات المستخدم", "UI/UX Designer"),
    summary: L("مصممة UI/UX تحوّل المتطلبات إلى رحلات استخدام واضحة وواجهات متّسقة مع هوية الهيئة وكود المنصات. تعمل من البحث وخرائط الرحلة حتى النماذج التفاعلية وتسليم المواصفات للمطوّرين.", "UI/UX designer turning requirements into clear user journeys and interfaces consistent with the Authority identity and the Platforms Code. Works from research and journey maps through to interactive prototypes and developer handoff."),
    experience: [
      { title: L("مصممة UI/UX", "UI/UX Designer"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2023 – الآن", periodEn: "2023 – now", note: L("تصميم لوحة الصورة التشغيلية وشاشات إدارة الأصول، وبناء مكتبة المكوّنات في Figma.", "Designed the operations dashboard and asset management screens, and built the component library in Figma.") },
      { title: L("مصممة منتجات رقمية", "Digital Product Designer"), place: L("وكالة رقمية", "Digital agency"), period: "2020 – 2023", periodEn: "2020 – 2023", note: L("منصات خدمات حكومية بالعربية والإنجليزية، واختبارات قابلية الاستخدام مع المستفيدين.", "Government service platforms in Arabic and English, with usability testing with end users.") },
    ],
    education: [{ title: L("بكالوريوس التصميم الجرافيكي والوسائط الرقمية", "BA Graphic Design & Digital Media"), place: L("جامعة", "University"), period: "2020" }],
    skills: [{ name: "Figma & prototyping", level: 94 }, { name: "UX research & testing", level: 84 }, { name: "Design systems", level: 88 }, { name: "Arabic / RTL interfaces", level: 90 }, { name: "Accessibility (WCAG)", level: 78 }],
    languages: LANGS, contact: DEMO_CONTACT("menna"),
  },
  {
    id: "moamen", name: L("مؤمن", "Moamen"), mark: "MO", tone: "#76777A", gender: "m", photo: "/team/moamen.jpg", demo: true,
    role: L("خبير نظم المعلومات الجغرافية", "GIS Expert"),
    summary: L("خبير نظم المعلومات الجغرافية، يقود البيانات المكانية في المنصة من التصميم إلى النشر: نموذج بيانات أصول الطرق، قاعدة البيانات الجغرافية، طبقات التقسيمات الإدارية، وخدمات الخرائط التي تعتمد عليها التطبيقات. يضع معايير الجودة والترميز، ويؤتمت التدقيق والتحديث.", "GIS expert leading the platform's spatial data from design to publishing: the road asset data model, the geodatabase, the administrative boundary layers, and the map services the applications rely on. Sets the quality and coding standards and automates validation and updates."),
    experience: [
      { title: L("خبير نظم المعلومات الجغرافية", "GIS Expert"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2024 – الآن", periodEn: "2024 – now", note: L("قيادة نموذج بيانات أصول الطرق (297 نوع أصل في 3 أقسام)، وطبقات التقسيمات الإدارية بالدقة الكاملة، وخدمات الخرائط للمنصة.", "Leads the road asset data model (297 asset types in 3 sections), the full-precision administrative boundary layers, and the platform's map services.") },
      { title: L("أخصائي أول نظم المعلومات الجغرافية", "Senior GIS Specialist"), place: L("جهة استشارية", "Consultancy"), period: "2019 – 2024", periodEn: "2019 – 2024", note: L("تصميم قواعد البيانات الجغرافية، ترحيل البيانات وتوحيد المساقط والترميز، ونشر الخدمات على ArcGIS Enterprise.", "Geodatabase design, data migration with projection and coding harmonisation, and publishing services on ArcGIS Enterprise.") },
      { title: L("محلل بيانات مكانية", "Spatial Data Analyst"), place: L("جهة استشارية", "Consultancy"), period: "2015 – 2019", periodEn: "2015 – 2019", note: L("تدقيق جودة البيانات والطوبولوجيا، والتحليل المكاني وإعداد الخرائط.", "Data quality and topology checks, spatial analysis and map production.") },
    ],
    education: [{ title: L("بكالوريوس نظم المعلومات الجغرافية", "BSc Geographic Information Systems"), place: L("جامعة", "University"), period: "2015" }],
    skills: [{ name: "ArcGIS Pro / Enterprise", level: 96 }, { name: "Geodatabase & data model design", level: 94 }, { name: "Data QA & topology", level: 93 }, { name: "Python (ArcPy) / FME", level: 88 }, { name: "PostGIS / SQL", level: 86 }, { name: "Linear referencing (LRS)", level: 84 }],
    languages: LANGS, contact: DEMO_CONTACT("moamen"),
  },
  {
    id: "muyassar", name: L("مُيَسَّر", "Muyassar"), mark: "MY", tone: "#6b5a8a", gender: "f", veil: "niqab", photo: "", demo: true,
    role: L("أخصائية الأمن السيبراني", "Cybersecurity Specialist"),
    summary: L("أخصائية أمن سيبراني تحرص على أن تبقى المنصة وبياناتها آمنة: مراجعة الصلاحيات والوصول، متابعة الضوابط الأمنية ومتطلبات الامتثال، وتقييم المخاطر قبل كل إصدار. تعمل مع فريق التطوير والبنية التحتية ليكون الأمان جزءًا من العمل منذ بدايته.", "Cybersecurity specialist who keeps the platform and its data secure: reviews permissions and access, follows the security controls and compliance requirements, and assesses risk before every release. Works with the development and infrastructure teams so that security is part of the work from the start."),
    experience: [
      { title: L("أخصائية الأمن السيبراني", "Cybersecurity Specialist"), place: L("فريق أنظمة الطرق", "Road Systems team"), period: "2024 – الآن", periodEn: "2024 – now", note: L("مراجعة أمن المنصة وتكاملاتها، وإدارة الصلاحيات والهويات، ومتابعة معالجة الملاحظات الأمنية مع الفريق.", "Reviews the security of the platform and its integrations, manages identities and permissions, and follows the closure of security findings with the team.") },
      { title: L("محللة أمن معلومات", "Information Security Analyst"), place: L("جهة حكومية", "Government entity"), period: "2021 – 2024", periodEn: "2021 – 2024", note: L("تقييم المخاطر والثغرات، ومراقبة الأحداث الأمنية، وإعداد تقارير الامتثال.", "Risk and vulnerability assessment, security event monitoring, and compliance reporting.") },
    ],
    education: [{ title: L("بكالوريوس الأمن السيبراني", "BSc Cybersecurity"), place: L("جامعة", "University"), period: "2021" }],
    skills: [{ name: "Security controls & compliance", level: 92 }, { name: "Identity & access management", level: 90 }, { name: "Risk & vulnerability assessment", level: 88 }, { name: "Security monitoring", level: 86 }, { name: "Secure integration review", level: 84 }],
    languages: LANGS, contact: DEMO_CONTACT("muyassar"),
  },
];
