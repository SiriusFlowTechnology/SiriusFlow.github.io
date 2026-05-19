/* SiriusFlow Footer
   Design: Dark footer with neon logo, navigation columns, legal links
   Theme: Deep space black, subtle neon accents */

import { Zap, Twitter, Linkedin, Github } from "lucide-react";

const footerLinks = {
  "Çözümler": ["Emlak & Gayrimenkul", "Satış & CRM", "Finans & Muhasebe", "İnsan Kaynakları", "CEO Raporlama"],
  "Şirket": ["Hakkımızda", "Kariyer", "Blog", "Basın Kiti", "İletişim"],
  "Destek": ["Dokümantasyon", "Başlangıç Rehberi", "API Referansı", "Durum Sayfası", "Güvenlik"],
};

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#020710", borderTop: "1px solid rgba(0,212,255,0.06)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #00d4ff20, #8b5cf620)", border: "1px solid rgba(0,212,255,0.4)" }}
                >
                  <Zap className="w-4 h-4" style={{ color: "#00d4ff" }} />
                </div>
              </div>
              <span
                className="font-bold text-xl tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
              >
                Sirius<span style={{ color: "#00d4ff" }}>Flow</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.45)" }}
            >
              Kurumsal Yapay Zeka ve Otomasyon Ajansı. İşletmenizin tüm operasyonlarını otonom iş akışlarıyla dönüştürüyoruz.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                { icon: <Github className="w-4 h-4" />, label: "GitHub" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    color: "rgba(226,232,240,0.4)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#00d4ff";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.3)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "rgba(226,232,240,0.4)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                  }}
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="font-semibold text-xs uppercase tracking-wider mb-4"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(226,232,240,0.35)", letterSpacing: "0.08em" }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      className="text-sm text-left transition-colors duration-150"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.45)" }}
                      onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#00d4ff"; }}
                      onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(226,232,240,0.45)"; }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p
            className="text-xs"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.3)" }}
          >
            © 2025 SiriusFlow. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-4">
            {["Gizlilik Politikası", "Kullanım Şartları", "KVKK"].map((link) => (
              <button
                key={link}
                className="text-xs transition-colors duration-150"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.3)" }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "rgba(226,232,240,0.6)"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(226,232,240,0.3)"; }}
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
