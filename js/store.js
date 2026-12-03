// Veri katmanı (data layer): Firebase varsa bulutta, yoksa telefonda (demo modu) saklar.
const FB_VER = "10.12.2";
const cfg = window.FIREBASE_CONFIG || {};
export const DEMO = !cfg.apiKey || cfg.apiKey.startsWith("BURAYA");

const BOS = () => ({
  kullaniciAdi: "", foto: "", arka: { tema: "varsayilan", foto: "" }, sinif: 11,
  veliPin: "", sinavlar: [], yanlislar: [], kendiSorular: [], kendiBilgiler: [],
  ilerleme: {}, plan: {}, girisler: [], gorulenDuyurular: [], xp: 0, bildirimler: [], yks: { denemeler: [], kitaplar: {} }, yksLink: {}, kartlar: {}, oyunlar: [], rekorlar: {}, enIyiSeri: 0, olusturma: new Date().toISOString()
});

let fb = null, uid = null, veri = null, kayitZamanlayici = null, bekleyen = false, dinleKapat = null, belgeVar = false;
// Admin hesabı (erbey). Firestore kuralları da aynı UID'ye tüm profilleri açar.
export const ADMIN_UID = "rLHeWeYRPgcf27vZQ9cYuaY6nPI2";
export const adminMi = () => !DEMO && uid === ADMIN_UID;
// Onay durumu: "onayli" | "bekliyor" | "red". Onay alanı olmayan eski profiller onaylı sayılır.
export function onayDurumu() {
  if (DEMO || adminMi()) return "onayli";
  if (!belgeVar) return "bekliyor";
  return veri.onay || "onayli";
}
const dinleyiciler = new Set();

async function fbYukle() {
  if (fb) return fb;
  const app = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`);
  const auth = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`);
  const a = app.initializeApp(cfg);
  fb = { auth, fs, A: auth.getAuth(a), D: fs.getFirestore(a) };
  return fb;
}

// Kullanıcı adını Firebase'in istediği e-posta biçimine çevirir (kimseye mail gitmez).
const eposta = (ad) => ad.trim().toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/[^a-z0-9._-]/g, "") + "@egitimpaneli.app";

export async function oturumBekle() {
  if (DEMO) {
    const k = localStorage.getItem("ep_demo");
    if (k) { veri = { ...BOS(), ...JSON.parse(k) }; uid = "demo"; return true; }
    return false;
  }
  const { auth, A } = await fbYukle();
  return new Promise((res) => {
    const kapat = auth.onAuthStateChanged(A, async (u) => {
      kapat();
      if (!u) return res(false);
      uid = u.uid; await bulutOku(); res(true);
    });
  });
}

async function bulutOku() {
  const { fs, D } = fb;
  const s = await fs.getDoc(fs.doc(D, "kullanicilar", uid));
  belgeVar = s.exists();
  veri = { ...BOS(), ...(belgeVar ? s.data() : {}) };
  // Admin bu profili değiştirirse açık uygulama da yeni veriyi alır (eski veriyle üzerine yazmaz).
  if (!dinleKapat) dinleKapat = fs.onSnapshot(fs.doc(D, "kullanicilar", uid), (d) => {
    if (bekleyen || d.metadata.hasPendingWrites || !d.exists()) return;
    belgeVar = true;
    veri = { ...BOS(), ...d.data() };
    dinleyiciler.forEach((f) => f(veri));
  });
}

// Beni hatırla: açıksa oturum telefonda kalır (otomatik giriş), kapalıysa uygulama kapanınca çıkış yapılır.
async function kalicilik(hatirla) {
  const { auth, A } = await fbYukle();
  await auth.setPersistence(A, hatirla ? auth.browserLocalPersistence : auth.browserSessionPersistence);
}

