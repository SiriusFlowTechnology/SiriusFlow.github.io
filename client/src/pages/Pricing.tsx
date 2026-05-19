/* SiriusFlow Pricing Page
   Design: Premium pricing cards with toggle, comparison table, testimonials
   Theme: Dark, neon glow, professional layout */

import { useState, useRef, useEffect } from "react";
import { Check, X, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PricingPlan {
  name: string;
  icon: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  highlight: boolean;
  color: string;
  features: { name: string; included: boolean }[];
  cta: string;
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    icon: "🚀",
    monthlyPrice: 999,
    yearlyPrice: 9990,
    description: "Küçük işletmeler için ideal",
    highlight: false,
    color: "#8b5cf6",
    features: [
      { name: "5 sektöre kadar otomasyon", included: true },
      { name: "Aylık 100 otomasyon akışı", included: true },
      { name: "Temel analitik ve raporlar", included: true },
      { name: "Email desteği", included: true },
      { name: "7/24 canlı destek", included: false },
      { name: "Özel entegrasyon", included: false },
      { name: "Dedike hesap yöneticisi", included: false },
    ],
    cta: "Starter'ı Seç",
  },
  {
    name: "Growth",
    icon: "⚡",
    monthlyPrice: 2999,
    yearlyPrice: 29990,
    description: "Hızlı büyüyen işletmeler için",
    highlight: true,
    color: "#00d4ff",
    features: [
      { name: "Tüm sektörlere otomasyon", included: true },
      { name: "Aylık 1000 otomasyon akışı", included: true },
      { name: "Gelişmiş analitik ve AI insights", included: true },
      { name: "Öncelikli email desteği", included: true },
      { name: "7/24 canlı destek", included: true },
      { name: "Özel entegrasyon", included: true },
      { name: "Dedike hesap yöneticisi", included: false },
    ],
    cta: "Growth'u Seç",
  },
  {
    name: "Enterprise",
    icon: "👑",
    monthlyPrice: 9999,
    yearlyPrice: 99990,
    description: "Kurumsal çözümler için",
    highlight: false,
    color: "#06ffa5",
    features: [
      { name: "Sınırsız sektör ve akış", included: true },
      { name: "Sınırsız otomasyon akışı", included: true },
      { name: "Gerçek zamanlı analitik", included: true },
      { name: "Telefon ve email desteği", included: true },
      { name: "7/24 canlı destek", included: true },
      { name: "Özel entegrasyon ve API", included: true },
      { name: "Dedike hesap yöneticisi", included: true },
    ],
    cta: "Enterprise Teklifi Al",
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

export default function PricingPage() {
  useSEO({
    title: "Fiyatlandırma — SiriusFlow Otomasyon Paketleri",
    description: "SiriusFlow fiyatlandırma planları: Starter (999 TL/ay), Growth (2.999 TL/ay), Enterprise (Özel fiyat). Tüm paketlerde 7/24 destek, otomasyon akışları ve analitik. Yıllık yüzde 17 indirim.",
    url: "https://siriusflow.ai/pricing",
    type: "website",
  });

  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);
  const pricingVisible = useIntersection(pricingRef as React.RefObject<Element>);

  return (
    <div style={{ background: "#030712", color: "#e2e8f0" }}>
      <Navbar />

      <section className="py-24" style={{ background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900, color: "#e2e8f0", marginBottom: "1rem" }}>
              Şeffaf Fiyatlandırma
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(226,232,240,0.6)", maxWidth: "600px", margin: "0 auto" }}>
              Tüm paketlerde 7/24 destek, otomasyon akışları ve gerçek zamanlı analitik. Yıllık ödeme ile yüzde 17 indirim alın.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex justify-center mb-12">
            <div style={{ background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.1)", borderRadius: "1rem", padding: "0.5rem", display: "flex", gap: "0.5rem" }}>
              <button
                onClick={() => setIsYearly(false)}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "0.75rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  background: !isYearly ? "linear-gradient(135deg, #00d4ff, #8b5cf6)" : "transparent",
                  color: !isYearly ? "#030712" : "rgba(226,232,240,0.6)",
                  transition: "all 0.2s",
                }}
              >
                Aylık
              </button>
              <button
                onClick={() => setIsYearly(true)}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "0.75rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  background: isYearly ? "linear-gradient(135deg, #00d4ff, #8b5cf6)" : "transparent",
                  color: isYearly ? "#030712" : "rgba(226,232,240,0.6)",
                  transition: "all 0.2s",
                }}
              >
                Yıllık <span style={{ color: "#06ffa5", marginLeft: "0.5rem" }}>-17%</span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div ref={pricingRef} className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={plan.name}
                style={{
                  border: `1px solid ${plan.color}20`,
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  background: plan.highlight ? `linear-gradient(135deg, ${plan.color}10, ${plan.color}05)` : "rgba(13,27,62,0.3)",
                  boxShadow: `0 0 30px ${plan.color}10`,
                  opacity: pricingVisible ? 1 : 0,
                  transform: pricingVisible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${idx * 0.1}s`,
                  position: "relative",
                }}
              >
                {plan.highlight && (
                  <div style={{ position: "absolute", top: "-1rem", left: "50%", transform: "translateX(-50%)" }}>
                    <span style={{ background: `linear-gradient(135deg, ${plan.color}, #e2e8f0)`, color: "#030712", padding: "0.5rem 1rem", borderRadius: "0.5rem", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.75rem" }}>
                      ÖNERILEN
                    </span>
                  </div>
                )}

                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{plan.icon}</div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>
                    {plan.name}
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(226,232,240,0.6)" }}>
                    {plan.description}
                  </p>
                </div>

                <div style={{ marginBottom: "2rem" }}>
                  <div style={{ fontSize: "2.5rem", fontWeight: 900, color: plan.color, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {isYearly ? Math.floor(plan.yearlyPrice / 12) : plan.monthlyPrice}
                    <span style={{ fontSize: "1rem", color: "rgba(226,232,240,0.5)" }}> TL</span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "rgba(226,232,240,0.5)", marginTop: "0.5rem" }}>
                    {isYearly ? "yıllık" : "aylık"}
                  </p>
                </div>

                <button
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    borderRadius: "0.75rem",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                    background: plan.highlight ? `linear-gradient(135deg, ${plan.color}, #e2e8f0)` : `transparent`,
                    color: plan.highlight ? "#030712" : plan.color,
                    borderColor: `${plan.color}30`,
                    borderWidth: "1px",
                    marginBottom: "2rem",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.boxShadow = `0 0 20px ${plan.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  {plan.cta}
                </button>

                <div style={{ borderTop: `1px solid ${plan.color}10`, paddingTop: "1.5rem" }}>
                  {plan.features.map((feature) => (
                    <div key={feature.name} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                      {feature.included ? (
                        <Check className="w-5 h-5" style={{ color: "#06ffa5", flexShrink: 0 }} />
                      ) : (
                        <X className="w-5 h-5" style={{ color: "rgba(226,232,240,0.2)", flexShrink: 0 }} />
                      )}
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: feature.included ? "rgba(226,232,240,0.8)" : "rgba(226,232,240,0.4)" }}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
