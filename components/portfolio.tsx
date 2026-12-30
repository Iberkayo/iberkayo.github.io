"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowLeft, Github, Linkedin, Mail } from "lucide-react";
import { projects, projectGroups, type Project } from "@/data/projects";
import { cases } from "@/data/evidence";
import { productMedia } from "@/data/product-media";
import { useLocale } from "@/components/locale";

const github = "https://github.com/Iberkayo";
const linkedin = "https://www.linkedin.com/in/ibrahim-berkay-oz";
const email = "mailto:ibrahimberkayoz@gmail.com";

const skillGroups: [string, string, string][] = [
  ["Data science", "Veri bilimi", "Statistical modeling · forecasting · evaluation"],
  ["Machine learning", "Makine öğrenmesi", "Classification · ranking · calibration"],
  ["AI engineering", "YZ mühendisliği", "LLMs · RAG · agents"],
  ["Product engineering", "Ürün mühendisliği", "Python · FastAPI · React Native · iOS"],
  ["Data & infrastructure", "Veri ve altyapı", "SQL · PostgreSQL · Redis · Docker · CI/CD"],
];

const spotlight = ["edutarget", "service-call-intelligence", "bo-football-intelligence", "transcraft"];

function ProductLinks({ p }: { p: Project }) {
  const { lang, t } = useLocale();
  const c = lang === "tr" ? p.tr : p;
  const href = c.href ?? p.href;
  return <div className="product-links">
    <Link href={"/projects/" + p.slug + "/"} className="inline-link">{t("Case study", "Vaka incelemesi")} <ArrowRight size={16} aria-hidden="true" /></Link>
    {href && <a href={href} className="inline-link" target="_blank" rel="noopener noreferrer">{c.linkLabel ?? t("Visit product", "Ürünü ziyaret et")} <ArrowUpRight size={16} aria-hidden="true" /></a>}
  </div>;
}

function PublishedProducts() {
  const { t } = useLocale();
  const ink = projects.find(p => p.slug === "inktoear")!;
  return <div className="published-grid">
    <article className="published-item">
      <div className="product-art ink-art">
        <img src={productMedia["inktoear-bilingual"]} width={230} height={500} alt={t("InkToEar side-by-side translation screen", "InkToEar yan yana çeviri ekranı")} />
        <img src={productMedia["inktoear-podcast"]} width={230} height={500} alt={t("InkToEar podcast screen", "InkToEar podcast ekranı")} />
      </div>
      <div className="product-caption">
        <p className="product-meta">{t("iOS app · Released", "iOS uygulaması · Yayında")}</p>
        <h3>InkToEar</h3>
        <p>{t("Translate and listen to books, PDFs and articles in 17 languages.", "Kitapları, PDF’leri ve makaleleri 17 dilde çevir, oku ve dinle.")}</p>
        <ProductLinks p={ink} />
      </div>
    </article>
    <article className="published-item">
      <div className="product-art dusk-art">
        <img src={productMedia["duskfile-face"]} width={230} height={500} alt={t("Duskfile detective game artwork", "Duskfile dedektif oyunu görseli")} />
        <img src={productMedia["duskfile-strike"]} width={230} height={500} alt={t("Duskfile evidence and contradiction mechanic", "Duskfile delil ve çelişki mekaniği")} />
      </div>
      <div className="product-caption">
        <p className="product-meta">{t("iOS game · Released", "iOS oyunu · Yayında")}</p>
        <h3>Duskfile</h3>
        <p>{t("A noir detective game built around evidence, contradictions and ten interconnected cases.", "Deliller, çelişkiler ve birbirine bağlı on vaka üzerine kurulu noir dedektif oyunu.")}</p>
        <div className="product-links"><a className="inline-link" target="_blank" rel="noopener noreferrer" href={t("https://apps.apple.com/us/app/duskfile-noir-detective/id6848039412", "https://apps.apple.com/tr/app/duskfile-noir-detective/id6848039412")}>{t("View on the App Store", "App Store’da gör")} <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </article>
  </div>;
}

