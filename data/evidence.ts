export type EvidenceLevel="source"|"public"|"limited";
export type CaseText={question:string;role:string;decision:string;tradeoff:string;evidence:string;limits:string;source:string};
export type CaseEvidence={level:EvidenceLevel;en:CaseText;tr:CaseText;links:{label:string;url:string}[]};
export const cases:Record<string,CaseEvidence> = {
  "inktoear": {
    "level": "source",
    "en": {
      "question": "Reading and listening across languages",
      "role": "Product engineering across mobile and backend",
      "decision": "Keep ingestion, translation QA and audio orchestration in one API core; reuse it across clients rather than duplicate processing in the mobile app.",
      "tradeoff": "Client-side processing versus a shared server pipeline; faithful translation versus summarization.",
      "evidence": "Translation QA tests check numeric preservation, missing code blocks, math expressions, URLs and suspiciously short output.",
      "limits": "The iPhone app is available on the App Store. Adoption and production performance metrics are not published here; translation QA test cases were inspected, not rerun.",
      "source": "Public App Store listing, API architecture, mobile configuration and translation QA test definitions"
    },
    "tr": {
      "question": "Diller arasında okuma ve dinleme",
      "role": "Mobil ve backend ürün mühendisliği",
      "decision": "İçerik aktarımı, çeviri kalite kontrolü ve ses orkestrasyonunu ortak API çekirdeğinde tut; mobilde iş mantığını tekrarlama.",
      "tradeoff": "İstemcide işleme ile ortak sunucu hattı; sadık çeviri ile özetleme.",
      "evidence": "Çeviri testleri sayıları, eksik kod bloklarını, matematik ifadelerini, URL'leri ve şüpheli kısa çıktıları kontrol ediyor.",
      "limits": "iPhone uygulaması App Store’da yayında. Kullanım ve üretim performansı metrikleri burada paylaşılmıyor; çeviri test tanımları incelendi, çalıştırılmadı.",
      "source": "Herkese açık App Store kaydı, API mimarisi, mobil yapılandırma ve çeviri kalite testleri"
    },
    "links": []
  },
  "edutarget": {
    "level": "source",
    "en": {
      "question": "Student risk should reflect the actual target, not just recent scores",
      "role": "Education product and applied analytics",
      "decision": "Map score types to the student's intended goal and use rank gaps with bounded risk; preserve the distinction between estimated rank and admission probability.",
      "tradeoff": "Raw score trends versus goal-relative risk; fixed target versus acceptable rank band.",
      "evidence": "Unit tests cover score-to-rank interpolation, distant targets, mismatched score types and institutional isolation test setup.",
      "limits": "A risk score is not a calibrated admission probability. No student records, outcome uplift or customer count are published.",
      "source": "Risk service implementation, calibration and goal-alignment test definitions"
    },
    "tr": {
      "question": "Öğrenci riski yalnızca son puanı değil gerçek hedefi yansıtmalı",
      "role": "Eğitim ürünü ve uygulamalı analitik",
      "decision": "Puan türünü öğrencinin hedefiyle eşleştir; sıralama farkını sınırlı risk skoru olarak işle. Tahmini sıralama ile yerleşme olasılığını ayır.",
      "tradeoff": "Ham puan trendi ile hedefe göre risk; sabit hedef ile kabul edilebilir sıralama bandı.",
      "evidence": "Birim testleri puan-sıralama interpolasyonunu, uzak hedefleri, uyuşmayan puan türlerini ve kurum izolasyonu test kurulumunu kapsıyor.",
      "limits": "Risk skoru kalibre edilmiş yerleşme olasılığı değildir. Öğrenci verisi, başarı artışı veya müşteri sayısı yayınlanmaz.",
      "source": "Risk servisi, kalibrasyon ve hedef uyumu test tanımları"
    },
    "links": []
  },
  "bo-football-intelligence": {
    "level": "source",
    "en": {
      "question": "Estimate probabilities, not just winners",
      "role": "Statistical modeling and evaluation design",
      "decision": "Compare independent Poisson and Elo baselines with regularized attack/defense models, recency weighting and a low-score Dixon–Coles correction. Keep scoring separate from fitting.",
      "tradeoff": "Static strength versus time weighting; independent score distributions versus low-score dependence; accuracy versus proper scoring rules.",
      "evidence": "The evaluation code enforces shared fixture identities, 1X2 probability validity and versioned historical comparison plans. Log loss and Brier are compared on paired cohorts.",
      "limits": "Retrospective score-only evaluation does not prove historical publication time or prospective performance. No betting advantage or unverified backtest result is claimed.",
      "source": "Model experiment contract and evaluation harness implementation"
    },
    "tr": {
      "question": "Kazananı değil olasılıkları tahmin etmek",
      "role": "İstatistiksel modelleme ve değerlendirme tasarımı",
      "decision": "Bağımsız Poisson ve Elo temel modellerini düzenlileştirilmiş hücum/savunma, zamansal ağırlık ve düşük skor Dixon–Coles düzeltmesiyle karşılaştır. Skorlama ile eğitimi ayır.",
      "tradeoff": "Statik güç ile zamansal ağırlık; bağımsız skorlar ile düşük skor bağımlılığı; doğruluk ile olasılık skorlama kuralları.",
      "evidence": "Değerlendirme kodu aynı maç kimliklerini, 1X2 olasılık geçerliliğini ve sürümlenmiş geçmiş karşılaştırma planlarını denetliyor. Log-loss ve Brier eşleştirilmiş örneklemlerde karşılaştırılıyor.",
      "limits": "Geçmişe dönük yalnız skorlama, tahminin geçmişte yayımlandığını veya ileriye dönük başarısını kanıtlamaz. Bahis avantajı veya doğrulanmamış backtest sonucu iddia edilmez.",
      "source": "Model deney sözleşmesi ve değerlendirme altyapısı kodu"
    },
    "links": []
  },
  "ai-audio-series": {
    "level": "source",
    "en": {
      "question": "Make episode production repeatable",
      "role": "Audio production engine development",
      "decision": "Separate series-specific material from the reusable engine. Render speaker segments independently, retain takes and use a structured audio/transcript output contract.",
      "tradeoff": "One-shot audio generation versus segmented rendering with reusable takes; integrated engine versus separate mobile delivery.",
      "evidence": "Engine files cover schemas, rendering, mixing and audio utilities; tests are present for segmentation, providers, cache/takes and mix/export.",
      "limits": "The engine is in development. The separate mobile repository is empty at review time; no released app, completed season or listening-quality claim.",
      "source": "Engine source tree and test inventory; project handoff"
    },
    "tr": {
      "question": "Bölüm üretimini tekrarlanabilir hale getirmek",
      "role": "Ses üretim motoru geliştirme",
      "decision": "Diziye özgü materyali tekrar kullanılabilir motordan ayır. Konuşmacı segmentlerini ayrı üret, ses denemelerini sakla ve yapılandırılmış ses/transkript çıktı sözleşmesi kullan.",
      "tradeoff": "Tek seferlik ses üretimi ile segmentli tekrar kullanılabilir sesler; bütünleşik motor ile ayrı mobil sunum.",
      "evidence": "Motor dosyaları şema, render, miks ve ses yardımcılarını kapsıyor; segmentasyon, sağlayıcı, önbellek/ses denemesi ve dışa aktarma testleri mevcut.",
      "limits": "Motor geliştirme aşamasında. Ayrı mobil repo inceleme sırasında boş; yayınlanmış uygulama, tamamlanmış sezon veya dinleme kalitesi iddiası yok.",
      "source": "Motor kaynak ağacı, test envanteri ve proje devir belgesi"
    },
    "links": []
  },
  "service-call-intelligence": {
    "level": "source",
    "en": {
      "question": "Prioritize uncertain service decisions safely",
      "role": "Applied classification and decision support",
      "decision": "Use probability thresholds and a human-controlled policy layer to flag cases for further assessment, rather than automatically suppressing service requests.",
      "tradeoff": "Single hard classification versus threshold-based deferral; accuracy versus decision-specific error costs.",
      "evidence": "The inspected prototype contains model inference and policy logic for segment-specific thresholds and confidence notes.",
      "limits": "No customer records, internal thresholds, model metrics or deployed impact are disclosed. This is not proof of safe live operation.",
      "source": "Classification prototype policy code and repository documentation"
    },
    "tr": {
      "question": "Belirsiz servis kararlarını güvenli önceliklendirmek",
      "role": "Uygulamalı sınıflandırma ve karar desteği",
      "decision": "Servis taleplerini otomatik engellemek yerine olasılık eşikleri ve insan kontrollü politika katmanıyla ek değerlendirme gereken vakaları işaretle.",
      "tradeoff": "Tek sınıf kararı ile eşik tabanlı erteleme; doğruluk ile karara özgü hata maliyetleri.",
      "evidence": "İncelenen prototip segment bazlı eşikler ve güven notları için model çıkarımı ve politika mantığı içeriyor.",
      "limits": "Müşteri kayıtları, iç eşikler, model metrikleri veya operasyonel etki paylaşılmaz. Canlı operasyon güvenliği kanıtlanmış değildir.",
      "source": "Sınıflandırma prototipi politika kodu ve repo dokümantasyonu"
    },
    "links": []
  },
  "spare-parts-recommendation": {
    "level": "limited",
    "en": {
      "question": "Rank plausible replacement parts under uncertainty",
      "role": "Recommendation research; individual contribution to be documented",
      "decision": "Treat the problem as a ranked shortlist with an abstention option. Distinguish candidate retrieval from confidence estimation.",
      "tradeoff": "Top-1 prediction versus Top-k ranking; universal output versus selective recommendations.",
      "evidence": "The accessible repository contains only a minimal README; training code, experiments and performance artifacts were not available in this review.",
      "limits": "Method is described as a design approach, not a verified implementation. No accuracy or business-impact claim is published.",
      "source": "Prior portfolio description; implementation evidence unavailable"
    },
    "tr": {
      "question": "Belirsizlik altında olası yedek parçaları sıralamak",
      "role": "Öneri sistemi araştırması; kişisel katkı belgelenecek",
      "decision": "Problemi sıralı aday listesi ve öneriden kaçınma seçeneği olarak ele al. Aday bulmayı güven tahmininden ayır.",
      "tradeoff": "Top-1 tahmin ile Top-k sıralama; her vakada öneri ile seçici öneri.",
      "evidence": "Erişilebilir repoda yalnızca kısa bir README var; eğitim kodu, deney ve performans çıktıları bu incelemede bulunamadı.",
      "limits": "Yöntem doğrulanmış uygulama değil tasarım yaklaşımı olarak anlatılıyor. Doğruluk veya iş etkisi iddiası yayınlanmaz.",
      "source": "Önceki portföy açıklaması; uygulama kanıtı erişilebilir değil"
    },
    "links": []
  },
  "service-failure-early-warning": {
    "level": "source",
    "en": {
      "question": "Turn operational spreadsheets into inspectable trends",
      "role": "Operational analytics and reporting",
      "decision": "Normalize date and schema variations before comparing cohorts; keep cost exposure separate from failure patterns.",
      "tradeoff": "Manual spreadsheet aggregation versus reproducible data transformation.",
      "evidence": "The inspected Python script contains schema matching, date parsing, cost normalization and pandas preprocessing.",
      "limits": "No operational datasets, brand or batch identifiers, financial figures or demonstrated savings are published.",
      "source": "Python analysis implementation"
    },
    "tr": {
      "question": "Operasyon tablolarını incelenebilir trendlere dönüştürmek",
      "role": "Operasyonel analitik ve raporlama",
      "decision": "Kohortları karşılaştırmadan tarih ve şema farklılıklarını normalleştir; maliyet etkisini arıza örüntüsünden ayır.",
      "tradeoff": "Manuel tablo birleştirme ile tekrarlanabilir veri dönüşümü.",
      "evidence": "İncelenen Python betiği şema eşleme, tarih ayrıştırma, maliyet normalizasyonu ve pandas ön işleme içeriyor.",
      "limits": "Operasyon verisi, marka veya parti kimlikleri, mali tutarlar ve tasarruf sonuçları yayınlanmaz.",
      "source": "Python analiz kodu"
    },
    "links": []
  },
  "customer-service-copilot": {
    "level": "limited",
    "en": {
      "question": "Make structured analysis accessible through natural language",
      "role": "Analytics prototype; individual contribution to be documented",
      "decision": "Translate questions into constrained analytical queries, then communicate results with context and checks.",
      "tradeoff": "Text-to-SQL versus fixed dashboards; unrestricted queries versus validated read-only execution.",
      "evidence": "The existing portfolio describes this prototype; the matching Text-to-SQL implementation was not located among accessible repositories. The classification copilot is a separate project.",
      "limits": "No claims about executed queries, SQL accuracy, production access or business impact are made.",
      "source": "Prior portfolio description; matching code unavailable"
    },
    "tr": {
      "question": "Yapılandırılmış analizi doğal dille erişilebilir kılmak",
      "role": "Analitik prototipi; kişisel katkı belgelenecek",
      "decision": "Soruları kısıtlı analitik sorgulara dönüştür; sonuçları bağlam ve kontrollerle açıkla.",
      "tradeoff": "Text-to-SQL ile sabit dashboard; kısıtsız sorgu ile doğrulanan salt okunur yürütme.",
      "evidence": "Mevcut portföy prototipi anlatıyor; eşleşen Text-to-SQL kodu erişilebilir repolarda bulunamadı. Sınıflandırma copilot'u ayrı bir proje.",
      "limits": "Çalıştırılmış sorgular, SQL doğruluğu, üretim erişimi veya iş etkisi iddia edilmiyor.",
      "source": "Önceki portföy açıklaması; eşleşen kod erişilebilir değil"
    },
    "links": []
  },
  "technical-service-rag": {
    "level": "source",
    "en": {
      "question": "Retrieve technical evidence before generating an answer",
      "role": "Document retrieval research",
      "decision": "Build a corpus inventory, extract and segment manuals, then evaluate retrieval before relying on generated answers.",
      "tradeoff": "Lexical versus semantic retrieval; retrieval evaluation before end-to-end generation.",
      "evidence": "Public repository contains PDF audit, manifest, page extraction and chunk-building scripts. Hybrid retrieval and answer generation appear as milestones.",
      "limits": "The inspected files do not establish deployed retrieval quality or a completed end-to-end system.",
      "source": "Public corpus-processing source and milestone README"
    },
    "tr": {
      "question": "Yanıt üretmeden önce teknik kanıtı bulmak",
      "role": "Doküman erişimi araştırması",
      "decision": "Korpus envanteri oluştur, kılavuzları ayrıştır ve parçala; üretilen yanıtlara güvenmeden erişim kalitesini değerlendir.",
      "tradeoff": "Sözcüksel ile anlamsal erişim; uçtan uca üretimden önce erişim değerlendirmesi.",
      "evidence": "Public repo PDF denetimi, manifest, sayfa çıkarımı ve parça oluşturma betikleri içeriyor. Hibrit erişim ve yanıt üretimi hedef aşamalar olarak listeleniyor.",
      "limits": "İncelenen dosyalar canlı erişim kalitesini veya tamamlanmış uçtan uca sistemi kanıtlamıyor.",
      "source": "Public korpus işleme kodu ve aşama README'si"
    },
    "links": []
  },
  "decisioncore-ai": {
    "level": "source",
    "en": {
      "question": "Preserve reasoning and human control in decisions",
      "role": "Agent workflow and persistent memory engineering",
      "decision": "Represent decisions as a stateful graph; route detected risks to human review and retain scoped context.",
      "tradeoff": "One-shot LLM responses versus stateful orchestration; automatic generation versus human approval.",
      "evidence": "Graph code uses LangGraph and scoped memory; test definitions cover risk-detected waiting states and completion without risk.",
      "limits": "Test definitions are not a new test run; no claims about enterprise adoption or measured decision improvement.",
      "source": "Graph implementation and graph-flow tests"
    },
    "tr": {
      "question": "Karar gerekçesini ve insan kontrolünü korumak",
      "role": "Ajan iş akışı ve kalıcı hafıza mühendisliği",
      "decision": "Kararları durumlu bir grafikle temsil et; saptanan riskleri insan incelemesine yönlendir ve kapsamlı bağlamı koru.",
      "tradeoff": "Tek seferlik LLM yanıtı ile durumlu orkestrasyon; otomatik üretim ile insan onayı.",
      "evidence": "Grafik kodu LangGraph ve kapsamlı hafıza kullanıyor; test tanımları risk saptanınca bekleme ve risksiz tamamlanma durumlarını kapsıyor.",
      "limits": "Test tanımları yeni bir test koşusu değildir; kurumsal benimsenme veya karar kalitesi artışı iddia edilmez.",
      "source": "Grafik uygulaması ve grafik akışı testleri"
    },
    "links": []
  },
  "transcraft": {
    "level": "public",
    "en": {
      "question": "Improve long-form translation without leaking context between works",
      "role": "Translation research and evaluation engineering",
      "decision": "Use scoped translation memory and explicit quality gates; distinguish a successful isolation check from genuine improvement in translation quality.",
      "tradeoff": "Memory on/off comparisons; heuristic versus LLM review; automatic acceptance versus editorial review.",
      "evidence": "A public v0.2 report shows equal scores with memory off/on on two evaluated documents (5.00/5 and 4.70/5 respectively). Quality-gate tests cover reject/review/accept routing.",
      "limits": "The comparison does not establish a quality uplift. A public technical audit flags benchmark contamination and AI-as-judge limitations in an earlier implementation.",
      "source": "Public experiment report, technical audit and quality-gate tests"
    },
    "tr": {
      "question": "Uzun metin çevirisinde eserler arası bağlam sızıntısını önlemek",
      "role": "Çeviri araştırması ve değerlendirme mühendisliği",
      "decision": "Kapsamlı çeviri hafızası ve açık kalite kapıları kullan; başarılı izolasyon kontrolünü gerçek çeviri kalitesi artışından ayır.",
      "tradeoff": "Hafıza açık/kapalı karşılaştırması; sezgisel ile LLM inceleme; otomatik kabul ile editoryal denetim.",
      "evidence": "Public v0.2 raporunda iki doküman için hafıza açık/kapalı skorları eşit (sırasıyla 5,00/5 ve 4,70/5). Kalite kapısı testleri reddetme, inceleme ve kabul akışlarını kapsıyor.",
      "limits": "Karşılaştırma kalite artışını kanıtlamıyor. Public teknik denetim önceki uygulamada benchmark kontaminasyonu ve AI-as-judge sınırlılıklarını belirtiyor.",
      "source": "Public deney raporu, teknik denetim ve kalite kapısı testleri"
    },
    "links": [
      {
        "label": "v0.2 experiment / Deney",
        "url": "https://github.com/Iberkayo/TransCraFT/blob/main/outputs/experiments/tie_v02_memory_quality_report.md"
      },
      {
        "label": "Technical audit / Teknik denetim",
        "url": "https://github.com/Iberkayo/TransCraFT/blob/main/TECHNICAL_AUDIT.md"
      }
    ]
  },
  "hr-copilot": {
    "level": "public",
    "en": {
      "question": "Preserve source context in policy questions",
      "role": "Grounded retrieval demo",
      "decision": "Use document-aware ingestion and source-numbered context for answers; preserve table structure instead of flattening all content.",
      "tradeoff": "Plain text chunks versus table-aware ingestion; unsupported generation versus cited context.",
      "evidence": "The public engine implements embeddings, Qdrant search and numbered source context. The README describes table-preserving ingestion and a demo interface.",
      "limits": "No legal correctness, policy freshness, benchmark accuracy or real HR deployment is claimed.",
      "source": "Public retrieval engine and demo documentation"
    },
    "tr": {
      "question": "Politika sorularında kaynak bağlamını korumak",
      "role": "Kaynaklı bilgi erişimi demosu",
      "decision": "Doküman duyarlı veri aktarımı ve numaralandırılmış kaynak bağlamı kullan; her içeriği düz metne çevirmek yerine tablo yapısını koru.",
      "tradeoff": "Düz metin parçaları ile tablo duyarlı işleme; kaynaksız üretim ile kaynaklı bağlam.",
      "evidence": "Public motor embedding, Qdrant araması ve numaralı kaynak bağlamı uyguluyor. README tablo koruyan aktarım ve demo arayüzünü anlatıyor.",
      "limits": "Hukuki doğruluk, politika güncelliği, benchmark başarısı veya gerçek İK dağıtımı iddia edilmiyor.",
      "source": "Public bilgi erişim motoru ve demo dokümantasyonu"
    },
    "links": [
      {
        "label": "Public implementation / Public kod",
        "url": "https://github.com/Iberkayo/IK-RAG/blob/main/backend/rag_engine.py"
      }
    ]
  }
};
export const selectedSlugs=["inktoear","edutarget","bo-football-intelligence","transcraft"];
