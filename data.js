// ============================================================
//  PORTFOLYO İÇERİĞİ — sadece bu dosyayı düzenlemen yeterli.
//  Metinleri değiştir, sayfayı yenile.
// ============================================================
const PORTFOLIO = {
  name: "Aykut Çakıcı",
  title: "Data Science Student / Developer",
  roles: ["Web & Uygulama Geliştirici", "Veri Analisti", "Görüntü İşleme", "Data Science Student"],
  location: "Türkiye",
  photo: "img/avatar.png", // profil fotoğrafı, örn: "profil.jpg" — boş bırakırsan baş harfler görünür
  // Girişten sonraki parallax bant (siyah-beyaz fotoğraf + büyük yazı) — istemezsen image'ı boş bırak
  band: { image: "aykut123.png", text: "Veri, kod ve 42." },

  // Hakkımda bölümünde sayarak artan sayılar
  counters: [
    { value: 9, label: "Proje" },
    { value: 3, label: "Hackathon" },
    { value: 1, label: "Hackathon Ödülü" },
  ],
  cv: "", // örn: "cv.pdf" — boş bırakırsan CV butonu gizlenir

  // Ziyaretçi sayacı: goatcounter.com'da açtığın hesabın kodu (örn. "aykut" → aykut.goatcounter.com).
  // Boş bırakırsan sayaç çalışmaz, sürüş modundaki skorbord "—" gösterir.
  goatcounter: "aykutcakici",

  about: [
    // İlk paragraf, kaydırdıkça kelime kelime aydınlanan büyük yazı
    "Veri, yazılım ve tasarımın kesiştiği yerde çalışan bir geliştiriciyim. Sayılarla konuşmayı, temiz kod yazmayı ve öğrendiklerimi projelere dönüştürmeyi seviyorum.",
    "Veri Bilimi ve Analitiği eğitimimi sürdürürken bir yandan da kendi ürünlerimi geliştiriyorum. Kullanması keyifli web siteleri ve uygulamalar tasarlamak, ham veriden anlamlı içgörüler çıkarmak ve görüntülerden bilgi üreten sistemler kurmak en sevdiğim işler.",
    "Şu sıralar üzerinde çalıştığım birkaç proje var: dil öğrenme uygulamam Kelimanya'yı büyütürken yapay zekâ destekli araçlar ve görüntü işleme üzerine yeni fikirler deniyorum. Hackathon'larda takımla sıfırdan ürün çıkarmak ve yaptıklarımı gerçek kullanıcılarla buluşturmak beni en çok heyecanlandıran şey.",
  ],

  // Hakkımda bölümündeki kısa bilgi kartları
  stats: [
    { value: "Topluluk", label: "Türkiye Veri Topluluğu · Burdur MAKÜ Elçisi" },
    { value: "Eğitim", label: "Veri Bilimi ve Analitiği (Lisans) & 42 Turkey Cursus" },
    { value: "Odak", label: "Web Tasarımı · Uygulama Geliştirme · Veri Analizi · Görüntü İşleme" },
    { value: "Konum", label: "Türkiye" },
  ],

  skillGroups: [
    { name: "Diller", items: ["Python", "C", "SQL", "JavaScript"] },
    { name: "Veri & ML", items: ["Veri Analizi", "Görüntü İşleme", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"] },
    { name: "Araçlar & Framework", items: ["Streamlit", "Jupyter", "Git", "Docker"] },
    { name: "Web & Uygulama Geliştirme", items: ["Web Tasarımı", "Web Uygulamaları", "Uygulama Geliştirme", "React", "Vite", "Tailwind CSS"] },
    { name: "Diğer", items: ["Algoritma Tasarımı", "Veri Görselleştirme", "REST API", "Yapay Zeka Entegrasyonu"] },
  ],

  experience: [
    {
      period: "Devam ediyor",
      role: "Burdur MAKÜ Elçisi",
      place: "Türkiye Veri Topluluğu",
      text: "Burdur Mehmet Akif Ersoy Üniversitesi'nde Türkiye Veri Topluluğu'nu temsil ediyor, veri bilimi etkinlikleri ve topluluk çalışmaları yürütüyorum.",
    },
    {
      period: "Devam ediyor",
      role: "Lisans",
      place: "Veri Bilimi ve Analitiği",
      text: "Veri analizi, istatistik, makine öğrenmesi ve veri görselleştirme.",
    },
    {
      period: "Devam ediyor",
      role: "Cursus Öğrencisi",
      place: "42 Turkey",
      text: "Akran tabanlı, proje odaklı yazılım eğitimi: C, Unix, algoritmalar ve sistem programlama. libft, ft_printf, get_next_line, push_swap projeleri.",
    },
  ],

  projects: [
    {
      name: "Kelimanya",
      image: "img/swipevocab.png",
      text: "Türkçe konuşanlar için oyunlaştırılmış kelime ve konuşma pratiği uygulaması: İngilizce, Almanca, İspanyolca ve Fransızca. Kaydırarak kelime öğrenme, mini oyunlar ve kendi köyünü kurduğun bir ödül sistemi.",
      tags: ["React", "Vite", "Supabase", "LiveKit"],
      repo: "https://github.com/Aykuutt/swipevocab",
      demo: "https://kelimanya.com.tr/",
    },
    {
      name: "Kök Avı",
      image: "img/kokavi.jpg",
      text: "Vakıf eserlerini çocuklara günlük mikro derslerle öğreten PWA. Takım TRİA olarak KÖK & KOD Hackathon'u (Vakıf Katılım × 42 Türkiye) için geliştirdik.",
      tags: ["TypeScript", "React", "PWA", "Hackathon"],
      repo: "https://github.com/Aykuutt/KOKAVI",
      demo: "https://kokavi.vercel.app",
    },
    {
      name: "BugPing",
      image: "img/bugping.png",
      text: "🏆 Pamukkale Hackathon 2026 · En İyi Yapay Zeka Entegrasyonu ödülü. Kod bozulduğunda testleri bozan commit'i bulup ekibin grubuna tek mesajla kimin bozduğunu, nedenini ve nasıl düzeleceğini bildiren araç.",
      tags: ["JavaScript", "Git", "Claude AI", "Hackathon"],
      repo: "https://github.com/Aykuutt/bugping",
      demo: "",
    },
    {
      name: "SentiMap",
      image: "img/sentimap.jpg",
      text: "Kafe ve restoranlar için müşteri yorumu yönetimi: yorumları okur, neyin sevildiğini ve neyin aksadığını sade bir dille söyler, yanıt taslağı hazırlar ve haftalık aksiyona çevirir. Gezginler için gezi planlayıcı da içerir.",
      tags: ["React", "Python (Flask)", "Google Gemini", "Data Viz"],
      repo: "https://github.com/Aykuutt/SentiMap",
      demo: "",
    },
    {
      name: "FCB SeatPulse AI",
      image: "", // görseli ekleyince: "img/seatpulse.png"
      text: "FC Bayern Fan AI-DEATION (Ticketing) için Allianz Arena'da maça gelmeyecek taraftarları önceden tahmin edip koltuğu yeniden satışa çıkaran prototip. XGBoost risk skoru, SHAP açıklaması ve Gemini ile kişiye özel bildirim.",
      tags: ["Python", "XGBoost", "TypeScript", "Gemini"],
      repo: "", // repo gizli olduğu için link yok
      demo: "",
    },
    {
      name: "push_swap",
      text: "İki yığın ve sınırlı bir komut setiyle sayıları en az hamlede sıralayan algoritma projesi (42).",
      tags: ["C", "Algoritma"],
      repo: "https://github.com/Aykuutt/Push_swap",
      demo: "",
    },
    {
      name: "libft",
      text: "C standart kütüphanesindeki temel fonksiyonların sıfırdan yeniden yazılmış hali ve bağlı liste yardımcıları (42).",
      tags: ["C", "Makefile"],
      repo: "https://github.com/Aykuutt/libft",
      demo: "",
    },
    {
      name: "ft_printf",
      text: "Değişken argümanlı printf fonksiyonunun yeniden implementasyonu (42).",
      tags: ["C", "Variadic"],
      repo: "https://github.com/Aykuutt/Ft_printf",
      demo: "",
    },
    {
      name: "get_next_line",
      text: "Bir dosya tanımlayıcısından satır satır okuma yapan fonksiyon (42).",
      tags: ["C", "File I/O"],
      repo: "https://github.com/Aykuutt/Get_next_line",
      demo: "",
    },
  ],

  contact: {
    email: "zekiakut16@gmail.com",
    github: "https://github.com/Aykuutt",
    linkedin: "https://www.linkedin.com/in/aykut-%C3%A7ak%C4%B1c%C4%B1-8519b7384/",
    // İletişim formu için ücretsiz https://formspree.io adresi alıp buraya yaz.
    // Boş bırakırsan form, ziyaretçinin e-posta uygulamasını açar.
    formEndpoint: "",
  },
};

// GoatCounter sayacını yükle (her iki sayfa da data.js'i yüklüyor). Localhost'ta saymaz.
if (PORTFOLIO.goatcounter) {
  const gcScript = document.createElement("script");
  gcScript.async = true;
  gcScript.src = "https://gc.zgo.at/count.js";
  gcScript.dataset.goatcounter = "https://" + PORTFOLIO.goatcounter + ".goatcounter.com/count";
  document.head.appendChild(gcScript);
}