function ProjectRow({ p }: { p: Project }) {
  const { lang, t } = useLocale();
  const c = lang === "tr" ? p.tr : p;
  const proof = cases[p.slug];
  return <Link href={"/projects/" + p.slug + "/"} className="project-row">
    <div className="row-title">
      <p className="product-meta">{c.eyebrow}</p>
      <h3>{p.title}</h3>
    </div>
    <div className="row-copy">
      <p>{c.approach}</p>
      <span className="row-stack">{p.technologies.slice(0, 3).join(" · ")}</span>
    </div>
    <div className="row-end">
      <span>{proof.level === "limited" ? t("Evidence limited", "Kanıt sınırlı") : c.status}</span>
      <ArrowUpRight size={21} aria-hidden="true" />
    </div>
  </Link>;
}

export function Home() {
  const { t } = useLocale();
  return <>
    <section className="shell intro" id="home">
      <div className="intro-title">
        <p className="location">{t("İzmir, Türkiye", "İzmir, Türkiye")}</p>
        <h1>İbrahim Berkay Öz<span>.</span></h1>
        <p className="intro-role">{t("Data Scientist & AI Engineer", "Veri Bilimci ve YZ Mühendisi")}</p>
      </div>
      <div className="intro-note">
        <p>{t("I work on applied machine learning and build independent products — from statistical models and AI systems to software people can use.", "Uygulamalı makine öğrenmesi üzerine çalışıyor, istatistiksel modellerden yapay zeka sistemlerine ve insanların kullanabildiği yazılımlara kadar bağımsız ürünler geliştiriyorum.")}</p>
        <div className="intro-links">
          <a className="inline-link" href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="inline-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="inline-link" href={email}>{t("Email", "E-posta")} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <section className="shell editorial-section" id="projects">
      <div className="section-heading">
        <h2>{t("Published products", "Yayımlanan ürünler")}</h2>
        <span>{t("Independent iOS development", "Bağımsız iOS geliştirme")}</span>
      </div>
      <PublishedProducts />
    </section>
    <section className="shell editorial-section" id="technical-work">
      <div className="section-heading">
        <h2>{t("Selected technical work", "Seçilmiş teknik çalışmalar")}</h2>
        <Link className="inline-link" href="/projects/">{t("All case studies", "Tüm vaka incelemeleri")} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="project-list">{spotlight.map(slug => <ProjectRow key={slug} p={projects.find(p => p.slug === slug)!} />)}</div>
    </section>
    <section className="shell editorial-section about-section" id="about">
      <div className="about-copy">
        <h2>{t("About me", "Hakkımda")}</h2>
        <p>{t("Based in İzmir. My work spans applied machine learning, statistical evaluation and AI product development. I focus on defining the problem, making model assumptions visible, and evaluating results before putting a system into use.", "İzmir’de yaşıyorum. Uygulamalı makine öğrenmesi, istatistiksel değerlendirme ve yapay zeka ürünü geliştirme alanlarında çalışıyorum. Problemi doğru tanımlamaya, model varsayımlarını görünür kılmaya ve sistemi kullanıma almadan önce sonuçları değerlendirmeye odaklanıyorum.")}</p>
      </div>
      <div className="skill-list" id="approach">
        {skillGroups.map(([en,tr,stack]) => <div key={en}><h3>{t(en,tr)}</h3><p>{stack}</p></div>)}
      </div>
    </section>
    <section className="shell editorial-section contact-section" id="contact">
      <h2>{t("Get in touch", "İletişime geç")}</h2>
      <div className="contact-links">
        <a href={email} className="inline-link"><Mail size={17} aria-hidden="true" /> {t("Email me", "E-posta gönder")} <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href={github} target="_blank" rel="noopener noreferrer" className="inline-link"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-link"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  </>;
}

