export type ProjectTier = "flagship" | "supporting" | "experiment";
export type Project = { slug:string; title:string; eyebrow:string; tier:ProjectTier; featured?:boolean; problem:string; approach:string; architecture:string; impact:string; technologies:string[]; status?:string; href?:string; linkLabel?:string; accent:"lime"|"cyan"|"violet"|"amber"|"rose"; tr:{eyebrow:string;problem:string;approach:string;architecture:string;impact:string;status:string;linkLabel?:string;href?:string} };
export const projects: Project[] = [
  {
    "slug": "inktoear",
    "title": "InkToEar",
    "tier": "flagship",
    "featured": true,
    "eyebrow": "AI reading & listening",
    "status": "iOS · Available on the App Store",
    "problem": "Language barriers and fragmented reading workflows make it difficult to consume long-form content.",
    "approach": "An iPhone app for importing, translating and reading PDFs, EPUBs and articles in 17 languages, with natural audio and two-host podcasts.",
    "architecture": "Content import → text processing → translation → audio generation → mobile playback",
    "impact": "Available on the App Store; a shared API and QA checks support multilingual reading and listening.",
    "technologies": [
      "React Native",
      "Expo",
      "FastAPI",
      "LLM",
      "TTS"
    ],
    "accent": "cyan",
    "href": "https://apps.apple.com/us/app/inktoear-translate-pdf-epub/id6840424441",
    "linkLabel": "Download on the App Store",
    "tr": {
      "eyebrow": "Yapay zeka ile okuma ve dinleme",
      "linkLabel": "App Store’dan indir",
      "href": "https://apps.apple.com/tr/app/inktoear-translate-pdf-epub/id6840424441",
      "status": "iOS · App Store’da yayında",
      "problem": "Dil engelleri ve parçalı okuma süreçleri uzun içeriklere erişimi zorlaştırıyor.",
      "approach": "PDF, EPUB ve makaleleri 17 dilde çevirip okumaya, doğal seslerle dinlemeye ve iki sunuculu podcast oluşturmaya yönelik iPhone uygulaması.",
      "architecture": "İçerik aktarımı → metin işleme → çeviri → ses üretimi → mobil oynatma",
      "impact": "App Store’da yayında; ortak API ve kalite kontrolleri çok dilli okuma ve dinleme akışını destekler."
    }
  },
  {
    "slug": "edutarget",
    "title": "EduTarget",
    "tier": "flagship",
    "featured": true,
    "eyebrow": "Education decision intelligence",
    "status": "Web SaaS · goal-relative risk",
    "problem": "Institutions need to recognize declining student performance before intervention opportunities disappear.",
    "approach": "Student target tracking, score-to-rank interpolation and bounded rank-gap risk in a decision-support SaaS.",
    "architecture": "Assessment data → scoring pipelines → API → dashboards and reports",
    "impact": "Designed to prioritize student follow-up; admission probability and intervention uplift are not established.",
    "technologies": [
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Machine Learning"
    ],
    "accent": "lime",
    "href": "https://www.edutarget.com.tr",
    "linkLabel": "Visit product",
    "tr": {
      "eyebrow": "Eğitim karar destek sistemi",
      "status": "Web SaaS · hedefe göre risk",
      "problem": "Kurumların öğrenci performansındaki gerilemeyi erken fark etmesi gerekir.",
      "approach": "Karar destek SaaS'ında öğrenci hedef takibi, puan-sıralama interpolasyonu ve sınırlı sıralama farkı riski.",
      "architecture": "Deneme verisi → skorlama → API → dashboard ve raporlar",
      "impact": "Öğrenci takibini önceliklendirmek üzere tasarlandı; yerleşme olasılığı ve müdahale etkisi kanıtlanmadı."
    }
  },
  {
    "slug": "bo-football-intelligence",
    "title": "BO Football Intelligence",
    "tier": "flagship",
    "featured": true,
    "eyebrow": "Statistical sports modeling",
    "status": "Research & development",
    "problem": "Match outcomes are noisy and raw recent results can obscure underlying team strength.",
    "approach": "A probabilistic football intelligence core using dynamic team strength, opponent-adjusted signals and chronological evaluation.",
    "architecture": "Historical fixtures → feature engineering → probabilistic models → walk-forward evaluation",
    "impact": "Focuses on calibrated probabilities, not claims of guaranteed outcomes.",
    "technologies": [
      "Python",
      "Poisson",
      "Elo",
      "CatBoost",
      "LightGBM"
    ],
    "accent": "lime",
    "tr": {
      "eyebrow": "İstatistiksel spor modelleme",
      "status": "Araştırma ve geliştirme",
      "problem": "Maç sonuçları gürültülüdür; son sonuçlar takımın gerçek gücünü maskeleyebilir.",
      "approach": "Dinamik takım gücü, rakibe göre düzeltilmiş sinyaller ve zamansal değerlendirme kullanan olasılıksal futbol analitiği çekirdeği.",
      "architecture": "Geçmiş maçlar → özellik üretimi → olasılıksal modeller → zamansal değerlendirme",
      "impact": "Garantili sonuç iddiaları yerine kalibre edilmiş olasılıklara odaklanır."
    }
  },
  {
    "slug": "ai-audio-series",
    "title": "AI Audio Series",
    "tier": "flagship",
    "featured": true,
    "eyebrow": "Generative audio production",
    "status": "Engine prototype · app planned",
    "problem": "Producing serialized audio fiction requires continuity across scripts, voices and episodes.",
    "approach": "A segmented audio production engine; a separate mobile listening product is planned.",
    "architecture": "Structured script → segment render → take selection → mixing and export",
    "impact": "Aims to support repeatable, editorially reviewed audio production; not yet launched.",
    "technologies": [
      "Generative AI",
      "FastAPI",
      "FFmpeg",
      "React Native",
      "Expo"
    ],
    "accent": "rose",
    "tr": {
      "eyebrow": "Üretken yapay zeka ile sesli içerik",
      "status": "Motor prototipi · uygulama planlanıyor",
      "problem": "Sesli diziler senaryo, ses ve bölümler arasında tutarlılık gerektirir.",
      "approach": "Segmentli ses üretim motoru; ayrı mobil dinleme ürünü planlanıyor.",
      "architecture": "Yapılandırılmış senaryo → segment üretimi → ses seçimi → miks ve dışa aktarma",
      "impact": "Tekrarlanabilir ve editoryal olarak denetlenen ses üretimini hedefler; henüz yayında değil."
    }
  },
  {
    "slug": "service-call-intelligence",
    "title": "Service Call Intelligence",
    "tier": "supporting",
    "featured": false,
    "eyebrow": "Service triage & classification",
    "status": "Applied ML research",
    "problem": "Service requests need to be assessed despite incomplete and noisy descriptions.",
    "approach": "Classification and confidence-aware decision support to distinguish information needs from potential technical faults.",
    "architecture": "Service context → leakage-aware features → classification → threshold evaluation",
    "impact": "Designed to support safer prioritization without replacing human judgment.",
    "technologies": [
      "Python",
      "CatBoost",
      "Classification",
      "Calibration"
    ],
    "accent": "cyan",
    "tr": {
      "eyebrow": "Servis yönlendirme ve sınıflandırma",
      "status": "Uygulamalı ML araştırması",
      "problem": "Eksik ve gürültülü açıklamalara rağmen servis talepleri değerlendirilmeli.",
      "approach": "Bilgilendirme ihtiyacını olası teknik arızadan ayırmaya yönelik sınıflandırma ve güven odaklı karar desteği.",
      "architecture": "Servis bağlamı → sızıntı kontrollü özellikler → sınıflandırma → eşik değerlendirmesi",
      "impact": "İnsan kararının yerini almadan daha güvenli önceliklendirmeyi desteklemek üzere tasarlandı."
    }
  },
  {
    "slug": "spare-parts-recommendation",
    "title": "Spare Parts Recommendation",
    "tier": "supporting",
    "featured": false,
    "eyebrow": "Ranking & confidence modeling",
    "status": "Research · evidence limited",
    "problem": "Incomplete failure descriptions make identifying the right replacement part challenging.",
    "approach": "Design approach: ranked part candidates with confidence-aware deferral.",
    "architecture": "Structured context → ranking model → Top-k candidates → confidence layer",
    "impact": "Proposed shortlist and deferral workflow; implementation results not available.",
    "technologies": [
      "Top-k Ranking",
      "Confidence Modeling"
    ],
    "accent": "cyan",
    "tr": {
      "eyebrow": "Sıralama ve güven modelleme",
      "status": "Araştırma · sınırlı kanıt",
      "problem": "Eksik arıza açıklamaları doğru yedek parçayı belirlemeyi zorlaştırır.",
      "approach": "Tasarım yaklaşımı: güvene göre ertelenebilen sıralı parça adayları.",
      "architecture": "Yapılandırılmış bağlam → sıralama modeli → Top-k adaylar → güven katmanı",
      "impact": "Önerilen aday listesi ve erteleme akışı; uygulama sonuçları erişilebilir değil."
    }
  },
  {
    "slug": "service-failure-early-warning",
    "title": "Service Failure Early-Warning",
    "tier": "supporting",
    "featured": false,
    "eyebrow": "Operational analytics",
    "status": "Applied analytics",
    "problem": "Emerging failure patterns are difficult to detect in fragmented operational reports.",
    "approach": "Trend monitoring, dynamic thresholds and cost-oriented drill-downs for early warning.",
    "architecture": "Operational data → trend and threshold analysis → interactive reports",
    "impact": "Makes emerging patterns easier to investigate; no confidential performance figures disclosed.",
    "technologies": [
      "Python",
      "pandas",
      "Plotly",
      "Analytics"
    ],
    "accent": "amber",
    "tr": {
      "eyebrow": "Operasyonel analitik",
      "status": "Uygulamalı analitik",
      "problem": "Parçalı operasyon raporlarında yeni arıza örüntülerini tespit etmek zordur.",
      "approach": "Erken uyarı için trend izleme, dinamik eşikler ve maliyet odaklı detay inceleme.",
      "architecture": "Operasyon verisi → trend ve eşik analizi → etkileşimli raporlar",
      "impact": "Yeni örüntüleri incelemeyi kolaylaştırır; gizli performans değerleri paylaşılmaz."
    }
  },
  {
    "slug": "customer-service-copilot",
    "title": "Customer Service Copilot",
    "tier": "supporting",
    "featured": false,
    "eyebrow": "Natural-language analytics",
    "status": "Described prototype · code unverified",
    "problem": "Business users often depend on analysts for routine questions over structured data.",
    "approach": "A natural-language analytics prototype combining text-to-SQL and understandable response synthesis.",
    "architecture": "Question → SQL generation → query execution → response synthesis",
    "impact": "Explores more accessible operational analysis.",
    "technologies": [
      "Text-to-SQL",
      "LLM",
      "Query Validation"
    ],
    "accent": "amber",
    "tr": {
      "eyebrow": "Doğal dil ile analitik",
      "status": "Tanımlanan prototip · kod doğrulanmadı",
      "problem": "İş kullanıcıları yapılandırılmış verideki rutin sorular için analistlere bağımlı kalabilir.",
      "approach": "Text-to-SQL ve anlaşılır yanıt üretimini birleştiren doğal dil analitiği prototipi.",
      "architecture": "Soru → SQL üretimi → sorgu çalıştırma → yanıt üretimi",
      "impact": "Operasyonel analizi daha erişilebilir hale getirmeyi araştırır."
    }
  },
  {
    "slug": "technical-service-rag",
    "title": "Technical Service Assistant",
    "tier": "supporting",
    "featured": false,
    "eyebrow": "Hybrid retrieval",
    "status": "Corpus pipeline · research",
    "problem": "Technical knowledge can be fragmented across manuals and reference documents.",
    "approach": "Document inventory, PDF extraction and chunk preparation; hybrid retrieval is a research milestone.",
    "architecture": "Public manuals → corpus manifest → page extraction → chunk preparation",
    "impact": "Explores faster, evidence-based knowledge access.",
    "technologies": [
      "Qdrant",
      "BM25",
      "Embeddings",
      "Reranking"
    ],
    "accent": "cyan",
    "tr": {
      "eyebrow": "Hibrit bilgi erişimi",
      "status": "Korpus hattı · araştırma",
      "problem": "Teknik bilgi kılavuzlara ve referans dokümanlarına dağılmış olabilir.",
      "approach": "Doküman envanteri, PDF ayrıştırma ve parça hazırlama; hibrit erişim araştırma hedefidir.",
      "architecture": "Public kılavuzlar → korpus manifesti → sayfa çıkarımı → parça hazırlama",
      "impact": "Daha hızlı, kanıta dayalı bilgi erişimini araştırır."
    }
  },
  {
    "slug": "decisioncore-ai",
    "title": "DecisionCore AI",
    "tier": "experiment",
    "featured": false,
    "eyebrow": "Organizational decision memory",
    "status": "Advanced prototype",
    "problem": "Organizations do not always retain the reasoning behind recurring decisions.",
    "approach": "A memory-driven workflow with structured decisions, risk identification and human approvals.",
    "architecture": "Decision cards → agent orchestration → persistent memory → human review",
    "impact": "Explores organizational learning without removing human control.",
    "technologies": [
      "LangGraph",
      "FastAPI",
      "PostgreSQL",
      "LLM"
    ],
    "accent": "violet",
    "tr": {
      "eyebrow": "Kurumsal karar hafızası",
      "status": "İleri prototip",
      "problem": "Kurumlar tekrarlanan kararların gerekçelerini her zaman saklamaz.",
      "approach": "Yapılandırılmış kararlar, risk tespiti ve insan onayı içeren hafıza odaklı iş akışı.",
      "architecture": "Karar kartları → ajan orkestrasyonu → kalıcı hafıza → insan denetimi",
      "impact": "İnsan kontrolünü kaldırmadan kurumsal öğrenmeyi araştırır."
    }
  },
  {
    "slug": "transcraft",
    "title": "TransCraft",
    "tier": "experiment",
    "featured": false,
    "eyebrow": "Multi-agent translation",
    "status": "Research & engineering",
    "problem": "Long-form translation can lose terminology, narrative continuity and style.",
    "approach": "Translation agents use scoped memory, terminology controls, critique and editorial review.",
    "architecture": "Document → strategy and memory → translation → evaluation and review",
    "impact": "Designed as an inspectable translation workflow rather than one-shot generation.",
    "technologies": [
      "LangGraph",
      "FastAPI",
      "Langfuse",
      "MLflow"
    ],
    "accent": "rose",
    "tr": {
      "eyebrow": "Çok ajanlı çeviri",
      "status": "Araştırma ve mühendislik",
      "problem": "Uzun metin çevirilerinde terminoloji, anlatı sürekliliği ve üslup kaybolabilir.",
      "approach": "Çeviri ajanları kapsamlı hafıza, terminoloji kontrolü, eleştiri ve editoryal denetim kullanır.",
      "architecture": "Doküman → strateji ve hafıza → çeviri → değerlendirme ve denetim",
      "impact": "Tek seferlik üretim yerine incelenebilir bir çeviri iş akışı olarak tasarlandı."
    }
  },
  {
    "slug": "hr-copilot",
    "title": "HR Copilot AI",
    "tier": "experiment",
    "featured": false,
    "eyebrow": "Enterprise knowledge retrieval",
    "status": "Working demo",
    "problem": "Policy and procedure information can be difficult to navigate across complex documents.",
    "approach": "A source-grounded assistant with table-aware ingestion, metadata and citations.",
    "architecture": "Document processing → retrieval → grounded generation → source display",
    "impact": "Demonstrates document-backed question answering.",
    "technologies": [
      "FastAPI",
      "Qdrant",
      "OpenAI",
      "PyMuPDF"
    ],
    "accent": "violet",
    "tr": {
      "eyebrow": "Kurumsal bilgi erişimi",
      "status": "Çalışan demo",
      "problem": "Karmaşık dokümanlardaki politika ve prosedür bilgilerine erişmek zor olabilir.",
      "approach": "Tablo duyarlı veri aktarımı, metadata ve kaynak atıfları içeren asistan.",
      "architecture": "Doküman işleme → bilgi erişimi → kaynaklı üretim → kaynak gösterimi",
      "impact": "Dokümana dayalı soru yanıtlama yaklaşımını gösterir."
    }
  }
];
export const featuredProjects = projects.filter(p=>p.featured);
export const projectGroups = [
 {key:"flagship" as const,index:"01",title:"Independent Products",description:"Independent product development",tr:"Bağımsız Ürünler"},
 {key:"supporting" as const,index:"02",title:"Enterprise Data Science",description:"Applied data science and operational AI",tr:"Kurumsal Veri Bilimi"},
 {key:"experiment" as const,index:"03",title:"AI Research & Engineering",description:"Research prototypes and AI systems",tr:"Yapay Zeka Araştırma ve Mühendislik"}
];
