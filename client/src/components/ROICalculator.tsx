import { useState, useRef, useEffect } from 'react';
import { TrendingUp, Clock, DollarSign, Zap } from 'lucide-react';

interface ROIData {
  sector: string;
  icon: string;
  color: string;
  monthlySavings: number;
  roiIncrease: number;
  efficiencyGain: number;
  costReduction: number;
}

const roiData: Record<string, ROIData> = {
  'real-estate': {
    sector: 'Emlak & Gayrimenkul',
    icon: '🏠',
    color: '#06ffa5',
    monthlySavings: 12000,
    roiIncrease: 40,
    efficiencyGain: 92,
    costReduction: 65,
  },
  'social-media': {
    sector: 'Sosyal Medya & İçerik',
    icon: '📱',
    color: '#00d4ff',
    monthlySavings: 8500,
    roiIncrease: 150,
    efficiencyGain: 80,
    costReduction: 70,
  },
  'healthcare': {
    sector: 'Sağlık & Tıp',
    icon: '🏥',
    color: '#ff6b9d',
    monthlySavings: 15000,
    roiIncrease: 70,
    efficiencyGain: 95,
    costReduction: 45,
  },
  'marketing': {
    sector: 'Reklamcılık & Pazarlama',
    icon: '📊',
    color: '#ffd700',
    monthlySavings: 18000,
    roiIncrease: 240,
    efficiencyGain: 65,
    costReduction: 45,
  },
  'sales': {
    sector: 'Satış & CRM',
    icon: '💼',
    color: '#8b5cf6',
    monthlySavings: 14000,
    roiIncrease: 40,
    efficiencyGain: 75,
    costReduction: 50,
  },
  'finance': {
    sector: 'Finans & Muhasebe',
    icon: '💰',
    color: '#06ffa5',
    monthlySavings: 9000,
    roiIncrease: 120,
    efficiencyGain: 150,
    costReduction: 80,
  },
  'logistics': {
    sector: 'Operasyon & Lojistik',
    icon: '🚚',
    color: '#00d4ff',
    monthlySavings: 22000,
    roiIncrease: 35,
    efficiencyGain: 92,
    costReduction: 35,
  },
  'small-business': {
    sector: 'Küçük İşletmeler',
    icon: '🏪',
    color: '#00d4ff',
    monthlySavings: 6500,
    roiIncrease: 150,
    efficiencyGain: 150,
    costReduction: 45,
  },
  'hr': {
    sector: 'İnsan Kaynakları',
    icon: '👥',
    color: '#8b5cf6',
    monthlySavings: 7000,
    roiIncrease: 70,
    efficiencyGain: 70,
    costReduction: 60,
  },
  'legal': {
    sector: 'Hukuk & Dokümantasyon',
    icon: '⚖️',
    color: '#00d4ff',
    monthlySavings: 11000,
    roiIncrease: 99,
    efficiencyGain: 65,
    costReduction: 65,
  },
  'ceo-reporting': {
    sector: 'CEO Raporlama',
    icon: '📊',
    color: '#8b5cf6',
    monthlySavings: 13000,
    roiIncrease: 75,
    efficiencyGain: 95,
    costReduction: 80,
  },
  'design': {
    sector: 'Görsel & Tasarım',
    icon: '🎨',
    color: '#ff6b9d',
    monthlySavings: 16000,
    roiIncrease: 300,
    efficiencyGain: 70,
    costReduction: 60,
  },
  'ai-agency': {
    sector: 'Yapay Zeka Ajansı',
    icon: '🤖',
    color: '#ffd700',
    monthlySavings: 25000,
    roiIncrease: 300,
    efficiencyGain: 150,
    costReduction: 50,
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

export default function ROICalculator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);
  
  const [selectedSector, setSelectedSector] = useState<string>('real-estate');
  const [employees, setEmployees] = useState<number>(50);
  
  const data = roiData[selectedSector];
  const annualSavings = data.monthlySavings * 12;
  const scaledSavings = (data.monthlySavings * employees) / 50;
  const scaledAnnual = scaledSavings * 12;

  return (
    <section
      id="roi-calculator"
      ref={sectionRef}
      className="relative py-12 sm:py-20 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            Potansiyel Tasarrufunuzu{" "}
            <span className="gradient-text">Hesaplayın</span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-sm sm:text-base"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
          >
            Sektörünüzü seçin ve SiriusFlow'un size sağlayabileceği aylık tasarrufu görün.
          </p>
        </div>

        {/* Calculator Container */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
          }}
        >
          {/* Left: Inputs */}
          <div
            className="rounded-xl sm:rounded-2xl p-5 sm:p-8"
            style={{
              background: "linear-gradient(135deg, rgba(13,27,62,0.6) 0%, rgba(10,15,30,0.6) 100%)",
              border: "1px solid rgba(0,212,255,0.2)",
              boxShadow: "0 0 30px rgba(0,212,255,0.1)",
            }}
          >
            {/* Sector Selection */}
            <div className="mb-6 sm:mb-8">
              <label
                className="block text-xs sm:text-sm font-bold mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#e2e8f0",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Sektörünüzü Seçin
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                {Object.entries(roiData).map(([key, sector]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedSector(key)}
                    className="rounded-lg p-2 sm:p-3 text-xs sm:text-sm font-semibold transition-all duration-300"
                    style={{
                      background: selectedSector === key ? `${sector.color}20` : "rgba(255,255,255,0.05)",
                      border: `1px solid ${selectedSector === key ? `${sector.color}50` : "rgba(255,255,255,0.1)"}`,
                      color: selectedSector === key ? sector.color : "rgba(226,232,240,0.6)",
                      boxShadow: selectedSector === key ? `0 0 15px ${sector.color}20` : "none",
                    }}
                  >
                    <span className="text-lg sm:text-xl">{sector.icon}</span>
                    <div className="mt-1 text-xs">{sector.sector.split(' ')[0]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Employee Count Slider */}
            <div>
              <label
                className="block text-xs sm:text-sm font-bold mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#e2e8f0",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Çalışan Sayısı: <span style={{ color: data.color }}>{employees}</span>
              </label>
              <input
                type="range"
                min="10"
                max="500"
                value={employees}
                onChange={(e) => setEmployees(parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${data.color}, ${data.color}) 0% / ${(employees - 10) / 4.9}% 100% no-repeat, rgba(255,255,255,0.1)`,
                }}
              />
              <div className="flex justify-between text-xs mt-2" style={{ color: "rgba(226,232,240,0.5)" }}>
                <span>10</span>
                <span>500</span>
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="space-y-3 sm:space-y-4">
            {/* Monthly Savings */}
            <div
              className="rounded-xl sm:rounded-2xl p-5 sm:p-6 group hover:scale-105 transition-transform duration-300"
              style={{
                background: `linear-gradient(135deg, ${data.color}15 0%, ${data.color}05 100%)`,
                border: `1px solid ${data.color}30`,
                boxShadow: `0 0 20px ${data.color}15`,
              }}
            >
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div>
                  <p
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: data.color,
                      letterSpacing: "0.1em",
                    }}
                  >
                    Aylık Tasarruf
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-black"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: data.color }}
                  >
                    ₺{(scaledSavings / 1000).toFixed(1)}K
                  </p>
                </div>
                <DollarSign className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: data.color }} />
              </div>
              <p className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                Yıllık: ₺{(scaledAnnual / 1000).toFixed(0)}K
              </p>
            </div>

            {/* ROI Increase */}
            <div
              className="rounded-xl sm:rounded-2xl p-5 sm:p-6 group hover:scale-105 transition-transform duration-300"
              style={{
                background: `linear-gradient(135deg, ${data.color}15 0%, ${data.color}05 100%)`,
                border: `1px solid ${data.color}30`,
                boxShadow: `0 0 20px ${data.color}15`,
              }}
            >
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div>
                  <p
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: data.color,
                      letterSpacing: "0.1em",
                    }}
                  >
                    ROI Artışı
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-black"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: data.color }}
                  >
                    +{data.roiIncrease}%
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: data.color }} />
              </div>
              <p className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                Ortalama sektör artışı
              </p>
            </div>

            {/* Efficiency Gain */}
            <div
              className="rounded-xl sm:rounded-2xl p-5 sm:p-6 group hover:scale-105 transition-transform duration-300"
              style={{
                background: `linear-gradient(135deg, ${data.color}15 0%, ${data.color}05 100%)`,
                border: `1px solid ${data.color}30`,
                boxShadow: `0 0 20px ${data.color}15`,
              }}
            >
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div>
                  <p
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: data.color,
                      letterSpacing: "0.1em",
                    }}
                  >
                    Verimlilik Artışı
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-black"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: data.color }}
                  >
                    +{data.efficiencyGain}%
                  </p>
                </div>
                <Zap className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: data.color }} />
              </div>
              <p className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                Operasyonel verimlilik
              </p>
            </div>

            {/* Cost Reduction */}
            <div
              className="rounded-xl sm:rounded-2xl p-5 sm:p-6 group hover:scale-105 transition-transform duration-300"
              style={{
                background: `linear-gradient(135deg, ${data.color}15 0%, ${data.color}05 100%)`,
                border: `1px solid ${data.color}30`,
                boxShadow: `0 0 20px ${data.color}15`,
              }}
            >
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div>
                  <p
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: data.color,
                      letterSpacing: "0.1em",
                    }}
                  >
                    Maliyet Azaltma
                  </p>
                  <p
                    className="text-2xl sm:text-3xl font-black"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: data.color }}
                  >
                    -{data.costReduction}%
                  </p>
                </div>
                <Clock className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: data.color }} />
              </div>
              <p className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                İşletme maliyetlerinde
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className="mt-8 sm:mt-12 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.4s",
          }}
        >
          <button
            onClick={() => {
              const contactEl = document.querySelector("#contact");
              if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-neon px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-xl text-sm sm:text-base font-bold"
          >
            Ücretsiz Analiz Talep Et
          </button>
        </div>
      </div>
    </section>
  );
}
