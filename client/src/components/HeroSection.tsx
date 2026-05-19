/* SiriusFlow HeroSection
   Design: Full-viewport, left text + right animated AI sphere
   Sphere: CSS 3D + canvas particles, continuous rotation
   Theme: Space black bg, electric blue neon, cyber purple accents */

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Cpu, Network, Zap } from "lucide-react";

const SPHERE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/hero-sphere-SRZNZehcFiaYBfdAq3zEez.webp";
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/hero-bg-Ap6vExVotCP58HLuzneVM9.webp";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  radius: number; opacity: number; color: string;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["rgba(0,212,255,", "rgba(139,92,246,", "rgba(6,255,165,"];
    particlesRef.current = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const handleScrollDown = () => {
    const el = document.querySelector("#solutions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #030712 0%, #0a0f1e 50%, #0d1b3e 100%)`,
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.7 }} />

      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(0,212,255,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 40% 40% at 30% 50%, rgba(139,92,246,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen py-24">

          {/* Left: Text */}
          <div
            className="flex flex-col gap-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.9s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            {/* Top Badge */}
            <div className="flex items-center gap-2">
              <span className="neon-badge neon-badge-blue flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                SiriusFlow Core Altyapısı v3.0
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1
                className="font-black leading-[1.05] tracking-tight"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                  color: "#e2e8f0",
                }}
              >
                İşletmenizi{" "}
                <span className="gradient-text">Otonom Yapay Zeka</span>
                {" "}ile Dönüştürün
              </h1>
              <p
                className="mt-4 text-lg leading-relaxed"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "rgba(226,232,240,0.65)",
                  maxWidth: "520px",
                }}
              >
                SiriusFlow'un kurumsal otomasyon sistemleri, şirketinizin tüm operasyonlarını 7/24 çalışan otonom iş akışlarına dönüştürür. İnsan hatası sıfır, verimlilik maksimum.
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 py-2">
              {[
                { value: "500+", label: "Otomasyon Akışı", icon: <Network className="w-4 h-4" /> },
                { value: "%99.9", label: "Çalışma Süresi", icon: <Zap className="w-4 h-4" /> },
                { value: "45 Saat", label: "Aylık Tasarruf", icon: <Cpu className="w-4 h-4" /> },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)" }}
                  >
                    {stat.icon}
                  </div>
                  <div>
                    <div
                      className="font-bold text-base leading-tight"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#00d4ff" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                className="btn-neon px-7 py-3 rounded-xl text-sm font-bold flex items-center gap-2"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ücretsiz Analiz Al
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                className="btn-outline-neon px-7 py-3 rounded-xl text-sm font-semibold"
                onClick={() => document.querySelector("#solutions")?.scrollIntoView({ behavior: "smooth" })}
              >
                Çözümleri Keşfet
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex -space-x-2">
                {["#00d4ff", "#8b5cf6", "#06ffa5", "#f59e0b"].map((c, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                    style={{ background: `${c}20`, borderColor: c, color: c }}
                  >
                    {["A", "B", "C", "D"][i]}
                  </div>
                ))}
              </div>
              <span className="text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                <span style={{ color: "#00d4ff" }}>150+</span> kurumsal müşteri güveniyle
              </span>
            </div>
          </div>

          {/* Right: AI Sphere */}
          <div
            className="flex items-center justify-center relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
            }}
          >
            {/* Outer glow rings */}
            <div
              className="absolute rounded-full"
              style={{
                width: "520px",
                height: "520px",
                background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)",
                animation: "sphere-pulse 4s ease-in-out infinite",
              }}
            />
            <div
              className="absolute rounded-full border"
              style={{
                width: "460px",
                height: "460px",
                borderColor: "rgba(0,212,255,0.08)",
                animation: "sphere-pulse 4s ease-in-out infinite 0.5s",
              }}
            />
            <div
              className="absolute rounded-full border"
              style={{
                width: "380px",
                height: "380px",
                borderColor: "rgba(139,92,246,0.1)",
                animation: "sphere-pulse 4s ease-in-out infinite 1s",
              }}
            />

            {/* Orbiting dots */}
            <div className="absolute" style={{ width: "400px", height: "400px", animation: "sphere-rotate 12s linear infinite" }}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: "#00d4ff",
                    boxShadow: "0 0 8px rgba(0,212,255,0.8)",
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${deg}deg) translateX(195px) translateY(-50%)`,
                  }}
                />
              ))}
            </div>
            <div className="absolute" style={{ width: "320px", height: "320px", animation: "counter-rotate 8s linear infinite" }}>
              {[30, 90, 150, 210, 270, 330].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "#8b5cf6",
                    boxShadow: "0 0 6px rgba(139,92,246,0.8)",
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${deg}deg) translateX(155px) translateY(-50%)`,
                  }}
                />
              ))}
            </div>

            {/* Sphere Image */}
            <div
              className="relative z-10 rounded-full overflow-hidden animate-sphere-pulse"
              style={{
                width: "300px",
                height: "300px",
                boxShadow: "0 0 60px rgba(0,212,255,0.3), 0 0 120px rgba(0,212,255,0.1), 0 0 200px rgba(139,92,246,0.1)",
              }}
            >
              <img
                src={SPHERE_IMG}
                alt="SiriusFlow AI Küresi"
                className="w-full h-full object-cover"
                style={{ borderRadius: "50%" }}
              />
            </div>

            {/* Floating info cards */}
            <div
              className="absolute top-8 right-4 neon-card rounded-xl px-3 py-2 text-xs"
              style={{ animation: "float-up 1s ease forwards 0.8s", opacity: 0 }}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#06ffa5", fontSize: "0.65rem" }}>
                  Sistem Aktif
                </span>
              </div>
              <div style={{ color: "rgba(226,232,240,0.6)", fontFamily: "'DM Sans', sans-serif" }}>
                500+ akış çalışıyor
              </div>
            </div>

            <div
              className="absolute bottom-8 left-4 neon-card-purple rounded-xl px-3 py-2 text-xs"
              style={{ animation: "float-up 1s ease forwards 1.1s", opacity: 0 }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", color: "#a78bfa", fontSize: "0.65rem" }}>
                SON İŞLEM
              </div>
              <div style={{ color: "rgba(226,232,240,0.7)", fontFamily: "'DM Sans', sans-serif" }}>
                Lead otomatik skorlandı
              </div>
              <div style={{ color: "rgba(226,232,240,0.4)", fontSize: "0.6rem" }}>2 saniye önce</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity hover:opacity-100"
        style={{ opacity: 0.5 }}
      >
        <span className="text-xs" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.5)", letterSpacing: "0.1em" }}>
          KEŞFET
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" style={{ color: "#00d4ff" }} />
      </button>
    </section>
  );
}
