// Eğitim Paneli – ana uygulama (tek sayfa, hash router)
import * as St from "./store.js";
import { sekilCiz } from "./figures.js";

const app = document.getElementById("app");

// Şıkları dengele: sayısal şıklar küçükten büyüğe sıralanır, diğerleri soruya özgü sabit bir sırayla karıştırılır.
// Böylece doğru cevaplar tek bir harfte toplanmaz; sıra her açılışta aynı kalır.
(function secenekleriDuzenle() {
  const tohum = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
  const rastgele = (t) => () => { t |= 0; t = (t + 0x6D2B79F5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  const sayi = (x) => { const m = String(x).replace(/−/g, "-").replace(",", ".").match(/^-?\d+(\.\d+)?$/); return m ? parseFloat(m[0]) : null; };
  [window.ICERIK_11, window.ICERIK_12].forEach((I) => I && I.dersler.forEach((d) => d.uniteler.forEach((u) => u.konular.forEach((k) => (k.sorular || []).forEach((s, i) => {
    const ciftler = s.c.map((x, j) => ({ x, dogru: j === s.d }));
    if (ciftler.every((p) => sayi(p.x) !== null)) ciftler.sort((p, q) => sayi(p.x) - sayi(q.x));
    else { const r = rastgele(tohum(k.id + "#" + i)); for (let j = ciftler.length - 1; j > 0; j--) { const m = Math.floor(r() * (j + 1)); [ciftler[j], ciftler[m]] = [ciftler[m], ciftler[j]]; } }
    s.c = ciftler.map((p) => p.x); s.d = ciftler.findIndex((p) => p.dogru);
  })))));
})();
const GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const IKON = {
  ev: '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
  kep: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
  takvim: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  defter: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M9 9h6M9 13h6"/>',
  kisi: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  zil: '<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>',
  geri: '<path d="M15 18l-6-6 6-6"/>',
  ampul: '<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z"/>',
  arti: '<path d="M12 5v14M5 12h14"/>',
  cop: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  kalem: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  oynat: '<path d="M8 5v14l11-7z" fill="#fff" stroke="none"/>',
  oyun: '<rect x="3" y="5" width="12" height="15" rx="2"/><path d="M9 3h10a2 2 0 012 2v13"/>'
};
const ik = (n, s = 22) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IKON[n]}</svg>`;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bugun = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const gunFarki = (t) => Math.round((new Date(t + "T00:00:00") - bugun()) / 86400000);
const tarihYaz = (t) => { const d = new Date(t + "T00:00:00"); return `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}`; };
const V = () => St.al();
let duyurularUzak = [];
let oturum = null; // hazırlık testi
let veliAcik = false;

function toast(m) { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
window.addEventListener("ep-hata", (e) => toast(e.detail));
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ep:" + s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join(""); }

// ---------- İçerik yardımcıları ----------
function icerik() { return window["ICERIK_" + V().sinif] || window.ICERIK_11; }
function dersBul(id) { return icerik().dersler.find((d) => d.id === id); }
function konuBul(tid) {
  for (const d of icerik().dersler) for (const [ui, u] of d.uniteler.entries()) for (const k of u.konular) if (k.id === tid) return { d, u, ui, k };
  return null;
}
function tumKonular(d) { return d.uniteler.flatMap((u) => u.konular); }
function sorular(k) {
  const g = (k.sorular || []).map((s, i) => ({ ...s, id: k.id + "#" + i, tid: k.id }));
  const e = V().kendiSorular.filter((s) => s.tid === k.id);
  return g.concat(e);
}
function soruBul(id) {
  if (id.includes("#")) { const [tid, i] = id.split("#"); const r = konuBul(tid); return r && r.k.sorular?.[+i] ? { ...r.k.sorular[+i], id, tid } : null; }
  return V().kendiSorular.find((s) => s.id === id) || null;
}
function konuIlerleme(tid) { const p = V().ilerleme[tid]; return p || { d: 0, y: 0 }; }
function dersYuzde(d) {
  const ks = tumKonular(d); if (!ks.length) return 0;
  const bitti = ks.filter((k) => { const p = konuIlerleme(k.id); return p.d >= 2 && p.d >= p.y; }).length;
  return Math.round((bitti / ks.length) * 100);
}
function ytLink(k, d, tur = "konu anlatımı") { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${V().sinif}. sınıf ${d.ad} ${k.ad} ${tur}`); }
function duyurular() {
  const s = V().sinif;
  return [...(window.GOMULU_DUYURULAR || []), ...duyurularUzak].filter((x) => !x.sinif || x.sinif.includes(s)).sort((a, b) => b.t.localeCompare(a.t));
}
function gununBilgisi() {
  const havuz = [];
  icerik().dersler.forEach((d) => tumKonular(d).forEach((k) => (k.bilgi || []).forEach((b) => havuz.push({ b, k, d }))));
  if (!havuz.length) return null;
  const n = Math.floor((bugun() - new Date(bugun().getFullYear(), 0, 0)) / 86400000);
  return havuz[(n * 7919) % havuz.length];
}

// ---------- Ortak parçalar ----------
function ust(baslik, geri = "#/", ek = "") {
  return `<div class="ust"><a class="ikon-btn" href="${geri}" aria-label="Geri">${ik("geri")}</a><div class="baslik"><h1>${esc(baslik)}</h1></div>${ek}</div>`;
}
function nav(aktif) {
  const o = [["#/", "ev", "Ana Sayfa"], ["#/hazirlik", "kep", "Hazırlık"], ["#/oyunlar", "oyun", "Oyunlar"], ["#/takvim", "takvim", "Takvim"], ["#/yanlislar", "defter", "Yanlışlar"], St.adminMi() ? ["#/admin", "kisi", "Admin"] : ["#/veli", "kisi", "Veli"]];
  return `<nav class="alt">${o.map(([h, i, a]) => `<a href="${h}" class="${aktif === h ? "aktif" : ""}">${ik(i)}${a}</a>`).join("")}</nav>`;
}
function ciz(html, aktif) { app.innerHTML = html + (aktif !== undefined ? nav(aktif) : ""); window.scrollTo(0, 0); }
function arkaPlanUygula() {
  const a = V()?.arka || {};
  document.documentElement.dataset.tema = a.tema && a.tema !== "foto" ? a.tema : "";
  if (a.tema === "foto" && a.foto) { document.body.style.backgroundImage = `url(${a.foto})`; document.body.classList.add("foto-arka"); }
  else { document.body.style.backgroundImage = ""; document.body.classList.remove("foto-arka"); }
}
function balon(d, href, alt = "") { return `<a class="balon" href="${href}"><span class="top" style="background:${d.renk}">${esc(d.kisa)}</span><span class="ad">${esc(d.ad)}${alt}</span></a>`; }
function avatar(boyut = "") {
  const v = V(); const harf = (v.kullaniciAdi || "?").slice(0, 1).toLocaleUpperCase("tr");
  return `<a class="avatar" href="#/profil" aria-label="Profil ve arka plan" style="${v.foto ? `background-image:url(${v.foto})` : ""};${boyut}">${v.foto ? "" : harf}</a>`;
}
function onay(mesaj, evet = "Evet") {
  return new Promise((res) => {
    const m = modal(`<h2 style="margin-bottom:10px">${esc(mesaj)}</h2><div class="satir" style="margin-top:14px"><button class="btn cizgi" style="flex:1" data-h>Vazgeç</button><button class="btn" style="flex:1" data-e>${esc(evet)}</button></div>`);
    m.querySelector("[data-h]").onclick = () => { m.remove(); res(false); };
    m.querySelector("[data-e]").onclick = () => { m.remove(); res(true); };
  });
}
function modal(html) {
  const m = document.createElement("div"); m.className = "modal-arka";
  m.innerHTML = `<div class="modal" role="dialog">${html}</div>`;
  m.addEventListener("click", (e) => { if (e.target === m) m.remove(); });
  document.body.appendChild(m); return m;
}

