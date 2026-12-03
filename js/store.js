// Veri katmanı (data layer): Firebase varsa bulutta, yoksa telefonda (demo modu) saklar.
const FB_VER = "10.12.2";
const cfg = window.FIREBASE_CONFIG || {};
export const DEMO = !cfg.apiKey || cfg.apiKey.startsWith("BURAYA");

const BOS = () => ({
  kullaniciAdi: "", foto: "", arka: { tema: "varsayilan", foto: "" }, sinif: 11,
  veliPin: "", sinavlar: [], yanlislar: [], kendiSorular: [], kendiBilgiler: [],
  ilerleme: {}, plan: {}, girisler: [], gorulenDuyurular: [], xp: 0, kartlar: {}, oyunlar: [], rekorlar: {}, enIyiSeri: 0, olusturma: new Date().toISOString()
});

let fb = null, uid = null, veri = null, kayitZamanlayici = null;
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
  veri = { ...BOS(), ...(s.exists() ? s.data() : {}) };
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
  veri = { ...BOS(), kullaniciAdi: ad.trim(), veliPin: pin };
  await fs.setDoc(fs.doc(D, "kullanicilar", uid), veri);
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
  clearTimeout(kayitZamanlayici);
  kayitZamanlayici = setTimeout(yaz, 800);
}

async function yaz() {
  if (DEMO) { localStorage.setItem("ep_demo", JSON.stringify(veri)); return; }
  try { await fb.fs.setDoc(fb.fs.doc(fb.D, "kullanicilar", uid), veri); }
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
