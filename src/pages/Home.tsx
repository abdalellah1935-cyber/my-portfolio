import { useState, useEffect } from "react";

import imgAvatar from "@assets/Snapchat-430424436_1775833690481.jpg";
import imgGraduation from "@assets/img20260410_11235462_1775818105618.jpg";
import imgTraining from "@assets/img20260410_11271355_1775818105671.jpg";
import imgIcdl from "@assets/img20260410_11195989_1775818105714.jpg";
import imgCcnaIntro from "@assets/img20260410_11091197_1775818105740.jpg";
import imgCcnaConnect from "@assets/img20260410_11103744_1775818105785.jpg";
import imgCcnaScale from "@assets/img20260410_11130626_1775818105806.jpg";
import imgCcnaEss from "@assets/img20260410_11145723_1775818105827.jpg";
import imgItEss from "@assets/img20260410_11075397_1775818105848.jpg";
import imgCcnaCyber from "@assets/img20260410_11060524_1775818105871.jpg";

const certImagesResolved = [
  { src: imgGraduation, labelAr: "شهادة التخرج - جامعة الملك عبد العزيز", labelEn: "Graduation Certificate - King Abdulaziz University" },
  { src: imgTraining, labelAr: "شهادة التدريب - شركة عبدالله هاشم", labelEn: "Training Certificate - Abdullah Hashim Co." },
  { src: imgIcdl, labelAr: "شهادة ICDL", labelEn: "ICDL Certificate" },
  { src: imgCcnaIntro, labelAr: "CCNA - مقدمة الشبكات", labelEn: "CCNA - Introduction to Networks" },
  { src: imgCcnaConnect, labelAr: "CCNA - ربط الشبكات", labelEn: "CCNA - Connecting Networks" },
  { src: imgCcnaScale, labelAr: "CCNA - تطوير الشبكات", labelEn: "CCNA - Scaling Networks" },
  { src: imgCcnaEss, labelAr: "CCNA - أساسيات التوجيه والتبديل", labelEn: "CCNA - Routing and Switching Essentials" },
  { src: imgItEss, labelAr: "CCNA - أساسيات تقنية المعلومات", labelEn: "CCNA - IT Essentials" },
  { src: imgCcnaCyber, labelAr: "CCNA - عمليات الأمن السيبراني", labelEn: "CCNA - Cybersecurity Operations" },
];

