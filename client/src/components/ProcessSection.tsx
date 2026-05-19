/* SiriusFlow ProcessSection
   Design: Vertical timeline with neon connecting lines, numbered steps
   Theme: Dark bg, alternating blue/purple neon accents */

import { useRef } from "react";
import { useState, useEffect } from "react";
import { Search, Cpu, Zap, BarChart3, RefreshCw } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: <Search className="w-5 h-5" />,
    title: "Süreç Analizi",
    desc: "Mevcut iş süreçlerinizi derinlemesine analiz ederiz. Hangi operasyonların otomasyona en uygun olduğunu tespit ederiz.",
    color: "#00d4ff",
    badge: "1-3 Gün",
  },
  {
    num: "02",
    icon: <Cpu className="w-5 h-5" />,
    title: "Otomasyon Mimarisi",
    desc: "SiriusFlow Core Altyapısı ile özelleştirilmiş otonom iş akışı mimarisini tasarlarız.",
    color: "#8b5cf6",
    badge: "3-5 Gün",
  },
  {
    num: "03",
    icon: <Zap className="w-5 h-5" />,
    title: "Canlı Aktivasyon",
    desc: "Otomasyon sistemleri mevcut altyapınıza entegre edilir ve canlıya alınır. Kesinti sıfır.",
    color: "#06ffa5",
    badge: "1-2 Hafta",
  },
  {
    num: "04",
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Performans İzleme",
    desc: "Tüm akışlar gerçek zamanlı izlenir. Anomaliler otomatik tespit edilir ve düzeltilir.",
    color: "#00d4ff",
    badge: "Sürekli",
  },
  {
    num: "05",
    icon: <RefreshCw className="w-5 h-5" />,
    title: "Sürekli Optimizasyon",
    desc: "Sistemler verilerden öğrenir ve her döngüde daha verimli hale gelir. Manuel müdahale gerekmez.",
    color: "#8b5cf6",
    badge: "Aylık",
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

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useIntersection(sectionRef as React.RefObject<Element>);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #030712 100%)" }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,92,246,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-14"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <span className="neon-badge neon-badge-green inline-flex items-center gap-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            Çalışma Süreci
          </span>
          <h2
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#e2e8f0",
            }}
          >
            Otomasyona Geçiş{" "}
            <span className="gradient-text">5 Adımda</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{
              background: "linear-gradient(180deg, rgba(0,212,255,0.4), rgba(139,92,246,0.4), rgba(0,212,255,0.1))",
            }}
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className="relative flex gap-6 sm:gap-8"
                style={{
                  opacity: sectionVisible ? 1 : 0,
                  transform: sectionVisible ? "translateX(0)" : "translateX(-30px)",
                  transition: `all 0.7s cubic-bezier(0.23, 1, 0.32, 1) ${0.2 + idx * 0.12}s`,
                }}
              >
                {/* Step circle */}
                <div className="flex-shrink-0 relative z-10">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      background: `${step.color}15`,
                      color: step.color,
                      border: `2px solid ${step.color}40`,
                      boxShadow: `0 0 20px ${step.color}25`,
                    }}
                  >
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div
                  className="neon-card rounded-2xl p-5 flex-1 group"
                  style={{ borderColor: `${step.color}15` }}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-bold"
                        style={{ fontFamily: "'JetBrains Mono', monospace", color: step.color, opacity: 0.6 }}
                      >
                        {step.num}
                      </span>
                      <h3
                        className="font-bold text-base"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <span
                      className="neon-badge flex-shrink-0"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.6rem",
                        padding: "0.2rem 0.5rem",
                        background: `${step.color}10`,
                        color: step.color,
                        border: `1px solid ${step.color}25`,
                        borderRadius: "9999px",
                      }}
                    >
                      {step.badge}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
