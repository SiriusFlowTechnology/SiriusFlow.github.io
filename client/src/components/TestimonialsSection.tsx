/* SiriusFlow TestimonialsSection
   Design: Quote cards with avatar, role, company, neon border
   Theme: Dark cards, subtle purple/blue glow */

import { useRef, useState, useEffect } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "SiriusFlow'un otonom lead takip sistemi devreye girdikten sonra satış ekibimiz artık sadece kapanışa odaklanıyor. Sıcak lead kaçırma oranımız sıfıra indi.",
    name: "Murat Yıldırım",
    role: "Satış Direktörü",
    company: "Metropol Gayrimenkul",
    color: "#00d4ff",
    initial: "M",
  },
  {
    quote: "Aylık raporlama sürecimiz 3 günden 15 dakikaya indi. CEO olarak artık anlık şirket analitiğine sahibim. Bu bir oyun değiştirici.",
    name: "Ayşe Kara",
    role: "CEO",
    company: "TechVenture A.Ş.",
    color: "#8b5cf6",
    initial: "A",
  },
  {
    quote: "İK süreçlerimizde CV tarama artık tamamen otomatik. İşe alım süremiz %70 kısaldı ve kalite arttı. Harika bir sistem.",
    name: "Emre Demir",
    role: "İK Müdürü",
    company: "GlobalCorp Türkiye",
    color: "#06ffa5",
    initial: "E",
  },
  {
    quote: "Reklam bütçemizi optimize eden otonom ajan, 3 ayda ROI'mizi 2.4 katına çıkardı. Artık her kuruşun nereye gittiğini biliyoruz.",
    name: "Selin Arslan",
    role: "Pazarlama Direktörü",
    company: "DigiMark Agency",
    color: "#00d4ff",
    initial: "S",
  },
  {
    quote: "Stok yönetimimiz artık tamamen otonom. Sıfır stok hatası hedefimize ulaştık. Tedarik zinciri verimliliğimiz %45 arttı.",
    name: "Kemal Öztürk",
    role: "Operasyon Müdürü",
    company: "LogiTech Lojistik",
    color: "#8b5cf6",
    initial: "K",
  },
  {
    quote: "Sözleşme analiz sistemimiz hukuki riskleri önceden tespit ediyor. Avukat maliyetlerimiz %60 düştü, güvenliğimiz arttı.",
    name: "Deniz Yılmaz",
    role: "Hukuk Direktörü",
    company: "LegalPro Hukuk",
    color: "#06ffa5",
    initial: "D",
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

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <span className="neon-badge neon-badge-blue inline-flex items-center gap-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            Müşteri Başarıları
          </span>
          <h2
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#e2e8f0",
            }}
          >
            Gerçek Sonuçlar,{" "}
            <span className="gradient-text">Gerçek Müşteriler</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="neon-card rounded-2xl p-6 flex flex-col gap-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.1 + idx * 0.08}s`,
                borderColor: `${t.color}15`,
              }}
            >
              <Quote className="w-6 h-6 flex-shrink-0" style={{ color: t.color, opacity: 0.5 }} />
              <p
                className="text-sm leading-relaxed flex-1"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.75)" }}
              >
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{
                    background: `${t.color}15`,
                    color: t.color,
                    border: `1px solid ${t.color}30`,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.45)" }}
                  >
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
