/* SiriusFlow Navbar
   Design: Sticky glassmorphism nav, neon blue logo, minimal links
   Theme: Deep space dark, electric blue accents */

import { useState, useEffect } from "react";
import { Menu, X, Zap, Search } from "lucide-react";
import { useLocation } from "wouter";

const navLinks = [
  { label: "Çözümler", href: "#solutions" },
  { label: "Sektörler", href: "#featured-sectors" },
  { label: "Süreç", href: "#process" },
  { label: "Hakkımızda", href: "#about" },
  { label: "İletişim", href: "#contact" },
];

const sectors = [
  "Emlak & Gayrimenkul",
  "Sosyal Medya & İçerik",
  "Sağlık & Tıp",
  "Reklamcılık & Pazarlama",
  "Satış & CRM",
  "Finans & Muhasebe",
  "Küçük İşletmeler",
  "İnsan Kaynakları",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogoClick = () => {
    navigate("/");
    setMobileOpen(false);
  };

  const filteredSectors = searchQuery
    ? sectors.filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-glass shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00d4ff20, #8b5cf620)", border: "1px solid rgba(0,212,255,0.4)" }}>
                <Zap className="w-4 h-4" style={{ color: "#00d4ff" }} />
              </div>
              <div className="absolute inset-0 rounded-lg" style={{ boxShadow: "0 0 12px rgba(0,212,255,0.4)" }} />
            </div>
            <span
              className="font-bold text-xl tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
            >
              Sirius<span style={{ color: "#00d4ff" }}>Flow</span>
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "rgba(226,232,240,0.7)",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#00d4ff";
                  (e.target as HTMLElement).style.background = "rgba(0,212,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "rgba(226,232,240,0.7)";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Search & CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-lg transition-all duration-200"
                style={{
                  background: searchOpen ? "rgba(0,212,255,0.1)" : "transparent",
                  color: searchOpen ? "#00d4ff" : "rgba(226,232,240,0.5)",
                  border: searchOpen ? "1px solid rgba(0,212,255,0.3)" : "transparent",
                }}
              >
                <Search className="w-4 h-4" />
              </button>

              {searchOpen && (
                <div
                  className="absolute top-full right-0 mt-2 w-64 rounded-lg p-3 z-50"
                  style={{
                    background: "rgba(13,27,62,0.95)",
                    border: "1px solid rgba(0,212,255,0.2)",
                    boxShadow: "0 0 30px rgba(0,212,255,0.1)",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Sektör ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none mb-2"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(0,212,255,0.2)",
                      color: "#e2e8f0",
                    }}
                    autoFocus
                  />
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {filteredSectors.length > 0 ? (
                      filteredSectors.map((sector) => (
                        <button
                          key={sector}
                          onClick={() => {
                            setSearchQuery("");
                            setSearchOpen(false);
                            handleNavClick("#featured-sectors");
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200"
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            color: "rgba(226,232,240,0.7)",
                            background: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            (e.target as HTMLElement).style.background = "rgba(0,212,255,0.1)";
                            (e.target as HTMLElement).style.color = "#00d4ff";
                          }}
                          onMouseLeave={(e) => {
                            (e.target as HTMLElement).style.background = "transparent";
                            (e.target as HTMLElement).style.color = "rgba(226,232,240,0.7)";
                          }}
                        >
                          {sector}
                        </button>
                      ))
                    ) : searchQuery ? (
                      <p
                        className="px-3 py-2 text-xs"
                        style={{ color: "rgba(226,232,240,0.4)" }}
                      >
                        Sonuç bulunamadı
                      </p>
                    ) : (
                      <div className="space-y-1">
                        {sectors.map((sector) => (
                          <button
                            key={sector}
                            onClick={() => {
                              setSearchQuery("");
                              setSearchOpen(false);
                              handleNavClick("#featured-sectors");
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200"
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              color: "rgba(226,232,240,0.7)",
                              background: "transparent",
                            }}
                            onMouseEnter={(e) => {
                              (e.target as HTMLElement).style.background = "rgba(0,212,255,0.1)";
                              (e.target as HTMLElement).style.color = "#00d4ff";
                            }}
                            onMouseLeave={(e) => {
                              (e.target as HTMLElement).style.background = "transparent";
                              (e.target as HTMLElement).style.color = "rgba(226,232,240,0.7)";
                            }}
                          >
                            {sector}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <button
              onClick={() => handleNavClick("#contact")}
              className="px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: "linear-gradient(135deg, #00d4ff, #8b5cf6)",
                color: "#030712",
                boxShadow: "0 0 20px rgba(0,212,255,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,212,255,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,212,255,0.3)";
              }}
            >
              Ücretsiz Analiz
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{ color: "rgba(226,232,240,0.7)" }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden pb-4 space-y-2"
            style={{
              background: "rgba(13,27,62,0.8)",
              borderTop: "1px solid rgba(0,212,255,0.1)",
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-2 rounded-lg text-sm transition-all duration-200"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "rgba(226,232,240,0.7)",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#00d4ff";
                  (e.target as HTMLElement).style.background = "rgba(0,212,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "rgba(226,232,240,0.7)";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
