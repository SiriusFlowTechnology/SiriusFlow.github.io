/* SiriusFlow InteractiveSimulator
   Design: Sector selector + step-by-step automation flow visualization
   Theme: Dark cards, neon progress indicators, animated workflow steps
   User can select a sector and watch an example automation flow execute */

import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, ChevronRight, CheckCircle, Clock, Zap } from "lucide-react";

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  duration: number;
  icon: React.ReactNode;
  result: string;
}

interface SectorDemo {
  sector: string;
  color: string;
  icon: React.ReactNode;
  steps: WorkflowStep[];
  summary: string;
}

const sectorDemos: Record<string, SectorDemo> = {
  "real-estate": {
    sector: "Emlak & Gayrimenkul",
    color: "#00d4ff",
    icon: "🏢",
    summary: "Yeni bir gayrimenkul ilanı otomatik olarak işleniyor, uygun müşteriler tespit ediliyor ve sıcak lead takibi başlıyor.",
    steps: [
      {
        id: "1",
        title: "İlan Alımı",
        description: "Yeni gayrimenkul ilanı sisteme girdi. Fiyat, konum, özellikler analiz ediliyor.",
        duration: 2000,
        icon: "📥",
        result: "İlan başarıyla işlendi: 3 yatak, 2 banyo, İstanbul Beşiktaş",
      },
      {
        id: "2",
        title: "Müşteri Eşleştirme",
        description: "Veritabanında 2,847 potansiyel müşteri taranıyor. Kriterler eşleştiriliyor.",
        duration: 2500,
        icon: "🔍",
        result: "156 uygun müşteri bulundu (bütçe, konum, tercihler)",
      },
      {
        id: "3",
        title: "Lead Skorlama",
        description: "Her müşterinin satın alma olasılığı AI tarafından hesaplanıyor.",
        duration: 2000,
        icon: "⭐",
        result: "Top 5 sıcak lead belirlendi (85-95% dönüşüm olasılığı)",
      },
      {
        id: "4",
        title: "Otomatik İletişim",
        description: "En uygun müşterilere WhatsApp, SMS ve email gönderiliyor.",
        duration: 1500,
        icon: "💬",
        result: "5 lead'e kişiselleştirilmiş mesaj gönderildi",
      },
      {
        id: "5",
        title: "Takip Zamanlaması",
        description: "Yanıt vermeyenlere 24 saat sonra otomatik takip mesajı planlanıyor.",
        duration: 1000,
        icon: "📅",
        result: "Takip kampanyası başlatıldı - 7/24 aktif",
      },
    ],
  },
  "sales-crm": {
    sector: "Satış & CRM",
    color: "#8b5cf6",
    icon: "📊",
    summary: "Yeni bir lead CRM'e giriyor, otomatik olarak skorlanıyor ve satış ekibine atanıyor.",
    steps: [
      {
        id: "1",
        title: "Lead Yakalama",
        description: "Web formu, email veya API üzerinden yeni lead alındı.",
        duration: 1500,
        icon: "🎯",
        result: "Lead: Ahmet Yılmaz, ahmet@company.com, B2B SaaS",
      },
      {
        id: "2",
        title: "Veri Zenginleştirme",
        description: "Lead'in şirketi, pozisyonu, bütçe kapasitesi araştırılıyor.",
        duration: 2000,
        icon: "📚",
        result: "Şirket: TechCorp (50-100 çalışan), Satın Alma Müdürü",
      },
      {
        id: "3",
        title: "Lead Skorlama",
        description: "Geçmiş veriler ve AI modeli kullanarak satın alma olasılığı hesaplanıyor.",
        duration: 2500,
        icon: "🔢",
        result: "Lead Skoru: 92/100 (Çok Sıcak - Hemen İşle)",
      },
      {
        id: "4",
        title: "Satış Ekibine Atama",
        description: "En uygun satış temsilcisine otomatik olarak atanıyor.",
        duration: 1500,
        icon: "👤",
        result: "Atanan: Mehmet Demir (En iyi sektör tecrübesi)",
      },
      {
        id: "5",
        title: "Ön Hazırlık",
        description: "Satış temsilcisine lead profili, önerilen açılış mesajı ve stratejisi gönderiliyor.",
        duration: 2000,
        icon: "📋",
        result: "Satış temsilcisi 2 dakika içinde harekete geçmeye hazır",
      },
    ],
  },
  "social-media": {
    sector: "Sosyal Medya & İçerik",
    color: "#06ffa5",
    icon: "📱",
    summary: "Bir içerik takvimi güncellemesi, otomatik olarak tüm platformlara dağıtılıyor.",
    steps: [
      {
        id: "1",
        title: "İçerik Planı Güncelleme",
        description: "Pazarlama ekibi haftalık içerik planını sisteme yüklüyor.",
        duration: 1500,
        icon: "📝",
        result: "5 yeni içerik parçası: 2 blog, 3 sosyal post",
      },
      {
        id: "2",
        title: "Tasarım Üretimi",
        description: "AI, her içerik için uygun görseller ve tasarımlar otomatik oluşturuyor.",
        duration: 2500,
        icon: "🎨",
        result: "5 görsel + 3 video thumbnail otomatik tasarlandı",
      },
      {
        id: "3",
        title: "Platform Optimizasyonu",
        description: "Her platform için (Instagram, LinkedIn, Twitter) içerik optimize ediliyor.",
        duration: 2000,
        icon: "⚙️",
        result: "Instagram: Carousel, LinkedIn: Uzun form, Twitter: Thread",
      },
      {
        id: "4",
        title: "Otomatik Yayınlama",
        description: "Tüm platformlara optimal zaman diliminde otomatik yayınlanıyor.",
        duration: 1500,
        icon: "🚀",
        result: "5 post 5 platformda yayınlandı (50 milyon potansiyel görüntü)",
      },
      {
        id: "5",
        title: "Etkileşim Takibi",
        description: "Yorumlar, beğeniler, paylaşımlar otomatik izleniyor ve yanıtlanıyor.",
        duration: 2000,
        icon: "💬",
        result: "Etkileşim takibi başladı - 7/24 otomatik yanıtlar aktif",
      },
    ],
  },
  "finance": {
    sector: "Finans & Muhasebe",
    color: "#00d4ff",
    icon: "💰",
    summary: "Aylık muhasebe raporu otomatik olarak hazırlanıyor ve analiz ediliyor.",
    steps: [
      {
        id: "1",
        title: "Veri Toplama",
        description: "Tüm muhasebe sistemlerinden işlem verileri otomatik çekiliyor.",
        duration: 2000,
        icon: "📊",
        result: "2,847 işlem başarıyla senkronize edildi",
      },
      {
        id: "2",
        title: "Mutabakat",
        description: "Tüm hesaplar otomatik olarak mutabakat ediliyor, uyumsuzluklar tespit ediliyor.",
        duration: 2500,
        icon: "✓",
        result: "99.8% mutabakat başarısı, 3 uyumsuzluk tespit edildi",
      },
      {
        id: "3",
        title: "Rapor Üretimi",
        description: "Gelir tablosu, bilanço, nakit akışı raporları otomatik oluşturuluyor.",
        duration: 2000,
        icon: "📄",
        result: "3 ana rapor + 12 detay rapor otomatik hazırlandı",
      },
      {
        id: "4",
        title: "Anomali Tespiti",
        description: "AI, olağandışı işlemleri ve riski tespit ediyor.",
        duration: 1500,
        icon: "⚠️",
        result: "2 şüpheli işlem ve 1 potansiyel hata tespit edildi",
      },
      {
        id: "5",
        title: "Yönetici Özeti",
        description: "CFO'ya kişiselleştirilmiş özet ve öneriler gönderiliyor.",
        duration: 1500,
        icon: "📧",
        result: "45 saatlik manuel çalışma 15 dakikaya indirildi",
      },
    ],
  },
  "hr": {
    sector: "İnsan Kaynakları",
    color: "#8b5cf6",
    icon: "👥",
    summary: "Yeni iş ilanı yayınlanıyor, CV'ler otomatik taranıyor ve en iyi adaylar belirleniyor.",
    steps: [
      {
        id: "1",
        title: "İlan Yayınlama",
        description: "İnsan Kaynakları yöneticisi yeni iş ilanını sisteme giriyor.",
        duration: 1500,
        icon: "📢",
        result: "İlan: Senior Python Developer, İstanbul, 150-200k TL",
      },
      {
        id: "2",
        title: "CV Toplama",
        description: "İlan tüm platformlara yayınlanıyor ve CV'ler otomatik toplanıyor.",
        duration: 2000,
        icon: "📥",
        result: "48 saat içinde 342 CV alındı",
      },
      {
        id: "3",
        title: "Otomatik CV Taraması",
        description: "AI, tüm CV'leri tarayıp gerekli beceriler, tecrübe ve nitelikler kontrol ediyor.",
        duration: 2500,
        icon: "🔍",
        result: "342 CV'den 28 aday seçildi (%8.2 başarı oranı)",
      },
      {
        id: "4",
        title: "Telefon Görüşmesi Zamanlaması",
        description: "Seçilen adaylara otomatik olarak görüşme saatleri öneriliyor.",
        duration: 1500,
        icon: "📞",
        result: "18 aday görüşme saati onayladı",
      },
      {
        id: "5",
        title: "İşe Alım Hızlandırması",
        description: "Tüm süreç 30 günden 7 güne indirildi, en iyi adaylar hızlı seçildi.",
        duration: 1500,
        icon: "✨",
        result: "İşe alım süresi %70 kısaldı, kalite arttı",
      },
    ],
  },
  "logistics": {
    sector: "Operasyon & Lojistik",
    color: "#06ffa5",
    icon: "🚚",
    summary: "Günlük stok raporu otomatik analiz ediliyor ve yeniden sipariş kararları alınıyor.",
    steps: [
      {
        id: "1",
        title: "Stok Verisi Senkronizasyonu",
        description: "Tüm depo ve satış noktalarından stok verileri otomatik çekiliyor.",
        duration: 2000,
        icon: "📦",
        result: "847 ürün kategorisinden stok verileri senkronize edildi",
      },
      {
        id: "2",
        title: "Talep Tahmini",
        description: "AI, geçmiş satış verilerini kullanarak gelecek 30 günlük talebi tahmin ediyor.",
        duration: 2500,
        icon: "📈",
        result: "Talep tahmini doğruluğu: %94.7 (sektör ortalaması: %78)",
      },
      {
        id: "3",
        title: "Yeniden Sipariş Kararı",
        description: "Stok seviyeleri ve talep tahminine göre otomatik sipariş kararları alınıyor.",
        duration: 2000,
        icon: "🔄",
        result: "47 ürün için yeniden sipariş önerileri oluşturuldu",
      },
      {
        id: "4",
        title: "Tedarikçi Optimizasyonu",
        description: "En uygun tedarikçiler ve teslimat zamanları seçiliyor.",
        duration: 1500,
        icon: "🤝",
        result: "Ortalama tedarik maliyeti %12 azaldı",
      },
      {
        id: "5",
        title: "Stok Hatası Sıfıra",
        description: "Otomatik sistem sayesinde stok uyumsuzlukları neredeyse tamamen ortadan kaldırıldı.",
        duration: 1500,
        icon: "✓",
        result: "Stok hata oranı: %0.2 (öncesi: %8.5)",
      },
    ],
  },
};

