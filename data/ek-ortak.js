// Ek içerik birleştirici: data/ek-11-*.js dosyaları mevcut konulara bilgi, formül ve soru ekler.
// Soru biçimi: [zorluk (1 kolay, 2 orta, 3 zor), soru, şıklar[], doğru şık (0=A), çözüm, şekil?]
// Eski soruların sırası değişmez; yeni sorular sona eklenir (Yanlış Defteri bozulmaz).
window.EK = function (sinif, ekler) {
  const I = window["ICERIK_" + sinif]; if (!I) return;
  const h = {}; I.dersler.forEach((d) => d.uniteler.forEach((u) => u.konular.forEach((k) => (h[k.id] = k))));
  for (const [id, e] of Object.entries(ekler)) {
    const k = h[id]; if (!k) { console.warn("EK: konu bulunamadı", id); continue; }
    if (e.b) k.bilgi = (k.bilgi || []).concat(e.b);
    if (e.f) k.formul = (k.formul || []).concat(e.f);
    if (e.s) k.sorular = (k.sorular || []).concat(e.s.map((x) => ({ z: x[0], s: x[1], c: x[2], d: x[3], a: x[4], sekil: x[5] })));
  }
};