// ---------- Giriş / kayıt ----------
function girisEkrani(kayit = St.DEMO) {
  const logo = `<div class="logo-balon"><span style="background:#E2465A"></span><span style="background:#3B4BD8"></span><span style="background:#FFB238"></span><span style="background:#1E8A5C"></span></div>`;
  app.innerHTML = `<div class="giris">${logo}<h1 style="text-align:center">Eğitim Paneli</h1>
    ${St.DEMO ? `<div class="uyari"><b>Demo modu:</b> Firebase henüz bağlanmadı. Veriler sadece bu telefonda saklanır. Bulut kurulumu için KURULUM.md'ye bak.</div>` : ""}
    <form class="form" id="f">
      <label>Kullanıcı adı<input name="ad" required minlength="3" maxlength="24" autocomplete="username" placeholder="ör. deniz07"></label>
      ${St.DEMO ? "" : `<label>Şifre<input name="sifre" type="password" required minlength="6" autocomplete="${kayit ? "new-password" : "current-password"}"></label>`}
      ${kayit ? `<label>Veli PIN'i (4 haneli, veli ekranı için)<input name="pin" inputmode="numeric" pattern="[0-9]{4}" required maxlength="4"></label>` : ""}
      ${St.DEMO ? "" : `<label class="onay-kutu" style="flex-direction:row;font-size:15px"><input type="checkbox" name="hatirla" checked> Beni hatırla (otomatik giriş)</label>`}
      <button class="btn tam" type="submit">${kayit ? "Hesap oluştur" : "Giriş yap"}</button>
    </form>
    ${St.DEMO ? "" : `<button class="btn cizgi" id="degis">${kayit ? "Zaten hesabım var" : "Yeni hesap oluştur"}</button>`}
    <p class="muted kucuk" style="text-align:center">Öğrenci ve veli aynı hesapla girer; veli ekranı PIN ile açılır.</p></div>`;
  document.getElementById("degis")?.addEventListener("click", () => girisEkrani(!kayit));
  document.getElementById("f").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target); const b = e.target.querySelector("button"); b.disabled = true; b.textContent = "Bekle…";
    try {
      const hatirla = f.get("hatirla") === "on";
      if (kayit) await St.kayitOl(f.get("ad"), f.get("sifre") || "", await sha(f.get("pin")), hatirla);
      else await St.girisYap(f.get("ad"), f.get("sifre"), hatirla);
      basla();
    } catch (err) {
      b.disabled = false; b.textContent = kayit ? "Hesap oluştur" : "Giriş yap";
      const m = String(err.code || err.message);
      toast(m.includes("email-already") ? "Bu kullanıcı adı alınmış." : m.includes("invalid") || m.includes("wrong") || m.includes("not-found") ? "Kullanıcı adı veya şifre hatalı." : "Olmadı: " + m);
    }
  });
}

// ---------- Ana sayfa ----------
function anaSayfa() {
  const v = V(), d = new Date();
  const gb = gununBilgisi();
  const okunmamis = duyurular().filter((x) => !v.gorulenDuyurular.includes(x.id));
  const yaklasan = [...v.sinavlar.map((s) => ({ ...s, kendi: true })), ...window.RESMI_TARIHLER.filter((r) => r.sinif.includes(v.sinif)).map((r) => ({ ad: r.ad, tarih: r.t, tur: r.tur }))]
    .filter((s) => gunFarki(s.tarih) >= 0).sort((a, b) => a.tarih.localeCompare(b.tarih)).slice(0, 6);
  const yks = gunFarki("2027-06-19");
  const plan = v.plan[(d.getDay() + 6) % 7] || [];
  const renk = (n) => (n <= 3 ? "var(--bad)" : n <= 10 ? "#B5651D" : "var(--ok)");
  ciz(`<div class="sayfa">
    <div class="ust">${avatar()}<div class="baslik"><div class="muted kucuk" style="font-weight:800">${d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })}</div><h1>Merhaba, ${esc(v.kullaniciAdi)}</h1></div><span class="rozet">${v.sinif}. Sınıf</span></div>
    ${okunmamis.length ? `<a class="bildirim" href="#/duyurular"><span class="zil">${ik("zil", 18)}</span><span><b>MEB duyurusu${okunmamis.length > 1 ? ` (${okunmamis.length})` : ""}:</b> ${esc(okunmamis[0].baslik)} →</span></a>` : ""}
    ${gb ? `<div class="gunun"><div class="gb-etiket satir">${ik("ampul", 16)} Günün Bilgisi</div><div class="metin">${esc(gb.b)}</div><div class="kucuk" style="opacity:.85">${esc(gb.d.ad)} · ${esc(gb.k.ad)}</div><a class="btn kucuk" href="#/konu/${gb.k.id}">Konuya git</a></div>` : ""}
    <div class="sutun"><div class="satir arasi"><h2>Yaklaşan sınavlar</h2><a href="#/takvim" class="kucuk" style="font-weight:800">+ Sınav ekle</a></div>
      <div class="sayac-satir">
        ${yks >= 0 ? `<div class="sayac"><span class="gun" style="color:var(--primary)">${yks} gün</span><span class="ad">YKS (TYT)</span><span class="muted kucuk">19 Haz 2027</span></div>` : ""}
        ${yaklasan.map((s) => `<div class="sayac"><span class="gun" style="color:${renk(gunFarki(s.tarih))}">${gunFarki(s.tarih) === 0 ? "Bugün" : gunFarki(s.tarih) + " gün"}</span><span class="ad">${esc(s.ad)}</span><span class="muted kucuk">${tarihYaz(s.tarih)}${s.kendi ? "" : " · " + s.tur}</span></div>`).join("")}
      </div></div>
    <div class="sutun"><h2>Derslerim</h2><div class="balonlar">${icerik().dersler.map((x) => balon(x, "#/ders/" + x.id, dersYuzde(x) ? `<br><span class="muted">%${dersYuzde(x)}</span>` : "")).join("")}</div></div>
    <div class="satir" style="gap:10px">
      <a class="kart" href="#/yanlislar" style="flex:1;text-decoration:none;color:inherit"><div class="muted kucuk" style="font-weight:800">Yanlış Defteri</div><div style="font-size:24px;font-weight:900">${v.yanlislar.length}</div><div class="muted kucuk">tekrar edilecek soru</div></a>
      <a class="kart" href="#/oyunlar" style="flex:1;text-decoration:none;color:inherit"><div class="muted kucuk" style="font-weight:800">Oyunlar</div><div style="font-size:24px;font-weight:900">Sv. ${seviye(v.xp)}</div><div class="muted kucuk">${v.xp || 0} XP</div></a>
      <a class="kart" href="#/takvim" style="flex:1;text-decoration:none;color:inherit"><div class="muted kucuk" style="font-weight:800">Bugünün planı</div><div style="font-weight:900;margin-top:4px">${plan.length ? plan.map((p) => esc(dersBul(p)?.ad || p)).join(", ") : "Plan yok"}</div></a>
    </div>
    ${icerik().not ? `<p class="muted kucuk">${esc(icerik().not)}</p>` : ""}
  </div>`, "#/");
  if (St.adminMi()) St.tumKullanicilar().then((l) => {
    const n = l.filter((k) => k.onay === "bekliyor").length; if (!n || location.hash.replace(/^#\/?/, "")) return;
    const b = document.createElement("a"); b.className = "bildirim"; b.href = "#/admin";
    b.innerHTML = `<span class="zil">${ik("kisi", 18)}</span><span><b>${n} hesap onay bekliyor</b> → Admin</span>`;
    document.querySelector(".sayfa .ust")?.after(b);
  }).catch(() => {});
}

// ---------- Ders → Ünite → Konu ----------
function dersSayfasi(id) {
  const d = dersBul(id); if (!d) return (location.hash = "#/");
  ciz(`<div class="sayfa">${ust(d.ad)}
    <div class="satir"><div class="ilerleme" style="flex:1"><span style="width:${dersYuzde(d)}%"></span></div><b class="kucuk">%${dersYuzde(d)}</b></div>
    <p class="muted kucuk" style="margin:0">Üniteler (MEB). Bir üniteye dokun.</p>
    <div class="balonlar buyuk">${d.uniteler.map((u, i) => `<a class="balon" href="#/ders/${d.id}/${i}"><span class="top" style="background:${d.renk};opacity:${1 - i * 0.08}">${i + 1}. ${esc(u.ad)}</span><span class="ad muted">${u.konular.length} konu</span></a>`).join("")}</div>
  </div>`, "#/");
}
function uniteSayfasi(id, ui) {
  const d = dersBul(id), u = d?.uniteler[ui]; if (!u) return (location.hash = "#/");
  ciz(`<div class="sayfa">${ust(u.ad, "#/ders/" + d.id)}
    <div class="etiketler"><span class="etiket">${esc(d.ad)}</span><span class="etiket">${ui + 1}. ünite</span></div>
    <div class="balonlar orta">${u.konular.map((k) => { const p = konuIlerleme(k.id); const ok = p.d >= 2 && p.d >= p.y;
      return `<a class="balon" href="#/konu/${k.id}"><span class="top" style="background:${ok ? "var(--ok)" : d.renk}">${esc(k.ad)}</span><span class="ad muted">${p.d + p.y ? `${p.d} D · ${p.y} Y` : (k.sorular?.length || 0) + " soru"}</span></a>`; }).join("")}</div>
  </div>`, "#/");
}

function konuSayfasi(tid, sekme = "bilgi") {
  const r = konuBul(tid); if (!r) return (location.hash = "#/");
  const { d, u, ui, k } = r, v = V();
  const kendi = v.kendiBilgiler.filter((b) => b.tid === tid);
  const qs = sorular(k);
  let ic = "";
  if (sekme === "bilgi") {
    ic = (k.bilgi || []).map((b) => `<div class="bilgi-karti">${esc(b)}</div>`).join("") +
      (k.formul || []).map((f) => `<div class="bilgi-karti formul">${esc(f)}</div>`).join("") +
      kendi.map((b) => `<div class="bilgi-karti kendi"><div class="satir arasi"><span class="etiket">Benim notum</span><button class="ikon-btn" style="width:36px;height:36px" aria-label="Notu sil" onclick="EP.notSil('${b.id}')">${ik("cop", 18)}</button></div><div style="white-space:pre-line;margin-top:6px">${esc(b.metin)}</div></div>`).join("") +
      `<button class="btn ikincil" onclick="EP.notEkle('${tid}')">${ik("arti", 18)} Bilgi / not ekle</button>`;
  } else if (sekme === "soru") {
    ic = (qs.length ? qs.map((s, i) => soruKarti(s, i + 1)).join("") : `<div class="bos">Bu konuda henüz soru yok.</div>`) +
      `<button class="btn ikincil" onclick="EP.soruForm('${tid}')">${ik("arti", 18)} Soru ekle</button>`;
  } else {
    ic = `<a class="yt" href="${ytLink(k, d)}" target="_blank" rel="noopener"><span class="oynat">${ik("oynat", 20)}</span><span>${esc(k.ad)} – konu anlatımı<br><span class="muted kucuk">YouTube'da aç</span></span></a>
      <a class="yt" href="${ytLink(k, d, "soru çözümü")}" target="_blank" rel="noopener"><span class="oynat">${ik("oynat", 20)}</span><span>${esc(k.ad)} – soru çözümü<br><span class="muted kucuk">YouTube'da aç</span></span></a>
      <a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent("EBA " + V().sinif + ". sınıf " + d.ad + " " + k.ad)}" target="_blank" rel="noopener"><span class="oynat">${ik("oynat", 20)}</span><span>EBA / MEB anlatımları<br><span class="muted kucuk">YouTube'da aç</span></span></a>`;
  }
  ciz(`<div class="sayfa">${ust(k.ad, `#/ders/${d.id}/${ui}`)}
    <div class="etiketler"><span class="etiket">${esc(d.ad)}</span><span class="etiket">${esc(u.ad)}</span></div>
    <div class="sekmeler" role="tablist">
      <button class="${sekme === "bilgi" ? "aktif" : ""}" onclick="EP.konu('${tid}','bilgi')">Bilgiler</button>
      <button class="${sekme === "soru" ? "aktif" : ""}" onclick="EP.konu('${tid}','soru')">Sorular (${qs.length})</button>
      <button class="${sekme === "video" ? "aktif" : ""}" onclick="EP.konu('${tid}','video')">Video</button>
    </div>
    <div class="satir" style="gap:8px"><button class="btn kucuk ikincil" style="flex:1" onclick="EP.oyunBasla('kart','k:${tid}')">Kartlar</button><button class="btn kucuk ikincil" style="flex:1" onclick="EP.oyunBasla('dy','k:${tid}')">Doğru mu?</button><button class="btn kucuk ikincil" style="flex:1" onclick="EP.oyunBasla('es','k:${tid}')">Eşleştir</button></div>
    <div class="sutun" id="ic">${ic}</div></div>`, "#/");
}

function soruKarti(s, no, testte = false) {
  const kendi = !s.id.includes("#");
  return `<div class="soru" id="s-${css(s.id)}">
    <div class="satir arasi"><span class="etiketler"><span class="etiket">${testte ? esc(konuBul(s.tid)?.k.ad || "") : "Soru " + no}${kendi ? " · eklediğim" : ""}</span>${kendi ? "" : `<span class="etiket z${s.z || 2}">${ZORLUK[s.z || 2]}</span>`}</span>
      ${kendi ? `<span class="satir" style="gap:6px"><button class="ikon-btn" style="width:36px;height:36px" aria-label="Düzenle" onclick="EP.soruForm('${s.tid}','${s.id}')">${ik("kalem", 16)}</button><button class="ikon-btn" style="width:36px;height:36px" aria-label="Sil" onclick="EP.soruSil('${s.id}')">${ik("cop", 16)}</button></span>` : ""}</div>
    <div class="metin">${esc(s.s)}</div>
    ${s.sekil || s.foto ? `<button class="btn cizgi kucuk" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">Şekli göster / gizle</button><div class="sekil" hidden>${s.foto ? `<img src="${s.foto}" alt="Soru görseli" style="max-width:100%;border-radius:10px">` : sekilCiz(s.sekil)}</div>` : ""}
    <div class="sutun" style="gap:8px">${s.c.map((c, i) => `<button class="secenek" data-i="${i}" onclick="EP.cevap('${s.id}',${i},${testte})"><b>${"ABCDE"[i]}</b><span>${esc(c)}</span></button>`).join("")}</div>
    <div class="cozum" hidden></div>
    ${kendi ? "" : `<button class="hata-btn" onclick="EP.hataBildir('${s.id}')">Bu soruda hata var</button>`}</div>`;
}
const ZORLUK = { 1: "Kolay", 2: "Orta", 3: "Zor" };
function hataBildir(id) {
  const s = soruBul(id); if (!s) return;
  const m = modal(`<h2>Hata bildir</h2><p class="muted kucuk">${esc(s.s.slice(0, 140))}${s.s.length > 140 ? "…" : ""}</p>
    <form class="form" id="hf"><label>Ne yanlış? (isteğe bağlı)<textarea name="not" placeholder="ör. Doğru cevap C olmalı, çünkü…"></textarea></label><button class="btn" type="submit">Gönder</button></form>`);
  m.querySelector("#hf").addEventListener("submit", (e) => {
    e.preventDefault(); const not = new FormData(e.target).get("not").trim();
    St.guncelle((v) => { v.bildirimler = [...(v.bildirimler || []).filter((b) => b.id !== id), { id, tid: s.tid, t: new Date().toISOString(), not }].slice(-100); });
    m.remove(); toast("Teşekkürler, bildirimin iletildi.");
  });
}
const css = (id) => id.replace(/[^a-zA-Z0-9_-]/g, "_");

function cevapla(id, i, testte) {
  const s = soruBul(id); if (!s) return;
  const kutu = document.getElementById("s-" + css(id)); if (!kutu || kutu.dataset.bitti) return;
  kutu.dataset.bitti = "1";
  const dogru = i === s.d;
  kutu.querySelectorAll(".secenek").forEach((b) => { const n = +b.dataset.i; if (n === s.d) b.classList.add("dogru"); else if (n === i) b.classList.add("yanlis"); b.disabled = true; });
  const cz = kutu.querySelector(".cozum"); cz.hidden = false;
  cz.innerHTML = `<b style="color:${dogru ? "var(--ok)" : "var(--bad)"}">${dogru ? "Doğru!" : "Yanlış. Doğru cevap: " + "ABCDE"[s.d]}</b>${s.a ? "\n" + esc(s.a) : ""}`;
  St.guncelle((v) => {
    const p = v.ilerleme[s.tid] || { d: 0, y: 0 }; dogru ? p.d++ : p.y++; v.ilerleme[s.tid] = p;
    v.cozumler = (v.cozumler || 0) + 1;
    const y = v.yanlislar.find((x) => x.id === id);
    if (!dogru) { if (y) y.tekrar = 0; else v.yanlislar.push({ id, tid: s.tid, t: new Date().toISOString(), tekrar: 0 }); }
    else if (y) { y.tekrar++; if (y.tekrar >= 2) v.yanlislar = v.yanlislar.filter((x) => x.id !== id); }
  });
  if (testte && oturum) { dogru ? oturum.dogru++ : oturum.yanlis++; const ileri = document.getElementById("ileri"); if (ileri) ileri.hidden = false; }
}

// ---------- Sınava hazırlık ----------
function hazirlik(id) {
  if (!id) {
    return ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Sınava Hazırlık</h1></div></div>
      <a class="kart" href="#/yks" style="text-decoration:none;color:#fff;background:linear-gradient(135deg,#3B4BD8,#6A4CE0);display:flex;align-items:center;gap:12px"><div style="flex:1"><div style="font-weight:900;font-size:19px">YKS Kampı</div><div class="kucuk" style="opacity:.9">MEB denemeleri, tarama testleri, net takibi</div></div><span style="font-size:26px;font-weight:900">→</span></a>
      <p class="muted" style="margin:0">Ders seç, istediğin konuları işaretle, karışık test çöz. Her konunun videosu da burada.</p>
      <div class="balonlar">${icerik().dersler.map((x) => balon(x, "#/hazirlik/" + x.id)).join("")}</div>
      <a class="btn ikincil" href="#/yanlislar">${ik("defter", 18)} Yanlış Defterimi tekrar et</a></div>`, "#/hazirlik");
  }
  const d = dersBul(id); if (!d) return (location.hash = "#/hazirlik");
  ciz(`<div class="sayfa">${ust(d.ad + " · Hazırlık", "#/hazirlik")}
    <div class="satir arasi"><button class="btn cizgi kucuk" onclick="document.querySelectorAll('.kk').forEach(c=>c.checked=true)">Tümünü seç</button>
      <label class="satir kucuk" style="font-weight:800">Soru sayısı <select id="adet" style="min-height:40px;border-radius:12px;padding:0 8px;border:2px solid var(--line);background:var(--card)"><option>10</option><option selected>20</option><option>40</option></select></label></div>
    <div class="satir" style="gap:8px"><span class="kucuk" style="font-weight:800">Zorluk</span><select id="zorluk" style="flex:1;min-height:40px;border-radius:12px;padding:0 8px;border:2px solid var(--line);background:var(--card)"><option value="0">Hepsi</option><option value="1">Kolay</option><option value="2">Orta</option><option value="3">Zor</option></select></div>
    ${d.uniteler.map((u) => `<div class="sutun" style="gap:8px"><h3>${esc(u.ad)}</h3>${u.konular.map((k) => `<div class="satir" style="gap:8px"><label class="onay-kutu" style="flex:1"><input type="checkbox" class="kk" value="${k.id}"> ${esc(k.ad)} <span class="muted kucuk">(${sorular(k).length})</span></label><a class="ikon-btn" href="${ytLink(k, d)}" target="_blank" rel="noopener" aria-label="${esc(k.ad)} videosu" style="background:#E62117;color:#fff">${ik("oynat", 18)}</a></div>`).join("")}</div>`).join("")}
    <button class="btn tam" onclick="EP.testBaslat()">Testi başlat</button></div>`, "#/hazirlik");
}
function testBaslat(idler, baslik = "Karışık test") {
  if (!idler) {
    const tids = [...document.querySelectorAll(".kk:checked")].map((c) => c.value);
    if (!tids.length) return toast("En az bir konu seç.");
    const adet = +document.getElementById("adet").value;
    const zr = +(document.getElementById("zorluk")?.value || 0);
    idler = tids.flatMap((t) => sorular(konuBul(t).k).filter((s) => !zr || (s.z || 2) === zr).map((s) => s.id)).sort(() => Math.random() - 0.5).slice(0, adet);
  }
  if (!idler.length) return toast("Seçtiğin konularda soru yok.");
  oturum = { idler, i: 0, dogru: 0, yanlis: 0, baslik, geri: location.hash };
  testCiz();
}
function testCiz() {
  const o = oturum; if (!o) return;
  if (o.i >= o.idler.length) {
    const yuzde = Math.round((o.dogru / o.idler.length) * 100);
    return ciz(`<div class="sayfa">${ust("Sonuç", o.geri)}<div class="kart" style="text-align:center"><div style="font-size:48px;font-weight:900;color:${yuzde >= 70 ? "var(--ok)" : yuzde >= 40 ? "#B5651D" : "var(--bad)"}">%${yuzde}</div>
      <div style="font-weight:800">${o.dogru} doğru · ${o.yanlis} yanlış · ${o.idler.length - o.dogru - o.yanlis} boş</div><p class="muted">Yanlışların Yanlış Defteri'ne eklendi. 2 kez doğru yapınca defterden çıkar.</p></div>
      <a class="btn tam" href="${o.geri}">Yeni test</a><a class="btn ikincil tam" href="#/yanlislar">Yanlış Defteri</a></div>`, "#/hazirlik");
  }
  const s = soruBul(o.idler[o.i]);
  ciz(`<div class="sayfa">${ust(o.baslik, o.geri, `<span class="rozet">${o.i + 1}/${o.idler.length}</span>`)}
    <div class="ilerleme"><span style="width:${(o.i / o.idler.length) * 100}%;background:var(--primary)"></span></div>
    ${s ? soruKarti(s, o.i + 1, true) : `<div class="bos">Soru bulunamadı.</div>`}
    <div class="satir"><button class="btn cizgi" style="flex:1" onclick="EP.testIleri()">Boş geç</button><button class="btn" id="ileri" style="flex:1" hidden onclick="EP.testIleri()">Sonraki →</button></div></div>`, "#/hazirlik");
}