function useIntersection(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

export default function InteractiveSimulator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);

  const [selectedSector, setSelectedSector] = useState<string>("real-estate");
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const demo = sectorDemos[selectedSector];
  const steps = demo.steps;

  // Auto-play logic
  useEffect(() => {
    if (!isRunning || currentStep >= steps.length) {
      setIsRunning(false);
      return;
    }

    const timer = setTimeout(() => {
      setCompletedSteps((prev) => {
        const newSet = new Set(prev);
        newSet.add(steps[currentStep].id);
        return newSet;
      });
      setCurrentStep((prev) => prev + 1);
    }, steps[currentStep].duration);

    return () => clearTimeout(timer);
  }, [isRunning, currentStep, steps]);

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
    setIsRunning(false);
  };

  const handlePlay = () => {
    if (currentStep < steps.length) {
      setIsRunning(!isRunning);
    } else {
      handleReset();
      setIsRunning(true);
    }
  };

  const handleSectorChange = (sectorKey: string) => {
    setSelectedSector(sectorKey);
    handleReset();
  };

  return (
    <section
      id="simulator"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #030712 100%)" }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <span className="neon-badge neon-badge-green inline-flex items-center gap-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            İnteraktif Simülatör
          </span>
          <h2
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#e2e8f0",
            }}
          >
            Otomasyon Akışını{" "}
            <span className="gradient-text">Canlı İzleyin</span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
          >
            Sektörünüzü seçin ve SiriusFlow'un otonom iş akışını adım adım çalışırken izleyin.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sector Selector */}
          <div
            className="lg:col-span-1"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.1s",
            }}
          >
            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, rgba(13,27,62,0.5) 0%, rgba(10,15,30,0.7) 100%)",
                border: "1px solid rgba(0,212,255,0.1)",
              }}
            >
              <h3
                className="font-bold text-sm mb-4 uppercase tracking-wider"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "rgba(226,232,240,0.4)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                }}
              >
                Sektör Seçin
              </h3>
              <div className="flex flex-col gap-2">
                {Object.entries(sectorDemos).map(([key, sector]) => (
                  <button
                    key={key}
                    onClick={() => handleSectorChange(key)}
                    className="text-left px-4 py-3 rounded-lg transition-all duration-200"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      background: selectedSector === key ? `${sector.color}15` : "rgba(255,255,255,0.02)",
                      border: selectedSector === key ? `1px solid ${sector.color}40` : "1px solid rgba(255,255,255,0.06)",
                      color: selectedSector === key ? sector.color : "rgba(226,232,240,0.5)",
                      boxShadow: selectedSector === key ? `0 0 15px ${sector.color}15` : "none",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{sector.icon}</span>
                      <span className="font-medium text-sm">{sector.sector}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Workflow Visualization */}
          <div
            className="lg:col-span-2"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
            }}
          >
            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, rgba(13,27,62,0.5) 0%, rgba(10,15,30,0.7) 100%)",
                border: "1px solid rgba(0,212,255,0.1)",
              }}
            >
              {/* Summary */}
              <div className="mb-6 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
                >
                  {demo.summary}
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-3 mb-6">
                {steps.map((step, idx) => {
                  const isCompleted = Array.from(completedSteps).includes(step.id);
                  const isCurrent = idx === currentStep && isRunning;
                  return (
                    <div
                      key={step.id}
                      className="rounded-lg p-4 transition-all duration-300"
                      style={{
                        background: isCurrent
                          ? `${demo.color}15`
                          : isCompleted
                            ? "rgba(6,255,165,0.08)"
                            : "rgba(255,255,255,0.02)",
                        border: isCurrent
                          ? `1px solid ${demo.color}40`
                          : isCompleted
                            ? "1px solid rgba(6,255,165,0.3)"
                            : "1px solid rgba(255,255,255,0.06)",
                        boxShadow: isCurrent ? `0 0 20px ${demo.color}15` : "none",
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold"
                          style={{
                            background: isCompleted ? "rgba(6,255,165,0.15)" : isCurrent ? `${demo.color}20` : "rgba(255,255,255,0.05)",
                            color: isCompleted ? "#06ffa5" : isCurrent ? demo.color : "rgba(226,232,240,0.4)",
                          }}
                        >
                          {isCompleted ? <CheckCircle className="w-4 h-4" /> : isCurrent ? <Zap className="w-4 h-4" /> : idx + 1}
                        </div>
                        <div className="flex-1">
                          <h4
                            className="font-semibold text-sm mb-1"
                            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                          >
                            {step.title}
                          </h4>
                          <p
                            className="text-xs mb-2"
                            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                          >
                            {step.description}
                          </p>
                          {(isCompleted || isCurrent) && (
                            <div
                              className="text-xs px-2.5 py-1.5 rounded-md inline-block"
                              style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                background: isCompleted ? "rgba(6,255,165,0.1)" : `${demo.color}10`,
                                color: isCompleted ? "#06ffa5" : demo.color,
                                border: isCompleted ? "1px solid rgba(6,255,165,0.2)" : `1px solid ${demo.color}25`,
                              }}
                            >
                              ✓ {step.result}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <button
                  onClick={handlePlay}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: isRunning ? "rgba(255,100,100,0.15)" : "rgba(0,212,255,0.15)",
                    color: isRunning ? "#ff6464" : "#00d4ff",
                    border: isRunning ? "1px solid rgba(255,100,100,0.3)" : "1px solid rgba(0,212,255,0.3)",
                  }}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-4 h-4" />
                      Duraklat
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      {currentStep === 0 ? "Başlat" : "Devam Et"}
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: "rgba(255,255,255,0.05)",
                    color: "rgba(226,232,240,0.6)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                  Sıfırla
                </button>
                <div className="ml-auto text-xs" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                  {currentStep}/{steps.length} adım
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(0,212,255,0.1)" }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${(currentStep / steps.length) * 100}%`,
                background: `linear-gradient(90deg, ${demo.color}, #8b5cf6)`,
                boxShadow: `0 0 20px ${demo.color}40`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
