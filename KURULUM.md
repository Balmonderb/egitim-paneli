# Eğitim Paneli – Kurulum Rehberi

Panel bir web uygulaması (PWA). Hem Android'de hem iPhone'da tarayıcıdan açılıyor ve ana ekrana eklenince uygulama gibi çalışıyor.
Kurulum iki parçadan oluşuyor:

1. **Firebase:** Ücretsiz bulut veritabanı (database). Giriş sayısı, sınavlar, yanlışlar ve fotoğraflar burada tutuluyor, böylece veli kendi telefonundan da görebiliyor.
2. **GitHub Pages:** Ücretsiz barındırma (hosting). Panelin kendi linkini buradan alıyorsun.

> `firebase-config.js` dosyası doldurulmadığı sürece panel **demo modunda** çalışır. Bu modda veriler sadece o telefonda saklanır.

---

## 1) Firebase projesi (yaklaşık 10 dakika)

1. https://console.firebase.google.com adresine Google hesabınla gir ve **Add project** seçeneğine tıkla. Proje adı olarak örneğin `egitim-paneli` yazabilirsin. Google Analytics gerekmiyor, kapatabilirsin.
2. Soldaki menüden **Build → Authentication → Get started** yolunu izle. **Sign-in method** sekmesinde **Email/Password**'ü aç (Enable) ve kaydet.
   - Panel, kullanıcı adını arka planda `kullaniciadi@egitimpaneli.app` biçimine çeviriyor. Kimseye e-posta gitmez.
3. **Build → Firestore Database → Create database** yolunu izle:
   - Konum (location) olarak `eur3 (europe-west)` seç.
   - **Production mode** ile başlat.
4. Firestore'da **Rules** sekmesini aç, içeriği aşağıdakiyle değiştir ve **Publish**'e bas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /kullanicilar/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
Bu kural, herkesin yalnızca kendi verisini okuyup yazabilmesini sağlar.

5. **Project settings** (dişli simgesi) → **General** → **Your apps** bölümünde **Web (`</>`)** simgesine tıkla. Uygulama adı olarak `panel` yaz. Hosting seçeneğini işaretleme.
6. Karşına çıkan `firebaseConfig` içindeki değerleri `firebase-config.js` dosyasındaki `BURAYA_...` alanlarına kopyala.

> Bu değerler gizli şifre değildir, web uygulamalarında açıkta durması normaldir. Güvenliği 4. adımdaki kurallar sağlar.

## 2) GitHub Pages ile yayınlama (yaklaşık 5 dakika)

1. https://github.com adresinde bir hesap aç (zaten varsa giriş yap) ve **New repository** ile yeni bir depo oluştur. Ad olarak örneğin `egitim-paneli` yaz ve **Public** seç.
2. **Add file → Upload files** ile bu klasördeki **tüm dosya ve klasörleri** sürükleyip bırak (`index.html` en üst seviyede olmalı), sonra **Commit changes**'e bas.
3. **Settings → Pages** bölümünde **Source: Deploy from a branch**, **Branch: main / (root)** seçip kaydet.
4. 1–2 dakika sonra panelin linki hazır olur: `https://KULLANICIADIN.github.io/egitim-paneli/`
5. Firebase'de **Authentication → Settings → Authorized domains** bölümüne `KULLANICIADIN.github.io` adresini ekle.

## 3) Telefona kurma

- **iPhone (Safari):** Linki aç → Paylaş simgesi → **Ana Ekrana Ekle**.
- **Android (Chrome):** Linki aç → ⋮ menüsü → **Ana ekrana ekle** (ya da **Uygulamayı yükle**).

## 4) İlk kullanım

1. Öğrencinin telefonunda **Yeni hesap oluştur** ile kullanıcı adı, şifre ve 4 haneli **veli PIN'i** belirle.
2. Kendi telefonunda da aynı kullanıcı adı ve şifreyle giriş yap. Ardından **Veli** sekmesine gir, PIN'i yaz ve **"Bu telefon veli telefonu"** kutusunu işaretle. Böylece senin girişlerin sayılmaz.
3. 11. ya da 12. sınıf seçimi Veli ekranındaki **Sınıf** bölümünden yapılır.

## Panel nasıl çalışıyor?

| Özellik | Nerede |
|---|---|
| Günün bilgisi, MEB bildirimi, yaklaşan sınavlar, YKS sayacı | Ana sayfa |
| Ders → ünite → konu balonları | Ana sayfadaki ders balonları |
| Bilgi kartları, kendi notunu ekleme | Konu → Bilgiler |
| Şekilli sorular (Şekli göster düğmesi), soru ekleme/düzenleme/silme | Konu → Sorular |
| YouTube videoları | Konu → Video ve Hazırlık ekranı |
| İstenen konulardan karışık test | Hazırlık |
| Yanlış Defteri (bir soru 2 kez doğru yapılınca defterden çıkar) | Yanlışlar |
| Kendi sınavlarını ekleme, MEB/ÖSYM tarihleri, haftalık plan | Takvim |
| Giriş sayısı, son 14 gün grafiği, ders bazında başarı, sınıf değiştirme | Veli (PIN ile) |
| Profil fotoğrafı ve arka plan (5 tema + kendi fotoğrafın) | Ana sayfadaki profil fotoğrafı |

**Giriş sayısı:** Panel her açıldığında bir giriş sayılır. 30 dakika içindeki tekrar açılışlar tek giriş kabul edilir.

## İçerik güncelleme

- **Yeni MEB duyurusu eklemek için:** `duyurular.json` dosyasına yeni bir kayıt ekle (`id` benzersiz olmalı) ve GitHub'a yükle. Ana sayfada bildirim olarak görünür.
- **Konu veya soru eklemek ya da düzeltmek için:** `data/icerik-11.js` ve `data/icerik-12.js` dosyalarını düzenle. İçerik değiştiğinde `sw.js` içindeki `SURUM` değerini bir artır (ör. `ep-v2`), böylece telefonlar yeni içeriği alır.
- **12. sınıf:** 2027-2028'de 12. sınıfta da Maarif Modeli başlayınca `icerik-12.js` dosyasındaki başlıkların MEB'in yeni programına göre güncellenmesi gerekir.

## Bilinmesi gerekenler

- Veli PIN'i şifrelenmiş (SHA-256 özeti) olarak saklanır. Aile içi kullanım için yeterlidir, ancak banka seviyesinde bir güvenlik değildir.
- Firebase'in ücretsiz planı (Spark) bu kullanım için fazlasıyla yeterli.
- Demo modunda **Çıkış yap** dersen o telefondaki veriler silinir.