export function Archive() {
  const { t } = useLocale();
  return <section className="shell archive">
    <div className="page-heading">
      <p className="location">{t("Portfolio", "Portföy")}</p>
      <h1>{t("Case studies", "Vaka incelemeleri")}</h1>
      <p className="lead">{t("Independent products, applied data science and AI research. Private source code and confidential enterprise details are not published here.", "Bağımsız ürünler, uygulamalı veri bilimi ve yapay zeka araştırmaları. Özel kaynak kodlar ve gizli kurumsal detaylar burada yayınlanmaz.")}</p>
    </div>
    {projectGroups.map(g => <section key={g.key} className="archive-group">
      <div className="section-heading"><h2>{t(g.title,g.tr)}</h2><span>{projects.filter(p => p.tier === g.key).length} {t("projects", "proje")}</span></div>
      <div className="project-list">{projects.filter(p => p.tier === g.key).map(p => <ProjectRow key={p.slug} p={p} />)}</div>
    </section>)}
  </section>;
}

export function CaseStudy({ p }: { p: Project }) {
  const { lang, t } = useLocale();
  const c = lang === "tr" ? p.tr : p;
  const proof = cases[p.slug];
  const e = proof[lang];
  const href = c.href ?? p.href;
  const sections = [
    [t("Research question", "Araştırma sorusu"), e.question],
    [t("Contribution area", "Katkı alanı"), e.role],
    [t("Engineering decision", "Mühendislik kararı"), e.decision],
    [t("Alternatives & trade-offs", "Alternatifler ve ödünleşimler"), e.tradeoff],
  ];
  return <article className="shell case-page">
    <Link className="inline-link back-link" href="/projects/"><ArrowLeft size={16} aria-hidden="true" /> {t("All projects", "Tüm projeler")}</Link>
    <div className="case-hero">
      <div className="case-intro">
        <p className="product-meta">{c.eyebrow}</p>
        <h1>{p.title}</h1>
        <p className="lead">{c.approach}</p>
        <p className="case-stack">{c.status} <span aria-hidden="true">/</span> {p.technologies.join(" · ")}</p>
        {href && <a className="primary" href={href} target="_blank" rel="noopener noreferrer">{c.linkLabel ?? t("Visit product", "Ürünü ziyaret et")} <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </div>
      {p.slug === "inktoear" && <div className="product-art ink-art case-art">
        <img src={productMedia["inktoear-bilingual"]} width={230} height={500} alt={t("InkToEar translation example", "InkToEar çeviri örneği")} />
        <img src={productMedia["inktoear-podcast"]} width={230} height={500} alt={t("InkToEar podcast example", "InkToEar podcast örneği")} />
      </div>}
    </div>
    <aside className="evidence-strip">
      <strong>{proof.level === "limited" ? t("Evidence limited", "Kanıt sınırlı") : proof.level === "public" ? t("Public evidence available", "Açık kanıt mevcut") : t("Source reviewed", "Kaynak incelendi")}</strong>
      <p>{e.source}. {t("Repository review, not a fresh execution or independent validation.", "Repo incelemesi; yeni test koşusu veya bağımsız doğrulama değildir.")}</p>
    </aside>
    <div className="case-body">
      {sections.map(([name, copy]) => <section key={name}><h2>{name}</h2><p>{copy}</p></section>)}
      <section className="wide"><h2>{t("System overview", "Sistem özeti")}</h2><div className="pipeline">{c.architecture.split(" → ").map(s => <div key={s}>{s}</div>)}</div><p className="subtle">{t("Conceptual workflow, not production topology.", "Kavramsal iş akışı; üretim topolojisi değildir.")}</p></section>
      <section className="wide"><h2>{t("Evidence & evaluation", "Kanıt ve değerlendirme")}</h2><p>{e.evidence}</p>{proof.links.length > 0 && <div className="product-links">{proof.links.map(l => <a key={l.url} href={l.url} className="inline-link">{l.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}</section>
      <section className="wide"><h2>{t("Limitations & status", "Sınırlılıklar ve durum")}</h2><p>{e.limits}</p><p className="subtle">{t("Private implementation details and unapproved metrics are intentionally excluded.", "Özel uygulama detayları ve onaylanmamış metrikler özellikle hariç tutulmuştur.")}</p></section>
    </div>
  </article>;
}