// ---------- Yanlış defteri ----------
function yanlislar() {
  const v = V();
  const gruplar = {};
  v.yanlislar.forEach((y) => { const r = konuBul(y.tid); if (!r) return; (gruplar[r.d.id] = gruplar[r.d.id] || { d: r.d, l: [] }).l.push(y); });
  ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Yanlış Defteri</h1></div></div>
    <p class="muted" style="margin:0">Yanlış yaptığın sorular burada birikir. Aynı soruyu 2 kez doğru yapınca defterden silinir.</p>
    ${v.yanlislar.length ? `<button class="btn tam" onclick="EP.yanlisTest()">Hepsini tekrar et (${v.yanlislar.length})</button>` +
      Object.values(gruplar).map((g) => `<div class="liste-oge"><span class="balon"><span class="top" style="background:${g.d.renk};width:48px;height:48px;font-size:13px">${g.d.kisa}</span></span><div style="flex:1"><b>${esc(g.d.ad)}</b><div class="muted kucuk">${g.l.length} soru · ${[...new Set(g.l.map((y) => konuBul(y.tid).k.ad))].slice(0, 3).map(esc).join(", ")}</div></div><button class="btn kucuk" onclick="EP.yanlisTest('${g.d.id}')">Çöz</button></div>`).join("")
      : `<div class="bos">Defter boş. Harika gidiyorsun!</div>`}</div>`, "#/yanlislar");
}

// ---------- Takvim ve plan ----------
function takvim() {
  const v = V();
  const liste = [...v.sinavlar.map((s) => ({ ...s, kendi: true })), ...window.RESMI_TARIHLER.filter((r) => r.sinif.includes(v.sinif)).map((r) => ({ ad: r.ad, tarih: r.t, tur: r.tur }))]
    .sort((a, b) => a.tarih.localeCompare(b.tarih));
  const gelecek = liste.filter((s) => gunFarki(s.tarih) >= 0), gecmis = liste.filter((s) => gunFarki(s.tarih) < 0 && s.kendi).slice(-5);
  const oge = (s) => { const t = new Date(s.tarih + "T00:00:00");
    return `<div class="liste-oge" style="${gunFarki(s.tarih) < 0 ? "opacity:.55" : ""}"><div class="tarih-kutu">${t.getDate()}<small>${AYLAR[t.getMonth()].toLocaleUpperCase("tr")}</small></div>
      <div style="flex:1;min-width:0"><b>${esc(s.ad)}</b><div class="muted kucuk">${s.kendi ? (s.ders ? esc(dersBul(s.ders)?.ad || "") + " · " : "") + "Kendi sınavım" : s.tur + " takvimi"}${gunFarki(s.tarih) >= 0 ? " · " + (gunFarki(s.tarih) === 0 ? "bugün" : gunFarki(s.tarih) + " gün kaldı") : ""}${s.not ? " · " + esc(s.not) : ""}</div></div>
      ${s.kendi ? `<button class="ikon-btn" aria-label="Sınavı sil" onclick="EP.sinavSil('${s.id}')">${ik("cop", 18)}</button>` : ""}</div>`; };
  const bugunNo = (new Date().getDay() + 6) % 7;
  ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Takvim</h1></div></div>
    <form class="form kart" id="sf"><h2>Sınav ekle</h2>
      <label>Ders<select name="ders"><option value="">Genel / deneme</option>${icerik().dersler.map((d) => `<option value="${d.id}">${esc(d.ad)}</option>`).join("")}</select></label>
      <label>Sınav adı<input name="ad" required placeholder="ör. Fizik 1. yazılı"></label>
      <label>Tarih<input name="tarih" type="date" required></label>
      <label>Not (isteğe bağlı)<input name="not" placeholder="ör. Optik ve elektrik konuları"></label>
      <button class="btn" type="submit">Ekle</button></form>
    <h2>Yaklaşanlar</h2>${gelecek.map(oge).join("") || `<div class="bos">Yaklaşan sınav yok.</div>`}
    ${gecmis.length ? `<h3 class="muted">Geçmiş sınavlarım</h3>${gecmis.map(oge).join("")}` : ""}
    <div class="satir arasi"><h2>Haftalık çalışma planı</h2><span class="muted kucuk">Güne dokun</span></div>
    <div class="plan">${GUNLER.map((g, i) => `<div class="gun-k ${i === bugunNo ? "bugun" : ""}" onclick="EP.planGun(${i})" role="button" tabindex="0"><div class="g">${g}</div>${(v.plan[i] || []).map((id) => { const d = dersBul(id); return d ? `<span class="cip" style="background:${d.renk}">${d.kisa}</span>` : ""; }).join("")}</div>`).join("")}</div>
  </div>`, "#/takvim");
  document.getElementById("sf").addEventListener("submit", (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    St.guncelle((v) => v.sinavlar.push({ id: "s" + Date.now(), ders: f.get("ders"), ad: f.get("ad").trim(), tarih: f.get("tarih"), not: f.get("not").trim() }));
    toast("Sınav eklendi, ana sayfada görünecek."); takvim();
  });
}
function planGun(i) {
  const secili = V().plan[i] || [];
  const m = modal(`<h2>${["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"][i]} planı</h2><p class="muted kucuk">Bu gün çalışacağın dersleri seç.</p>
    <div class="sutun">${icerik().dersler.map((d) => `<label class="onay-kutu"><input type="checkbox" value="${d.id}" ${secili.includes(d.id) ? "checked" : ""}> <span class="cip" style="background:${d.renk};font-size:11px">${d.kisa}</span> ${esc(d.ad)}</label>`).join("")}</div>
    <button class="btn tam" style="margin-top:14px" id="pk">Kaydet</button>`);
  m.querySelector("#pk").onclick = () => { const s = [...m.querySelectorAll("input:checked")].map((c) => c.value); St.guncelle((v) => (v.plan[i] = s)); m.remove(); takvim(); };
}

