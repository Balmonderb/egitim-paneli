// Soru şekilleri (SVG çizimleri). Sorularda "sekil": "anahtar" veya {t:"anahtar", ...ayarlar} ile kullanılır.
const S = (w, h, ic) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="Nunito,sans-serif" font-size="13" role="img" aria-label="Soru şekli">${ic}</svg>`;
const ok = (x1, y1, x2, y2, r = "#333", k = 2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), u = 9;
  const p1 = [x2 - u * Math.cos(a - 0.4), y2 - u * Math.sin(a - 0.4)], p2 = [x2 - u * Math.cos(a + 0.4), y2 - u * Math.sin(a + 0.4)];
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${r}" stroke-width="${k}"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${r}"/>`;
};
const yazi = (x, y, t, r = "#222", ek = "") => `<text x="${x}" y="${y}" fill="${r}" ${ek}>${t}</text>`;
const eksen = (ox, oy, w, h) => ok(ox - 10, oy, ox + w, oy, "#555", 1.5) + ok(ox, oy + 10, ox, oy - h, "#555", 1.5);

export const SEKILLER = {
  // Birim çember ve açı
  birimCember: (p = {}) => {
    const a = ((p.aci ?? 30) * Math.PI) / 180, cx = 120, cy = 110, r = 80;
    const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
    return S(240, 220, eksen(cx, cy, 105, 100) + `<line x1="${cx - 100}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="#555"/><line x1="${cx}" y1="${cy + 100}" x2="${cx}" y2="${cy}" stroke="#555"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#3B4BD8" stroke-width="2"/>
      <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E2465A" stroke-width="2.5"/>
      <line x1="${x}" y1="${y}" x2="${x}" y2="${cy}" stroke="#E2465A" stroke-dasharray="4 3"/>
      <circle cx="${x}" cy="${y}" r="4" fill="#E2465A"/>${yazi(x + 6, y - 6, p.nokta || "P")}
      <path d="M ${cx + 24} ${cy} A 24 24 0 0 0 ${cx + 24 * Math.cos(a)} ${cy - 24 * Math.sin(a)}" fill="none" stroke="#222"/>
      ${yazi(cx + 28, cy - 8, p.etiket || "α")}${yazi(cx + r - 4, cy + 16, "1")}${yazi(cx + 108, cy + 4, "x")}${yazi(cx + 4, cy - 100, "y")}`);
  },
  // Dik üçgen
  dikUcgen: (p = {}) => S(240, 170, `<polygon points="30,140 210,140 30,30" fill="#EEF0FF" stroke="#3B4BD8" stroke-width="2"/>
      <rect x="30" y="126" width="14" height="14" fill="none" stroke="#3B4BD8"/>
      ${yazi(110, 160, p.alt || "a")}${yazi(8, 90, p.sol || "b")}${yazi(128, 80, p.hip || "c")}
      <path d="M 186 140 A 24 24 0 0 0 190 128" fill="none" stroke="#222"/>${yazi(166, 132, p.aci || "θ")}`),
  // Üstel ve logaritma grafikleri
  ustelLog: () => {
    let e = "", l = "";
    for (let i = 0; i <= 60; i++) { const x = -2 + i * 0.1; const y = Math.pow(2, x); e += `${i ? "L" : "M"} ${110 + x * 30} ${130 - y * 30} `; }
    for (let i = 1; i <= 60; i++) { const x = i * 0.08; const y = Math.log2(x); l += `${i > 1 ? "L" : "M"} ${110 + x * 30} ${130 - y * 30} `; }
    return S(260, 230, eksen(110, 130, 140, 120) + `<line x1="10" y1="130" x2="110" y2="130" stroke="#555"/><line x1="110" y1="220" x2="110" y2="130" stroke="#555"/>
      <path d="${e}" fill="none" stroke="#3B4BD8" stroke-width="2.5"/><path d="${l}" fill="none" stroke="#E2465A" stroke-width="2.5"/>
      <line x1="40" y1="200" x2="230" y2="10" stroke="#999" stroke-dasharray="5 4"/>
      ${yazi(150, 22, "y = 2ˣ", "#3B4BD8", 'font-weight="800"')}${yazi(186, 110, "y = log₂x", "#E2465A", 'font-weight="800"')}${yazi(205, 40, "y = x", "#777")}`);
  },
  // Paralelkenar / yamuk / eşkenar dörtgen
  dortgen: (p = {}) => {
    const tip = p.tip || "paralelkenar";
    const pts = tip === "yamuk" ? "70,40 170,40 220,140 20,140" : tip === "eskenar" ? "120,20 210,90 120,160 30,90" : "60,40 220,40 180,140 20,140";
    const harf = tip === "eskenar" ? [[114, 14], [214, 94], [114, 176], [14, 94]] : tip === "yamuk" ? [[62, 34], [172, 34], [222, 156], [8, 156]] : [[52, 34], [222, 34], [182, 156], [8, 156]];
    return S(240, 185, `<polygon points="${pts}" fill="#FFF4E0" stroke="#B5651D" stroke-width="2"/>` +
      (p.kosegen ? `<polyline points="${pts.split(" ")[0]} ${pts.split(" ")[2]}" stroke="#999" stroke-dasharray="4 3" fill="none"/><polyline points="${pts.split(" ")[1]} ${pts.split(" ")[3]}" stroke="#999" stroke-dasharray="4 3" fill="none"/>` : "") +
      ["A", "B", "C", "D"].map((h, i) => yazi(harf[i][0], harf[i][1], h, "#222", 'font-weight="800"')).join("") + (p.not ? yazi(10, 180, p.not, "#555") : ""));
  },
  // Düzgün çokgen
  cokgen: (p = {}) => {
    const n = p.n || 6, cx = 110, cy = 95, r = 75; let pts = "";
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; pts += `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)} `; }
    return S(220, 190, `<polygon points="${pts}" fill="#E7F6EF" stroke="#1E8A5C" stroke-width="2"/>${yazi(cx - 22, cy + 5, `n = ${n}`, "#1E8A5C", 'font-weight="800"')}`);
  },
  // Saçılım grafiği (istatistik)
  sacilim: (p = {}) => {
    const veri = p.veri || [[1, 2], [2, 3], [3, 3.5], [4, 5], [5, 5.5], [6, 7], [7, 7.2]];
    const nk = veri.map(([x, y]) => `<circle cx="${40 + x * 26}" cy="${170 - y * 18}" r="4.5" fill="#3B4BD8"/>`).join("");
    return S(260, 200, eksen(40, 170, 210, 160) + nk + yazi(170, 192, p.x || "Çalışma saati", "#555", 'font-size="11"') + yazi(46, 14, p.y || "Net", "#555", 'font-size="11"'));
  },
  // Eğik düzlem ve kuvvetler
  egikDuzlem: (p = {}) => S(260, 170, `<polygon points="20,150 240,150 240,40" fill="#EEF0FF" stroke="#555"/>
      <g transform="rotate(-26.6 130 100)"><rect x="110" y="78" width="40" height="28" fill="#7B4FD6" rx="3"/></g>
      ${ok(130, 96, 130, 150, "#E2465A")}${yazi(134, 146, "mg", "#E2465A", 'font-weight="800"')}
      ${ok(130, 96, 108, 52, "#1E8A5C")}${yazi(90, 52, "N", "#1E8A5C", 'font-weight="800"')}
      ${p.surtunme ? ok(130, 96, 96, 113, "#B5651D") + yazi(70, 126, "fs", "#B5651D", 'font-weight="800"') : ""}
      <path d="M 60 150 A 40 40 0 0 0 57 132" fill="none" stroke="#222"/>${yazi(64, 142, p.aci || "37°")}`),
  // Vektörler
  vektor: (p = {}) => S(240, 180, eksen(30, 150, 200, 140) + ok(30, 150, 150, 150, "#3B4BD8", 3) + ok(30, 150, 30, 60, "#E2465A", 3) + ok(30, 150, 150, 60, "#1E8A5C", 3) +
      `<line x1="150" y1="150" x2="150" y2="60" stroke="#999" stroke-dasharray="4 3"/><line x1="30" y1="60" x2="150" y2="60" stroke="#999" stroke-dasharray="4 3"/>` +
      yazi(84, 168, p.a || "A = 4 N", "#3B4BD8", 'font-weight="800"') + yazi(36, 54, p.b || "B = 3 N", "#E2465A", 'font-weight="800"') + yazi(96, 96, p.r || "R", "#1E8A5C", 'font-weight="800"')),
  // Yatay / eğik atış
  atis: (p = {}) => {
    const yatay = p.tip === "yatay";
    const yol = yatay ? "M 40 40 Q 140 42 210 170" : "M 30 170 Q 130 -40 230 170";
    return S(260, 190, `<line x1="10" y1="170" x2="250" y2="170" stroke="#555" stroke-width="2"/>` + (yatay ? `<rect x="10" y="40" width="30" height="130" fill="#DDE1F5"/>` + yazi(14, 110, "h") : "") +
      `<path d="${yol}" fill="none" stroke="#3B4BD8" stroke-width="2.5" stroke-dasharray="6 4"/>` + (yatay ? ok(40, 40, 90, 40, "#E2465A") + yazi(60, 32, "v₀", "#E2465A", 'font-weight="800"') : ok(30, 170, 70, 120, "#E2465A") + yazi(60, 150, "v₀", "#E2465A", 'font-weight="800"') + yazi(110, 20, "h max", "#555")));
  },
  // Tork / kaldıraç
  tork: (p = {}) => S(260, 150, `<rect x="20" y="70" width="220" height="10" fill="#B5651D" rx="3"/><polygon points="130,80 115,115 145,115" fill="#555"/>
      ${ok(50, 30, 50, 70, "#E2465A")}${yazi(36, 24, p.f1 || "F₁ = 20 N", "#E2465A", 'font-weight="800"')}
      ${ok(210, 30, 210, 70, "#3B4BD8")}${yazi(180, 24, p.f2 || "F₂ = ?", "#3B4BD8", 'font-weight="800"')}
      ${yazi(70, 102, p.d1 || "2 m")}${yazi(160, 102, p.d2 || "1 m")}<line x1="50" y1="92" x2="128" y2="92" stroke="#999"/><line x1="132" y1="92" x2="210" y2="92" stroke="#999"/>`),
  // Elektrik alan çizgileri (iki yük)
  elektrikAlan: (p = {}) => {
    let c = "";
    for (let i = -2; i <= 2; i++) c += `<path d="M 70 ${95 + i * 6} C 110 ${95 + i * 30}, 150 ${95 + i * 30}, 190 ${95 + i * 6}" fill="none" stroke="#7B4FD6" stroke-width="1.5"/>`;
    return S(260, 190, c + `<circle cx="60" cy="95" r="16" fill="#E2465A"/>${yazi(54, 100, "+", "#fff", 'font-size="18" font-weight="900"')}
      <circle cx="200" cy="95" r="16" fill="#3B4BD8"/>${yazi(195, 100, "−", "#fff", 'font-size="18" font-weight="900"')}
      ${yazi(40, 140, p.q1 || "q₁")}${yazi(190, 140, p.q2 || "q₂")}${yazi(110, 180, p.d || "d", "#555")}`);
  },
  // Kondansatör
  kondansator: (p = {}) => S(260, 170, `<line x1="120" y1="30" x2="120" y2="120" stroke="#222" stroke-width="4"/><line x1="140" y1="30" x2="140" y2="120" stroke="#222" stroke-width="4"/>
      <polyline points="120,75 40,75 40,135 220,135 220,75 140,75" fill="none" stroke="#555" stroke-width="2"/>
      <line x1="115" y1="135" x2="115" y2="125" stroke="#222" stroke-width="3"/><line x1="125" y1="140" x2="125" y2="130" stroke="#222" stroke-width="2"/>
      ${yazi(100, 24, "+q", "#E2465A", 'font-weight="800"')}${yazi(142, 24, "−q", "#3B4BD8", 'font-weight="800"')}${yazi(108, 156, p.v || "V", "#222")}${yazi(122, 92, "d", "#555")}`),
  // Akım taşıyan tel ve manyetik alan
  manyetik: () => S(240, 190, `<line x1="120" y1="10" x2="120" y2="180" stroke="#B5651D" stroke-width="5"/>${ok(120, 120, 120, 40, "#E2465A", 3)}${yazi(126, 50, "I", "#E2465A", 'font-weight="900" font-size="16"')}
      <ellipse cx="120" cy="100" rx="70" ry="20" fill="none" stroke="#3B4BD8" stroke-width="2"/><ellipse cx="120" cy="100" rx="40" ry="11" fill="none" stroke="#3B4BD8" stroke-width="2"/>
      ${ok(60, 110, 50, 104, "#3B4BD8")}${yazi(186, 128, "B", "#3B4BD8", 'font-weight="900" font-size="16"')}`),
  // Basit devre
  devre: (p = {}) => {
    const r = (x, y, e) => `<polyline points="${x},${y} ${x + 8},${y - 8} ${x + 16},${y + 8} ${x + 24},${y - 8} ${x + 32},${y + 8} ${x + 40},${y}" fill="none" stroke="#222" stroke-width="2"/>${yazi(x + 8, y - 14, e, "#3B4BD8", 'font-weight="800"')}`;
    return S(260, 170, `<polyline points="40,40 80,40" stroke="#555" stroke-width="2" fill="none"/>${r(80, 40, p.r1 || "2 Ω")}<polyline points="120,40 160,40" stroke="#555" stroke-width="2" fill="none"/>${r(160, 40, p.r2 || "4 Ω")}
      <polyline points="200,40 220,40 220,140 40,140 40,40" stroke="#555" stroke-width="2" fill="none"/>
      <line x1="122" y1="128" x2="122" y2="152" stroke="#222" stroke-width="3"/><line x1="134" y1="133" x2="134" y2="147" stroke="#222" stroke-width="3"/><rect x="123" y="130" width="10" height="20" fill="#fff"/>
      <line x1="122" y1="128" x2="122" y2="152" stroke="#222" stroke-width="3"/><line x1="134" y1="133" x2="134" y2="147" stroke="#222" stroke-width="3"/>${yazi(112, 168, p.v || "12 V", "#E2465A", 'font-weight="800"')}`);
  },
  // İnce kenarlı mercek
  // Mercek: tip "ince" (yakınsak) veya "kalin" (ıraksak)
  mercek: (p = {}) => {
    const ince = p.tip !== "kalin";
    const sekil = ince ? `<path d="M 140 20 Q 165 90 140 160 Q 115 90 140 20 Z" fill="#E3EEFF" stroke="#2C7BB6" stroke-width="2"/>`
      : `<path d="M 125 20 L 155 20 Q 141 90 155 160 L 125 160 Q 139 90 125 20 Z" fill="#E3EEFF" stroke="#2C7BB6" stroke-width="2"/>`;
    const isin = ince ? `<line x1="140" y1="50" x2="250" y2="138" stroke="#F0A500" stroke-width="2"/>`
      : `<line x1="140" y1="50" x2="215" y2="-10" stroke="#F0A500" stroke-width="2"/><line x1="90" y1="90" x2="140" y2="50" stroke="#F0A500" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    return S(280, 170, `<line x1="10" y1="90" x2="270" y2="90" stroke="#999"/>` + sekil +
      `<circle cx="90" cy="90" r="3" fill="#222"/><circle cx="190" cy="90" r="3" fill="#222"/>${yazi(84, 108, "F")}${yazi(186, 108, "F")}` +
      ok(40, 90, 40, 50, "#E2465A", 3) + `<line x1="40" y1="50" x2="140" y2="50" stroke="#F0A500" stroke-width="2"/>` + isin +
      yazi(22, 44, "cisim", "#E2465A", 'font-size="11"') + yazi(200, 160, ince ? "ince kenarlı" : "kalın kenarlı", "#2C7BB6", 'font-size="11" font-weight="800"'));
  },
  // Kırılma
  kirilma: (p = {}) => S(240, 200, `<rect x="0" y="100" width="240" height="100" fill="#E3EEFF"/><line x1="0" y1="100" x2="240" y2="100" stroke="#2C7BB6" stroke-width="2"/>
      <line x1="120" y1="10" x2="120" y2="190" stroke="#999" stroke-dasharray="5 4"/>${ok(50, 30, 120, 100, "#F0A500", 2.5)}${ok(120, 100, 160, 185, "#F0A500", 2.5)}
      ${yazi(10, 90, p.n1 || "n₁ (hava)")}${yazi(10, 190, p.n2 || "n₂ (su)")}${yazi(96, 70, "θ₁")}${yazi(128, 140, "θ₂")}`),
  // Düz / çukur ayna
  cukurAyna: () => S(260, 170, `<path d="M 220 20 Q 190 85 220 150" fill="none" stroke="#2C7BB6" stroke-width="4"/><line x1="10" y1="85" x2="230" y2="85" stroke="#999"/>
      <circle cx="150" cy="85" r="3" fill="#222"/><circle cx="80" cy="85" r="3" fill="#222"/>${yazi(146, 102, "F")}${yazi(76, 102, "M")}
      ${ok(40, 85, 40, 50, "#E2465A", 3)}<line x1="40" y1="50" x2="205" y2="50" stroke="#F0A500" stroke-width="2"/><line x1="205" y1="50" x2="60" y2="150" stroke="#F0A500" stroke-width="2"/>`),
  // Tepkime potansiyel enerji diyagramı
  enerjiDiyagram: (p = {}) => {
    const ekz = p.tip !== "endo";
    const y1 = ekz ? 110 : 140, y2 = ekz ? 150 : 100;
    return S(270, 200, eksen(40, 180, 220, 170) + `<path d="M 50 ${y1} L 90 ${y1} C 120 ${y1}, 120 40, 145 40 C 170 40, 170 ${y2}, 200 ${y2} L 245 ${y2}" fill="none" stroke="#1E8A5C" stroke-width="3"/>
      ${p.katalizor ? `<path d="M 90 ${y1} C 120 ${y1}, 120 80, 145 80 C 170 80, 170 ${y2}, 200 ${y2}" fill="none" stroke="#E2465A" stroke-width="2" stroke-dasharray="6 4"/>${yazi(150, 96, "katalizörlü", "#E2465A", 'font-size="11"')}` : ""}
      ${yazi(52, y1 - 6, "Girenler", "#222", 'font-size="11"')}${yazi(200, y2 - 6, "Ürünler", "#222", 'font-size="11"')}${yazi(130, 32, "Aktifleşmiş kompleks", "#555", 'font-size="10"')}
      ${yazi(4, 20, "PE", "#555", 'font-size="11"')}${yazi(180, 196, "Tepkime koordinatı", "#555", 'font-size="10"')}`);
  },
  // Derişim-zaman (denge)
  dengeGrafik: () => S(270, 200, eksen(40, 170, 220, 160) + `<path d="M 40 30 C 90 100, 120 110, 160 112 L 250 112" fill="none" stroke="#E2465A" stroke-width="3"/>
      <path d="M 40 170 C 90 110, 120 92, 160 90 L 250 90" fill="none" stroke="#3B4BD8" stroke-width="3"/><line x1="160" y1="20" x2="160" y2="170" stroke="#999" stroke-dasharray="4 3"/>
      ${yazi(200, 128, "Girenler", "#E2465A", 'font-weight="800"')}${yazi(200, 84, "Ürünler", "#3B4BD8", 'font-weight="800"')}${yazi(140, 190, "denge", "#555")}${yazi(4, 22, "Derişim", "#555", 'font-size="11"')}`),
  // Gaz – piston
  gazPiston: (p = {}) => S(220, 190, `<rect x="60" y="30" width="100" height="140" fill="none" stroke="#333" stroke-width="3"/><rect x="62" y="${p.y || 80}" width="96" height="12" fill="#888"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${75 + (i % 4) * 22}" cy="${(p.y || 80) + 30 + Math.floor(i / 4) * 24}" r="5" fill="#2C7BB6"/>`).join("")}
      ${ok(110, (p.y || 80) - 40, 110, (p.y || 80) - 2, "#E2465A")}${yazi(118, (p.y || 80) - 22, "P", "#E2465A", 'font-weight="800"')}${yazi(166, 150, p.not || "T sabit", "#555", 'font-size="11"')}`),
  // Nöron
  noron: () => S(300, 140, `<circle cx="60" cy="70" r="26" fill="#FDE6DE" stroke="#C2368F" stroke-width="2"/><circle cx="60" cy="70" r="8" fill="#C2368F"/>
      ${[[-1, -1], [-1, 1], [0, -1.2], [0, 1.2], [-1.3, 0]].map(([a, b]) => `<line x1="${60 + a * 22}" y1="${70 + b * 22}" x2="${60 + a * 48}" y2="${70 + b * 48}" stroke="#C2368F" stroke-width="2"/>`).join("")}
      <line x1="86" y1="70" x2="250" y2="70" stroke="#C2368F" stroke-width="3"/>${[110, 145, 180, 215].map((x) => `<rect x="${x}" y="62" width="26" height="16" rx="8" fill="#FFE9A8" stroke="#B5651D"/>`).join("")}
      <path d="M 250 70 l 25 -18 M 250 70 l 25 0 M 250 70 l 25 18" stroke="#C2368F" stroke-width="2"/>${yazi(30, 120, "Dendrit / Hücre gövdesi", "#555", 'font-size="10"')}${yazi(130, 100, "Akson + miyelin kılıf", "#555", 'font-size="10"')}${yazi(238, 120, "Akson ucu", "#555", 'font-size="10"')}`),
  // Refleks yayı
  refleks: () => {
    const k = (x, y, t, r) => `<rect x="${x}" y="${y}" width="88" height="34" rx="10" fill="${r}"/>${yazi(x + 8, y + 22, t, "#fff", 'font-size="11" font-weight="800"')}`;
    return S(300, 150, k(6, 20, "Reseptör", "#2C7BB6") + k(106, 20, "Duyu nöronu", "#7B4FD6") + k(206, 20, "Omurilik", "#C2368F") + k(106, 96, "Motor nöron", "#7B4FD6") + k(6, 96, "Kas (efektör)", "#1E8A5C") +
      ok(94, 37, 104, 37) + ok(194, 37, 204, 37) + ok(250, 54, 196, 100) + ok(106, 113, 96, 113));
  },
  // Geri bildirim döngüsü
  geriBildirim: (p = {}) => {
    const k = (x, y, t, r) => `<rect x="${x}" y="${y}" width="110" height="34" rx="10" fill="${r}"/>${yazi(x + 8, y + 22, t, "#fff", 'font-size="11" font-weight="800"')}`;
    return S(300, 170, k(95, 8, p.a || "Uyarı (kan şekeri ↑)", "#E2465A") + k(185, 68, p.b || "Pankreas: insülin", "#7B4FD6") + k(95, 128, p.c || "Kan şekeri ↓", "#1E8A5C") + k(5, 68, p.d || "Normal düzey", "#2C7BB6") +
      ok(205, 42, 235, 66) + ok(235, 102, 205, 126) + ok(95, 128, 65, 104) + ok(65, 66, 95, 44));
  },
  // Kas lifi (sarkomer)
  sarkomer: (p = {}) => {
    const kas = p.kasili;
    const d = kas ? 30 : 0;
    return S(300, 120, `<line x1="${20 + d}" y1="20" x2="${20 + d}" y2="100" stroke="#222" stroke-width="4"/><line x1="${280 - d}" y1="20" x2="${280 - d}" y2="100" stroke="#222" stroke-width="4"/>
      ${[35, 60, 85].map((y) => `<line x1="${20 + d}" y1="${y}" x2="${130 + d}" y2="${y}" stroke="#2C7BB6" stroke-width="3"/><line x1="${170 - d}" y1="${y}" x2="${280 - d}" y2="${y}" stroke="#2C7BB6" stroke-width="3"/>`).join("")}
      ${[47, 72].map((y) => `<line x1="90" y1="${y}" x2="210" y2="${y}" stroke="#E2465A" stroke-width="6"/>`).join("")}
      ${yazi(20 + d - 6, 116, "Z")}${yazi(280 - d - 6, 116, "Z")}${yazi(130, 16, kas ? "kasılmış" : "gevşek", "#555")}`);
  },
  // Zaman çizelgesi (tarih)
  zamanCizelgesi: (p = {}) => {
    const o = p.olaylar || [["1683", "II. Viyana"], ["1699", "Karlofça"], ["1718", "Pasarofça"], ["1774", "Küçük Kaynarca"]];
    const adim = 240 / (o.length - 1);
    return S(320, 110, `<line x1="20" y1="50" x2="270" y2="50" stroke="#B5651D" stroke-width="4"/>` + o.map(([y, t], i) => `<circle cx="${25 + i * adim}" cy="50" r="7" fill="#B5651D"/>${yazi(10 + i * adim, 30, y, "#222", 'font-weight="800"')}${yazi(4 + i * adim, 78, t, "#555", 'font-size="11"')}`).join(""));
  }
};

export function sekilCiz(s) {
  if (!s) return "";
  const t = typeof s === "string" ? s : s.t;
  const f = SEKILLER[t];
  return f ? f(typeof s === "string" ? {} : s) : "";
}
