/* SiriusFlow SectorsSection
   Design: Live search bar + sector filter chips + 10 neon solution cards grid
   Theme: Dark navy cards, electric blue/purple neon borders, glow badges
   All sector names and solutions are verbatim as specified */

import { useState, useEffect, useRef } from "react";
import { Search, Building2, Share2, GraduationCap, Megaphone, TrendingUp, DollarSign, Truck, Users, Scale, BarChart3, X } from "lucide-react";

interface SectorCard {
  id: string;
  icon: React.ReactNode;
  sector: string;
  solution: string;
  badge: string;
  badgeType: "blue" | "purple" | "green";
  category: string;
}

const sectors: SectorCard[] = [
  {
    id: "real-estate",
    icon: <Building2 className="w-6 h-6" />,
    sector: "Emlak & Gayrimenkul",
    solution: "Yapay Zeka Destekli Otonom Portföy ve Akıllı İlan Eşleştirme Motoru",
    badge: "7/24 Sıcak Lead Takibi",
    badgeType: "blue",
    category: "Satış & Büyüme",
  },
  {
    id: "social-media",
    icon: <Share2 className="w-6 h-6" />,
    sector: "Sosyal Medya & İçerik",
    solution: "Otonom İçerik Üretim, Tasarım ve Dinamik Dağıtım Motoru",
    badge: "7/24 Kesintisiz Paylaşım",
    badgeType: "purple",
    category: "Pazarlama",
  },
  {
    id: "education",
    icon: <GraduationCap className="w-6 h-6" />,
    sector: "Eğitim Teknolojileri",
    solution: "Yapay Zeka Destekli Akıllı Öğrenci Takip ve Bireysel Değerlendirme Sistemi",
    badge: "%95 Kişiselleştirilmiş Eğitim",
    badgeType: "green",
    category: "Eğitim",
  },
  {
    id: "advertising",
    icon: <Megaphone className="w-6 h-6" />,
    sector: "Reklamcılık & Pazarlama",
    solution: "Çoklu Reklam Optimizasyon, Bütçe ve ROI Yönetim Ajanı",
    badge: "2.4 Kat ROI Artışı",
    badgeType: "blue",
    category: "Pazarlama",
  },
  {
    id: "sales-crm",
    icon: <TrendingUp className="w-6 h-6" />,
    sector: "Satış & CRM",
    solution: "Akıllı Lead Skorlama ve Otonom Müşteri İlişkileri Sistemi",
    badge: "%40 Satış Dönüşüm Artışı",
    badgeType: "green",
    category: "Satış & Büyüme",
  },
  {
    id: "finance",
    icon: <DollarSign className="w-6 h-6" />,
    sector: "Finans & Muhasebe",
    solution: "Dijital Mutabakat ve Otonom Fatura/Gider Yönetim Sistemi",
    badge: "Aylık 45 Saat Tasarruf",
    badgeType: "purple",
    category: "Operasyon",
  },
  {
    id: "logistics",
    icon: <Truck className="w-6 h-6" />,
    sector: "Operasyon & Lojistik",
    solution: "Otonom Tedarik Zinciri ve Akıllı Stok Öngörü Sistemi",
    badge: "Sıfır Stok Hatası",
    badgeType: "blue",
    category: "Operasyon",
  },
  {
    id: "hr",
    icon: <Users className="w-6 h-6" />,
    sector: "İnsan Kaynakları",
    solution: "Yapay Zeka Destekli Otonom CV Tarama Asistanı",
    badge: "%70 Daha Hızlı İşe Alım",
    badgeType: "green",
    category: "İK & Hukuk",
  },
  {
    id: "legal",
    icon: <Scale className="w-6 h-6" />,
    sector: "Hukuk & Dokümantasyon",
    solution: "Yapay Zeka Destekli Akıllı Sözleşme Analiz Sistemi",
    badge: "Sıfır Hukuki Risk",
    badgeType: "purple",
    category: "İK & Hukuk",
  },
  {
    id: "ceo",
    icon: <BarChart3 className="w-6 h-6" />,
    sector: "CEO Raporlama",
    solution: "Merkezi Şirket Hafızası ve Otonom Yönetici Özet Raporlayıcısı",
    badge: "Anlık Şirket Analitiği",
    badgeType: "blue",
    category: "Yönetim",
  },
];

const filterCategories = ["Tümü", "Satış & Büyüme", "Pazarlama", "Operasyon", "Eğitim", "İK & Hukuk", "Yönetim"];