// ---------- Duyurular ----------
function duyuruSayfasi() {
  const l = duyurular();
  St.guncelle((v) => (v.gorulenDuyurular = [...new Set([...v.gorulenDuyurular, ...l.map((x) => x.id)])]));
  ciz(`<div class="sayfa">${ust("MEB duyuruları")}
    ${l.map((x) => `<div class="kart sutun" style="gap:6px"><span class="muted kucuk" style="font-weight:800">${tarihYaz(x.t)}</span><h3>${esc(x.baslik)}</h3><div style="line-height:1.5">${esc(x.metin)}</div>${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener" style="font-weight:800">Kaynağa git →</a>` : ""}</div>`).join("") || `<div class="bos">Duyuru yok.</div>`}
  </div>`, "#/");
}

// ---------- Profil ----------
function profil() {
  const v = V(), a = v.arka || {};
  const temalar = [["varsayilan", "Açık", "#F3F5FB", "#1E2233"], ["koyu", "Koyu", "#141726", "#F1F2F8"], ["nane", "Nane", "#E9F6F0", "#1E2233"], ["lavanta", "Lavanta", "#F1ECFA", "#1E2233"], ["gunbatimi", "Gün batımı", "#FFF3EA", "#1E2233"], ["foto", "Fotoğrafım", "#DDD", "#1E2233"]];
  ciz(`<div class="sayfa">${ust("Profil")}
    <div class="kart satir" style="gap:14px">${avatar("width:72px;height:72px;border-radius:36px;font-size:28px")}<div style="flex:1"><h2>${esc(v.kullaniciAdi)}</h2><div class="muted kucuk">${v.sinif}. sınıf · Sayısal</div></div></div>
    <label class="btn ikincil">Profil fotoğrafı seç<input type="file" accept="image/*" hidden onchange="EP.foto(this,'profil')"></label>
    ${v.foto ? `<button class="btn cizgi" onclick="EP.fotoSil()">Fotoğrafı kaldır</button>` : ""}
    <h2>Arka plan</h2>
    <div class="tema-sec">${temalar.map(([k, ad, bg, ink]) => `<button class="${(a.tema || "varsayilan") === k ? "aktif" : ""}" style="background:${k === "foto" && a.foto ? `url(${a.foto}) center/cover` : bg};color:${ink}" onclick="EP.tema('${k}')">${ad}</button>`).join("")}</div>
    <label class="btn ikincil">Arka plan fotoğrafı yükle<input type="file" accept="image/*" hidden onchange="EP.foto(this,'arka')"></label>
    ${St.DEMO ? `<div class="uyari">Demo modu: veriler sadece bu telefonda. Bulut için KURULUM.md.</div>` : ""}
    <button class="btn cizgi" onclick="EP.cikis()">Çıkış yap</button></div>`, "#/");
}

// ---------- Veli ekranı ----------
async function veli() {
  if (!veliAcik) {
    ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Veli ekranı</h1></div></div>
      <form class="form kart pin" id="pf"><label>Veli PIN'i<input name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" required></label><button class="btn" type="submit">Aç</button></form></div>`, "#/veli");
    document.getElementById("pf").addEventListener("submit", async (e) => {
      e.preventDefault(); const p = new FormData(e.target).get("pin");
      if ((await sha(p)) === V().veliPin) { veliAcik = true; veli(); } else toast("PIN yanlış.");
    });
    return;
  }
  const v = await St.tazele();
  const g = v.girisler.map((x) => new Date(x));
  const hafta = g.filter((x) => Date.now() - x < 7 * 864e5).length;
  const gunluk = Array.from({ length: 14 }, (_, i) => { const t = bugun(); t.setDate(t.getDate() - 13 + i); const n = g.filter((x) => x >= t && x < new Date(+t + 864e5)).length; return { t, n }; });
  const enCok = Math.max(1, ...gunluk.map((x) => x.n));
  const top = Object.values(v.ilerleme).reduce((a, p) => ({ d: a.d + p.d, y: a.y + p.y }), { d: 0, y: 0 });
  const basari = top.d + top.y ? Math.round((top.d / (top.d + top.y)) * 100) : 0;
  const son = g[g.length - 1];
  const veliCihaz = localStorage.getItem("ep_veli_cihazi") === "1";
  ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Veli ekranı</h1><div class="muted kucuk">${esc(v.kullaniciAdi)} · ${v.sinif}. sınıf</div></div><button class="btn cizgi kucuk" onclick="EP.veliKapat()">Kilitle</button></div>
    <div class="istat">
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Toplam giriş</div><div class="sayi">${g.length}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Son 7 gün</div><div class="sayi">${hafta}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Çözülen soru</div><div class="sayi">${top.d + top.y}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Başarı</div><div class="sayi">%${basari}</div></div>
    </div>
    <div class="kart sutun"><div class="satir arasi"><h3>Son 14 gün girişleri</h3><span class="muted kucuk">Son: ${son ? son.toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—"}</span></div>
      <div class="cubuklar">${gunluk.map((x) => `<div><span style="font-weight:900;color:var(--ink)">${x.n || ""}</span><span class="c" style="height:${(x.n / enCok) * 80}px;${x.n ? "" : "background:var(--line)"}"></span>${x.t.getDate()}</div>`).join("")}</div></div>
    <div class="kart sutun"><h3>Derslere göre</h3>${icerik().dersler.map((d) => { const p = tumKonular(d).reduce((a, k) => { const q = konuIlerleme(k.id); return { d: a.d + q.d, y: a.y + q.y }; }, { d: 0, y: 0 });
      return `<div class="sutun" style="gap:4px"><div class="satir arasi kucuk"><b>${esc(d.ad)}</b><span class="muted">${p.d} D · ${p.y} Y · konu %${dersYuzde(d)}</span></div><div class="ilerleme"><span style="width:${dersYuzde(d)}%"></span></div></div>`; }).join("")}</div>
    ${yksOzetKart(v)}
    <div class="kart sutun"><h3>Oyunlar</h3><div class="kucuk">Seviye <b>${seviye(v.xp)}</b> (${v.xp || 0} XP) · Son 7 günde <b>${(v.oyunlar || []).filter((o) => Date.now() - new Date(o.t) < 7 * 864e5).length}</b> oyun · Toplam <b>${(v.oyunlar || []).length}</b> oyun · Öğrenilen kart <b>${Object.values(v.kartlar || {}).filter((d) => d.k >= 3).length}</b></div></div>
    <div class="kart sutun"><h3>Diğer</h3><div class="kucuk">Yanlış Defteri'nde <b>${v.yanlislar.length}</b> soru · Eklenen sınav <b>${v.sinavlar.length}</b> · Eklenen soru <b>${v.kendiSorular.length}</b></div></div>
    <div class="kart sutun"><h3>Sınıf</h3><p class="muted kucuk" style="margin:0">Sınıf değişince dersler, konular, sorular ve takvim yeni sınıfa göre gelir. Eski ilerleme silinmez.</p>
      <div class="sekmeler"><button class="${v.sinif === 11 ? "aktif" : ""}" onclick="EP.sinif(11)">11. sınıf</button><button class="${v.sinif === 12 ? "aktif" : ""}" onclick="EP.sinif(12)">12. sınıf</button></div></div>
    <div class="kart sutun"><h3>Bu cihaz</h3><label class="onay-kutu" style="padding:0"><input type="checkbox" ${veliCihaz ? "checked" : ""} onchange="EP.veliCihaz(this.checked)"> Bu telefon veli telefonu (girişleri sayma)</label></div>
    <form class="form kart pin" id="yp"><h3>PIN değiştir</h3><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="Yeni PIN"><button class="btn ikincil" type="submit">Kaydet</button></form>
  </div>`, "#/veli");
  document.getElementById("yp").addEventListener("submit", async (e) => { e.preventDefault(); const h = await sha(new FormData(e.target).get("pin")); St.guncelle((v) => (v.veliPin = h)); toast("PIN değişti."); e.target.reset(); });
}

// ---------- Formlar ----------
function soruForm(tid, id) {
  const s = id ? soruBul(id) : { s: "", c: ["", "", "", "", ""], d: 0, a: "" };
  const m = modal(`<h2>${id ? "Soruyu düzenle" : "Soru ekle"}</h2><p class="muted kucuk">${esc(konuBul(tid).k.ad)} konusuna eklenir. Kitaptan, okuldan ya da kendi yazdığın soruyu girebilirsin.</p>
    <form class="form" id="qf"><label>Soru<textarea name="s" required>${esc(s.s)}</textarea></label>
      ${"ABCDE".split("").map((h, i) => `<label>${h} şıkkı<input name="c${i}" ${i < 2 ? "required" : ""} value="${esc(s.c[i] || "")}"></label>`).join("")}
      <label>Doğru cevap<select name="d">${"ABCDE".split("").map((h, i) => `<option value="${i}" ${s.d === i ? "selected" : ""}>${h}</option>`).join("")}</select></label>
      <label>Çözüm / açıklama (isteğe bağlı)<textarea name="a">${esc(s.a || "")}</textarea></label>
      <label>Şekil fotoğrafı (isteğe bağlı)<input type="file" name="foto" accept="image/*"></label>
      <button class="btn" type="submit">Kaydet</button></form>`);
  m.querySelector("#qf").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    const c = [0, 1, 2, 3, 4].map((i) => f.get("c" + i).trim()).filter(Boolean);
    const d = +f.get("d"); if (d >= c.length) return toast("Doğru cevap boş bir şık olamaz.");
    const dosya = f.get("foto"); const foto = dosya && dosya.size ? await St.resimKucult(dosya, 700, 0.7) : s.foto || "";
    const yeni = { id: id || "k" + Date.now(), tid, s: f.get("s").trim(), c, d, a: f.get("a").trim(), foto };
    St.guncelle((v) => { const i = v.kendiSorular.findIndex((x) => x.id === yeni.id); i >= 0 ? (v.kendiSorular[i] = yeni) : v.kendiSorular.push(yeni); });
    m.remove(); toast("Soru kaydedildi."); konuSayfasi(tid, "soru");
  });
}
function notEkle(tid) {
  const m = modal(`<h2>Bilgi / not ekle</h2><form class="form" id="nf"><label>Not<textarea name="m" required placeholder="ör. Öğretmenin verdiği ipucu, formül, özet…"></textarea></label><button class="btn" type="submit">Kaydet</button></form>`);
  m.querySelector("#nf").addEventListener("submit", (e) => { e.preventDefault(); const t = new FormData(e.target).get("m").trim();
    St.guncelle((v) => v.kendiBilgiler.push({ id: "n" + Date.now(), tid, metin: t })); m.remove(); konuSayfasi(tid, "bilgi"); });
}

// ---------- Oyunlar (çevir kartı, doğru/yanlış, eşleştirme) ----------
let oyun = null, oyunZaman = null;
const ARALIK = [0, 0, 1, 3, 7, 16]; // Leitner kutusu → kaç gün sonra tekrar
const XP_SEVIYE = 100;
const seviye = (xp) => Math.floor((xp || 0) / XP_SEVIYE) + 1;
const OYUN_TUR = {
  kart: { ad: "Çevir Kartı", renk: "#3B4BD8", harf: "K", acik: "Soruyu oku, kartı çevir, cevabı gör. Bildiklerin daha seyrek, bilmediklerin daha sık gelir." },
  dy: { ad: "Doğru mu, Yanlış mı?", renk: "#E2465A", harf: "D/Y", acik: "Sorunun yanında bir cevap çıkar; 5 saniyede doğru mu yanlış mı karar ver. Seri yaptıkça puan katlanır." },
  es: { ad: "Eşleştirme", renk: "#1E8A5C", harf: "E", acik: "Soldaki soruları sağdaki cevaplarla eşleştir. Ne kadar hızlı, o kadar çok XP." }
};
const ROZETLER = [
  ["İlk oyun", (v) => (v.oyunlar || []).length >= 1],
  ["100 XP", (v) => (v.xp || 0) >= 100],
  ["500 XP", (v) => (v.xp || 0) >= 500],
  ["1000 XP", (v) => (v.xp || 0) >= 1000],
  ["50 kart öğrendi", (v) => Object.values(v.kartlar || {}).filter((d) => d.k >= 3).length >= 50],
  ["10'lu seri", (v) => (v.enIyiSeri || 0) >= 10],
  ["Şimşek (eşleştirme < 30 sn)", (v) => Object.entries(v.rekorlar || {}).some(([k, s]) => k.startsWith("es:") && s < 30)]
];
function karistir(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function kapsamKonular(kp) { if (kp.startsWith("k:")) { const r = konuBul(kp.slice(2)); return r ? [r.k] : []; } const d = dersBul(kp); return d ? tumKonular(d) : []; }
function kapsamAd(kp) { return kp.startsWith("k:") ? konuBul(kp.slice(2))?.k.ad || "" : dersBul(kp)?.ad || ""; }
function formulParcalari(k) {
  const l = [];
  (k.formul || []).forEach((f, i) => f.split(/\s{3,}/).forEach((p, j) => { const m = p.indexOf(" = "); if (m > 0) l.push({ id: `f:${k.id}:${i}:${j}`, sol: p.slice(0, m).trim(), sag: p.slice(m + 3).trim(), tam: p.trim() }); }));
  return l;
}
function kartListesi(kp) {
  const l = [];
  kapsamKonular(kp).forEach((k) => {
    sorular(k).forEach((s) => l.push({ id: "q:" + s.id, on: s.s, arka: s.c[s.d], ac: s.a || "", sekil: s.sekil, foto: s.foto, konu: k.ad }));
    formulParcalari(k).forEach((f) => l.push({ id: f.id, on: f.sol + " = ?", arka: f.tam, ac: "", konu: k.ad }));
  });
  return l;
}
const kartDurum = (id) => (V().kartlar || {})[id] || { k: 0, t: 0 };
const vadesiGelen = (kp) => kartListesi(kp).filter((c) => kartDurum(c.id).t <= Date.now()).length;
function oyunBitir(tur, kp, xp, puan) {
  St.guncelle((v) => { v.xp = (v.xp || 0) + xp; v.oyunlar = [...(v.oyunlar || []), { t: new Date().toISOString(), tur, kp, puan, xp }].slice(-300); });
}
function sonucCiz(baslik, alt, xp, ekstra = "") {
  const v = V(), sv = seviye(v.xp), ilerle = ((v.xp || 0) % XP_SEVIYE);
  ciz(`<div class="sayfa">${ust("Sonuç", "#/oyunlar")}
    <div class="kart" style="text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center">
      <div style="font-size:26px;font-weight:900">${esc(baslik)}</div><div style="font-weight:800">${alt}</div>${ekstra}
      <div class="rozet" style="background:var(--accent);color:#3D2600;height:34px;font-size:15px">+${xp} XP</div>
      <div class="muted kucuk" style="font-weight:800">Seviye ${sv} · ${ilerle}/${XP_SEVIYE} XP</div>
      <div class="ilerleme" style="width:100%"><span style="width:${ilerle}%;background:var(--accent)"></span></div>
    </div>
    <button class="btn tam" onclick="EP.oyunBasla('${oyun.tur}','${oyun.kp}')">Tekrar oyna</button>
    <a class="btn ikincil tam" href="#/oyunlar">Oyunlara dön</a></div>`, "#/oyunlar");
}

// Oyunlar ana sayfası
function oyunlarSayfasi(tur) {
  const v = V(), xp = v.xp || 0, ilerle = xp % XP_SEVIYE;
  const hafta = (v.oyunlar || []).filter((o) => Date.now() - new Date(o.t) < 7 * 864e5).length;
  if (tur && OYUN_TUR[tur]) {
    const o = OYUN_TUR[tur];
    return ciz(`<div class="sayfa">${ust(o.ad, "#/oyunlar")}<p class="muted" style="margin:0">${o.acik}</p><h2>Ders seç</h2>
      <div class="balonlar">${icerik().dersler.map((d) => { const n = tur === "kart" ? vadesiGelen(d.id) : 0; const r = (v.rekorlar || {})[tur + ":" + d.id];
        return `<button class="balon" onclick="EP.oyunBasla('${tur}','${d.id}')"><span class="top" style="background:${d.renk}">${d.kisa}</span><span class="ad">${esc(d.ad)}${tur === "kart" && n ? `<br><span class="muted">${n} kart</span>` : ""}${r !== undefined ? `<br><span class="muted">Rekor: ${tur === "es" ? r + " sn" : r}</span>` : ""}</span></button>`; }).join("")}</div></div>`, "#/oyunlar");
  }
  ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Oyunlar</h1></div><span class="rozet">Seviye ${seviye(xp)}</span></div>
    <div class="kart sutun" style="gap:6px"><div class="satir arasi"><b>${xp} XP</b><span class="muted kucuk" style="font-weight:800">Sonraki seviyeye ${XP_SEVIYE - ilerle} XP</span></div>
      <div class="ilerleme"><span style="width:${ilerle}%;background:var(--accent)"></span></div><div class="muted kucuk">Bu hafta ${hafta} oyun oynadın.</div></div>
    ${Object.entries(OYUN_TUR).map(([k, o]) => `<a class="oyun-sec" href="#/oyunlar/${k}"><span class="ik" style="background:${o.renk}">${o.harf}</span><span><b style="font-size:17px">${o.ad}</b><br><span class="muted kucuk">${o.acik}</span></span></a>`).join("")}
    <h2>Rozetler</h2><div class="rozetler">${ROZETLER.map(([ad, f]) => `<span class="rozet-k ${f(v) ? "acik" : ""}">${f(v) ? "★" : "☆"} ${esc(ad)}</span>`).join("")}</div>
  </div>`, "#/oyunlar");
}

