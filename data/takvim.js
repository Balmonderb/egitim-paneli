// Resmî tarihler (MEB çalışma takvimi 2026-2027 ve ÖSYM 2027 takvimi).
// Kaynaklar: meb.gov.tr (13 Haziran 2026 genelgesi), osym.gov.tr (28 Ekim 2026 duyurusu).
window.RESMI_TARIHLER = [
  { t: "2027-01-22", ad: "1. dönem sonu · Karne günü", tur: "MEB", sinif: [11, 12] },
  { t: "2027-01-25", ad: "Yarıyıl tatili başlıyor (25 Ocak – 5 Şubat)", tur: "MEB", sinif: [11, 12] },
  { t: "2027-02-04", ad: "YKS başvuruları başlıyor (2 Mart'a kadar)", tur: "ÖSYM", sinif: [12] },
  { t: "2027-02-08", ad: "2. dönem başlıyor", tur: "MEB", sinif: [11, 12] },
  { t: "2027-03-08", ad: "2. dönem ara tatili (8–12 Mart)", tur: "MEB", sinif: [11, 12] },
  { t: "2027-03-20", ad: "MSÜ sınavı", tur: "ÖSYM", sinif: [12] },
  { t: "2027-06-19", ad: "YKS – TYT oturumu", tur: "ÖSYM", sinif: [11, 12] },
  { t: "2027-06-20", ad: "YKS – AYT ve YDT oturumları", tur: "ÖSYM", sinif: [12] },
  { t: "2027-06-25", ad: "Ders yılı sonu · Karne günü", tur: "MEB", sinif: [11, 12] },
  { t: "2027-07-21", ad: "YKS sonuçları açıklanıyor", tur: "ÖSYM", sinif: [12] }
];

// Panelde gömülü MEB duyuruları. Yenileri duyurular.json dosyasına eklenir (KURULUM.md).
window.GOMULU_DUYURULAR = [
  { id: "2026-maarif-11", t: "2026-09-14", sinif: [11], baslik: "11. sınıfta Maarif Modeli başladı",
    metin: "2026-2027'den itibaren 11. sınıfta Türkiye Yüzyılı Maarif Modeli programları uygulanıyor. Panelin konu başlıkları bu programa göre hazırlandı." },
  { id: "2026-ortak-sinav", t: "2026-09-10", sinif: [11, 12], baslik: "Ortak yazılı takvimi: 11. ve 12. sınıflar yok",
    metin: "MEB'in 2026-2027 ülke geneli ortak yazılı sınavları sadece 6, 7, 9 ve 10. sınıflarda yapılıyor. 11. sınıfın yazılı tarihlerini okul belirler; bu tarihleri Takvim'den kendin ekleyebilirsin." },
  { id: "2026-yks-2027", t: "2026-10-28", sinif: [11, 12], baslik: "2027 YKS tarihi açıklandı",
    metin: "ÖSYM'ye göre 2027 YKS 19–20 Haziran'da yapılacak. Başvurular 4 Şubat – 2 Mart 2027 arasında." }
];
