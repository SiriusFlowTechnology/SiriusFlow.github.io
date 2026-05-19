/* SiriusFlow StatsSection
   Design: Horizontal stats bar with animated counters and neon accents
   Theme: Dark glass panel, gradient numbers */

import { useRef, useState, useEffect } from "react";

const stats = [
  { value: 150, suffix: "+", label: "Kurumsal Müşteri", color: "#00d4ff" },
  { value: 500, suffix: "+", label: "Otomasyon Akışı", color: "#8b5cf6" },
  { value: 99.9, suffix: "%", label: "Çalışma Süresi", color: "#06ffa5" },
  { value: 45, suffix: " Saat", label: "Aylık Tasarruf / Müşteri", color: "#00d4ff" },
  { value: 2.4, suffix: "x", label: "Ortalama ROI Artışı", color: "#8b5cf6" },
];

function useIntersection(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function AnimatedNumber({ target, suffix, color, active }: { target: number; suffix: string; color: string; active: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else setCurrent(target);
    };
    requestAnimationFrame(tick);
  }, [active, target]);

  const display = target % 1 !== 0 ? current.toFixed(1) : Math.floor(current).toString();

  return (
    <span
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
        lineHeight: 1,
        background: `linear-gradient(135deg, ${color}, #e2e8f0)`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {display}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 overflow-hidden"
      style={{ background: "#030712" }}
    >
      <div className="section-divider mb-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-2xl p-8 sm:p-10"
          style={{
            background: "linear-gradient(135deg, rgba(13,27,62,0.5) 0%, rgba(10,15,30,0.7) 100%)",
            border: "1px solid rgba(0,212,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${idx * 0.1}s`,
                }}
              >
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  color={stat.color}
                  active={visible}
                />
                <p
                  className="text-xs text-center leading-snug"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-16" />
    </section>
  );
}
