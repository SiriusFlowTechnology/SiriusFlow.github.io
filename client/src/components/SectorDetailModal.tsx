/* SiriusFlow SectorDetailModal
   Design: Full-screen modal with sector details, solutions, benefits, CTA
   Theme: Dark, neon glow, smooth animations */

import { X, CheckCircle, Zap, TrendingUp, Clock } from "lucide-react";

interface SectorDetail {
  sector: string;
  icon: string;
  color: string;
  headline: string;
  description: string;
  mainSolution: string;
  benefits: string[];
  metrics: { label: string; value: string; icon: React.ReactNode }[];
  useCases: string[];
  cta: string;
}

const sectorDetails: Record<string, SectorDetail> = {
  "real-estate": {
    sector: "Emlak & Gayrimenkul",
    icon: "🏢",
    color: "#00d4ff",
    headline: "Gayrimenkul Satışını 10x Hızlandırın",
    description: "SiriusFlow'un otonom lead takip sistemi, her yeni ilanı otomatik olarak işler, uygun müşterileri bulur ve 7/24 sıcak lead takibi yapar.",
    mainSolution: "Yapay Zeka Destekli Otonom Portföy ve Akıllı İlan Eşleştirme Motoru",
    benefits: [
      "Yeni ilanlar otomatik olarak 2,847+ müşteri veritabanında taranıyor",
      "Uygun müşteriler 15 dakika içinde tespit ediliyor",
      "Otomatik WhatsApp, SMS ve email gönderimi başlıyor",
      "Lead yanıt oranı %45'ten %78'e çıkıyor",
      "Satış ekibi sadece kapanışa odaklanıyor",
    ],
    metrics: [
      { label: "Lead Yanıt Oranı", value: "+73%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Satış Döngüsü", value: "-60%", icon: <Clock className="w-5 h-5" /> },
      { label: "Aylık Tasarruf", value: "120 Saat", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Yeni ilanlar otomatik dağıtım",
      "Müşteri eşleştirme ve skorlama",
      "7/24 otomatik lead takibi",
      "Görüntüleme ve ziyaret takvimi",
      "Sözleşme hazırlama otomasyonu",
    ],
    cta: "Emlak Çözümü Hakkında Bilgi Al",
  },
  "social-media": {
    sector: "Sosyal Medya & İçerik",
    icon: "📱",
    color: "#8b5cf6",
    headline: "İçerik Üretimini Otomatikleştirin",
    description: "Pazarlama ekibiniz haftalık içerik planını sisteme yükler, SiriusFlow tüm platformlara otomatik tasarım, yazı ve yayınlama yapar.",
    mainSolution: "Otonom İçerik Üretim, Tasarım ve Dinamik Dağıtım Motoru",
    benefits: [
      "Haftalık içerik planı 5 dakikada 5 platformda yayınlanıyor",
      "Her platform için otomatik tasarım ve optimizasyon",
      "AI-generated görseller ve video thumbnails",
      "Etkileşim 7/24 otomatik izleniyor ve yanıtlanıyor",
      "Yorum ve mesajlara 2 dakika içinde cevap veriliyor",
    ],
    metrics: [
      { label: "İçerik Üretim Süresi", value: "-85%", icon: <Clock className="w-5 h-5" /> },
      { label: "Etkileşim Oranı", value: "+156%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Aylık Tasarruf", value: "80 Saat", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik içerik takvimi yönetimi",
      "AI tasarım ve görsel üretimi",
      "Çok platformlu yayınlama",
      "Etkileşim takibi ve yanıtlama",
      "Hashtag ve SEO optimizasyonu",
    ],
    cta: "Sosyal Medya Çözümü Hakkında Bilgi Al",
  },
  "education": {
    sector: "Eğitim Teknolojileri",
    icon: "🎓",
    color: "#06ffa5",
    headline: "Öğrenci Takipini Kişiselleştirin",
    description: "Her öğrencinin öğrenme hızı, güçlü ve zayıf yönleri AI tarafından analiz ediliyor, kişiselleştirilmiş öğrenme yolu oluşturuluyor.",
    mainSolution: "Yapay Zeka Destekli Akıllı Öğrenci Takip ve Bireysel Değerlendirme Sistemi",
    benefits: [
      "Her öğrenci için kişiselleştirilmiş öğrenme yolu",
      "Başarısızlık riski olan öğrenciler otomatik tespit ediliyor",
      "Öğretmenlere gerçek zamanlı uyarılar ve öneriler gönderiliyor",
      "Sınav performansı %25 artıyor",
      "Öğrenci memnuniyeti %95'e ulaşıyor",
    ],
    metrics: [
      { label: "Başarı Oranı", value: "+25%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Öğretmen Yükü", value: "-40%", icon: <Clock className="w-5 h-5" /> },
      { label: "Öğrenci Memnuniyeti", value: "%95", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Kişiselleştirilmiş öğrenme yolları",
      "Otomatik sınav hazırlama",
      "Öğrenci performans analizi",
      "Ebeveyn bildirimleri ve raporlar",
      "Uyarlanabilir zorluk seviyeleri",
    ],
    cta: "Eğitim Çözümü Hakkında Bilgi Al",
  },
  "advertising": {
    sector: "Reklamcılık & Pazarlama",
    icon: "📢",
    color: "#00d4ff",
    headline: "Reklam Bütçesini 2.4x Optimize Edin",
    description: "Tüm reklam kanalları (Google, Meta, LinkedIn, TikTok) otomatik olarak optimize ediliyor, bütçe en iyi performans gösteren kanallara akıyor.",
    mainSolution: "Çoklu Reklam Optimizasyon, Bütçe ve ROI Yönetim Ajanı",
    benefits: [
      "Reklam bütçesi otomatik olarak en iyi kanallara dağıtılıyor",
      "Her kampanya gerçek zamanlı izleniyor ve optimize ediliyor",
      "A/B testler otomatik çalıştırılıyor",
      "ROI 3 ayda 2.4 kata çıkıyor",
      "Pazarlama ekibi stratejiye odaklanıyor",
    ],
    metrics: [
      { label: "ROI Artışı", value: "2.4x", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Reklam Maliyeti", value: "-35%", icon: <Clock className="w-5 h-5" /> },
      { label: "Dönüşüm Oranı", value: "+89%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Çok kanallı kampanya yönetimi",
      "Otomatik bütçe optimizasyonu",
      "A/B test ve deneme yönetimi",
      "Gerçek zamanlı performans raporları",
      "Anomali tespiti ve uyarılar",
    ],
    cta: "Pazarlama Çözümü Hakkında Bilgi Al",
  },
  "sales-crm": {
    sector: "Satış & CRM",
    icon: "📊",
    color: "#8b5cf6",
    headline: "Satış Döngüsünü %60 Kısaltın",
    description: "Her yeni lead otomatik olarak skorlanıyor, en uygun satış temsilcisine atanıyor ve kapanış için hazırlanıyor.",
    mainSolution: "Akıllı Lead Skorlama ve Otonom Müşteri İlişkileri Sistemi",
    benefits: [
      "Lead skoru 92+ olanlar hemen işleniyor",
      "Satış temsilcileri en uygun adayları alıyor",
      "Takip mesajları otomatik gönderiliyor",
      "Satış döngüsü 30 günden 12 güne iniyor",
      "Satış ekibinin verimliliği %40 artıyor",
    ],
    metrics: [
      { label: "Satış Döngüsü", value: "-60%", icon: <Clock className="w-5 h-5" /> },
      { label: "Dönüşüm Oranı", value: "+40%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Verimlilik Artışı", value: "+40%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik lead skorlama",
      "Satış temsilcisine akıllı atama",
      "Otomatik takip mesajları",
      "Fırsat yönetimi otomasyonu",
      "Satış tahmin raporları",
    ],
    cta: "Satış Çözümü Hakkında Bilgi Al",
  },
  "finance": {
    sector: "Finans & Muhasebe",
    icon: "💰",
    color: "#06ffa5",
    headline: "Muhasebe Sürecini Otomatikleştirin",
    description: "Aylık muhasebe raporu 45 saat manuel çalışmadan 15 dakikaya indirilir, tüm hesaplar otomatik mutabakat edilir.",
    mainSolution: "Dijital Mutabakat ve Otonom Fatura/Gider Yönetim Sistemi",
    benefits: [
      "Tüm faturalar otomatik taranıyor ve kategorize ediliyor",
      "Gider raporları otomatik hazırlanıyor",
      "Aylık mutabakat 45 saatten 15 dakikaya iniyor",
      "Anomaliler otomatik tespit ediliyor",
      "CFO anlık şirket analitiğine sahip oluyor",
    ],
    metrics: [
      { label: "Aylık Tasarruf", value: "45 Saat", icon: <Clock className="w-5 h-5" /> },
      { label: "Hata Oranı", value: "-99%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Rapor Hızı", value: "180x Hızlı", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik fatura işleme",
      "Gider kategorize etme",
      "Dijital mutabakat",
      "Anomali tespiti",
      "Yönetici raporları",
    ],
    cta: "Finans Çözümü Hakkında Bilgi Al",
  },
  "logistics": {
    sector: "Operasyon & Lojistik",
    icon: "🚚",
    color: "#00d4ff",
    headline: "Stok Hatalarını Sıfıra İndirin",
    description: "Günlük stok verileri otomatik analiz ediliyor, talep tahmin ediliyor ve yeniden sipariş kararları alınıyor.",
    mainSolution: "Otonom Tedarik Zinciri ve Akıllı Stok Öngörü Sistemi",
    benefits: [
      "Talep tahmini doğruluğu %94.7",
      "Stok hata oranı %8.5'ten %0.2'ye iniyor",
      "Tedarik maliyeti %12 azalıyor",
      "Stok seviyeleri otomatik optimize ediliyor",
      "Depo yönetimi tamamen otomatik hale geliyor",
    ],
    metrics: [
      { label: "Stok Hatası", value: "%0.2", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Maliyet Tasarrufu", value: "%12", icon: <Clock className="w-5 h-5" /> },
      { label: "Talep Tahmini", value: "%94.7", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik stok takibi",
      "Talep tahmini",
      "Yeniden sipariş otomasyonu",
      "Tedarikçi optimizasyonu",
      "Depo yönetimi",
    ],
    cta: "Lojistik Çözümü Hakkında Bilgi Al",
  },
  "healthcare": {
    sector: "Sağlık & Tıp",
    icon: "⚕️",
    color: "#06ffa5",
    headline: "Hasta Takipini Otomatikleştirin",
    description: "Hasta kayıtları otomatik işleniyor, randevular optimize ediliyor, tedavi sonuçları takip ediliyor ve hasta memnuniyeti %85'e çıkıyor.",
    mainSolution: "Yapay Zeka Destekli Hasta Yönetimi ve Tedavi Takip Sistemi",
    benefits: [
      "Hasta kayıtları otomatik işleniyor ve kategorize ediliyor",
      "Randevu planlaması AI tarafından optimize ediliyor",
      "Tedavi sonuçları otomatik takip ediliyor",
      "Hasta memnuniyeti %85'e çıkıyor",
      "Doktor verimliliği %60 artıyor",
    ],
    metrics: [
      { label: "Hasta Memnuniyeti", value: "%85", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Doktor Verimliliği", value: "+60%", icon: <Clock className="w-5 h-5" /> },
      { label: "Randevu Optimizasyonu", value: "+72%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik hasta kayıt işleme",
      "AI randevu planlama",
      "Tedavi takip sistemi",
      "Hasta bildirimleri ve hatırlatıcılar",
      "Sağlık raporları ve analitiği",
    ],
    cta: "Sağlık Çözümü Hakkında Bilgi Al",
  },
  "small-business": {
    sector: "Küçük İşletmeler",
    icon: "🏪",
    color: "#00d4ff",
    headline: "Küçük İşletmeleri Otonom Hale Getirin",
    description: "Tüm operasyonlar (satış, muhasebe, müşteri hizmetleri) otomatik hale geliyor, işletme sahibi stratejiye odaklanabiliyor.",
    mainSolution: "Otonom İşletme Yönetim Sistemi",
    benefits: [
      "Satış siparişleri otomatik işleniyor",
      "Muhasebe ve faturalama tamamen otomatik",
      "Müşteri hizmetleri 7/24 otomatik",
      "İşletme verimliliği %150 artıyor",
      "İşletme sahibi stratejiye odaklanabiliyor",
    ],
    metrics: [
      { label: "Verimlilik Artışı", value: "+150%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Operasyon Maliyeti", value: "-45%", icon: <Clock className="w-5 h-5" /> },
      { label: "Müşteri Memnuniyeti", value: "+92%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik satış siparişi işleme",
      "Muhasebe ve faturalama otomasyonu",
      "Müşteri hizmetleri chatbot",
      "Envanter yönetimi",
      "İşletme analitiği ve raporları",
    ],
    cta: "Küçük İşletme Çözümü Hakkında Bilgi Al",
  },
  "hr": {
    sector: "İnsan Kaynakları",
    icon: "👥",
    color: "#8b5cf6",
    headline: "İşe Alım Sürecini %70 Hızlandırın",
    description: "İş ilanı yayınlanıyor, 342 CV'den 28 aday otomatik seçiliyor, görüşme saatleri zamanlanıyor.",
    mainSolution: "Yapay Zeka Destekli Otonom CV Tarama Asistanı",
    benefits: [
      "CV taraması 342 adaydan 28'i seçiyor (%8.2 başarı)",
      "İşe alım süresi 30 günden 7 güne iniyor",
      "En iyi adaylar hızlı tespit ediliyor",
      "Görüşme zamanlaması otomatik yapılıyor",
      "İK müdürü stratejiye odaklanıyor",
    ],
    metrics: [
      { label: "İşe Alım Süresi", value: "-70%", icon: <Clock className="w-5 h-5" /> },
      { label: "Aday Kalitesi", value: "+85%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "İK Verimliliği", value: "+70%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik CV taraması",
      "Aday skorlama",
      "Görüşme zamanlaması",
      "Ön kontrol soruları",
      "Onboarding otomasyonu",
    ],
    cta: "İK Çözümü Hakkında Bilgi Al",
  },
  "legal": {
    sector: "Hukuk & Dokümantasyon",
    icon: "⚖️",
    color: "#00d4ff",
    headline: "Sözleşme Analizini Otomatikleştirin",
    description: "Tüm sözleşmeler AI tarafından otomatik analiz ediliyor, hukuki riskler tespit ediliyor ve uyarılar gönderiliyor.",
    mainSolution: "Yapay Zeka Destekli Akıllı Sözleşme Analiz Sistemi",
    benefits: [
      "Sözleşmeler otomatik taranıyor ve risk seviyeleri belirleniyor",
      "Hukuki riskler %99.2 doğrulukla tespit ediliyor",
      "Standart olmayan şartlar otomatik işaretleniyor",
      "Hukuk müşaviri süresi %65 azalıyor",
      "Hukuki uyuşmazlık riski %88 düşüyor",
    ],
    metrics: [
      { label: "Risk Tespit Doğruluğu", value: "%99.2", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Müşavir Süresi", value: "-65%", icon: <Clock className="w-5 h-5" /> },
      { label: "Uyuşmazlık Riski", value: "-88%", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik sözleşme analizi",
      "Risk tespiti ve uyarılar",
      "Standart şart kontrolü",
      "Hukuki uyum denetimi",
      "Dokümantasyon arşivi",
    ],
    cta: "Hukuk Çözümü Hakkında Bilgi Al",
  },
  "ceo-reporting": {
    sector: "CEO Raporlama",
    icon: "📊",
    color: "#8b5cf6",
    headline: "Yönetim Raporlarını Anlık Hazırlayın",
    description: "Tüm şirket verisi merkezi hafızada toplanıyor, CEO anlık şirket analitiğine sahip oluyor ve karar alma hızlanıyor.",
    mainSolution: "Merkezi Şirket Hafızası ve Otonom Yönetici Özet Raporlayıcısı",
    benefits: [
      "Tüm şirket verisi merkezi hafızada toplanıyor",
      "CEO raporları otomatik hazırlanıyor",
      "Anlık şirket analitiğine erişim sağlanıyor",
      "Karar alma süresi %75 azalıyor",
      "Yönetim ekibi stratejiye odaklanabiliyor",
    ],
    metrics: [
      { label: "Rapor Hazırlama Süresi", value: "-90%", icon: <Clock className="w-5 h-5" /> },
      { label: "Karar Alma Hızı", value: "+75%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Veri Doğruluğu", value: "%99.8", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Merkezi veri hafızası",
      "Otomatik CEO raporları",
      "Anlık KPI takibi",
      "Stratejik karar desteği",
      "Yönetim panosu ve dashboards",
    ],
    cta: "CEO Raporlama Çözümü Hakkında Bilgi Al",
  },
  "design": {
    sector: "Görsel & Tasarım",
    icon: "🎨",
    color: "#ff6b9d",
    headline: "Tasarım Üretimini 10x Hızlandırın",
    description: "SiriusFlow'un otonom tasarım sistemi, marka rehberine uygun tasarımları otomatik olarak oluşturuyor, revizyon sürecini hızlandırıyor ve yaratıcı ekibi stratejiye odaklandırıyor.",
    mainSolution: "Otonom Tasarım Üretim ve Marka Uyumluluk Sistemi",
    benefits: [
      "Marka rehberine uygun tasarımlar otomatik oluşturuluyor",
      "Revizyon döngüsü %70 azalıyor",
      "Tasarımcılar stratejik projelere odaklanabiliyor",
      "Tasarım kalitesi tutarlı kalıyor",
      "Proje kapasitesi 3x artıyor",
    ],
    metrics: [
      { label: "Tasarım Süresi", value: "-70%", icon: <Clock className="w-5 h-5" /> },
      { label: "Proje Kapasitesi", value: "+300%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Marka Uyumluluğu", value: "%99.5", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik tasarım şablonları",
      "Marka rehberi uyumluluğu",
      "Revizyon otomasyonu",
      "Multi-channel tasarım",
      "Tasarım asset kütüphanesi",
    ],
    cta: "Tasarım Çözümü Hakkında Bilgi Al",
  },
  "ai-agency": {
    sector: "Yapay Zeka Ajansı",
    icon: "🤖",
    color: "#ffd700",
    headline: "AI Hizmet Kapasitesini 3x Artırın",
    description: "SiriusFlow, AI ajanslarının tüm operasyonlarını otomatikleştirerek proje kapasitesini 3 katına çıkarıyor, müşteri memnuniyetini artırıyor ve operasyon maliyetlerini düşürüyor.",
    mainSolution: "Otonom AI Proje Yönetim ve Müşteri Hizmetleri Sistemi",
    benefits: [
      "Proje yönetimi tamamen otomatik",
      "Müşteri iletişimi 24/7 otomatik",
      "Proje kapasitesi 3x artıyor",
      "Operasyon maliyeti %50 azalıyor",
      "Müşteri memnuniyeti %95'e çıkıyor",
    ],
    metrics: [
      { label: "Proje Kapasitesi", value: "+300%", icon: <TrendingUp className="w-5 h-5" /> },
      { label: "Operasyon Maliyeti", value: "-50%", icon: <Clock className="w-5 h-5" /> },
      { label: "Müşteri Memnuniyeti", value: "%95", icon: <Zap className="w-5 h-5" /> },
    ],
    useCases: [
      "Otomatik proje yönetimi",
      "Müşteri iletişim otomasyonu",
      "Teknik destek chatbot",
      "Fatura ve ödeme takibi",
      "Proje raporlama",
    ],
    cta: "AI Ajansı Çözümü Hakkında Bilgi Al",
  },
};

interface Props {
  isOpen: boolean;
  sectorKey: string;
  onClose: () => void;
}

export default function SectorDetailModal({ isOpen, sectorKey, onClose }: Props) {
  if (!isOpen || !sectorDetails[sectorKey]) return null;

  const detail = sectorDetails[sectorKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl sm:max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto rounded-xl sm:rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(13,27,62,0.95) 0%, rgba(10,15,30,0.95) 100%)",
          border: `1px solid ${detail.color}20`,
          boxShadow: `0 0 60px ${detail.color}15`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 p-1.5 sm:p-2 rounded-lg transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.05)",
            color: "rgba(226,232,240,0.6)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Content */}
        <div className="p-5 sm:p-8 md:p-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl sm:text-4xl">{detail.icon}</span>
              <h2
                className="font-black text-xl sm:text-2xl md:text-3xl"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#e2e8f0",
                }}
              >
                {detail.sector}
              </h2>
            </div>
            <h3
              className="text-lg sm:text-xl md:text-2xl font-bold mb-3"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: `linear-gradient(135deg, ${detail.color}, #e2e8f0)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {detail.headline}
            </h3>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
            >
              {detail.description}
            </p>
          </div>

          {/* Main Solution */}
          <div
            className="rounded-xl p-5 mb-8"
            style={{
              background: `${detail.color}10`,
              border: `1px solid ${detail.color}30`,
            }}
          >
            <p
              className="text-xs font-bold uppercase tracking-wider mb-2 sm:text-xs"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: detail.color,
                letterSpacing: "0.1em",
              }}
            >
              Ana Çözüm
            </p>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
            >
              {detail.mainSolution}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
            {detail.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg p-3 sm:p-4 text-center"
                style={{
                  background: `${detail.color}08`,
                  border: `1px solid ${detail.color}20`,
                }}
              >
                <div className="flex justify-center mb-2" style={{ color: detail.color }}>
                  {m.icon}
                </div>
                <p
                  className="font-bold text-base sm:text-lg"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: detail.color }}
                >
                  {m.value}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.5)" }}
                >
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="mb-8">
            <h4
              className="font-bold text-sm sm:text-base mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
            >
              Faydalar
            </h4>
            <div className="space-y-2.5">
              {detail.benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: detail.color }} />
                  <p
                    className="text-xs sm:text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.7)" }}
                  >
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-8">
            <h4
              className="font-bold text-sm sm:text-base mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#e2e8f0" }}
            >
              Kullanım Alanları
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {detail.useCases.map((uc) => (
                <div
                  key={uc}
                  className="rounded-lg p-2 sm:p-3"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p
                    className="text-xs sm:text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(226,232,240,0.6)" }}
                  >
                    • {uc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            className="btn-neon w-full py-2.5 sm:py-3.5 rounded-xl text-sm sm:text-base font-bold"
            onClick={() => {
              onClose();
              setTimeout(() => {
                const contactEl = document.querySelector("#contact");
                if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
          >
            {detail.cta}
          </button>
        </div>
      </div>
    </div>
  );
}
