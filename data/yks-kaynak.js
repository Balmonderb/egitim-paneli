// YKS Kampı – MEB OGM Materyal kaynakları (https://ogmmateryal.eba.gov.tr/yks-hazirlik)
// Kitaplar MEB'in sunucusundan açılır; panel yalnızca bağlantıyı tutar.
// Bir bağlantı değişirse Admin ekranındaki "YKS kaynak linkleri" bölümünden yenisi girilebilir.
(function () {
  const SITE = "https://ogmmateryal.eba.gov.tr";
  const PDF = (g) => `https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/${g}/pdf.pdf`;
  const kitap = (id, ad, sinav, ders, g, tur) => ({ id, ad, sinav, ders, tur, url: PDF(g), kapak: PDF(g).replace("pdf.pdf", "1.webp") });

  window.YKS = {
    site: SITE + "/yks-hazirlik",
    // Net hesabı: net = doğru − yanlış / 4
    sinavlar: {
      TYT: { ad: "TYT", sure: 165, dersler: [
        { k: "tr", ad: "Türkçe", n: 40, panel: "edb" },
        { k: "mat", ad: "Matematik", n: 40, panel: "mat" },
        { k: "fiz", ad: "Fizik", n: 7, panel: "fiz" },
        { k: "kim", ad: "Kimya", n: 7, panel: "kim" },
        { k: "biy", ad: "Biyoloji", n: 6, panel: "biy" },
        { k: "sos", ad: "Sosyal", n: 20, panel: "tar" }
      ] },
      AYT: { ad: "AYT Sayısal", sure: 180, dersler: [
        { k: "mat", ad: "Matematik", n: 40, panel: "mat" },
        { k: "fiz", ad: "Fizik", n: 14, panel: "fiz" },
        { k: "kim", ad: "Kimya", n: 13, panel: "kim" },
        { k: "biy", ad: "Biyoloji", n: 13, panel: "biy" }
      ] }
    },
    kategoriler: [
      { id: "deneme", ad: "MEBİ denemeleri", renk: "#6A4CE0", yol: "/mebi-yks-denemeleri", kitaplar: [
        kitap("mebi-tyt-1", "MEBİ TYT 1. kitap", "TYT", "", "218a67d2-3b0e-4021-954f-cbe3a02d022d", "deneme"),
        kitap("mebi-tyt-2", "MEBİ TYT 2. kitap", "TYT", "", "aee157e1-bc78-4e38-a4ad-77074a311676", "deneme"),
        kitap("mebi-ayt-say", "MEBİ AYT Sayısal", "AYT", "", "90b18fa5-7ef1-4360-bc6f-fef71fe3445a", "deneme")
      ] },
      { id: "3adim-deneme", ad: "3 Adım denemeleri", renk: "#E2465A", yol: "/3-adim-deneme-sinavlari", kitaplar: [
        kitap("3a-tyt", "3 Adım TYT denemeleri", "TYT", "", "b719dee2-87c5-454e-affe-b619e9645fd9", "deneme"),
        kitap("3a-ayt-say", "3 Adım AYT Sayısal denemeleri", "AYT", "", "1cf7ffdf-5158-47c4-bcd7-17688fdd65e7", "deneme")
      ] },
      { id: "tarama", ad: "Tarama testleri", renk: "#1E8A5C", yol: "/mebi-tarama-testi-kitaplari", kitaplar: [
        kitap("tt-tyt-tr", "TYT Türkçe", "TYT", "tr", "da296900-5424-40a6-a1c8-c60a460cd0f1", "kitap"),
        kitap("tt-tyt-mat", "TYT Matematik", "TYT", "mat", "e131e741-ef67-41c5-a0f0-da9bd3e766a1", "kitap"),
        kitap("tt-tyt-fiz", "TYT Fizik", "TYT", "fiz", "6c27c11a-0390-4d0f-9879-b00950931915", "kitap"),
        kitap("tt-tyt-kim", "TYT Kimya", "TYT", "kim", "4c5fe5d6-8a8e-4bb9-9fdc-ca8eb41b8eb7", "kitap"),
        kitap("tt-tyt-biy", "TYT Biyoloji", "TYT", "biy", "c27ef172-25a4-4fa6-ae37-c6edb1b16dcf", "kitap"),
        kitap("tt-tyt-tar", "TYT Tarih", "TYT", "sos", "e2c3b7c4-9669-4de3-b118-7e88ab54d3d5", "kitap"),
        kitap("tt-tyt-cog", "TYT Coğrafya", "TYT", "sos", "8183fcba-97d0-4ee6-8226-7a1bb25962b6", "kitap"),
        kitap("tt-tyt-fel", "TYT Felsefe", "TYT", "sos", "083254e7-c02e-435b-9e5d-c1bcbdd73ebc", "kitap"),
        kitap("tt-tyt-din", "TYT Din Kültürü", "TYT", "sos", "b33d5c1d-c54e-4e26-bf88-3b459d50efbc", "kitap"),
        kitap("tt-ayt-mat", "AYT Matematik", "AYT", "mat", "e745caaf-fe59-4360-91f3-1444c01905fb", "kitap"),
        kitap("tt-ayt-fiz", "AYT Fizik", "AYT", "fiz", "dfdfedfd-2919-48a0-afba-4d73582ca194", "kitap"),
        kitap("tt-ayt-kim", "AYT Kimya", "AYT", "kim", "894e21b6-f82c-41b1-99f8-4f4960fdc640", "kitap"),
        kitap("tt-ayt-biy", "AYT Biyoloji", "AYT", "biy", "b72f8811-1cb1-4e3b-8217-3b82cacea432", "kitap")
      ] },
      { id: "ozet", ad: "Konu özetleri", renk: "#FFB238", yol: "/mebi-konu-ozeti-kitaplari", kitaplar: [
        kitap("ko-tyt-tr", "TYT Türkçe", "TYT", "tr", "0aae1570-62dd-4a05-ac0d-16933e2b320b", "kitap"),
        kitap("ko-tyt-mat", "TYT Matematik", "TYT", "mat", "d648463f-11d3-42ce-a80c-acac3207f6c5", "kitap"),
        kitap("ko-tyt-fiz", "TYT Fizik", "TYT", "fiz", "a9ec5005-1c27-40c1-a956-945e59380bfc", "kitap"),
        kitap("ko-tyt-kim", "TYT Kimya", "TYT", "kim", "e731758a-66ff-4442-87e0-d484df9ea508", "kitap"),
        kitap("ko-tyt-biy", "TYT Biyoloji", "TYT", "biy", "1c8f1307-bba1-4917-b4df-4d8574a7a746", "kitap"),
        kitap("ko-tyt-tar", "TYT Tarih", "TYT", "sos", "f39eedeb-dcab-46ed-8b18-adb2a20e32b5", "kitap"),
        kitap("ko-tyt-cog", "TYT Coğrafya", "TYT", "sos", "5d4fe80d-5452-4b51-b5bf-02e513272aa4", "kitap"),
        kitap("ko-tyt-fel", "TYT Felsefe", "TYT", "sos", "c90402bd-3be8-4051-a379-5ab0adc158da", "kitap"),
        kitap("ko-tyt-din", "TYT Din Kültürü", "TYT", "sos", "557b845b-b29e-42e5-b4d6-b871cbee8664", "kitap"),
        kitap("ko-ayt-mat", "AYT Matematik", "AYT", "mat", "6c16f207-8db7-43c1-991e-5fc578996c7e", "kitap"),
        kitap("ko-ayt-fiz", "AYT Fizik", "AYT", "fiz", "88e3ec93-e586-4130-9506-26fc1dd22066", "kitap"),
        kitap("ko-ayt-kim", "AYT Kimya", "AYT", "kim", "49a3f4e9-3570-430b-8b6c-22da583b80ba", "kitap"),
        kitap("ko-ayt-biy", "AYT Biyoloji", "AYT", "biy", "d6c21287-9ee9-4b19-8037-2667a9f4dca8", "kitap")
      ] },
      { id: "kamp", ad: "YKS Kampı kitabı", renk: "#3B4BD8", yol: "/yks-kampi", kitaplar: [
        kitap("kamp-tyt", "YKS Kampı TYT kitabı", "TYT", "", "5215eb76-8997-4a1d-bd3f-b2fb0b2a8248", "kitap")
      ] }
    ],
    // Kitapları kendi sayfasında açılan bölümler (panelden MEB sayfasına gidilir)
    sayfalar: [
      { id: "s-cikmis", ad: "Çıkmış soru kitapları (2018–2026)", yol: "/yks-cikmis-soru-kitaplari" },
      { id: "s-cikmis-coz", ad: "Çıkmış soru çözümleri", yol: "/yks-cikmis-soru-cozumleri" },
      { id: "s-3adim-sb", ad: "3 Adım soru bankası", yol: "/3-adim-soru-bankasi" },
      { id: "s-dortluk", ad: "Dört Dörtlük konu pekiştirme testleri", yol: "/dort-dortluk-konu-pekistirme-testleri" },
      { id: "s-video", ad: "Konu anlatım videoları", yol: "/konu-anlatimlari-video" },
      { id: "s-cevrimici", ad: "Çevrim içi denemeler", yol: "/cevrim-ici-denemeler" },
      { id: "s-puan", ad: "YKS puan hesaplama", yol: "/yks-puan-hesaplama-motoru" },
      { id: "s-rehber", ad: "Rehberlik", yol: "/rehberlik" }
    ].map((s) => ({ ...s, url: SITE + s.yol }))
  };
  window.YKS.kategoriler.forEach((k) => (k.url = SITE + k.yol));
})();
