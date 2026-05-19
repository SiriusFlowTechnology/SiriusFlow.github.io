/* SiriusFlow AboutSection
   Design: Company story, mission, vision, team showcase
   Theme: Dark, neon glow, premium layout */

import { useRef, useState, useEffect } from "react";
import { Zap, Target, Eye, Users } from "lucide-react";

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

const teamMembers = [
  { name: "Dr. Ahmet Kaya", role: "Kurucu & CEO", expertise: "AI/ML Mimarı" },
  { name: "Zeynep Özdemir", role: "CTO", expertise: "Sistem Tasarımı" },
  { name: "Emre Şahin", role: "VP Satış", expertise: "İşletme Dönüşümü" },
  { name: "Ayşe Yılmaz", role: "VP Ürün", expertise: "Otomasyon Çözümleri" },
];

export default function AboutSection() {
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
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          <h2
            className="font-black leading-tight mb-3"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.6rem, 3vw, 2.8rem)",
              color: "#e2e8f0",
            }}
          >
            SiriusFlow Hakkında
          </h2>
          <p
            className="max-w-2xl mx-auto text-base"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.55)" }}
          >
            Kurumsal otomasyon alanında lider, yapay zeka destekli çözümlerle işletmeleri dönüştürüyoruz.
          </p>
        </div>

        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.1s",
            }}
          >
            <h3
              className="font-bold text-2xl mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
            >
              Bizim Hikayemiz
            </h3>
            <p
              className="text-base leading-relaxed mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
            >
              2020 yılında kurulan SiriusFlow, yapay zeka ve otomasyon teknolojilerinin gücünü işletmelerin hizmetine sunmak amacıyla ortaya çıktı. Kurucularımız, Fortune 500 şirketlerinde yıllarca çalışarak, kurumsal otomasyon ihtiyaçlarını derinlemesine anlamışlardır.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
            >
              Bugün, 150+ müşteri ile çalışan SiriusFlow, her yıl 500+ otomasyon akışı canlıya alarak, işletmelerin operasyonel verimliliğini ortalama %150 artırmaktadır.
            </p>
          </div>

          <div
            className="grid grid-cols-2 gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
            }}
          >
            {[
              { number: "150+", label: "Kurumsal Müşteri" },
              { number: "500+", label: "Otomasyon Akışı" },
              { number: "%150", label: "Verimlilik Artışı" },
              { number: "7/24", label: "Teknik Destek" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="neon-card rounded-xl p-5 text-center"
                style={{
                  borderColor: "rgba(0,212,255,0.2)",
                  boxShadow: "0 0 20px rgba(0,212,255,0.1)",
                }}
              >
                <div
                  className="text-2xl font-black mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#00d4ff" }}
                >
                  {stat.number}
                </div>
                <div
                  className="text-xs"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {[
            {
              icon: <Target className="w-8 h-8" />,
              title: "Misyonumuz",
              color: "#00d4ff",
              text: "Her ölçekteki işletmenin yapay zeka ve otomasyon teknolojilerine erişimini sağlamak, operasyonel verimliliği maksimize etmek ve insan potansiyelini daha stratejik görevlere yöneltmek.",
            },
            {
              icon: <Eye className="w-8 h-8" />,
              title: "Vizyonumuz",
              color: "#8b5cf6",
              text: "Küresel ölçekte, yapay zeka destekli otomasyon alanında en güvenilir ve yenilikçi partner olmak. Her işletmenin otonom iş akışlarıyla çalışması gerçeğini yaygınlaştırmak.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="neon-card rounded-2xl p-8"
              style={{
                borderColor: `${item.color}20`,
                boxShadow: `0 0 30px ${item.color}10`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${item.color}50`;
                el.style.boxShadow = `0 0 40px ${item.color}20`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${item.color}20`;
                el.style.boxShadow = `0 0 30px ${item.color}10`;
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ background: `${item.color}15`, color: item.color }}
              >
                {item.icon}
              </div>
              <h3
                className="font-bold text-xl mb-3"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
              >
                {item.title}
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Team */}
        <div>
          <h3
            className="font-bold text-2xl mb-8 text-center"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
          >
            Liderlik Ekibi
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <div
                key={member.name}
                className="neon-card rounded-xl p-6 text-center group"
                style={{
                  borderColor: "rgba(139,92,246,0.2)",
                  boxShadow: "0 0 20px rgba(139,92,246,0.1)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${0.1 + idx * 0.08}s`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(139,92,246,0.5)";
                  el.style.boxShadow = "0 0 30px rgba(139,92,246,0.2)";
                  el.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(139,92,246,0.2)";
                  el.style.boxShadow = "0 0 20px rgba(139,92,246,0.1)";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #00d4ff, #8b5cf6)",
                    color: "#030712",
                  }}
                >
                  <Users className="w-6 h-6" />
                </div>
                <h4
                  className="font-bold text-base mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                >
                  {member.name}
                </h4>
                <p
                  className="text-xs mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "#8b5cf6" }}
                >
                  {member.role}
                </p>
                <p
                  className="text-xs"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                >
                  {member.expertise}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            { icon: <Zap className="w-6 h-6" />, title: "Hız", desc: "Hızlı implementasyon, anlık sonuçlar" },
            { icon: <Target className="w-6 h-6" />, title: "Güvenilirlik", desc: "%99.9 uptime, 7/24 destek" },
            { icon: <Eye className="w-6 h-6" />, title: "Şeffaflık", desc: "Açık raporlama, tam kontrol" },
          ].map((value) => (
            <div
              key={value.title}
              className="text-center p-6"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff" }}
              >
                {value.icon}
              </div>
              <h4
                className="font-bold text-base mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
              >
                {value.title}
              </h4>
              <p
                className="text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
              >
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