const content = {
  ar: {
    dir: "rtl" as const,
    name: "عبدالإله احمد سيد رمضان",
    title: "متخصص تقنية معلومات وشبكات حاسوب",
    subtitle: "دبلوم شبكات الحاسوب · جامعة الملك عبد العزيز",
    tagline: "خبرة واسعة في تقنية المعلومات، إدارة المتاجر الإلكترونية، الدعم الفني، وخدمة العملاء",
    nav: { about: "نبذة عني", experience: "الخبرات", education: "التعليم", certifications: "الشهادات", skills: "المهارات", contact: "تواصل معي" },
    about: {
      heading: "نبذة عني",
      text: "أنا عبدالإله احمد سيد رمضان، متخصص في تقنية المعلومات وشبكات الحاسوب، حاصل على دبلوم من كلية الحاسبات وتقنية المعلومات بجامعة الملك عبد العزيز بتقدير جيد جدًا (4.00). أمتلك خبرة متنوعة تشمل إدارة المتاجر الإلكترونية، خدمة العملاء، الشحن الدولي، وإدخال البيانات، إضافة إلى خبرة تقنية تمتد 7 سنوات في الدعم الفني للأجهزة والبرمجيات.",
    },
    experience: {
      heading: "الخبرات العملية",
      items: [
        { company: "شركة عبدالله هاشم المحدودة (وكالة هوندا)", role: "مدخل بيانات - نظام Oracle", duration: "3 سنوات", description: "إدخال البيانات ومعالجتها على نظام Oracle، ضمان دقة وجودة البيانات، وإعداد التقارير الدورية." },
        { company: "شركة BLS لخدمات الشحن", role: "مسؤول الشحن الدولي", duration: "سنتان", description: "الإشراف على عمليات الشحن الدولي، التنسيق مع الموردين والعملاء، وتتبع الشحنات وحل المشكلات." },
        { company: "شركة اتصالات الإماراتية &e", role: "متدرب خدمة عملاء", duration: "3 أشهر", description: "التدريب العملي في خدمة العملاء، التعامل مع استفسارات العملاء وحل مشاكلهم باحترافية." },
        { company: "إدارة المتاجر الإلكترونية", role: "مدير متجر إلكتروني - منصة سلة", duration: "سنتان", description: "إدارة المتاجر على منصة سلة شاملة بوابات الدفع (تمارا وتابي)، الإشراف على الطلبات والمرتجعات، إضافة المنتجات." },
        { company: "خدمة عملاء المتاجر الإلكترونية", role: "أخصائي خدمة عملاء", duration: "سنتان", description: "حل مشاكل العملاء والرد على الاستفسارات عبر جميع قنوات التواصل، وضمان رضا العملاء." },
      ],
    },
    education: {
      heading: "التعليم",
      items: [{ degree: "دبلوم - شبكات الحاسوب", institution: "جامعة الملك عبد العزيز", faculty: "كلية الحاسبات وتقنية المعلومات", year: "2019 / 2020", gpa: "4.00 - جيد جداً" }],
    },
    certifications: {
      heading: "الشهادات والدورات",
      ciscoHeading: "دورات Cisco Networking Academy",
      ciscoItems: ["CCNA IT Essentials", "CCNA Cybersecurity Operations", "CCNA Introduction to Networks", "CCNA Routing and Switching Essentials", "CCNA Scaling Networks", "CCNA Connecting Networks"],
      otherHeading: "شهادات أخرى",
      otherItems: [
        { name: "شهادة ICDL", detail: "أساسيات الحاسوب، أمن المعلومات، Office" },
        { name: "شهادة احتراف Microsoft Office", detail: "" },
      ],
      galleryHeading: "صور الشهادات الأصلية",
    },
    skills: {
      heading: "المهارات",
      techHeading: "المهارات التقنية",
      techItems: [
        { name: "الدعم الفني (Hardware & Software)", level: 90 },
        { name: "شبكات الحاسوب (CCNA)", level: 85 },
        { name: "نظام Windows وAndroid", level: 90 },
        { name: "إدارة المتاجر الإلكترونية (سلة)", level: 85 },
        { name: "نظام Oracle (إدخال البيانات)", level: 80 },
        { name: "Microsoft Office", level: 90 },
        { name: "أمن المعلومات والشبكات", level: 75 },
      ],
      softHeading: "المهارات الشخصية",
      softItems: ["الجدية والانضباط", "سرعة التعلم والتأقلم", "إدارة الوقت", "اللباقة وحسن التصرف"],
      langHeading: "اللغات",
      langItems: [{ name: "العربية", level: "لغة أم" }, { name: "الإنجليزية", level: "B2 - متقدم" }],
    },
    contact: { heading: "تواصل معي", text: "هل تريد التواصل أو التعاون؟ يسعدني سماعك", btnLabel: "راسلني عبر البريد" },
    stats: [
      { value: "7+", label: "سنوات خبرة تقنية" },
      { value: "5+", label: "مجالات عمل" },
      { value: "4.00", label: "معدل تراكمي" },
      { value: "6+", label: "شهادات مهنية" },
    ],
  },
  en: {
    dir: "ltr" as const,
    name: "Abdalellah Ahmed Said Ramadan",
    title: "IT & Computer Networks Specialist",
    subtitle: "Diploma in Computer Networks · King Abdulaziz University",
    tagline: "Experienced in IT Support, E-commerce Management, International Shipping & Customer Service",
    nav: { about: "About", experience: "Experience", education: "Education", certifications: "Certificates", skills: "Skills", contact: "Contact" },
    about: {
      heading: "About Me",
      text: "I am Abdalellah Ahmed Said Ramadan, an IT and Computer Networks specialist holding a Diploma from the Faculty of Computing & Information Technology at King Abdulaziz University with a GPA of 4.00 (Very Good). I bring diverse experience across e-commerce management, customer service, international shipping, data entry, and 7 years of technical support expertise in hardware and software.",
    },
    experience: {
      heading: "Work Experience",
      items: [
        { company: "Abdullah Hashim Co. Ltd. (Honda Agency)", role: "Data Entry Specialist - Oracle System", duration: "3 Years", description: "Data entry and processing on Oracle ERP system, ensuring data accuracy and quality, generating periodic reports." },
        { company: "BLS Shipping Services", role: "International Shipping Coordinator", duration: "2 Years", description: "Overseeing international shipping operations, coordinating with suppliers and clients, tracking shipments and resolving logistics issues." },
        { company: "Emirates Telecom &e", role: "Customer Service Trainee", duration: "3 Months", description: "Practical training in customer service, handling customer inquiries and resolving issues professionally." },
        { company: "E-commerce Store Management", role: "E-commerce Manager - Salla Platform", duration: "2 Years", description: "Managing online stores on Salla platform including payment gateways (Tamara & Tabby), overseeing orders, returns, and product listings." },
        { company: "E-commerce Customer Service", role: "Customer Service Specialist", duration: "2 Years", description: "Resolving customer issues and responding to inquiries across all channels, ensuring high customer satisfaction." },
      ],
    },
    education: {
      heading: "Education",
      items: [{ degree: "Diploma - Computer Networks", institution: "King Abdulaziz University", faculty: "Faculty of Computing & Information Technology", year: "2019 / 2020", gpa: "GPA: 4.00 - Very Good" }],
    },
    certifications: {
      heading: "Certifications & Courses",
      ciscoHeading: "Cisco Networking Academy Courses",
      ciscoItems: ["CCNA IT Essentials", "CCNA Cybersecurity Operations", "CCNA Introduction to Networks", "CCNA Routing and Switching Essentials", "CCNA Scaling Networks", "CCNA Connecting Networks"],
      otherHeading: "Other Certifications",
      otherItems: [
        { name: "ICDL Certificate", detail: "Computer Essentials, Cyber Security, Office Essentials" },
        { name: "Microsoft Office Professional Certificate", detail: "" },
      ],
      galleryHeading: "Original Certificate Images",
    },
    skills: {
      heading: "Skills",
      techHeading: "Technical Skills",
      techItems: [
        { name: "Technical Support (Hardware & Software)", level: 90 },
        { name: "Computer Networks (CCNA)", level: 85 },
        { name: "Windows & Android Systems", level: 90 },
        { name: "E-commerce Management (Salla)", level: 85 },
        { name: "Oracle ERP (Data Entry)", level: 80 },
        { name: "Microsoft Office Suite", level: 90 },
        { name: "Cybersecurity & Network Security", level: 75 },
      ],
      softHeading: "Soft Skills",
      softItems: ["Professionalism & Discipline", "Fast Learning & Adaptability", "Time Management", "Tact & Good Judgment"],
      langHeading: "Languages",
      langItems: [{ name: "Arabic", level: "Native" }, { name: "English", level: "B2 - Upper Intermediate" }],
    },
    contact: { heading: "Get in Touch", text: "Want to connect or collaborate? I'd love to hear from you.", btnLabel: "Send Email" },
    stats: [
      { value: "7+", label: "Years Technical Exp." },
      { value: "5+", label: "Work Domains" },
      { value: "4.00", label: "GPA Score" },
      { value: "6+", label: "Certificates" },
    ],
  },
};

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<null | { src: string; label: string }>(null);
  const [scrolled, setScrolled] = useState(false);

  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = () => setMenuOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const navItems = [
    { key: "about", id: "about" },
    { key: "experience", id: "experience" },
    { key: "education", id: "education" },
    { key: "certifications", id: "certifications" },
    { key: "skills", id: "skills" },
    { key: "contact", id: "contact" },
  ];

  return (
    <div dir={t.dir} className="min-h-screen bg-background text-foreground">

      {/* ── Navbar ─────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border/40" : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">

          <div />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5">
            {navItems.map(({ key, id }) => (
              <button
                key={key}
                onClick={() => scrollTo(id)}
                className={`nav-link text-sm font-medium ${scrolled ? "text-foreground hover:text-primary" : "text-white/80 hover:text-white"}`}
              >
                {t.nav[key as keyof typeof t.nav]}
              </button>
            ))}
            {/* Lang toggle desktop */}
            <div className="flex gap-1 bg-white/15 rounded-full p-1">
              <button className={`lang-btn ${lang === "ar" ? "active" : ""}`} onClick={() => setLang("ar")}>عربي</button>
              <button className={`lang-btn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
            </div>
          </div>

          {/* Mobile right side: lang + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex gap-1 bg-white/15 rounded-full p-0.5">
              <button className={`lang-btn text-xs !px-3 !py-1 ${lang === "ar" ? "active" : ""}`} onClick={() => setLang("ar")}>عربي</button>
              <button className={`lang-btn text-xs !px-3 !py-1 ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpen(v => !v); }}
              className={`w-9 h-9 rounded-lg flex flex-col items-center justify-center gap-1.5 ${scrolled ? "text-foreground" : "text-white"}`}
              aria-label="menu"
            >
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div
            className="md:hidden bg-card backdrop-blur-xl border-t border-border/30 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navItems.map(({ key, id }) => (
                <button
                  key={key}
                  onClick={() => scrollTo(id)}
                  className="w-full text-start py-3 px-3 rounded-xl text-sm font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {t.nav[key as keyof typeof t.nav]}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="hero-gradient min-h-screen flex flex-col justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-amber-300 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-20 relative z-10 w-full">

          {/* Content grid: text on top on mobile, side by side on desktop */}
          <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">

            {/* Text */}
            <div className="animate-fade-in-up text-center md:text-start">
              <div className="inline-block px-3 py-1.5 rounded-full bg-white/15 text-white/90 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                {t.subtitle}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3 sm:mb-4">
                {t.name}
              </h1>
              <h2 className="text-base sm:text-xl md:text-2xl text-amber-300 font-semibold mb-4 sm:mb-6">{t.title}</h2>
              <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">{t.tagline}</p>
              <div className="flex gap-3 flex-wrap justify-center md:justify-start">
                <button
                  onClick={() => scrollTo("experience")}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  {t.nav.experience}
                </button>
                <button
                  onClick={() => scrollTo("contact")}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl border border-white/30 transition-all duration-300 text-sm sm:text-base"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>

            {/* Avatar */}
            <div className="animate-fade-in-up delay-200 flex justify-center">
              <div className="relative">
                <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden relative">
                  <img src={imgAvatar} alt="Abdalellah Ramadan" className="w-full h-full object-cover object-top" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-1.5 text-center">
                    <span className="text-white font-semibold text-xs sm:text-sm">IT Specialist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
            {t.stats.map((s, i) => (
              <div key={i} className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white mb-0.5 sm:mb-1">{s.value}</div>
                <div className="text-xs sm:text-sm text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────────── */}
      <section id="about" className="py-14 sm:py-20 bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{t.about.heading}</h2>
            <div className="section-divider" />
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12">
            <p className="text-sm sm:text-base lg:text-lg text-foreground/80 leading-relaxed">{t.about.text}</p>
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────── */}
      <section id="experience" className="py-14 sm:py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{t.experience.heading}</h2>
            <div className="section-divider" />
          </div>
          <div className="space-y-4 sm:space-y-6">
            {t.experience.items.map((item, i) => (
              <div key={i} className="card-hover bg-card rounded-2xl p-5 sm:p-6 shadow-sm border border-border/50 flex gap-4">
                <div className="flex flex-col items-center pt-1">
                  <div className="timeline-dot" />
                  {i < t.experience.items.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">{item.company}</h3>
                      <p className="text-primary font-semibold text-sm sm:text-base">{item.role}</p>
                    </div>
                    <span className="flex-shrink-0 inline-flex items-center px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs sm:text-sm font-semibold">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────────── */}
      <section id="education" className="py-14 sm:py-20 bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{t.education.heading}</h2>
            <div className="section-divider" />
          </div>
          {t.education.items.map((item, i) => (
            <div key={i} className="card-hover bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white/90 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                    🎓 {item.year}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">{item.degree}</h3>
                  <p className="text-white/90 text-base sm:text-lg font-semibold mb-1">{item.institution}</p>
                  <p className="text-white/70 text-sm">{item.faculty}</p>
                </div>
                <div className="bg-amber-400 text-gray-900 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-2 sm:py-3 font-bold text-base sm:text-lg self-start">
                  {item.gpa}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Certifications ─────────────────────────────────────── */}
      <section id="certifications" className="py-14 sm:py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{t.certifications.heading}</h2>
            <div className="section-divider" />
          </div>

          {/* Cisco */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center gap-2">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs sm:text-sm font-bold">C</span>
              {t.certifications.ciscoHeading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {t.certifications.ciscoItems.map((cert, i) => (
                <div key={i} className="card-hover bg-card rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm border border-border/50 flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 text-base sm:text-lg">🌐</span>
                  </div>
                  <span className="font-semibold text-foreground text-xs sm:text-sm">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Other certs */}
          <div className="mb-8 sm:mb-12">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">{t.certifications.otherHeading}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {t.certifications.otherItems.map((cert, i) => (
                <div key={i} className="card-hover bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm border border-border/50">
                  <div className="flex items-center gap-3 mb-1 sm:mb-2">
                    <span className="text-xl sm:text-2xl">🏆</span>
                    <h4 className="font-bold text-foreground text-sm sm:text-base">{cert.name}</h4>
                  </div>
                  {cert.detail && <p className="text-muted-foreground text-xs sm:text-sm">{cert.detail}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">{t.certifications.galleryHeading}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {certImagesResolved.map((cert, i) => (
                <div
                  key={i}
                  className="cert-image cursor-pointer rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-border/50 bg-card"
                  onClick={() => setSelectedCert({ src: cert.src, label: lang === "ar" ? cert.labelAr : cert.labelEn })}
                >
                  <img
                    src={cert.src}
                    alt={lang === "ar" ? cert.labelAr : cert.labelEn}
                    className="w-full h-32 sm:h-44 object-cover"
                    loading="lazy"
                  />
                  <div className="p-2 sm:p-3">
                    <p className="text-xs font-medium text-muted-foreground text-center leading-snug">
                      {lang === "ar" ? cert.labelAr : cert.labelEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────────────────── */}
      <section id="skills" className="py-14 sm:py-20 bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{t.skills.heading}</h2>
            <div className="section-divider" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
            {/* Technical */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-5 sm:mb-6 flex items-center gap-2">
                <span>💻</span> {t.skills.techHeading}
              </h3>
              <div className="space-y-4 sm:space-y-5">
                {t.skills.techItems.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                      <span className="font-medium text-xs sm:text-sm text-foreground">{skill.name}</span>
                      <span className="text-xs sm:text-sm font-bold text-primary">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* Soft skills */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-4 sm:mb-5 flex items-center gap-2">
                  <span>🤝</span> {t.skills.softHeading}
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {t.skills.softItems.map((skill, i) => (
                    <div key={i} className="bg-primary/10 rounded-xl p-3 sm:p-4 border border-primary/20 text-center">
                      <span className="text-xs sm:text-sm font-semibold text-primary">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-4 sm:mb-5 flex items-center gap-2">
                  <span>🌍</span> {t.skills.langHeading}
                </h3>
                <div className="space-y-2 sm:space-y-3">
                  {t.skills.langItems.map((l, i) => (
                    <div key={i} className="flex items-center justify-between bg-muted/50 rounded-xl p-3 sm:p-4">
                      <span className="font-semibold text-foreground text-sm sm:text-base">{l.name}</span>
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs sm:text-sm font-semibold">
                        {l.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────────── */}
      <section id="contact" className="py-14 sm:py-20 hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">{t.contact.heading}</h2>
          <div className="section-divider mx-auto mb-4 sm:mb-6" />
          <p className="text-white/80 text-sm sm:text-lg mb-6 sm:mb-8">{t.contact.text}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:abdelelah.ramadan@example.com"
              className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-white rounded-xl text-primary font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-sm sm:text-base"
            >
              <span>✉️</span>
              <span>{t.contact.btnLabel}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-white/60 py-6 sm:py-8 text-center text-xs sm:text-sm">
        <p>© 2025 {t.name}. {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}</p>
      </footer>

      {/* ── Certificate Modal ───────────────────────────────────── */}
      {selectedCert && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-card rounded-2xl overflow-hidden w-full max-w-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 sm:p-4 border-b flex items-center justify-between gap-3">
              <h3 className="font-bold text-foreground text-sm sm:text-base leading-snug">{selectedCert.label}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-white transition-colors flex-shrink-0 text-sm"
              >
                ✕
              </button>
            </div>
            <div className="p-3 sm:p-4 max-h-[80vh] overflow-y-auto">
              <img src={selectedCert.src} alt={selectedCert.label} className="w-full rounded-xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
