/* SiriusFlow CTASection
   Design: Full-width dark CTA with contact form, neon glow background
   Theme: Space black, electric blue glow ring */

import { useRef, useState, useEffect } from "react";
import { ArrowRight, CheckCircle, Mail, Phone, Building2 } from "lucide-react";

const CTA_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/cta-bg-jDwdd4XLJvSp6tizipEegG.webp";

const benefits = [
  "Ücretsiz süreç analizi ve otomasyon haritası",
  "7 gün içinde ilk otomasyon akışı canlıda",
  "Mevcut sistemlerinizle tam uyumluluk",
  "7/24 teknik destek ve izleme",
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

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visible = useIntersection(sectionRef as React.RefObject<Element>);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setSubmitted(true);
        setForm({ name: "", email: "", company: "", phone: "", message: "" });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitted(true);
    }
  };

  const inputStyle = {
    background: "rgba(13,27,62,0.4)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: "0.75rem",
    color: "#e2e8f0",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
    padding: "0.75rem 1rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "#030712" }}
    >
      {/* BG */}
      <div
        className="absolute inset-0 opacity-15"
        style={{ backgroundImage: `url(${CTA_BG})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,212,255,0.05) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <span className="neon-badge neon-badge-blue inline-flex items-center gap-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Ücretsiz Başlayın
            </span>
            <h2
              className="font-black leading-tight mb-4"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                color: "#e2e8f0",
              }}
            >
              İşletmenizi{" "}
              <span className="gradient-text">Dönüştürmeye</span>{" "}
              Hazır mısınız?
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
            >
              Ücretsiz süreç analizi için formu doldurun. Uzmanlarımız 24 saat içinde sizinle iletişime geçer.
            </p>

            <div className="flex flex-col gap-3 mb-10">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#06ffa5" }} />
                  <span
                    className="text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-3">
              {[
                { icon: <Mail className="w-4 h-4" />, text: "info@siriusflow.ai" },
                { icon: <Phone className="w-4 h-4" />, text: "+90 (212) 000 00 00" },
                { icon: <Building2 className="w-4 h-4" />, text: "İstanbul, Türkiye" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)" }}
                  >
                    {item.icon}
                  </div>
                  <span
                    className="text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.2s",
            }}
          >
            <div
              className="rounded-2xl p-7"
              style={{
                background: "linear-gradient(135deg, rgba(13,27,62,0.6) 0%, rgba(10,15,30,0.8) 100%)",
                border: "1px solid rgba(0,212,255,0.12)",
                backdropFilter: "blur(20px)",
              }}
            >
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: "#06ffa5" }} />
                  <h3
                    className="font-bold text-xl mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                  >
                    Talebiniz Alındı!
                  </h3>
                  <p
                    className="text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
                  >
                    Uzmanlarımız 24 saat içinde sizinle iletişime geçecek.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <h3
                    className="font-bold text-lg mb-1"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
                  >
                    Ücretsiz Analiz Talebi
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs mb-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                        AD SOYAD *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Adınız Soyadınız"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.5)";
                          (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(0,212,255,0.08)";
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.15)";
                          (e.target as HTMLInputElement).style.boxShadow = "none";
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                        TELEFON
                      </label>
                      <input
                        type="tel"
                        placeholder="+90 5XX XXX XX XX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={inputStyle}
                        onFocus={(e) => {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.5)";
                          (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(0,212,255,0.08)";
                        }}
                        onBlur={(e) => {
                          (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.15)";
                          (e.target as HTMLInputElement).style.boxShadow = "none";
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs mb-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                      E-POSTA *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="ornek@sirket.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => {
                        (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.5)";
                        (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(0,212,255,0.08)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.15)";
                        (e.target as HTMLInputElement).style.boxShadow = "none";
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs mb-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                      ŞİRKET ADI
                    </label>
                    <input
                      type="text"
                      placeholder="Şirket Adı"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => {
                        (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.5)";
                        (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(0,212,255,0.08)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLInputElement).style.borderColor = "rgba(0,212,255,0.15)";
                        (e.target as HTMLInputElement).style.boxShadow = "none";
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs mb-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.4)" }}>
                      MESAJINIZ
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Hangi süreçleri otomatize etmek istiyorsunuz?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{ ...inputStyle, resize: "none" }}
                      onFocus={(e) => {
                        (e.target as HTMLTextAreaElement).style.borderColor = "rgba(0,212,255,0.5)";
                        (e.target as HTMLTextAreaElement).style.boxShadow = "0 0 0 3px rgba(0,212,255,0.08)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLTextAreaElement).style.borderColor = "rgba(0,212,255,0.15)";
                        (e.target as HTMLTextAreaElement).style.boxShadow = "none";
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-neon w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 mt-1"
                  >
                    Ücretsiz Analiz Talep Et
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p
                    className="text-center text-xs"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.35)" }}
                  >
                    Spam göndermiyoruz. Verileriniz güvende.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