const badgeColors = {
  blue: { bg: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "rgba(0,212,255,0.3)", shadow: "rgba(0,212,255,0.2)" },
  purple: { bg: "rgba(139,92,246,0.1)", color: "#a78bfa", border: "rgba(139,92,246,0.3)", shadow: "rgba(139,92,246,0.2)" },
  green: { bg: "rgba(6,255,165,0.08)", color: "#06ffa5", border: "rgba(6,255,165,0.3)", shadow: "rgba(6,255,165,0.2)" },
};

const iconColors = {
  blue: "#00d4ff",
  purple: "#a78bfa",
  green: "#06ffa5",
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

export default function SectorsSection() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tümü");
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useIntersection(sectionRef as React.RefObject<Element>);

  const filtered = sectors.filter((s) => {
    const matchQuery =
      query === "" ||
      s.sector.toLowerCase().includes(query.toLowerCase()) ||
      s.solution.toLowerCase().includes(query.toLowerCase()) ||
      s.badge.toLowerCase().includes(query.toLowerCase());
    const matchFilter = activeFilter === "Tümü" || s.category === activeFilter;
    return matchQuery && matchFilter;
  });

  return (
    <section
      id="sectors"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #030712 0%, #050d20 50%, #030712 100%)" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div
          className="text-center mb-12"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <span className="neon-badge neon-badge-purple inline-flex items-center gap-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            Sektör Çözümleri
          </span>
          <h2
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#e2e8f0",
            }}
          >
            Her Sektöre Özel{" "}
            <span className="gradient-text">Otonom Çözümler</span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
          >
            SiriusFlow Core Altyapısı, sektörünüzün dinamiklerine göre özelleştirilmiş otonom iş akışları üretir.
          </p>
        </div>

        {/* Search Bar */}
        <div
          className="max-w-2xl mx-auto mb-6"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.1s",
          }}
        >
          <div className="search-bar rounded-2xl flex items-center gap-3 px-5 py-3.5">
            <Search className="w-5 h-5 flex-shrink-0" style={{ color: "rgba(0,212,255,0.6)" }} />
            <input
              type="text"
              placeholder="Sektör veya çözüm ara... (örn: CRM, Finans, Lead)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-600"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#e2e8f0",
              }}
            />
            {query && (
              <button onClick={() => setQuery("")} className="flex-shrink-0">
                <X className="w-4 h-4" style={{ color: "rgba(226,232,240,0.4)" }} />
              </button>
            )}
            <div
              className="flex-shrink-0 text-xs px-2 py-1 rounded-md"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "rgba(0,212,255,0.5)",
                background: "rgba(0,212,255,0.06)",
                border: "1px solid rgba(0,212,255,0.15)",
              }}
            >
              {filtered.length}/{sectors.length}
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
          }}
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.03em",
                background: activeFilter === cat ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.04)",
                color: activeFilter === cat ? "#00d4ff" : "rgba(226,232,240,0.5)",
                border: activeFilter === cat ? "1px solid rgba(0,212,255,0.4)" : "1px solid rgba(255,255,255,0.08)",
                boxShadow: activeFilter === cat ? "0 0 12px rgba(0,212,255,0.2)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p style={{ color: "rgba(226,232,240,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
              Arama kriterlerine uygun çözüm bulunamadı.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((card, idx) => {
              const bc = badgeColors[card.badgeType];
              const ic = iconColors[card.badgeType];
              return (
                <div
                  key={card.id}
                  className="neon-card rounded-2xl p-5 flex flex-col gap-4 group"
                  style={{
                    opacity: sectionVisible ? 1 : 0,
                    transform: sectionVisible ? "translateY(0)" : "translateY(30px)",
                    transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.3 + idx * 0.06}s`,
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${ic}15`,
                      color: ic,
                      border: `1px solid ${ic}25`,
                      boxShadow: `0 0 12px ${ic}20`,
                    }}
                  >
                    {card.icon}
                  </div>

                  {/* Sector label */}
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: ic,
                        opacity: 0.8,
                      }}
                    >
                      {card.sector}
                    </p>
                    <p
                      className="text-sm font-medium leading-snug"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        color: "rgba(226,232,240,0.85)",
                        lineHeight: "1.5",
                      }}
                    >
                      {card.solution}
                    </p>
                  </div>

                  {/* Neon Badge */}
                  <div className="mt-auto">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.62rem",
                        letterSpacing: "0.04em",
                        background: bc.bg,
                        color: bc.color,
                        border: `1px solid ${bc.border}`,
                        boxShadow: `0 0 10px ${bc.shadow}`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ background: bc.color }}
                      />
                      {card.badge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