export async function kayitOl(ad, sifre, pin, hatirla = true) {
  if (DEMO) {
    veri = { ...BOS(), kullaniciAdi: ad.trim(), veliPin: pin }; uid = "demo";
    localStorage.setItem("ep_demo", JSON.stringify(veri)); return;
  }
  const { auth, fs, A, D } = await fbYukle();
  await kalicilik(hatirla);
  const c = await auth.createUserWithEmailAndPassword(A, eposta(ad), sifre);
  uid = c.user.uid;
  // Yeni hesaplar admin onayı bekler (Firestore kuralı da bunu zorunlu kılar).
  veri = { ...BOS(), kullaniciAdi: ad.trim(), veliPin: pin, onay: "bekliyor" };
  await fs.setDoc(fs.doc(D, "kullanicilar", uid), veri);
  belgeVar = true;
}

export async function girisYap(ad, sifre, hatirla = true) {
  if (DEMO) throw new Error("Demo modunda sadece yeni kayıt açılabilir.");
  const { auth, A } = await fbYukle();
  await kalicilik(hatirla);
  const c = await auth.signInWithEmailAndPassword(A, eposta(ad), sifre);
  uid = c.user.uid; await bulutOku();
}

export async function cikis() {
  if (DEMO) { localStorage.removeItem("ep_demo"); location.reload(); return; }
  await fb.auth.signOut(fb.A); location.reload();
}

export const al = () => veri;

// Değişiklikleri kaydeder; buluta 800 ms içinde toplu yazar.
export function guncelle(degistir) {
  degistir(veri);
  dinleyiciler.forEach((f) => f(veri));
  bekleyen = true;
  clearTimeout(kayitZamanlayici);
  kayitZamanlayici = setTimeout(yaz, 800);
}

async function yaz() {
  if (DEMO) { localStorage.setItem("ep_demo", JSON.stringify(veri)); return; }
  try { await fb.fs.setDoc(fb.fs.doc(fb.D, "kullanicilar", uid), veri); bekleyen = false; }
  catch (e) { console.error(e); window.dispatchEvent(new CustomEvent("ep-hata", { detail: "Kaydedilemedi, internet bağlantını kontrol et." })); }
}

// Veli ekranı açıkken verileri buluttan tazeler.
export async function tazele() { if (!DEMO && uid) await bulutOku(); return veri; }

export const dinle = (f) => dinleyiciler.add(f);

// Giriş sayacı: 30 dakikadan sık açılışları tek giriş sayar; veli cihazı sayılmaz.
export function girisKaydet() {
  if (localStorage.getItem("ep_veli_cihazi") === "1") return;
  const son = veri.girisler[veri.girisler.length - 1];
  if (son && Date.now() - new Date(son).getTime() < 30 * 60 * 1000) return;
  guncelle((v) => { v.girisler.push(new Date().toISOString()); if (v.girisler.length > 600) v.girisler = v.girisler.slice(-600); });
}

// Fotoğrafı küçültüp metne (data URL) çevirir; bulut belgesi şişmesin.
export function resimKucult(dosya, boyut = 256, kalite = 0.8) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const o = Math.min(1, boyut / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * o); c.height = Math.round(img.height * o);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", kalite));
      };
      img.onerror = rej; img.src = r.result;
    };
    r.onerror = rej; r.readAsDataURL(dosya);
  });
}

// ---------- Admin işlemleri (sadece ADMIN_UID; kurallar da bunu zorunlu kılar) ----------
export async function tumKullanicilar() {
  const { fs, D } = fb;
  const q = await fs.getDocs(fs.collection(D, "kullanicilar"));
  return q.docs.map((d) => ({ uid: d.id, ...BOS(), ...d.data() }));
}
export async function kullaniciGuncelle(kuid, alanlar) {
  const { fs, D } = fb;
  await fs.setDoc(fs.doc(D, "kullanicilar", kuid), alanlar, { merge: true });
  if (kuid === uid) Object.assign(veri, alanlar);
}
export const SIFIRLAMA = {
  ilerleme: () => ({ ilerleme: {}, cozumler: 0 }),
  yanlis: () => ({ yanlislar: [] }),
  oyun: () => ({ xp: 0, kartlar: {}, oyunlar: [], rekorlar: {}, enIyiSeri: 0 }),
  giris: () => ({ girisler: [] }),
  yks: () => ({ yks: { denemeler: [], kitaplar: {} } }),
  hepsi: () => { const b = BOS(); delete b.kullaniciAdi; delete b.veliPin; delete b.olusturma; delete b.yksLink; return b; }
};
