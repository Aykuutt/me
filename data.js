// ============================================================
//  PORTFOLYO İÇERİĞİ — sadece bu dosyayı düzenlemen yeterli.
//  Metinleri değiştir, sayfayı yenile.
// ============================================================
const PORTFOLIO = {
  name: "Aykut Çakıcı",
  title: "Data Science Student / Developer",
  roles: ["Data Science Student", "Developer", "42 Turkey Cursus Student", "ML & Veri Görselleştirme"],
  location: "Türkiye",
  photo: "", // profil fotoğrafı, örn: "profil.jpg" — boş bırakırsan baş harfler görünür
  heroBg: "aykut123.png", // giriş bölümünün soluk arka plan görseli — istemezsen boş bırak
  cv: "", // örn: "cv.pdf" — boş bırakırsan CV butonu gizlenir

  about: [
    "Veri analizi, makine öğrenmesi ve algoritmik problem çözme üzerine çalışan bir yazılımcıyım. Sayılarla konuşmayı, temiz kod yazmayı ve öğrendiklerimi projelere dönüştürmeyi seviyorum.",
    "Veri Bilimi ve Analitiği eğitimimi sürdürürken aynı zamanda akran tabanlı ve proje odaklı eğitimiyle bilinen 42'de ana eğitime (Cursus) devam ediyorum. Karmaşık verileri anlamlı içgörülere dönüştürmekten, yazılım mimarilerinden ve algoritmik problemleri verimli çözümlerle ele almaktan büyük keyif alıyorum.",
    "Şu sıralar makine öğrenmesi modelleri, veri görselleştirme teknikleri ve C/Python ile temiz, sürdürülebilir kod yazımı üzerine odaklanıyorum.",
  ],

  // Hakkımda bölümündeki kısa bilgi kartları
  stats: [
    { value: "Eğitim", label: "Veri Bilimi ve Analitiği (Lisans) & 42 Turkey Cursus" },
    { value: "Odak", label: "Veri Bilimi · Makine Öğrenmesi · Web Tasarımı · Algoritma" },
    { value: "Konum", label: "Türkiye" },
  ],

  skillGroups: [
    { name: "Diller", items: ["Python", "C", "SQL", "JavaScript"] },
    { name: "Veri & ML", items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"] },
    { name: "Araçlar & Framework", items: ["Streamlit", "Jupyter", "Git", "Docker"] },
    { name: "Diğer", items: ["Algoritma Tasarımı", "Veri Görselleştirme", "REST API"] },
  ],

  experience: [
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
      name: "VeriAğı",
      text: "Geliştiricilerin ve girişimcilerin fikir paylaşımında bulunmasını sağlayan, AI destekli proje üretim süreçlerini kolaylaştıran sosyal platform. Fikri olanlar olmayanlara aktararak yepyeni projelerin çıkmasını sağlıyor.",
      tags: ["Python", "Streamlit", "Pandas"],
      repo: "",
      demo: "https://veriagiapp.com",
    },
    {
      name: "SentiMap",
      text: "Arkadaşlarımızla tasarladığımız, şirketlerin rakipleri arasında kaçıncı sırada olduğunu, neyi doğru yaptığını ve neleri geliştirmesi gerektiğini gösteren veri analizi platformu.",
      tags: ["Python", "Docker", "Google Cloud Run", "Data Viz"],
      repo: "https://github.com/Aykuutt/SentiMap",
      demo: "https://sentimap-app-294778980873.europe-west1.run.app/",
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
    email: "destek@veriagiapp.com",
    github: "https://github.com/Aykuutt",
    linkedin: "https://www.linkedin.com/in/aykut-%C3%A7ak%C4%B1c%C4%B1-8519b7384/",
    // İletişim formu için ücretsiz https://formspree.io adresi alıp buraya yaz.
    // Boş bırakırsan form, ziyaretçinin e-posta uygulamasını açar.
    formEndpoint: "",
  },
};
