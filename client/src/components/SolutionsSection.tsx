/* SiriusFlow SolutionsSection
   Design: Feature cards with neon icons, asymmetric layout
   Theme: Dark, electric blue/purple neon accents */

import { useRef, useState, useEffect } from "react";
import { Brain, GitBranch, Shield, Gauge, Layers, RefreshCw } from "lucide-react";

const PROCESS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/process-bg-fiQgbPgfEQo4bcMm3VybkP.webp";

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Otonom Karar Alma",
    desc: "SiriusFlow Core Altyapısı, insan müdahalesi olmadan veri analiz eder, karar alır ve harekete geçer.",
    color: "#00d4ff",
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Çok Katmanlı İş Akışları",
    desc: "Karmaşık iş süreçleri paralel ve sıralı otonom akışlara dönüştürülür; hiçbir adım atlanmaz.",
    color: "#8b5cf6",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Kurumsal Güvenlik",
    desc: "Tüm otomasyon akışları kurumsal güvenlik standartlarında şifrelenmiş altyapı üzerinde çalışır.",
    color: "#06ffa5",
  },
  {
    icon: <Gauge className="w-6 h-6" />,
    title: "Gerçek Zamanlı Analitik",
    desc: "Her akışın performansını anlık izleyin; darboğazları tespit edin ve otomatik optimize edin.",
    color: "#00d4ff",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Sıfır Entegrasyon Sürtünmesi",
    desc: "Mevcut sistemlerinizle sorunsuz entegrasyon. Altyapınızı değiştirmenize gerek yok.",
    color: "#8b5cf6",
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Kendini Öğrenen Sistemler",
    desc: "Akışlar her çalışmada öğrenir, adapte olur ve zamanla daha akıllı hale gelir.",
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

export default function SolutionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useIntersection(sectionRef as React.RefObject<Element>);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #030712 0%, #0a0f1e 100%)",
      }}
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${PROCESS_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-14"
          style={{
            opacity: sectionVisible ? 1 : 0,
            transform: sectionVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <span className="neon-badge neon-badge-blue inline-flex items-center gap-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            SiriusFlow Core Altyapısı
          </span>
          <h2
            className="font-black leading-tight mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#e2e8f0",
            }}
          >
            Neden{" "}
            <span className="gradient-text">SiriusFlow?</span>
          </h2>
          <p
            className="max-w-xl mx-auto text-base leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
          >
            Kurumsal otomasyon altyapımız, işletmenizin her katmanında otonom iş akışları oluşturur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className="neon-card rounded-2xl p-6 group"
              style={{
                opacity: sectionVisible ? 1 : 0,
                transform: sectionVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.1 + idx * 0.08}s`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${f.color}15`,
                  color: f.color,
                  border: `1px solid ${f.color}25`,
                  boxShadow: `0 0 15px ${f.color}20`,
                }}
              >
                {f.icon}
              </div>
              <h3
                className="font-bold text-base mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
              >
                {f.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
