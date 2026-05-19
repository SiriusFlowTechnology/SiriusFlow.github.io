/* SiriusFlow — Home Page
   Design Philosophy: "Nöral Ağ Manifestosu"
   - Uzay siyahı zemin (#030712), holografik mavi/mor enerji katmanları
   - Space Grotesk (display) + DM Sans (body) + JetBrains Mono (labels)
   - Dönen AI küresi, neon glow kartlar, diagonal section geçişleri */

import { useSEO } from "@/hooks/useSEO";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedSectorsSection from "@/components/FeaturedSectorsSection";
import StatsSection from "@/components/StatsSection";
import ROICalculator from "@/components/ROICalculator";
import SolutionsSection from "@/components/SolutionsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  useSEO({
    title: "SiriusFlow — Kurumsal Yapay Zeka & Otomasyon Ajansı",
    description: "SiriusFlow, işletmenizin tüm operasyonlarını otonom yapay zeka sistemleriyle dönüştürür. 150+ müşteri, 500+ otomasyon akışı, %150 verimlilik artışı. Ücretsiz analiz alın.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/hero-sphere.png",
    url: "https://siriusflow.ai",
    type: "website",
  });

  return (
    <div
      className="min-h-screen"
      style={{ background: "#030712", color: "#e2e8f0" }}
    >
      <Navbar />
      <HeroSection />
      <FeaturedSectorsSection />
      <StatsSection />
      <ROICalculator />
      <SolutionsSection />
      <ProcessSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </div>
  );
}
