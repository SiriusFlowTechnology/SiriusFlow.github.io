/* SiriusFlow Case Studies Page
   Design: Featured case studies with metrics, testimonials, sector filters
   Theme: Dark, neon glow, professional layout */

import { useState, useRef, useEffect } from "react";
import { TrendingUp, Clock, Users, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface CaseStudy {
  id: string;
  sector: string;
  company: string;
  logo: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string; icon: React.ReactNode }[];
  testimonial: string;
  author: string;
  role: string;
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "1",
    sector: "Emlak",
    company: "İstanbul Gayrimenkul",
    logo: "🏢",
    challenge: "Günde 50+ yeni ilanı manuel olarak işlemek, lead takibi yapılmıyordu",
    solution: "SiriusFlow ile tüm ilanlar otomatik işleniyor, uygun müşteriler 15 dakikada tespit ediliyor",
    results: [
      { metric: "Lead Yanıt Oranı", value: "+73%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Satış Döngüsü", value: "-60%", icon: <Clock className="w-5 h-5" /> },
      { metric: "Aylık Tasarruf", value: "120 Saat", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "SiriusFlow sayesinde satış ekibimiz 3 katına çıktı. Şimdi sadece kapanışa odaklanıyorlar.",
    author: "Ahmet Yılmaz",
    role: "Genel Müdür",
    color: "#00d4ff",
  },
  {
    id: "2",
    sector: "Sosyal Medya",
    company: "Digital Marketing Pro",
    logo: "📱",
    challenge: "5 platformda haftada 20+ post yönetmek, tasarım ve yayınlama 40 saat alıyordu",
    solution: "SiriusFlow otomatik tasarım, yazı ve yayınlama yapıyor, etkileşim 7/24 izleniyor",
    results: [
      { metric: "İçerik Üretim Süresi", value: "-85%", icon: <Clock className="w-5 h-5" /> },
      { metric: "Etkileşim Oranı", value: "+156%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Aylık Tasarruf", value: "80 Saat", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "Pazarlama ekibimiz artık stratejiye odaklanabiliyor. Operasyonel yük tamamen ortadan kalktı.",
    author: "Zeynep Kaya",
    role: "Pazarlama Müdürü",
    color: "#8b5cf6",
  },
  {
    id: "3",
    sector: "Finans",
    company: "TechCorp Muhasebe",
    logo: "💰",
    challenge: "Aylık muhasebe raporu hazırlamak 45 saat alıyordu, hatalar sık yaşanıyordu",
    solution: "SiriusFlow tüm işlemleri otomatik tarayıp mutabakat ediyor, raporlar 15 dakikada hazırlanıyor",
    results: [
      { metric: "Aylık Tasarruf", value: "45 Saat", icon: <Clock className="w-5 h-5" /> },
      { metric: "Hata Oranı", value: "-99%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Rapor Hızı", value: "180x Hızlı", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "CFO'muz artık anlık şirket analitiğine sahip. Karar alma süreci 10 kat hızlandı.",
    author: "Mehmet Demir",
    role: "Muhasebe Müdürü",
    color: "#06ffa5",
  },
  {
    id: "4",
    sector: "Satış",
    company: "B2B SaaS Startup",
    logo: "📊",
    challenge: "Günde 100+ lead alıyordu ama sadece %5'i işleniyor, çoğu kayboluyordu",
    solution: "SiriusFlow her leadi otomatik skorlayıp en uygun satış temsilcisine atıyor",
    results: [
      { metric: "Satış Döngüsü", value: "-60%", icon: <Clock className="w-5 h-5" /> },
      { metric: "Dönüşüm Oranı", value: "+40%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Verimlilik", value: "+40%", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "Lead kayıplarımız %95'ten %5'e düştü. Satış ekibinin verimliliği iki katına çıktı.",
    author: "Can Öztürk",
    role: "Satış Müdürü",
    color: "#00d4ff",
  },
  {
    id: "5",
    sector: "İnsan Kaynakları",
    company: "Büyük Kurumsal Şirket",
    logo: "👥",
    challenge: "İş ilanı açılınca 300+ CV alıyordu, tarama 3 hafta alıyordu",
    solution: "SiriusFlow 300+ CV'yi 28 adaya indirgeyip görüşme saatleri otomatik zamanlanıyor",
    results: [
      { metric: "İşe Alım Süresi", value: "-70%", icon: <Clock className="w-5 h-5" /> },
      { metric: "Aday Kalitesi", value: "+85%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "İK Verimliliği", value: "+70%", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "İşe alım süresi 30 günden 7 güne indi. En iyi adayları hızlı bulabiliyoruz.",
    author: "Ayşe Şahin",
    role: "İK Müdürü",
    color: "#8b5cf6",
  },
  {
    id: "6",
    sector: "Lojistik",
    company: "Lojistik Devi",
    logo: "🚚",
    challenge: "Günlük stok raporu 4 saat alıyordu, stok hataları %8.5 oranında yaşanıyordu",
    solution: "SiriusFlow tüm stok verileri otomatik tarayıp talep tahmin ediyor, yeniden sipariş kararları alıyor",
    results: [
      { metric: "Stok Hatası", value: "%0.2", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Maliyet Tasarrufu", value: "%12", icon: <Clock className="w-5 h-5" /> },
      { metric: "Talep Tahmini", value: "%94.7", icon: <Users className="w-5 h-5" /> },
    ],
    testimonial: "Stok hatalarımız neredeyse tamamen ortadan kalktı. Tedarik maliyeti %12 azaldı.",
    author: "Fatih Kılıç",
    role: "Operasyon Müdürü",
    color: "#06ffa5",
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

export default function CaseStudiesPage() {
  useSEO({
    title: "Vaka Çalışmaları — SiriusFlow Başarı Hikayeleri",
    description: "SiriusFlow müşterilerinin başarı hikayeleri: Emlak, Sosyal Medya, Finans, İK, Lojistik. %73 lead artışı, %85 zaman tasarrufu, %99.9 uptime. Gerçek sonuçlar, gerçek müşteriler.",
    url: "https://siriusflow.ai/case-studies",
    type: "website",
  });
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const studiesRef = useRef<HTMLDivElement>(null);
  const studiesVisible = useIntersection(studiesRef as React.RefObject<Element>);

  const sectors = Array.from(new Set(caseStudies.map((cs) => cs.sector)));
  const filtered = selectedSector ? caseStudies.filter((cs) => cs.sector === selectedSector) : caseStudies;

  return (
    <div style={{ background: "#030712", color: "#e2e8f0" }}>
      <Navbar />

      {/* Hero */}
      <section className="relative py-20 overflow-hidden" style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#e2e8f0",
            }}
          >
            Başarı{" "}
            <span className="gradient-text">Hikayeleri</span>
          </h1>
          <p
            className="max-w-2xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
          >
            SiriusFlow'u kullanan şirketler nasıl dönüştü? Gerçek sonuçları görmek için okuyun.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="relative py-12 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #030712 100%)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedSector(null)}
              className="px-4 py-2 rounded-full font-semibold transition-all duration-200"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: !selectedSector ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.05)",
                color: !selectedSector ? "#00d4ff" : "rgba(226,232,240,0.5)",
                border: !selectedSector ? "1px solid rgba(0,212,255,0.3)" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Tümü
            </button>
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className="px-4 py-2 rounded-full font-semibold transition-all duration-200"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: selectedSector === sector ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.05)",
                  color: selectedSector === sector ? "#00d4ff" : "rgba(226,232,240,0.5)",
                  border: selectedSector === sector ? "1px solid rgba(0,212,255,0.3)" : "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section
        ref={studiesRef}
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((cs, idx) => (
              <div
                key={cs.id}
                className="neon-card rounded-2xl p-8"
                style={{
                  opacity: studiesVisible ? 1 : 0,
                  transform: studiesVisible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.1 + idx * 0.08}s`,
                  borderColor: `${cs.color}20`,
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cs.logo}</span>
                  <div>
                    <h3
                      className="font-bold text-base"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                    >
                      {cs.company}
                    </h3>
                    <p
                      className="text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.4)" }}
                    >
                      {cs.sector} Sektörü
                    </p>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="mb-6 space-y-4">
                  <div>
                    <p
                      className="text-xs font-bold uppercase mb-1"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: "rgba(226,232,240,0.4)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Sorun
                    </p>
                    <p
                      className="text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
                    >
                      {cs.challenge}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold uppercase mb-1"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: "rgba(226,232,240,0.4)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Çözüm
                    </p>
                    <p
                      className="text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
                    >
                      {cs.solution}
                    </p>
                  </div>
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {cs.results.map((r) => (
                    <div
                      key={r.metric}
                      className="rounded-lg p-3 text-center"
                      style={{
                        background: `${cs.color}08`,
                        border: `1px solid ${cs.color}20`,
                      }}
                    >
                      <div className="flex justify-center mb-1" style={{ color: cs.color }}>
                        {r.icon}
                      </div>
                      <p
                        className="font-bold text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", color: cs.color }}
                      >
                        {r.value}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.4)" }}
                      >
                        {r.metric}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Testimonial */}
                <div
                  className="rounded-lg p-4 mb-4"
                  style={{
                    background: `${cs.color}08`,
                    border: `1px solid ${cs.color}20`,
                  }}
                >
                  <p
                    className="text-sm italic mb-3"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
                  >
                    "{cs.testimonial}"
                  </p>
                  <div>
                    <p
                      className="font-semibold text-sm"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                    >
                      {cs.author}
                    </p>
                    <p
                      className="text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.4)" }}
                    >
                      {cs.role}
                    </p>
                  </div>
                </div>

                <button
                  className="w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: `${cs.color}15`,
                    color: cs.color,
                    border: `1px solid ${cs.color}30`,
                  }}
                >
                  Tam Hikaye
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
