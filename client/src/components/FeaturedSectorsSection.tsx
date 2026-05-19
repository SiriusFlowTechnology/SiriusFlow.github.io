/* SiriusFlow FeaturedSectorsSection
   Design: Large featured sector cards after hero, click to open modal
   Theme: Dark, neon glow, hover effects */

import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import SectorDetailModal from "./SectorDetailModal";

interface FeaturedSector {
  key: string;
  icon: string;
  name: string;
  tagline: string;
  color: string;
  benefit: string;
}

const featuredSectors: FeaturedSector[] = [
  {
    key: "real-estate",
    icon: "🏢",
    name: "Emlak & Gayrimenkul",
    tagline: "Lead takibi otomatik",
    color: "#00d4ff",
    benefit: "7/24 Sıcak Lead Takibi",
  },
  {
    key: "social-media",
    icon: "📱",
    name: "Sosyal Medya & İçerik",
    tagline: "İçerik üretimi otomatik",
    color: "#8b5cf6",
    benefit: "7/24 Kesintisiz Paylaşım",
  },
  {
    key: "healthcare",
    icon: "⚕️",
    name: "Sağlık & Tıp",
    tagline: "Hasta takibi ve raporlama otomatik",
    color: "#06ffa5",
    benefit: "Hasta Memnuniyeti +85%",
  },
  {
    key: "advertising",
    icon: "📢",
    name: "Reklamcılık & Pazarlama",
    tagline: "Reklam bütçesi optimize ediliyor",
    color: "#00d4ff",
    benefit: "2.4 Kat ROI Artışı",
  },
  {
    key: "sales-crm",
    icon: "📊",
    name: "Satış & CRM",
    tagline: "Lead skorlama otomatik",
    color: "#8b5cf6",
    benefit: "%40 Satış Dönüşüm Artışı",
  },
  {
    key: "finance",
    icon: "💰",
    name: "Finans & Muhasebe",
    tagline: "Muhasebe süreci otomatik",
    color: "#06ffa5",
    benefit: "Aylık 45 Saat Tasarruf",
  },
  {
    key: "logistics",
    icon: "🚚",
    name: "Operasyon & Lojistik",
    tagline: "Stok yönetimi otomatik",
    color: "#00d4ff",
    benefit: "Sıfır Stok Hatası",
  },
  {
    key: "small-business",
    icon: "🏪",
    name: "Küçük İşletmeler",
    tagline: "Tüm operasyonlar otomatik",
    color: "#00d4ff",
    benefit: "Verimlilik +150%",
  },
  {
    key: "hr",
    icon: "👥",
    name: "İnsan Kaynakları",
    tagline: "CV taraması otomatik",
    color: "#8b5cf6",
    benefit: "%70 Daha Hızlı İşe Alım",
  },
  {
    key: "legal",
    icon: "⚖️",
    name: "Hukuk & Dokümantasyon",
    tagline: "Sözleşme analizi otomatik",
    color: "#00d4ff",
    benefit: "Sıfır Hukuki Risk",
  },
  {
    key: "ceo-reporting",
    icon: "📊",
    name: "CEO Raporlama",
    tagline: "Yönetim raporları otomatik",
    color: "#8b5cf6",
    benefit: "Anlık Şirket Analitiği",
  },
  {
    key: "design",
    icon: "🎨",
    name: "Görsel & Tasarım",
    tagline: "Tasarım süreci otomatik",
    color: "#ff6b9d",
    benefit: "Tasarım Süresi -70%",
  },
  {
    key: "ai-agency",
    icon: "🤖",
    name: "Yapay Zeka Ajansı",
    tagline: "AI hizmetleri otomatik",
    color: "#ffd700",
    benefit: "Proje Kapasitesi +300%",
  },
];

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

export default function FeaturedSectorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);

  const [selectedSector, setSelectedSector] = useState<string | null>(null);

  return (
    <>
      <section
        id="featured-sectors"
        ref={sectionRef}
        className="relative py-12 sm:py-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="text-center mb-8 sm:mb-12"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <h2
              className="font-black leading-tight mb-2 sm:mb-3"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.4rem, 2.5vw, 2.8rem)",
                color: "#e2e8f0",
              }}
            >
              Sektörünüzü Seçin,{" "}
              <span className="gradient-text">Çözümü Keşfedin</span>
            </h2>
            <p
              className="max-w-2xl mx-auto text-sm sm:text-base"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
            >
              Her sektöre özel otomasyon çözümleri. Tıklayarak detayları görün.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {featuredSectors.map((sector, idx) => (
              <button
                key={sector.key}
                onClick={() => setSelectedSector(sector.key)}
                className="neon-card rounded-xl sm:rounded-2xl p-4 sm:p-6 group text-left transition-all duration-300 hover:scale-105"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.1 + idx * 0.08}s`,
                  borderColor: `${sector.color}20`,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${sector.color}50`;
                  el.style.boxShadow = `0 0 30px ${sector.color}20, 0 0 60px ${sector.color}08`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${sector.color}20`;
                  el.style.boxShadow = "0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)";
                }}
              >
                {/* Icon */}
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{sector.icon}</div>

                {/* Content */}
                <h3
                  className="font-bold text-sm sm:text-base mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                >
                  {sector.name}
                </h3>
                <p
                  className="text-xs mb-3 sm:mb-4"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                >
                  {sector.tagline}
                </p>

                {/* Benefit Badge */}
                <div
                  className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-xs font-semibold mb-3 sm:mb-4"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background: `${sector.color}10`,
                    color: sector.color,
                    border: `1px solid ${sector.color}30`,
                    boxShadow: `0 0 8px ${sector.color}15`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: sector.color }} />
                  {sector.benefit}
                </div>

                {/* CTA */}
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: sector.color }}>
                  Detayları Gör
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <SectorDetailModal
        isOpen={selectedSector !== null}
        sectorKey={selectedSector || ""}
        onClose={() => setSelectedSector(null)}
      />
    </>
  );
}