// 1) Çevir kartı – Leitner kutuları
function kartBaslat(kp) {
  const hepsi = kartListesi(kp);
  if (!hepsi.length) return toast("Bu konuda kart yok.");
  const vadeli = karistir(hepsi).map((c) => ({ c, d: kartDurum(c.id) })).filter((x) => x.d.t <= Date.now()).sort((a, b) => a.d.k - b.d.k).map((x) => x.c);
  oyun = { tur: "kart", kp, liste: (vadeli.length ? vadeli : karistir(hepsi)).slice(0, 20), i: 0, bildi: 0, tekrar: 0, cevrik: false, serbest: !vadeli.length };
  kartCiz();
}
function kartCiz() {
  const o = oyun;
  if (o.i >= o.liste.length) { const xp = o.bildi * 2 + o.tekrar; oyunBitir("kart", o.kp, xp, o.bildi); return sonucCiz("Kartlar bitti!", `${o.bildi} biliyorum · ${o.tekrar} tekrar`, xp); }
  const c = o.liste[o.i], d = kartDurum(c.id);
  ciz(`<div class="sayfa">${ust(kapsamAd(o.kp), "#/oyunlar", `<span class="rozet">${o.i + 1}/${o.liste.length}</span>`)}
    ${o.serbest && o.i === 0 ? `<div class="uyari">Bugünlük tekrar edilecek kart kalmadı; karışık kartlarla devam ediyorsun.</div>` : ""}
    <div class="kart-sahne" id="sahne"><div class="oyun-kart ${o.cevrik ? "cevrik" : ""}" id="ok" role="button" tabindex="0" aria-label="Kartı çevir">
      <div class="yuz on"><span class="etiket" style="align-self:flex-start">${esc(c.konu)} · kutu ${d.k}/5</span><div class="kart-metin">${esc(c.on)}</div>
        ${c.foto ? `<div class="sekil"><img src="${c.foto}" alt="Soru görseli" style="max-width:100%"></div>` : c.sekil ? `<div class="sekil">${sekilCiz(c.sekil)}</div>` : ""}
        <span class="muted kucuk" style="text-align:center">Çevirmek için dokun</span></div>
      <div class="yuz arka"><span class="kucuk" style="opacity:.8;font-weight:800">CEVAP</span><div class="kart-cevap">${esc(c.arka)}</div>${c.ac ? `<div class="kucuk" style="opacity:.9;white-space:pre-line;line-height:1.5">${esc(c.ac)}</div>` : ""}</div>
    </div></div>
    <p class="muted kucuk" style="text-align:center;margin:0">Sağa kaydır: Biliyorum · Sola kaydır: Tekrar</p>
    <div class="satir"><button class="btn cizgi" style="flex:1" onclick="EP.kartKarar(false)">Tekrar</button><button class="btn" style="flex:1;background:var(--ok);color:#fff" onclick="EP.kartKarar(true)">Biliyorum</button></div>
  </div>`, "#/oyunlar");
  kaydirmaBagla(document.getElementById("ok"), document.getElementById("sahne"));
}
function kaydirmaBagla(el, sahne) {
  let x0 = null, dx = 0, oynadi = false;
  el.addEventListener("pointerdown", (e) => { x0 = e.clientX; dx = 0; oynadi = false; sahne.style.transition = "none"; });
  el.addEventListener("pointermove", (e) => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { oynadi = true; sahne.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`; } });
  const bitir = () => {
    if (x0 === null) return; x0 = null; sahne.style.transition = "transform .2s";
    if (Math.abs(dx) > 90) return EP.kartKarar(dx > 0);
    sahne.style.transform = "";
    if (!oynadi) { oyun.cevrik = !oyun.cevrik; el.classList.toggle("cevrik", oyun.cevrik); }
  };
  el.addEventListener("pointerup", bitir);
  el.addEventListener("pointerleave", () => { if (x0 !== null && oynadi) bitir(); });
  el.addEventListener("pointercancel", () => { x0 = null; sahne.style.transform = ""; });
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); oyun.cevrik = !oyun.cevrik; el.classList.toggle("cevrik", oyun.cevrik); } });
}
function kartKarar(bildi) {
  const o = oyun; if (!o || o.tur !== "kart" || o.i >= o.liste.length) return;
  const c = o.liste[o.i];
  St.guncelle((v) => { v.kartlar = v.kartlar || {}; const d = v.kartlar[c.id] || { k: 0, t: 0 }; d.k = bildi ? Math.min(5, d.k + 1) : 1; d.t = Date.now() + ARALIK[d.k] * 864e5; v.kartlar[c.id] = d; });
  bildi ? o.bildi++ : o.tekrar++; o.i++; o.cevrik = false; kartCiz();
}

// 2) Doğru mu, yanlış mı? – 5 saniyelik, seri çarpanlı
function dyBaslat(kp) {
  const qs = kapsamKonular(kp).flatMap((k) => sorular(k).map((s) => ({ ...s, konu: k.ad }))).filter((s) => s.c.length >= 2);
  if (qs.length < 3) return toast("Bu konuda yeterli soru yok; dersin tamamıyla oyna.");
  const liste = karistir(qs).slice(0, 10).map((s) => { const dogru = Math.random() < 0.5; const yl = s.c.map((_, i) => i).filter((i) => i !== s.d); return { s, cevap: s.c[dogru ? s.d : yl[Math.floor(Math.random() * yl.length)]], dogru }; });
  oyun = { tur: "dy", kp, liste, i: 0, puan: 0, seri: 0, enSeri: 0, dogruSay: 0, kilit: false };
  dyCiz();
}
function dyCiz() {
  clearInterval(oyunZaman); const o = oyun;
  if (o.i >= o.liste.length) {
    const xp = Math.max(2, Math.round(o.puan / 5)), key = "dy:" + o.kp, eski = (V().rekorlar || {})[key] || 0, yeni = o.puan > eski;
    St.guncelle((v) => { v.rekorlar = v.rekorlar || {}; if (yeni) v.rekorlar[key] = o.puan; v.enIyiSeri = Math.max(v.enIyiSeri || 0, o.enSeri); });
    oyunBitir("dy", o.kp, xp, o.puan);
    return sonucCiz(`${o.puan} puan`, `${o.dogruSay}/${o.liste.length} doğru · en uzun seri ${o.enSeri}`, xp, yeni ? `<div style="color:var(--ok);font-weight:900">Yeni rekor!</div>` : `<div class="muted kucuk">Rekor: ${eski}</div>`);
  }
  const x = o.liste[o.i], carpan = 1 + Math.floor(o.seri / 3);
  o.kilit = false;
  ciz(`<div class="sayfa">${ust(kapsamAd(o.kp), "#/oyunlar", `<span class="rozet">${o.i + 1}/${o.liste.length}</span>`)}
    <div class="satir arasi"><span style="font-weight:900;font-size:20px">${o.puan} puan</span><span class="rozet" style="background:${o.seri >= 3 ? "var(--accent)" : "var(--soft)"};color:${o.seri >= 3 ? "#3D2600" : "var(--ink)"}">Seri ${o.seri} · ×${carpan}</span></div>
    <div class="sure"><span id="sb"></span></div>
    <div class="soru" id="dyk"><span class="etiket" style="align-self:flex-start">${esc(x.s.konu)}</span><div class="metin">${esc(x.s.s)}</div>
      ${x.s.foto ? `<div class="sekil"><img src="${x.s.foto}" alt="Soru görseli" style="max-width:100%"></div>` : x.s.sekil ? `<div class="sekil">${sekilCiz(x.s.sekil)}</div>` : ""}
      <div class="dy-cevap">Cevap: <b>${esc(x.cevap)}</b></div><div id="dyg" class="dy-geri" hidden></div></div>
    <div class="satir"><button class="btn dy-btn yanlis" onclick="EP.dy(false)">✗ Yanlış</button><button class="btn dy-btn dogru" onclick="EP.dy(true)">✓ Doğru</button></div>
  </div>`, "#/oyunlar");
  const t0 = Date.now(), sb = document.getElementById("sb");
  oyunZaman = setInterval(() => { const g = (Date.now() - t0) / 5000; if (sb) sb.style.width = Math.max(0, 100 - g * 100) + "%"; if (g >= 1) { clearInterval(oyunZaman); dyCevap(null); } }, 50);
}
function dyCevap(c) {
  const o = oyun; if (!o || o.tur !== "dy" || o.kilit) return; o.kilit = true; clearInterval(oyunZaman);
  const x = o.liste[o.i], ok = c === x.dogru;
  if (ok) { o.seri++; o.enSeri = Math.max(o.enSeri, o.seri); o.dogruSay++; o.puan += 10 * (1 + Math.floor((o.seri - 1) / 3)); } else o.seri = 0;
  const g = document.getElementById("dyg");
  if (g) { g.hidden = false; g.style.background = ok ? "color-mix(in srgb,var(--ok) 15%,transparent)" : "color-mix(in srgb,var(--bad) 15%,transparent)"; g.style.color = ok ? "var(--ok)" : "var(--bad)";
    g.textContent = (c === null ? "Süre doldu! " : ok ? "Doğru! " : "Olmadı. ") + (x.dogru ? "Bu cevap doğruydu." : "Doğru cevap: " + x.s.c[x.s.d]); }
  document.querySelectorAll(".dy-btn").forEach((b) => (b.disabled = true));
  setTimeout(() => { o.i++; dyCiz(); }, ok ? 700 : 1800);
}

// 3) Eşleştirme – 4 çift, süreli
function esCiftleri(kp) {
  const l = [];
  kapsamKonular(kp).forEach((k) => {
    sorular(k).forEach((s) => { if (!s.sekil && !s.foto && s.s.length <= 110 && s.c[s.d].length <= 40) l.push({ id: s.id, sol: s.s, sag: s.c[s.d] }); });
    formulParcalari(k).forEach((f) => { if (f.sol.length <= 30 && f.sag.length <= 30) l.push({ id: f.id, sol: f.sol + " = ?", sag: f.sag }); });
  });
  return l;
}
function esBaslat(kp) {
  let l = esCiftleri(kp);
  if (l.length < 4 && kp.startsWith("k:")) { const r = konuBul(kp.slice(2)); if (r) l = l.concat(esCiftleri(r.d.id).filter((x) => !l.some((y) => y.id === x.id))); }
  const sec = [], gor = new Set();
  for (const x of karistir(l)) { if (gor.has(x.sag)) continue; gor.add(x.sag); sec.push(x); if (sec.length === 4) break; }
  if (sec.length < 4) return toast("Eşleştirme için yeterli kart yok.");
  oyun = { tur: "es", kp, ciftler: sec, sag: karistir(sec), secili: null, bitti: [], hata: 0, t0: Date.now() };
  esCiz();
  clearInterval(oyunZaman);
  oyunZaman = setInterval(() => { const e = document.getElementById("es-sure"); if (e && oyun?.tur === "es") e.textContent = Math.floor((Date.now() - oyun.t0) / 1000); }, 500);
}
function esCiz() {
  const o = oyun, id = (s) => s.replace(/'/g, "\\'");
  ciz(`<div class="sayfa">${ust(kapsamAd(o.kp), "#/oyunlar", `<span class="rozet">${o.bitti.length}/4</span>`)}
    <p class="muted kucuk" style="margin:0">Soldan bir soru, sağdan cevabını seç.</p>
    <div class="es-izgara"><div class="sutun" style="gap:10px">${o.ciftler.map((c) => `<button class="es-kart ${o.bitti.includes(c.id) ? "tamam" : ""} ${o.secili === c.id ? "secili" : ""}" ${o.bitti.includes(c.id) ? "disabled" : ""} onclick="EP.esSol('${id(c.id)}')">${esc(c.sol)}</button>`).join("")}</div>
      <div class="sutun" style="gap:10px">${o.sag.map((c) => `<button class="es-kart sag ${o.bitti.includes(c.id) ? "tamam" : ""}" data-id="${esc(c.id)}" ${o.bitti.includes(c.id) ? "disabled" : ""} onclick="EP.esSag('${id(c.id)}',this)">${esc(c.sag)}</button>`).join("")}</div></div>
    <div class="satir arasi"><span class="kucuk" style="font-weight:800">Süre <b id="es-sure">${Math.floor((Date.now() - o.t0) / 1000)}</b> sn</span><span class="kucuk" style="font-weight:800">Hata <b>${o.hata}</b></span></div>
  </div>`, "#/oyunlar");
}
function esSag(id, btn) {
  const o = oyun; if (!o || o.tur !== "es") return;
  if (!o.secili) return toast("Önce soldan bir soru seç.");
  if (id !== o.secili) { o.hata++; btn.classList.remove("hata"); void btn.offsetWidth; btn.classList.add("hata"); const h = document.querySelector(".satir.arasi b:last-child"); if (h) h.textContent = o.hata; return; }
  o.bitti.push(id); o.secili = null;
  if (o.bitti.length < 4) return esCiz();
  clearInterval(oyunZaman);
  const sure = Math.max(1, Math.round((Date.now() - o.t0) / 1000)), xp = Math.max(5, 25 - o.hata * 3 - Math.floor(sure / 10)), key = "es:" + o.kp, eski = (V().rekorlar || {})[key], yeni = eski === undefined || sure < eski;
  St.guncelle((v) => { v.rekorlar = v.rekorlar || {}; if (yeni) v.rekorlar[key] = sure; });
  oyunBitir("es", o.kp, xp, sure);
  sonucCiz(`${sure} saniye`, `4 eşleşme · ${o.hata} hata`, xp, yeni ? `<div style="color:var(--ok);font-weight:900">Yeni rekor!</div>` : `<div class="muted kucuk">Rekor: ${eski} sn</div>`);
}
function oyunBasla(tur, kp) { clearInterval(oyunZaman); ({ kart: kartBaslat, dy: dyBaslat, es: esBaslat })[tur]?.(kp); }

// ---------- Admin ekranı (sadece erbey) ----------
const SIFIRLAMA_AD = { ilerleme: "Konu ilerlemesi ve çözülen sorular", yanlis: "Yanlış Defteri", oyun: "Oyunlar, XP, kartlar ve rekorlar", giris: "Giriş geçmişi", yks: "YKS deneme sonuçları ve kitap ilerlemesi", hepsi: "Profilin tamamı (kullanıcı adı ve PIN hariç)" };
function kisaOzet(k) {
  const top = Object.values(k.ilerleme || {}).reduce((a, p) => ({ d: a.d + p.d, y: a.y + p.y }), { d: 0, y: 0 });
  const son = k.girisler.length ? new Date(k.girisler[k.girisler.length - 1]) : null;
  return { top, son, basari: top.d + top.y ? Math.round((top.d / (top.d + top.y)) * 100) : 0, hafta: k.girisler.filter((x) => Date.now() - new Date(x) < 7 * 864e5).length };
}
async function adminSayfasi(kuid) {
  if (!St.adminMi()) { location.hash = "#/"; return; }
  ciz(`<div class="sayfa">${ust("Admin", "#/")}<div class="bos">Profiller yükleniyor…</div></div>`, "#/admin");
  let liste;
  try { liste = await St.tumKullanicilar(); }
  catch (e) { return ciz(`<div class="sayfa">${ust("Admin", "#/")}<div class="uyari">Profiller okunamadı: ${esc(e.message)}</div></div>`, "#/admin"); }
  const ogrenciler = liste.filter((k) => k.uid !== St.ADMIN_UID);
  if (kuid) { const k = liste.find((x) => x.uid === kuid); if (k) return adminDetay(k, ogrenciler); }
  const bekleyenler = ogrenciler.filter((k) => k.onay === "bekliyor"), redler = ogrenciler.filter((k) => k.onay === "red");
  const onayli = ogrenciler.filter((k) => !k.onay || k.onay === "onayli");
  const onayKart = (k, red) => `<div class="liste-oge" style="flex-wrap:wrap"><div style="flex:1;min-width:140px"><b>${esc(k.kullaniciAdi || "(adsız)")}</b><div class="muted kucuk">${red ? "Reddedildi" : "Kayıt: " + new Date(k.olusturma).toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</div></div>
    ${red ? "" : `<button class="btn kucuk tehlike" onclick="EP.adminOnay('${k.uid}','red')">Reddet</button>`}<button class="btn kucuk" style="background:var(--ok);color:#fff" onclick="EP.adminOnay('${k.uid}','onayli')">Onayla</button></div>`;
  ciz(`<div class="sayfa"><div class="ust">${avatar()}<div class="baslik"><h1>Admin</h1><div class="muted kucuk">${onayli.length} onaylı profil</div></div></div>
    ${(() => { const b = ogrenciler.flatMap((k) => (k.bildirimler || []).map((x) => ({ ...x, kuid: k.uid, ad: k.kullaniciAdi }))).sort((x, y) => y.t.localeCompare(x.t));
      return b.length ? `<h2>Hata bildirimleri (${b.length})</h2>${b.map((x) => { const s = soruBul(x.id); const r = konuBul(x.tid);
        return `<div class="kart sutun" style="gap:6px"><span class="muted kucuk" style="font-weight:800">${esc(x.ad)} · ${esc(r?.d.ad || "")} › ${esc(r?.k.ad || "")} · ${new Date(x.t).toLocaleDateString("tr-TR")}</span>
          <div class="kucuk">${esc(s ? s.s : "(soru bulunamadı)")}</div>${s ? `<div class="kucuk">Kayıtlı cevap: <b>${"ABCDE"[s.d]}) ${esc(s.c[s.d])}</b></div>` : ""}${x.not ? `<div class="uyari">${esc(x.not)}</div>` : ""}
          <div class="satir" style="gap:8px"><a class="btn kucuk ikincil" href="#/konu/${x.tid}">Konuya git</a><button class="btn kucuk" onclick="EP.bildirimKapat('${x.kuid}','${x.id.replace(/'/g, "\\'")}')">Çözüldü</button></div></div>`; }).join("")}` : ""; })()}
    ${yksAdminKart()}
    ${bekleyenler.length ? `<h2>Onay bekleyenler (${bekleyenler.length})</h2>${bekleyenler.map((k) => onayKart(k)).join("")}` : ""}
    <h2>Profiller</h2>
    ${onayli.map((k) => { const o = kisaOzet(k);
      return `<a class="liste-oge" href="#/admin/${k.uid}"><span class="avatar" style="width:48px;height:48px;${k.foto ? `background-image:url(${k.foto})` : ""}">${k.foto ? "" : esc((k.kullaniciAdi || "?").slice(0, 1).toLocaleUpperCase("tr"))}</span>
        <div style="flex:1;min-width:0"><b>${esc(k.kullaniciAdi || "(adsız)")}</b><div class="muted kucuk">${k.sinif}. sınıf · ${k.girisler.length} giriş · son: ${o.son ? o.son.toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—"}</div>
        <div class="muted kucuk">${o.top.d + o.top.y} soru · %${o.basari} başarı · Sv. ${seviye(k.xp)} (${k.xp || 0} XP)</div></div></a>`; }).join("") || `<div class="bos">Henüz öğrenci profili yok.</div>`}
  </div>`, "#/admin");
  const ks = JSON.parse(localStorage.getItem("ep_yks_kontrol") || "null");
  if (!ks || ks.t !== new Date().toISOString().slice(0, 10)) yksLinkKontrol(true);
}
function adminDetay(k, ogrenciler) {
  const o = kisaOzet(k), digerleri = ogrenciler.filter((x) => x.uid !== k.uid);
  ciz(`<div class="sayfa">${ust(k.kullaniciAdi || "Profil", "#/admin")}
    <div class="istat">
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Toplam giriş</div><div class="sayi">${k.girisler.length}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Son 7 gün</div><div class="sayi">${o.hafta}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Çözülen soru</div><div class="sayi">${o.top.d + o.top.y}</div></div>
      <div class="kart"><div class="muted kucuk" style="font-weight:800">Başarı</div><div class="sayi">%${o.basari}</div></div>
    </div>
    <div class="kart kucuk" style="line-height:1.6">Son giriş: <b>${o.son ? o.son.toLocaleString("tr-TR") : "—"}</b><br>Seviye <b>${seviye(k.xp)}</b> (${k.xp || 0} XP) · Yanlış Defteri <b>${k.yanlislar.length}</b> · Sınav <b>${k.sinavlar.length}</b> · Eklenen soru <b>${k.kendiSorular.length}</b></div>
    ${yksOzetKart(k)}
    <div class="kart sutun"><h3>Sınıf</h3><div class="sekmeler"><button class="${k.sinif === 11 ? "aktif" : ""}" onclick="EP.adminSinif('${k.uid}',11)">11. sınıf</button><button class="${k.sinif === 12 ? "aktif" : ""}" onclick="EP.adminSinif('${k.uid}',12)">12. sınıf</button></div></div>
    <div class="kart sutun"><h3>Sıfırla</h3><p class="muted kucuk" style="margin:0">Sıfırlanan veri geri getirilemez.</p>
      ${Object.entries(SIFIRLAMA_AD).map(([t, ad]) => `<button class="btn ${t === "hepsi" ? "tehlike" : "cizgi"}" onclick="EP.adminSifirla('${k.uid}','${t}')">${esc(ad)}</button>`).join("")}</div>
    <form class="form kart pin" id="apf"><h3>Veli PIN'ini değiştir</h3><input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="Yeni PIN"><button class="btn ikincil" type="submit">Kaydet</button></form>
    ${digerleri.length ? `<div class="kart sutun"><h3>Verileri başka hesaba aktar</h3><p class="muted kucuk" style="margin:0">Şifre unutulursa: öğrenci yeni hesap açar, bu profilin verilerini oraya kopyalarsın. Hedef hesabın kullanıcı adı ve PIN'i değişmez.</p>
      <select id="hedef" style="min-height:46px;border-radius:14px;border:2px solid var(--line);background:var(--card);padding:0 10px">${digerleri.map((x) => `<option value="${x.uid}">${esc(x.kullaniciAdi || x.uid)}</option>`).join("")}</select>
      <button class="btn ikincil" onclick="EP.adminAktar('${k.uid}')">Aktar</button></div>` : ""}
  </div>`, "#/admin");
  document.getElementById("apf").addEventListener("submit", async (e) => {
    e.preventDefault(); const h = await sha(new FormData(e.target).get("pin"));
    try { await St.kullaniciGuncelle(k.uid, { veliPin: h }); toast("PIN değişti."); e.target.reset(); } catch (err) { toast("Olmadı: " + err.message); }
  });
}

// ---------- YKS Kampı (MEB OGM Materyal kaynakları + deneme net takibi) ----------
let yksSekme = "TYT", yksZaman = null;
const YK = () => window.YKS;
const yksV = (v = V()) => v.yks || { denemeler: [], kitaplar: {} };
const yksUrl = (o, v = V()) => (v.yksLink || {})[o.id] || o.url;
function yksKitap(id) { for (const k of YK().kategoriler) { const b = k.kitaplar.find((x) => x.id === id); if (b) return { ...b, kat: k }; } return null; }
const net = (d, y) => Math.round((d - y / 4) * 100) / 100;
const netYaz = (n) => (Math.round(n * 100) / 100).toLocaleString("tr-TR");
function denemeNet(dn) {
  const s = YK().sinavlar[dn.sinav]; const dersler = {}; let top = 0;
  s.dersler.forEach((x) => { const [d, y] = dn.d[x.k] || [0, 0]; dersler[x.k] = net(d, y); top += dersler[x.k]; });
  return { top: Math.round(top * 100) / 100, dersler };
}
function kitapDurum(b, v = V()) {
  const x = yksV(v).kitaplar[b.id] || {};
  if (b.tur === "deneme") { const n = yksV(v).denemeler.filter((d) => d.kitap === b.id).length; return { yazi: n ? `${n} deneme çözüldü` : "Başlanmadı", yuzde: null }; }
  return { yazi: x.yuzde ? (x.yuzde >= 100 ? "Bitti" : `%${x.yuzde}`) : "Başlanmadı", yuzde: x.yuzde || 0 };
}
function netGrafik(liste, max) {
  if (liste.length < 2) return `<p class="muted kucuk" style="margin:0">Grafik için en az 2 deneme gir.</p>`;
  const W = 320, H = 110, p = 14, son = liste.slice(-12);
  const en = Math.max(...son.map((x) => x.net), 1), alt = Math.min(...son.map((x) => x.net), 0);
  const xx = (i) => p + (i * (W - 2 * p)) / (son.length - 1), yy = (n) => H - p - ((n - alt) / (en - alt || 1)) * (H - 2 * p);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Net gelişimi"><polyline fill="none" stroke="var(--primary)" stroke-width="3" stroke-linejoin="round" points="${son.map((x, i) => `${xx(i)},${yy(x.net)}`).join(" ")}"/>
    ${son.map((x, i) => `<circle cx="${xx(i)}" cy="${yy(x.net)}" r="4" fill="var(--primary)"/><text x="${xx(i)}" y="${yy(x.net) - 8}" font-size="10" font-weight="800" text-anchor="middle" fill="currentColor">${Math.round(x.net)}</text>`).join("")}</svg>`;
}
function zayifDers(sinav, v = V()) {
  const l = yksV(v).denemeler.filter((d) => d.sinav === sinav).slice(-3); if (!l.length) return null;
  const s = YK().sinavlar[sinav];
  const oran = s.dersler.map((x) => ({ x, o: l.reduce((a, dn) => a + denemeNet(dn).dersler[x.k], 0) / l.length / x.n }));
  oran.sort((a, b) => a.o - b.o); return oran[0];
}
function yksOzetKart(v) {
  const l = yksV(v).denemeler; if (!l.length) return `<div class="kart sutun"><h3>YKS denemeleri</h3><p class="muted kucuk" style="margin:0">Henüz deneme sonucu girilmedi.</p></div>`;
  return `<div class="kart sutun"><h3>YKS denemeleri</h3>${["TYT", "AYT"].map((s) => { const d = l.filter((x) => x.sinav === s); if (!d.length) return "";
    const n = d.map((x) => ({ net: denemeNet(x).top })); const z = zayifDers(s, v);
    return `<div class="sutun" style="gap:4px"><div class="satir arasi kucuk"><b>${YK().sinavlar[s].ad}</b><span class="muted">${d.length} deneme · son net <b style="color:var(--ink)">${netYaz(n[n.length - 1].net)}</b>${n.length > 1 ? ` · ilk ${netYaz(n[0].net)}` : ""}</span></div>${netGrafik(n)}${z ? `<div class="kucuk muted">En zayıf: <b>${esc(z.x.ad)}</b> (%${Math.round(z.o * 100)})</div>` : ""}</div>`; }).join("")}
    <div class="muted kucuk">Son deneme: ${new Date(l[l.length - 1].t).toLocaleDateString("tr-TR")}</div></div>`;
}
function yksSekmeler(geri) {
  return `<div class="sekmeler">${["TYT", "AYT"].map((s) => `<button class="${yksSekme === s ? "aktif" : ""}" onclick="EP.yksSekme('${s}','${geri}')">${YK().sinavlar[s].ad}</button>`).join("")}</div>`;
}
function yksSayfa(p) {
  clearInterval(yksZaman);
  const alt = p[1], id = p[2] ? decodeURIComponent(p[2]) : "";
  if (alt === "k") return yksKategori(id);
  if (alt === "oku") return yksOku(id);
  if (alt === "sonuc") return yksSonucForm(id);
  if (alt === "netler") return yksNetler();
  const v = V(), l = yksV(v).denemeler.filter((d) => d.sinav === yksSekme), son = l[l.length - 1];
  ciz(`<div class="sayfa">${ust("YKS Kampı", "#/hazirlik")}${yksSekmeler("#/yks")}
    <div class="istat">
      <a class="kart" href="#/yks/netler" style="text-decoration:none;color:inherit"><div class="muted kucuk" style="font-weight:800">Son ${YK().sinavlar[yksSekme].ad} neti</div><div class="sayi">${son ? netYaz(denemeNet(son).top) : "—"}</div><div class="muted kucuk">${l.length} deneme · geçmiş →</div></a>
      <a class="kart" href="#/yks/sonuc/serbest" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;justify-content:center"><div style="font-size:28px;font-weight:900;color:var(--primary)">+</div><div style="font-weight:800">Deneme sonucu gir</div></a>
    </div>
    <h2>MEB kaynakları</h2>
    <div class="istat">${YK().kategoriler.map((k) => { const b = k.kitaplar.filter((x) => x.sinav === yksSekme); if (!b.length) return "";
      return `<a class="kart" href="#/yks/k/${k.id}" style="text-decoration:none;color:#fff;background:${k.renk}"><div style="font-weight:900;font-size:16px">${esc(k.ad)}</div><div class="kucuk" style="opacity:.9">${b.length} kitap</div></a>`; }).join("")}</div>
    <h2>MEB sayfaları</h2>
    ${YK().sayfalar.map((s) => `<a class="liste-oge" href="${esc(yksUrl(s))}" target="_blank" rel="noopener"><div style="flex:1;font-weight:800">${esc(s.ad)}</div><span class="muted kucuk">MEB ↗</span></a>`).join("")}
    <p class="muted kucuk" style="margin:0">Kitaplar MEB OGM Materyal'den açılır. Kalıcı olsun istersen kitabı açınca telefonuna kaydet.</p></div>`, "#/hazirlik");
}
function yksKategori(id) {
  const k = YK().kategoriler.find((x) => x.id === id); if (!k) return (location.hash = "#/yks");
  const b = k.kitaplar.filter((x) => x.sinav === yksSekme);
  ciz(`<div class="sayfa">${ust(k.ad, "#/yks")}${yksSekmeler("#/yks/k/" + id)}
    ${b.map((x) => { const d = kitapDurum(x); return `<a class="liste-oge" href="#/yks/oku/${x.id}"><img src="${esc(x.kapak)}" alt="" loading="lazy" style="width:44px;height:60px;object-fit:cover;border-radius:6px;background:var(--soft)" onerror="this.style.visibility='hidden'">
      <div style="flex:1;min-width:0"><b>${esc(x.ad)}</b><div class="muted kucuk">${esc(d.yazi)}</div>${d.yuzde !== null ? `<div class="ilerleme" style="margin-top:6px"><span style="width:${d.yuzde}%"></span></div>` : ""}</div></a>`; }).join("") || `<div class="bos">Bu sınav için kitap yok.</div>`}
    <a class="btn cizgi tam" href="${esc(k.url)}" target="_blank" rel="noopener">MEB sayfasında gör ↗</a></div>`, "#/hazirlik");
}
function sayacYaz() {
  const el = document.getElementById("kalan"); const s = JSON.parse(localStorage.getItem("ep_yks_sayac") || "null");
  if (!el) return clearInterval(yksZaman);
  if (!s) { el.textContent = "Hazır"; return; }
  const k = Math.max(0, s.sure * 60000 - (Date.now() - s.bas)); const dk = Math.floor(k / 60000), sn = Math.floor((k % 60000) / 1000);
  el.textContent = k ? `${dk}:${String(sn).padStart(2, "0")}` : "Süre bitti";
}
function yksOku(id) {
  const b = yksKitap(id); if (!b) return (location.hash = "#/yks");
  const v = V(), url = yksUrl(b), s = JSON.parse(localStorage.getItem("ep_yks_sayac") || "null");
  const yapilan = yksV(v).denemeler.filter((d) => d.kitap === id).map((d) => d.no).filter(Boolean).sort((a, c) => a - c);
  const yz = (yksV(v).kitaplar[id] || {}).yuzde || 0;
  ciz(`<div class="sayfa">${ust(b.ad, "#/yks/k/" + b.kat.id)}
    <div class="satir" style="gap:14px;align-items:flex-start"><img src="${esc(b.kapak)}" alt="" style="width:96px;border-radius:10px;background:var(--soft)" onerror="this.remove()">
      <div class="sutun" style="gap:8px;flex:1"><a class="btn tam" href="${esc(url)}" target="_blank" rel="noopener">Kitabı aç</a>
      <button class="btn ikincil tam" onclick="EP.yksKaydetYardim()">Telefona kaydet</button></div></div>
    ${b.tur === "deneme" ? `<div class="kart sutun" style="text-align:center"><div class="muted kucuk" style="font-weight:800">Deneme süresi · ${YK().sinavlar[b.sinav].sure} dk</div>
      <div id="kalan" style="font-size:40px;font-weight:900;font-variant-numeric:tabular-nums">Hazır</div>
      <div class="satir" style="gap:8px">${s && s.kitap === id ? `<button class="btn cizgi" style="flex:1" onclick="EP.yksSayac('dur')">Sıfırla</button>` : `<button class="btn" style="flex:1" onclick="EP.yksSayac('bas','${id}')">Süreyi başlat</button>`}</div>
      <p class="muted kucuk" style="margin:0">Kitabı açıp çözerken süre arkada işlemeye devam eder.</p></div>
      <a class="btn tam" style="background:var(--ok)" href="#/yks/sonuc/${id}">Bitirdim, sonuçları gir</a>
      ${yapilan.length ? `<div class="kucuk"><b>Çözülen denemeler:</b> ${yapilan.map((n) => `<span class="rozet">${n}</span>`).join(" ")}</div>` : ""}`
    : `<div class="kart sutun"><div class="satir arasi"><h3>İlerleme</h3><b id="yzd">%${yz}</b></div>
      <input type="range" min="0" max="100" step="10" value="${yz}" oninput="document.getElementById('yzd').textContent='%'+this.value" onchange="EP.yksYuzde('${id}',+this.value)" style="width:100%">
      <button class="btn ${yz >= 100 ? "cizgi" : ""}" onclick="EP.yksYuzde('${id}',${yz >= 100 ? 0 : 100});EP.yksYenile()">${yz >= 100 ? "Bitti işaretini kaldır" : "Kitabı bitirdim"}</button></div>
      ${b.ders ? `<a class="btn ikincil tam" href="#/hazirlik/${YK().sinavlar[b.sinav].dersler.find((x) => x.k === b.ders)?.panel || ""}">Paneldeki konu testleri</a>` : ""}`}
  </div>`, "#/hazirlik");
  if (b.tur === "deneme") { sayacYaz(); yksZaman = setInterval(sayacYaz, 1000); }
}
function yksSonucForm(id) {
  const b = id === "serbest" ? null : yksKitap(id);
  const sinav = b ? b.sinav : yksSekme, S = YK().sinavlar[sinav];
  const geri = b ? "#/yks/oku/" + id : "#/yks";
  const sonNo = b ? Math.max(0, ...yksV().denemeler.filter((d) => d.kitap === id).map((d) => d.no || 0)) : 0;
  ciz(`<div class="sayfa">${ust(S.ad + " sonucu", geri)}
    ${b ? `<div class="muted kucuk" style="font-weight:800">${esc(b.ad)}</div>` : yksSekmeler("#/yks/sonuc/serbest")}
    <form class="form kart" id="yf">
      <div class="satir" style="gap:10px">${b ? `<label style="flex:1">Deneme no<input name="no" type="number" min="1" max="99" value="${sonNo + 1}" required></label>` : `<label style="flex:1">Deneme adı<input name="ad" maxlength="40" placeholder="Okuldaki deneme"></label>`}
        <label style="flex:1">Tarih<input name="t" type="date" value="${new Date().toISOString().slice(0, 10)}" required></label></div>
      <div class="satir kucuk muted" style="font-weight:800"><span style="flex:1">Ders</span><span style="width:62px;text-align:center">Doğru</span><span style="width:62px;text-align:center">Yanlış</span><span style="width:48px;text-align:right">Net</span></div>
      ${S.dersler.map((x) => `<div class="satir" style="gap:6px"><span style="flex:1;font-weight:800">${esc(x.ad)} <span class="muted kucuk">/${x.n}</span></span>
        <input name="d_${x.k}" type="number" inputmode="numeric" min="0" max="${x.n}" value="0" style="width:62px;text-align:center" oninput="EP.yksNetHesap()">
        <input name="y_${x.k}" type="number" inputmode="numeric" min="0" max="${x.n}" value="0" style="width:62px;text-align:center" oninput="EP.yksNetHesap()">
        <b id="n_${x.k}" style="width:48px;text-align:right">0</b></div>`).join("")}
      <div class="satir arasi" style="border-top:2px solid var(--line);padding-top:10px"><b>Toplam net</b><b id="ntop" style="font-size:22px">0</b></div>
      <div id="yhata" class="uyari" hidden></div>
      <button class="btn" type="submit">Kaydet</button></form></div>`, "#/hazirlik");
  const f = document.getElementById("yf");
  f.dataset.sinav = sinav;
  f.addEventListener("submit", (e) => {
    e.preventDefault(); const fd = new FormData(f), d = {};
    for (const x of S.dersler) {
      const dd = +fd.get("d_" + x.k) || 0, yy = +fd.get("y_" + x.k) || 0;
      if (dd < 0 || yy < 0 || !Number.isInteger(dd) || !Number.isInteger(yy) || dd + yy > x.n) { const h = document.getElementById("yhata"); h.hidden = false; h.textContent = `${x.ad}: doğru + yanlış en fazla ${x.n} olabilir.`; return; }
      d[x.k] = [dd, yy];
    }
    const kayit = { id: Date.now().toString(36), t: fd.get("t") + "T12:00:00", sinav, kitap: b ? b.id : "", no: b ? +fd.get("no") : 0, ad: b ? `${b.ad} · ${fd.get("no")}. deneme` : (fd.get("ad") || "").trim() || "Deneme", d };
    St.guncelle((v) => { const y = yksV(v); y.denemeler = [...y.denemeler, kayit].sort((a, c) => a.t.localeCompare(c.t)).slice(-200); v.yks = y; });
    localStorage.removeItem("ep_yks_sayac");
    yksSekme = sinav; toast(`Kaydedildi: ${netYaz(denemeNet(kayit).top)} net`); location.hash = "#/yks/netler";
  });
}
function yksNetler() {
  const l = yksV().denemeler.filter((d) => d.sinav === yksSekme), S = YK().sinavlar[yksSekme];
  const n = l.map((x) => ({ net: denemeNet(x).top })), z = zayifDers(yksSekme);
  const zDers = z && dersBul(z.x.panel);
  ciz(`<div class="sayfa">${ust("Net takibi", "#/yks")}${yksSekmeler("#/yks/netler")}
    <div class="kart sutun"><div class="satir arasi"><h3>${S.ad} netleri</h3><span class="muted kucuk">${l.length} deneme</span></div>${netGrafik(n)}</div>
    ${z ? `<div class="uyari"><b>En zayıf ders: ${esc(z.x.ad)}</b> (son ${Math.min(3, l.length)} denemede ortalama %${Math.round(z.o * 100)}). ${zDers ? `<a href="#/hazirlik/${zDers.id}" style="font-weight:800">Paneldeki ${esc(zDers.ad)} testleri →</a> · ` : ""}<a href="${esc(yksUrl(YK().sayfalar.find((s) => s.id === "s-video")))}" target="_blank" rel="noopener" style="font-weight:800">MEB konu videoları ↗</a></div>` : ""}
    ${l.slice().reverse().map((x) => { const r = denemeNet(x);
      return `<div class="kart sutun" style="gap:6px"><div class="satir arasi"><b>${esc(x.ad)}</b><b style="font-size:20px;color:var(--primary)">${netYaz(r.top)}</b></div>
        <div class="muted kucuk">${new Date(x.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</div>
        <div class="kucuk">${S.dersler.map((d) => `${esc(d.ad)} <b>${netYaz(r.dersler[d.k])}</b>`).join(" · ")}</div>
        <button class="btn cizgi kucuk" style="align-self:flex-end" onclick="EP.yksSil('${x.id}')">Sil</button></div>`; }).join("") || `<div class="bos">Henüz ${S.ad} denemesi yok. Bir deneme çöz, sonucunu gir.</div>`}
    <a class="btn tam" href="#/yks/sonuc/serbest">+ Deneme sonucu gir</a></div>`, "#/hazirlik");
}
// Admin: kaynak linkleri kontrolü ve değiştirme
function yksTumKaynaklar() { return [...YK().kategoriler.flatMap((k) => [{ id: "kat-" + k.id, ad: k.ad + " (sayfa)", url: k.url }, ...k.kitaplar.map((b) => ({ id: b.id, ad: `${k.ad} › ${b.ad}`, url: b.url }))]), ...YK().sayfalar]; }
async function linkCalisiyor(url) {
  try { const r = await fetch(url, { method: "HEAD", cache: "no-store" }); return r.ok ? "ok" : "kirik"; }
  catch (_) { try { await fetch(url, { method: "HEAD", mode: "no-cors", cache: "no-store" }); return "ok?"; } catch (__) { return "kirik"; } }
}
async function yksLinkKontrol(sessiz) {
  const kutu = document.getElementById("yks-link"); if (kutu && !sessiz) kutu.innerHTML = `<div class="muted kucuk">Kontrol ediliyor…</div>`;
  const l = yksTumKaynaklar(); const sonuc = await Promise.all(l.map(async (o) => ({ ...o, url: yksUrl(o), d: await linkCalisiyor(yksUrl(o)) })));
  localStorage.setItem("ep_yks_kontrol", JSON.stringify({ t: new Date().toISOString().slice(0, 10), kirik: sonuc.filter((x) => x.d === "kirik").map((x) => x.id) }));
  const k = document.getElementById("yks-link"); if (!k) return;
  const kirik = sonuc.filter((x) => x.d === "kirik");
  k.innerHTML = `<div class="kucuk" style="font-weight:800;color:${kirik.length ? "var(--bad)" : "var(--ok)"}">${kirik.length ? `${kirik.length} kırık link` : `${sonuc.length} linkin hepsi açılıyor`}</div>
    ${sonuc.filter((x) => x.d === "kirik" || (V().yksLink || {})[x.id]).map((x) => `<div class="liste-oge" style="flex-wrap:wrap;padding:8px 0;background:none"><div style="flex:1;min-width:150px"><b class="kucuk">${esc(x.ad)}</b><div class="muted kucuk" style="word-break:break-all">${esc(x.url)}</div></div><span class="kucuk" style="font-weight:800;color:${x.d === "kirik" ? "var(--bad)" : "var(--ok)"}">${x.d === "kirik" ? "Kırık" : "Değiştirildi"}</span><button class="btn kucuk ikincil" onclick="EP.yksLinkDegistir('${x.id}')">Değiştir</button></div>`).join("")}
    <details class="kucuk"><summary style="cursor:pointer;font-weight:800">Tüm linkler (${sonuc.length})</summary>${sonuc.map((x) => `<div class="satir arasi" style="padding:4px 0;gap:8px"><span>${esc(x.ad)}</span><button class="btn kucuk cizgi" onclick="EP.yksLinkDegistir('${x.id}')">Değiştir</button></div>`).join("")}</details>`;
}
function yksAdminKart() {
  const s = JSON.parse(localStorage.getItem("ep_yks_kontrol") || "null");
  return `<div class="kart sutun"><div class="satir arasi"><h3>YKS kaynak linkleri</h3><button class="btn kucuk ikincil" onclick="EP.yksLinkKontrol()">Kontrol et</button></div>
    <div id="yks-link">${s ? `<div class="kucuk muted">Son kontrol: ${s.t} · ${s.kirik.length ? `<b style="color:var(--bad)">${s.kirik.length} kırık link</b>` : "sorun yok"}</div>` : `<div class="kucuk muted">MEB linkleri değişirse buradan yenisini girersin.</div>`}</div></div>`;
}

// ---------- Global eylemler (HTML'den çağrılır) ----------
window.EP = {
  yksSekme: (s, h) => { yksSekme = s; if (location.hash === h) yonlendir(); else location.hash = h; },
  yksYenile: () => yonlendir(),
  yksSayac: (t, id) => { if (t === "bas") localStorage.setItem("ep_yks_sayac", JSON.stringify({ kitap: id, bas: Date.now(), sure: YK().sinavlar[yksKitap(id).sinav].sure })); else localStorage.removeItem("ep_yks_sayac"); yonlendir(); },
  yksYuzde: (id, n) => { St.guncelle((v) => { const y = yksV(v); y.kitaplar = { ...y.kitaplar, [id]: { yuzde: n, t: new Date().toISOString() } }; v.yks = y; }); if (n >= 100) toast("Tebrikler, kitap bitti!"); },
  yksNetHesap: () => { const f = document.getElementById("yf"); if (!f) return; const S = YK().sinavlar[f.dataset.sinav]; let t = 0;
    S.dersler.forEach((x) => { const n = net(+f["d_" + x.k].value || 0, +f["y_" + x.k].value || 0); t += n; document.getElementById("n_" + x.k).textContent = netYaz(n); });
    document.getElementById("ntop").textContent = netYaz(t); document.getElementById("yhata").hidden = true; },
  yksSil: async (id) => { if (!(await onay("Bu deneme sonucu silinsin mi?", "Sil"))) return; St.guncelle((v) => { const y = yksV(v); y.denemeler = y.denemeler.filter((d) => d.id !== id); v.yks = y; }); yksNetler(); },
  yksKaydetYardim: () => modal(`<h2>Kitabı telefona kaydet</h2><div class="kucuk" style="line-height:1.6"><b>iPhone / iPad:</b> "Kitabı aç" → alttaki paylaş düğmesi → <b>Dosyalar'a Kaydet</b>.<br><b>Android:</b> "Kitabı aç" → sağ üstteki ⋮ → <b>İndir</b>.<br><br>Kaydettiğin kitap, MEB sitesi kapansa bile telefonunda kalır.</div><button class="btn tam" style="margin-top:12px" onclick="this.closest('.modal-arka').remove()">Tamam</button>`),
  yksLinkKontrol: () => yksLinkKontrol(),
  yksLinkDegistir: (id) => {
    const o = yksTumKaynaklar().find((x) => x.id === id); if (!o) return;
    const m = modal(`<h2>Linki değiştir</h2><p class="muted kucuk">${esc(o.ad)}</p><form class="form" id="lf"><label>Yeni adres<input name="u" type="url" required value="${esc(yksUrl(o))}"></label>
      <div class="satir" style="gap:8px"><button class="btn cizgi" type="button" id="lv" style="flex:1">Varsayılana dön</button><button class="btn" type="submit" style="flex:1">Herkese kaydet</button></div></form>`);
    const kaydet = async (u) => {
      try { const l = await St.tumKullanicilar();
        await Promise.all(l.map((k) => { const yl = { ...(k.yksLink || {}) }; if (u) yl[id] = u; else delete yl[id]; return St.kullaniciGuncelle(k.uid, { yksLink: yl }); }));
        toast("Link güncellendi."); m.remove(); yksLinkKontrol(); } catch (e) { toast("Olmadı: " + e.message); }
    };
    m.querySelector("#lf").addEventListener("submit", (e) => { e.preventDefault(); kaydet(new FormData(e.target).get("u").trim()); });
    m.querySelector("#lv").onclick = () => kaydet("");
  },
  konu: (t, s) => konuSayfasi(t, s),
  oyunBasla, kartKarar, dy: dyCevap, esSag,
  adminSifirla: async (kuid, t) => { if (!(await onay(`${SIFIRLAMA_AD[t]} sıfırlansın mı? Geri alınamaz.`, "Sıfırla"))) return; try { await St.kullaniciGuncelle(kuid, St.SIFIRLAMA[t]()); toast("Sıfırlandı."); } catch (e) { toast("Olmadı: " + e.message); } adminSayfasi(kuid); },
  adminOnay: async (kuid, d) => {
    if (d === "red" && !(await onay("Bu hesap reddedilsin mi? Kullanıcı panele giremez.", "Reddet"))) return;
    try { await St.kullaniciGuncelle(kuid, { onay: d }); toast(d === "onayli" ? "Hesap onaylandı." : "Hesap reddedildi."); } catch (e) { toast("Olmadı: " + e.message); }
    adminSayfasi();
  },
  hataBildir,
  bildirimKapat: async (kuid, id) => { try { const l = await St.tumKullanicilar(); const k = l.find((x) => x.uid === kuid); await St.kullaniciGuncelle(kuid, { bildirimler: (k.bildirimler || []).filter((b) => b.id !== id) }); toast("Bildirim kapatıldı."); } catch (e) { toast("Olmadı: " + e.message); } adminSayfasi(); },
  adminSinif: async (kuid, n) => { try { await St.kullaniciGuncelle(kuid, { sinif: n }); toast(`${n}. sınıfa geçildi.`); } catch (e) { toast("Olmadı: " + e.message); } adminSayfasi(kuid); },
  adminAktar: async (kuid) => {
    const hedef = document.getElementById("hedef").value, ad = document.getElementById("hedef").selectedOptions[0].textContent;
    if (!(await onay(`Bu profilin verileri "${ad}" hesabına kopyalansın mı? Hedefteki mevcut veriler değişir.`, "Aktar"))) return;
    try { const l = await St.tumKullanicilar(); const k = l.find((x) => x.uid === kuid); const { uid, kullaniciAdi, veliPin, olusturma, ...veri } = k; await St.kullaniciGuncelle(hedef, veri); toast("Veriler aktarıldı."); } catch (e) { toast("Olmadı: " + e.message); }
  },
  esSol: (id) => { if (!oyun || oyun.tur !== "es") return; oyun.secili = id; esCiz(); },
  cevap: cevapla,
  soruForm, notEkle,
  notSil: (id) => { const b = V().kendiBilgiler.find((x) => x.id === id); St.guncelle((v) => (v.kendiBilgiler = v.kendiBilgiler.filter((x) => x.id !== id))); konuSayfasi(b.tid, "bilgi"); },
  soruSil: async (id) => { if (!(await onay("Bu soru silinsin mi?", "Sil"))) return; const s = soruBul(id); St.guncelle((v) => { v.kendiSorular = v.kendiSorular.filter((x) => x.id !== id); v.yanlislar = v.yanlislar.filter((x) => x.id !== id); }); konuSayfasi(s.tid, "soru"); },
  testBaslat: () => testBaslat(),
  testIleri: () => { oturum.i++; testCiz(); },
  yanlisTest: (dersId) => { const l = V().yanlislar.filter((y) => !dersId || konuBul(y.tid)?.d.id === dersId).map((y) => y.id); testBaslat(l, "Yanlış tekrarı"); oturum.geri = "#/yanlislar"; },
  sinavSil: (id) => { St.guncelle((v) => (v.sinavlar = v.sinavlar.filter((s) => s.id !== id))); takvim(); },
  planGun,
  tema: (k) => { if (k === "foto" && !V().arka?.foto) return toast("Önce arka plan fotoğrafı yükle."); St.guncelle((v) => (v.arka = { ...v.arka, tema: k })); arkaPlanUygula(); profil(); },
  foto: async (inp, tur) => { const f = inp.files[0]; if (!f) return; const u = await St.resimKucult(f, tur === "arka" ? 900 : 256, tur === "arka" ? 0.6 : 0.8);
    St.guncelle((v) => { if (tur === "arka") v.arka = { tema: "foto", foto: u }; else v.foto = u; }); arkaPlanUygula(); profil(); },
  fotoSil: () => { St.guncelle((v) => (v.foto = "")); profil(); },
  cikis: async () => { if (await onay(St.DEMO ? "Demo modunda çıkış yapınca bu telefondaki tüm veriler silinir. Emin misin?" : "Çıkış yapılsın mı?", "Çıkış yap")) St.cikis(); },
  veliKapat: () => { veliAcik = false; location.hash = "#/"; },
  veliCihaz: (b) => { b ? localStorage.setItem("ep_veli_cihazi", "1") : localStorage.removeItem("ep_veli_cihazi"); toast(b ? "Bu telefondaki girişler sayılmayacak." : "Bu telefondaki girişler sayılacak."); },
  sinif: async (n) => { if (V().sinif === n) return; if (!(await onay(`${n}. sınıfa geçilsin mi?`, "Geç"))) return; St.guncelle((v) => (v.sinif = n)); toast(`${n}. sınıf içerikleri yüklendi.`); veli(); }
};

// ---------- Yönlendirme ----------
function yonlendir() {
  clearInterval(oyunZaman); clearInterval(yksZaman);
  const p = location.hash.replace(/^#\/?/, "").split("/");
  if (p[0] !== "veli") veliAcik = veliAcik && p[0] === "veli";
  switch (p[0]) {
    case "ders": return p[2] !== undefined ? uniteSayfasi(p[1], +p[2]) : dersSayfasi(p[1]);
    case "konu": return konuSayfasi(p[1]);
    case "hazirlik": return hazirlik(p[1]);
    case "yks": return yksSayfa(p);
    case "takvim": return takvim();
    case "yanlislar": return yanlislar();
    case "veli": return veli();
    case "profil": return profil();
    case "duyurular": return duyuruSayfasi();
    case "oyunlar": return oyunlarSayfasi(p[1]);
    case "admin": return adminSayfasi(p[1]);
    default: return anaSayfa();
  }
}

function onayEkrani(durum) {
  const red = durum === "red";
  app.innerHTML = `<div class="giris"><div class="logo-balon"><span style="background:#E2465A"></span><span style="background:#3B4BD8"></span><span style="background:#FFB238"></span><span style="background:#1E8A5C"></span></div>
    <h1 style="text-align:center">${red ? "Hesap onaylanmadı" : "Onay bekleniyor"}</h1>
    <p style="text-align:center;line-height:1.5">${red ? "Bu hesap yönetici tarafından onaylanmadı. Bir yanlışlık olduğunu düşünüyorsan velinle görüş." : `Merhaba <b>${esc(V().kullaniciAdi)}</b>! Hesabın yöneticinin onayını bekliyor. Onaylandığında panel kendiliğinden açılacak.`}</p>
    <button class="btn cizgi" onclick="EP.cikis()">Çıkış yap</button></div>`;
}
async function basla() {
  arkaPlanUygula();
  const durum = St.onayDurumu();
  if (durum !== "onayli") {
    onayEkrani(durum);
    St.dinle(() => { const d = St.onayDurumu(); if (d === "onayli") location.reload(); else onayEkrani(d); });
    return;
  }
  St.girisKaydet();
  window.addEventListener("hashchange", yonlendir);
  yonlendir();
  try { const r = await fetch("duyurular.json?" + Date.now()); if (r.ok) { duyurularUzak = await r.json(); if (!location.hash || location.hash === "#/") anaSayfa(); } } catch (_) {}
}

(async () => {
  try { if (await St.oturumBekle()) basla(); else girisEkrani(); }
  catch (e) { app.innerHTML = `<div class="giris"><h1>Bağlantı sorunu</h1><p>${esc(e.message)}</p><button class="btn" onclick="location.reload()">Tekrar dene</button></div>`; }
})();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
