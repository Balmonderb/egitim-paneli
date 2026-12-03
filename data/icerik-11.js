// 11. sınıf (Sayısal) içerik – Türkiye Yüzyılı Maarif Modeli 2026-2027 tema/ünite başlıklarına göre.
// Bilgi kartları ve sorular bu panel için özgün yazılmıştır.
// Yapı: ders → uniteler → konular { id, ad, bilgi[], formul[], sorular[{ s, c[], d (doğru şık 0=A), a (çözüm), sekil }] }
(function () {
const K = (id, ad, bilgi, formul, sorular) => ({ id, ad, bilgi, formul, sorular });
const Q = (s, c, d, a, sekil) => ({ s, c, d, a, sekil });
const D = [];
D.push({ id: "mat", ad: "Matematik", kisa: "MAT", renk: "#3B4BD8", uniteler: [
 { ad: "Nicelikler ve Değişimler", konular: [
  K("mat-aci", "Açı ölçüleri ve birim çember", [
    "Bir tam tur 360° = 2π radyandır. Dereceyi radyana çevirmek için π/180 ile çarparız.",
    "Birim çember: merkezi orijin, yarıçapı 1 olan çember. Üzerindeki P(x, y) noktası için x = cos α, y = sin α olur.",
    "Esas ölçü: Açının 360°'ye bölümünden kalan değerdir (0° ≤ esas ölçü < 360°). Negatif açılarda 360°'nin katı eklenir.",
    "İşaretler: I. bölgede hepsi pozitif, II. bölgede sin, III. bölgede tan ve cot, IV. bölgede cos pozitiftir."
  ], ["π rad = 180°", "sin²x + cos²x = 1"], [
    Q("150° kaç radyandır?", ["π/6", "2π/3", "5π/6", "3π/4", "7π/6"], 2, "150 · π/180 = 5π/6"),
    Q("1110° açısının esas ölçüsü kaç derecedir?", ["30°", "60°", "90°", "120°", "150°"], 0, "1110 = 3·360 + 30 → esas ölçü 30°"),
    Q("Şekildeki birim çemberde OP yarıçapı pozitif x ekseniyle 120° açı yapıyor. P noktasının koordinatları nedir?", ["(1/2, √3/2)", "(−1/2, √3/2)", "(−√3/2, 1/2)", "(−1/2, −√3/2)", "(√3/2, −1/2)"], 1, "P = (cos 120°, sin 120°) = (−1/2, √3/2). II. bölgede x negatif, y pozitiftir.", { t: "birimCember", aci: 120, etiket: "120°" })
  ]),
  K("mat-trig", "Trigonometrik oranlar ve fonksiyonlar", [
    "Dik üçgende: sin = karşı / hipotenüs, cos = komşu / hipotenüs, tan = karşı / komşu, cot = komşu / karşı.",
    "tan x = sin x / cos x ve cot x = 1 / tan x.",
    "Bütünler açılar: sin(180° − x) = sin x, cos(180° − x) = −cos x.",
    "Tümler açılar: sin x = cos(90° − x). Örneğin sin 30° = cos 60°."
  ], ["sin 30° = 1/2   cos 30° = √3/2", "sin 45° = cos 45° = √2/2", "tan 45° = 1   tan 60° = √3"], [
    Q("Şekildeki dik üçgende θ açısının komşu dik kenarı 8, karşı dik kenarı 6 birimdir. sin θ kaçtır?", ["3/5", "4/5", "3/4", "4/3", "5/3"], 0, "Hipotenüs √(8² + 6²) = 10. sin θ = karşı / hipotenüs = 6/10 = 3/5", { t: "dikUcgen", alt: "8", sol: "6", hip: "c" }),
    Q("x dar açı ve sin x = 3/5 ise tan x kaçtır?", ["4/5", "3/4", "4/3", "5/4", "3/5"], 1, "Kenarlar 3-4-5 üçgeni: cos x = 4/5, tan x = 3/4"),
    Q("cos 120° + sin 150° toplamı kaçtır?", ["−1", "−1/2", "0", "1/2", "1"], 2, "cos 120° = −1/2, sin 150° = 1/2 → toplam 0")
  ]),
  K("mat-trig-grafik", "Trigonometrik fonksiyonların grafikleri", [
    "sin x ve cos x fonksiyonlarının esas periyodu 2π, tan x ve cot x fonksiyonlarınınki π'dir.",
    "f(x) = a·sin(bx + c) + d için genlik |a|, esas periyot 2π/|b|'dir. d grafiği yukarı-aşağı kaydırır.",
    "sin x ve cos x'in değer kümesi [−1, 1] aralığıdır; bu yüzden a·sin x + d'nin en büyük değeri |a| + d olur."
  ], ["T = 2π / |b|   (sin, cos)", "T = π / |b|   (tan, cot)"], [
    Q("f(x) = 3sin(4x − 1) + 2 fonksiyonunun esas periyodu kaçtır?", ["π/4", "π/2", "π", "2π", "4π"], 1, "T = 2π / 4 = π/2"),
    Q("f(x) = 2 − 5cos x fonksiyonunun alabileceği en büyük değer kaçtır?", ["−3", "2", "5", "7", "10"], 3, "cos x = −1 olunca f = 2 + 5 = 7"),
    Q("Aşağıdaki fonksiyonlardan hangisinin esas periyodu π'dir?", ["sin x", "cos 2x", "tan 2x", "cos(x/2)", "sin 3x"], 1, "cos 2x için T = 2π/2 = π. tan 2x'in periyodu π/2'dir.")
  ]),
  K("mat-ustel", "Üstel fonksiyonlar", [
    "f(x) = aˣ (a > 0, a ≠ 1) üstel fonksiyondur. a > 1 ise artan, 0 < a < 1 ise azalandır.",
    "Tüm üstel fonksiyonların grafiği (0, 1) noktasından geçer; değer kümesi pozitif gerçek sayılardır.",
    "Nüfus artışı, bileşik faiz ve radyoaktif bozunma üstel modellerle anlatılır."
  ], ["aᵐ · aⁿ = aᵐ⁺ⁿ", "(aᵐ)ⁿ = aᵐ·ⁿ", "A = A₀ · (1 + r)ᵗ"], [
    Q("f(x) = 2ˣ⁺¹ ise f(3) kaçtır?", ["8", "9", "16", "32", "64"], 2, "f(3) = 2⁴ = 16"),
    Q("4ˣ = 32 ise x kaçtır?", ["2", "5/2", "3", "7/2", "4"], 1, "2²ˣ = 2⁵ → 2x = 5 → x = 5/2"),
    Q("Bir bakteri kültürü her saat 2 katına çıkıyor. Başlangıçta 300 bakteri varsa 5 saat sonra kaç bakteri olur?", ["3000", "4800", "6000", "9600", "19200"], 3, "300 · 2⁵ = 300 · 32 = 9600", "ustelLog")
  ]),
  K("mat-log", "Logaritma fonksiyonu", [
    "aˣ = b ise x = logₐ b'dir. Logaritma, üstel fonksiyonun tersidir; grafikleri y = x doğrusuna göre simetriktir.",
    "Taban 10 ise log, taban e ise ln yazılır.",
    "logₐ b'nin tanımlı olması için b > 0, a > 0 ve a ≠ 1 olmalıdır.",
    "logₐ 1 = 0 ve logₐ a = 1'dir."
  ], ["logₐ(x·y) = logₐx + logₐy", "logₐ(x/y) = logₐx − logₐy", "logₐ(xⁿ) = n · logₐx", "logₐb = log b / log a"], [
    Q("log₂ 32 + log₃ 9 işleminin sonucu kaçtır?", ["5", "6", "7", "8", "9"], 2, "log₂ 32 = 5, log₃ 9 = 2 → 7"),
    Q("log 2 ≈ 0,301 ise log 8 yaklaşık kaçtır?", ["0,602", "0,903", "1,204", "2,408", "3,010"], 1, "log 8 = 3·log 2 ≈ 0,903"),
    Q("f(x) = log₃(x − 2) fonksiyonunun en geniş tanım kümesi nedir?", ["x > 0", "x > 2", "x ≥ 2", "x > 3", "Tüm gerçek sayılar"], 1, "x − 2 > 0 → x > 2", "ustelLog")
  ]),
  K("mat-bileske", "Fonksiyonlarla işlemler ve bileşke", [
    "(f + g)(x) = f(x) + g(x). İşlem sonucunun tanım kümesi, iki tanım kümesinin kesişimidir.",
    "(f∘g)(x) = f(g(x)): önce g, sonra f uygulanır.",
    "Bileşke işlemi genellikle değişmeli değildir: f∘g ile g∘f farklı olabilir.",
    "f∘f⁻¹ = f⁻¹∘f = I (birim fonksiyon)."
  ], ["(f∘g)(x) = f(g(x))", "(f∘g)⁻¹ = g⁻¹∘f⁻¹"], [
    Q("f(x) = 2x + 1 ve g(x) = x² ise (f∘g)(3) kaçtır?", ["13", "19", "49", "37", "10"], 1, "g(3) = 9 → f(9) = 19"),
    Q("f(x) = 2x + 1 ve g(x) = x² ise (g∘f)(3) kaçtır?", ["19", "36", "49", "64", "81"], 2, "f(3) = 7 → g(7) = 49"),
    Q("f(x) = 3x − 6 ise f⁻¹(x) nedir?", ["(x − 6)/3", "(x + 6)/3", "3x + 6", "x/3 − 6", "6 − 3x"], 1, "y = 3x − 6 → x = (y + 6)/3")
  ])
 ]},
 { ad: "Geometrik Şekiller", konular: [
  K("mat-cokgen", "Çokgenler", [
    "n kenarlı çokgenin iç açılar toplamı (n − 2)·180°, dış açılar toplamı her zaman 360°'dir.",
    "Köşegen sayısı n(n − 3)/2 formülüyle bulunur.",
    "Düzgün çokgende tüm kenarlar ve açılar eşittir; bir dış açı 360°/n'dir."
  ], ["İç açılar toplamı = (n − 2)·180°", "Köşegen sayısı = n(n − 3)/2"], [
    Q("Bir iç açısı 140° olan düzgün çokgen kaç kenarlıdır?", ["7", "8", "9", "10", "12"], 2, "Dış açı 40° → n = 360/40 = 9"),
    Q("Düzgün altıgenin köşegen sayısı kaçtır?", ["6", "8", "9", "12", "15"], 2, "6·3/2 = 9", { t: "cokgen", n: 6 }),
    Q("İç açıları toplamı 1260° olan çokgen kaç kenarlıdır?", ["9", "7", "8", "10", "11"], 0, "(n − 2)·180 = 1260 → n − 2 = 7 → n = 9")
  ]),
  K("mat-dortgen", "Dörtgenler", [
    "Her dörtgenin iç açıları toplamı 360°'dir.",
    "Köşegenleri e ve f, aralarındaki açı θ olan dörtgenin alanı (e·f·sin θ)/2'dir.",
    "Bir dörtgenin kenar orta noktaları birleştirilirse her zaman paralelkenar oluşur."
  ], ["Alan = (e · f · sin θ) / 2"], [
    Q("Bir dörtgenin üç iç açısı 80°, 95° ve 110° ise dördüncü açısı kaç derecedir?", ["75°", "65°", "70°", "80°", "85°"], 0, "360 − (80 + 95 + 110) = 75°"),
    Q("Köşegenleri 10 cm ve 12 cm, köşegenleri arasındaki açı 30° olan dörtgenin alanı kaç cm²'dir?", ["30", "60", "15", "45", "120"], 0, "(10·12·sin 30°)/2 = (120 · 1/2)/2 = 30"),
    Q("Bir dörtgenin kenar orta noktaları birleştirilerek oluşan dörtgen her zaman hangisidir?", ["Kare", "Dikdörtgen", "Paralelkenar", "Yamuk", "Deltoid"], 2, "Orta taban teoremi gereği karşılıklı kenarlar paralel olur (Varignon).")
  ]),
  K("mat-paralel", "Paralelkenar ve eşkenar dörtgen", [
    "Paralelkenarda karşılıklı kenarlar paralel ve eşit, karşılıklı açılar eşittir; ardışık iki açının toplamı 180°'dir.",
    "Paralelkenarın köşegenleri birbirini ortalar. Alan = taban × yükseklik.",
    "Eşkenar dörtgende dört kenar eşittir; köşegenler birbirini dik keser ve açıortaydır. Alan = e·f/2."
  ], ["Paralelkenar alanı = a · h", "Eşkenar dörtgen alanı = e · f / 2"], [
    Q("ABCD paralelkenarında m(A) = 3x + 10 ve m(B) = x + 30 ise x kaçtır?", ["25", "30", "35", "40", "45"], 2, "Ardışık açılar toplamı 180°: 4x + 40 = 180 → x = 35", { t: "dortgen", tip: "paralelkenar" }),
    Q("Köşegenleri 6 cm ve 8 cm olan eşkenar dörtgenin çevresi kaç cm'dir?", ["14", "20", "24", "28", "48"], 1, "Köşegenler dik ve birbirini ortalar: kenar = √(3² + 4²) = 5 → çevre 20", { t: "dortgen", tip: "eskenar", kosegen: true }),
    Q("Taban uzunluğu 12 cm ve bu tabana ait yüksekliği 5 cm olan paralelkenarın alanı kaç cm²'dir?", ["30", "34", "60", "72", "120"], 2, "12 · 5 = 60")
  ]),
  K("mat-yamuk", "Yamuk ve deltoid", [
    "Yamukta en az bir çift karşılıklı kenar paraleldir. Orta taban = (alt taban + üst taban)/2.",
    "İkizkenar yamukta taban açıları eşit, köşegenler eşit uzunluktadır.",
    "Deltoidde iki çift komşu kenar eşittir; köşegenler dik kesişir. Alan = e·f/2."
  ], ["Yamuk alanı = (a + c) · h / 2", "Orta taban = (a + c) / 2"], [
    Q("Tabanları 8 cm ve 14 cm, yüksekliği 6 cm olan yamuğun alanı kaç cm²'dir?", ["66", "44", "54", "84", "132"], 0, "(8 + 14)·6/2 = 66", { t: "dortgen", tip: "yamuk" }),
    Q("Tabanları 10 cm ve 18 cm olan yamuğun orta tabanı kaç cm'dir?", ["12", "13", "14", "16", "28"], 2, "(10 + 18)/2 = 14"),
    Q("Köşegenleri 10 cm ve 7 cm olan deltoidin alanı kaç cm²'dir?", ["17", "35", "70", "24", "49"], 1, "10 · 7 / 2 = 35")
  ]),
  K("mat-kare", "Dikdörtgen ve kare", [
    "Dikdörtgenin köşegenleri eşit uzunluktadır ve birbirini ortalar.",
    "Karede köşegenler eşit, dik kesişir ve açıortaydır. Kenarı a olan karenin köşegeni a√2'dir.",
    "Kare hem dikdörtgenin hem de eşkenar dörtgenin özel hâlidir."
  ], ["Kare köşegeni = a√2", "Dikdörtgen köşegeni = √(a² + b²)"], [
    Q("Kenarı 6 cm olan karenin köşegeni kaç cm'dir?", ["6", "6√2", "6√3", "12", "3√2"], 1, "a√2 = 6√2"),
    Q("Kenarları 5 cm ve 12 cm olan dikdörtgenin köşegeni kaç cm'dir?", ["13", "17", "11", "15", "60"], 0, "√(25 + 144) = 13"),
    Q("Çevresi 28 cm olan dikdörtgenin bir kenarı 10 cm ise alanı kaç cm²'dir?", ["28", "40", "48", "56", "100"], 1, "Diğer kenar 14 − 10 = 4 → alan 40")
  ])
 ]},
 { ad: "İstatistiksel Araştırma Süreci", konular: [
  K("mat-ist-surec", "Araştırma süreci ve değişkenler", [
    "İstatistiksel araştırma: soru oluşturma → veri toplama → verileri analize hazırlama → bulguları yorumlama.",
    "İki nicel değişkenli araştırmada biri açıklayıcı (bağımsız), diğeri yanıt (bağımlı) değişkendir.",
    "Örneklem, ana kütleyi temsil edecek şekilde seçilmelidir; aksi hâlde sonuçlar yanıltıcı olur."
  ], [], [
    Q("'Günlük çalışma süresi ile deneme neti arasında ilişki var mı?' araştırmasında bağımlı (yanıt) değişken hangisidir?", ["Çalışma süresi", "Deneme neti", "Öğrenci sayısı", "Okul türü", "Sınav tarihi"], 1, "Etkilenen değişken netlerdir."),
    Q("Aşağıdakilerden hangisi nicel (sayısal) bir değişkendir?", ["Göz rengi", "Doğduğu il", "Boy uzunluğu", "Tuttuğu takım", "Kan grubu"], 2, "Boy ölçülerek sayıyla ifade edilir; diğerleri kategoriktir.")
  ]),
  K("mat-ist-sacilim", "Saçılım grafiği ve ilişki", [
    "Saçılım grafiği iki nicel değişkenin ilişkisini noktalarla gösterir.",
    "Noktalar sağa doğru yükseliyorsa pozitif, alçalıyorsa negatif ilişki vardır; dağınıksa belirgin ilişki yoktur.",
    "İlişki (korelasyon) neden-sonuç (nedensellik) anlamına gelmez; ortak bir üçüncü etken olabilir."
  ], [], [
    Q("Grafikteki veriler için en uygun yorum hangisidir?", ["Güçlü pozitif ilişki vardır", "Negatif ilişki vardır", "İlişki yoktur", "Çalışma saati neti azaltır", "Veriler tek değişkenlidir"], 0, "Noktalar düzenli biçimde sağa yukarı gidiyor.", "sacilim"),
    Q("Dondurma satışları ile boğulma vakaları arasında pozitif ilişki bulunmuştur. En doğru yorum hangisidir?", ["Dondurma boğulmaya neden olur", "Boğulmalar dondurma satışını artırır", "İkisi de sıcak havadan etkilenebilir; ilişki nedensellik göstermez", "İlişki tesadüftür ve önemsizdir", "Veriler yanlış toplanmıştır"], 2, "Ortak etken (sıcak hava) iki değişkeni birlikte artırır.")
  ])
 ]}
]});
D.push({ id: "fiz", ad: "Fizik", kisa: "FİZ", renk: "#7B4FD6", uniteler: [
 { ad: "Kuvvet ve Hareket", konular: [
  K("fiz-vektor", "Vektörler", [
    "Vektörel büyüklüklerin (kuvvet, hız, ivme) büyüklüğü, doğrultusu ve yönü vardır; skaler büyüklüklerin (kütle, zaman) sadece büyüklüğü vardır.",
    "Aynı yönlü vektörlerin bileşkesi toplamları, zıt yönlülerinki farklarıdır.",
    "Dik iki vektörün bileşkesi Pisagor ile bulunur: R = √(A² + B²).",
    "İki vektörün bileşkesi |A − B| ≤ R ≤ A + B aralığındadır."
  ], ["R = √(A² + B² + 2AB·cos θ)", "|A − B| ≤ R ≤ A + B"], [
    Q("Şekilde birbirine dik A = 4 N ve B = 3 N kuvvetleri veriliyor. Bileşke kuvvet kaç N'dur?", ["1", "5", "7", "12", "25"], 1, "R = √(16 + 9) = 5 N", "vektor"),
    Q("6 N ve 8 N büyüklüğündeki iki kuvvetin bileşkesi aşağıdakilerden hangisi OLAMAZ?", ["2 N", "7 N", "10 N", "14 N", "15 N"], 4, "2 N ≤ R ≤ 14 N olmalı; 15 N bu aralığın dışında."),
    Q("Aynı yönlü 5 N ve 7 N'luk iki kuvvetin bileşkesi kaç N'dur?", ["2", "5", "7", "12", "35"], 3, "Aynı yön → topla: 12 N")
  ]),
  K("fiz-bagil", "Bağıl hareket", [
    "Bağıl hız, bir cismin başka bir gözlemciye göre hızıdır: v(bağıl) = v(cisim) − v(gözlemci).",
    "Aynı yönde giden araçlar birbirini hızları farkıyla, zıt yönde gidenler hızları toplamıyla görür.",
    "Nehirde yüzen kişinin yere göre hızı, kendi hızı ile akıntı hızının vektörel toplamıdır."
  ], ["v(A'ya göre B) = v(B) − v(A)"], [
    Q("Aynı yönde 90 km/h ile giden A aracı, 60 km/h ile giden B aracını hangi hızla görür?", ["30 km/h, A'nın hareket yönünün tersine", "30 km/h, A ile aynı yönde", "150 km/h", "60 km/h", "0"], 0, "v(B) − v(A) = 60 − 90 = −30 km/h: B, A'ya göre geriye gidiyor görünür."),
    Q("Zıt yönlerde 50 km/h ve 70 km/h ile giden iki aracın birbirine göre hızlarının büyüklüğü kaçtır?", ["20 km/h", "60 km/h", "70 km/h", "120 km/h", "3500 km/h"], 3, "Zıt yönlü: 50 + 70 = 120 km/h"),
    Q("Akıntı hızı 3 m/s olan nehirde, akıntıya dik doğrultuda suya göre 4 m/s hızla yüzen kişinin yere göre hızı kaç m/s'dir?", ["1", "3", "4", "5", "7"], 3, "√(3² + 4²) = 5 m/s")
  ]),
  K("fiz-newton", "Newton'un hareket yasaları", [
    "1. yasa (eylemsizlik): Net kuvvet sıfırsa cisim durur ya da sabit hızla gider.",
    "2. yasa: Net kuvvet = kütle × ivme (F = m·a). İvme, net kuvvetle aynı yöndedir.",
    "3. yasa: Etki-tepki kuvvetleri eşit büyüklükte, zıt yönlüdür ve farklı cisimlere etki eder.",
    "Sürtünme kuvveti harekete zıt yönlüdür: f = k·N."
  ], ["F(net) = m · a", "f(sürtünme) = k · N", "Eğik düzlem (sürtünmesiz): a = g · sin θ"], [
    Q("Sürtünmesiz yatay düzlemdeki 4 kg'lık cisme 20 N yatay kuvvet uygulanıyor. İvmesi kaç m/s²'dir?", ["4", "5", "16", "20", "80"], 1, "a = F/m = 20/4 = 5 m/s²"),
    Q("Sürtünmesiz ve eğim açısı 37° olan eğik düzlemde serbest bırakılan cismin ivmesi kaç m/s²'dir? (g = 10 m/s², sin 37° = 0,6)", ["4", "6", "8", "10", "12"], 1, "a = g·sin 37° = 10 · 0,6 = 6 m/s²", { t: "egikDuzlem", aci: "37°" }),
    Q("2 kg'lık cisme 30 N'luk kuvvet uygulanıyor; sürtünme kuvveti 10 N'dur. Cismin ivmesi kaç m/s²'dir?", ["5", "10", "15", "20", "40"], 1, "F(net) = 30 − 10 = 20 N → a = 20/2 = 10 m/s²")
  ]),
  K("fiz-ivmeli", "Sabit ivmeli hareket", [
    "Sabit ivmeli harekette hız her saniye eşit miktarda değişir.",
    "Hız-zaman grafiğinin altındaki alan yer değiştirmeyi, eğimi ivmeyi verir.",
    "Serbest düşmede ivme yer çekimi ivmesidir (g ≈ 10 m/s²); hava direnci ihmal edilir."
  ], ["v = v₀ + a·t", "x = v₀·t + ½·a·t²", "v² = v₀² + 2·a·x"], [
    Q("Durgun hâlden 2 m/s² ivmeyle harekete geçen araç 5 saniyede kaç m yol alır?", ["10", "20", "25", "50", "100"], 2, "x = ½ · 2 · 5² = 25 m"),
    Q("20 m/s hızla giden araç düzgün yavaşlayarak 4 s'de duruyor. Durana kadar kaç m yol alır?", ["20", "40", "60", "80", "160"], 1, "Ortalama hız (20 + 0)/2 = 10 m/s → 10 · 4 = 40 m"),
    Q("Serbest bırakılan cismin 3. saniye sonundaki hızı kaç m/s'dir? (g = 10 m/s²)", ["10", "15", "30", "45", "90"], 2, "v = g·t = 30 m/s")
  ]),
  K("fiz-atis", "Atış hareketleri", [
    "Yatay atışta cisim yatayda sabit hızla, düşeyde serbest düşme gibi hareket eder; iki hareket birbirinden bağımsızdır.",
    "Düşey yukarı atışta tepe noktasında hız sıfırdır; çıkış ve iniş süreleri eşittir.",
    "Eğik atışta tepe noktasında sadece yatay hız bileşeni (v₀·cos α) kalır."
  ], ["Yatay atış: h = ½·g·t², x = v₀·t", "Düşey atış: h(max) = v₀² / (2g)", "Eğik atış: v(x) = v₀·cos α"], [
    Q("80 m yükseklikten 10 m/s hızla yatay atılan cisim, atıldığı noktadan yatayda kaç m uzağa düşer? (g = 10 m/s²)", ["20", "40", "60", "80", "100"], 1, "80 = 5t² → t = 4 s; x = 10 · 4 = 40 m", { t: "atis", tip: "yatay" }),
    Q("30 m/s hızla düşey yukarı atılan cisim en fazla kaç m yükselir? (g = 10 m/s²)", ["15", "30", "45", "60", "90"], 2, "h = v₀²/2g = 900/20 = 45 m"),
    Q("Eğik atılan bir cismin tepe noktasındaki hızı için hangisi doğrudur?", ["Sıfırdır", "Atış hızına eşittir", "Atış hızının yatay bileşenine eşittir", "Atış hızının düşey bileşenine eşittir", "Atış hızının iki katıdır"], 2, "Tepede düşey hız sıfır, yatay hız değişmez.", { t: "atis" })
  ]),
  K("fiz-enerji", "İş, enerji ve güç", [
    "İş: kuvvet ile kuvvet doğrultusundaki yer değiştirmenin çarpımıdır (W = F·d). Birimi joule (J).",
    "Kinetik enerji ½mv², yer çekimi potansiyel enerjisi mgh'dir.",
    "Sürtünme yoksa mekanik enerji korunur: KE + PE = sabit.",
    "Güç, birim zamanda yapılan iştir (P = W/t). Birimi watt (W)."
  ], ["W = F · d", "KE = ½ · m · v²", "PE = m · g · h", "P = W / t"], [
    Q("2 kg'lık cisim 10 m yükseklikten serbest bırakılıyor. Yere çarpma hızı kaç m/s'dir? (g = 10 m/s², hava direnci yok)", ["10", "10√2", "20", "14√2", "100"], 1, "mgh = ½mv² → v = √(2gh) = √200 = 10√2 m/s"),
    Q("4 kg kütleli ve 3 m/s hızla giden cismin kinetik enerjisi kaç J'dür?", ["6", "12", "18", "36", "72"], 2, "½ · 4 · 9 = 18 J"),
    Q("Bir motor 20 saniyede 600 J iş yapıyor. Gücü kaç W'tır?", ["12", "30", "60", "580", "12000"], 1, "P = 600/20 = 30 W")
  ]),
  K("fiz-momentum", "İtme ve momentum", [
    "Momentum p = m·v vektörel bir büyüklüktür.",
    "İtme, kuvvet ile etki süresinin çarpımıdır (I = F·Δt) ve momentumdaki değişime eşittir.",
    "Dış kuvvet yoksa sistemin toplam momentumu korunur (çarpışmalar, patlamalar)."
  ], ["p = m · v", "F · Δt = Δp", "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'"], [
    Q("5 m/s hızla gelen 2 kg'lık top durduruluyor. Topa uygulanan itmenin büyüklüğü kaç N·s'dir?", ["2", "5", "7", "10", "25"], 3, "Δp = 2 · 5 = 10 N·s"),
    Q("4 m/s hızla giden 3 kg'lık araba, duran 1 kg'lık arabaya çarpıp yapışıyor. Ortak hızları kaç m/s olur?", ["1", "2", "3", "4", "12"], 2, "3 · 4 = 4 · v → v = 3 m/s"),
    Q("Bir cisme 0,2 saniye boyunca 50 N kuvvet uygulanıyor. İtme kaç N·s'dir?", ["0,4", "2,5", "10", "50", "250"], 2, "I = 50 · 0,2 = 10 N·s")
  ]),
  K("fiz-tork", "Tork ve denge", [
    "Tork (dönme etkisi) = kuvvet × dönme noktasına dik uzaklık (τ = F·d).",
    "Bir cisim dengedeyse hem net kuvvet hem net tork sıfırdır.",
    "Kütle merkezi, cismin tüm kütlesinin toplanmış gibi düşünülebildiği noktadır."
  ], ["τ = F · d", "Denge: ΣF = 0 ve Στ = 0"], [
    Q("Şekildeki çubuk dengededir. F₂ kuvveti kaç N'dur?", ["10", "20", "30", "40", "60"], 3, "20 · 2 = F₂ · 1 → F₂ = 40 N", "tork"),
    Q("30 N'luk kuvvet, 0,5 m uzunluğundaki anahtarın ucuna dik uygulanıyor. Tork kaç N·m'dir?", ["15", "29,5", "30", "60", "150"], 0, "τ = 30 · 0,5 = 15 N·m"),
    Q("Kütle merkezi ile ilgili hangisi doğrudur?", ["Her zaman cismin içindedir", "Simetrik ve türdeş cisimlerde geometrik merkezdedir", "Cismin en ağır parçasının ucundadır", "Cisim hareket edince yok olur", "Sadece küresel cisimlerde bulunur"], 1, "Türdeş ve simetrik cisimlerde geometrik merkezdedir; halka gibi cisimlerde cismin dışında bile olabilir.")
  ])
 ]},
 { ad: "Elektrik ve Manyetizma", konular: [
  K("fiz-coulomb", "Elektriksel kuvvet (Coulomb)", [
    "Aynı işaretli yükler birbirini iter, zıt işaretli yükler çeker.",
    "Elektriksel kuvvet yüklerin çarpımıyla doğru, aralarındaki uzaklığın karesiyle ters orantılıdır.",
    "k ≈ 9·10⁹ N·m²/C² (boşluk için)."
  ], ["F = k · q₁ · q₂ / d²"], [
    Q("İki noktasal yük arasındaki uzaklık 2 katına çıkarılırsa aralarındaki elektriksel kuvvet ne olur?", ["2 katına çıkar", "4 katına çıkar", "Değişmez", "Yarıya iner", "Dörtte birine iner"], 4, "F ∝ 1/d² → (1/2)² = 1/4", "elektrikAlan"),
    Q("Uzaklık değişmeden her iki yük 2 katına çıkarılırsa kuvvet kaç katına çıkar?", ["1", "2", "4", "8", "16"], 2, "F ∝ q₁q₂ → 2 · 2 = 4"),
    Q("Şekildeki + ve − yükler için hangisi doğrudur?", ["Birbirini iterler", "Birbirini çekerler", "Aralarında kuvvet yoktur", "Sadece + yük kuvvet uygular", "Kuvvet uzaklıktan bağımsızdır"], 1, "Zıt işaretli yükler çeker.", "elektrikAlan")
  ]),
  K("fiz-alan", "Elektrik alan", [
    "Elektrik alan, birim pozitif yüke etki eden kuvvettir (E = F/q). Birimi N/C.",
    "Alan çizgileri pozitif yükten çıkar, negatif yüke girer; çizgilerin sık olduğu yerde alan şiddetlidir.",
    "Noktasal yükün alanı uzaklığın karesiyle ters orantılıdır: E = k·q/d²."
  ], ["E = F / q", "E = k · q / d²"], [
    Q("Elektrik alan çizgileri için hangisi doğrudur?", ["Negatif yükten çıkar", "Pozitif yükten çıkıp negatif yüke girer", "Birbirini keser", "Kapalı halkalar oluşturur", "Yükten bağımsızdır"], 1, "Çizgiler + yükten başlar, − yükte biter ve kesişmez.", "elektrikAlan"),
    Q("2·10⁻⁶ C'luk yüke 6 N kuvvet etkiyorsa o noktadaki elektrik alan kaç N/C'dur?", ["3·10⁻⁶", "1,2·10⁻⁵", "3·10⁶", "12·10⁶", "6·10⁶"], 2, "E = 6 / (2·10⁻⁶) = 3·10⁶ N/C"),
    Q("Noktasal yükten uzaklık 3 katına çıkarsa elektrik alan şiddeti ne olur?", ["3 katı", "9 katı", "1/3'ü", "1/9'u", "Değişmez"], 3, "E ∝ 1/d² → 1/9")
  ]),
  K("fiz-potansiyel", "Elektriksel potansiyel ve iş", [
    "Elektriksel potansiyel, birim yük başına potansiyel enerjidir; birimi volt (V = J/C).",
    "Yükü potansiyel farkı olan iki nokta arasında taşımak için yapılan iş W = q·ΔV'dir.",
    "Paralel levhalar arasındaki düzgün elektrik alan E = V/d'dir."
  ], ["V = k · q / d", "W = q · ΔV", "E = V / d"], [
    Q("Aralarında 0,02 m uzaklık bulunan paralel levhalar 12 V'luk üretece bağlanıyor. Levhalar arasındaki elektrik alan kaç V/m'dir?", ["0,24", "6", "60", "240", "600"], 4, "E = 12 / 0,02 = 600 V/m"),
    Q("2 C'luk yük, potansiyel farkı 5 V olan iki nokta arasında taşınıyor. Yapılan iş kaç J'dür?", ["2,5", "3", "7", "10", "25"], 3, "W = 2 · 5 = 10 J"),
    Q("1 elektronvolt (eV) neyin birimidir?", ["Yükün", "Akımın", "Enerjinin", "Direncin", "Elektrik alanın"], 2, "1 eV ≈ 1,6·10⁻¹⁹ J; bir enerji birimidir.")
  ]),
  K("fiz-kondansator", "Kondansatörler", [
    "Kondansatör (sığaç), elektrik yükünü ve enerjisini depolar.",
    "Sığa C = q/V'dir; birimi farad (F).",
    "Paralel levhalı kondansatörde sığa levha alanıyla doğru, levhalar arası uzaklıkla ters orantılıdır: C = ε·A/d.",
    "Depolanan enerji E = ½·C·V²'dir."
  ], ["C = q / V", "C = ε · A / d", "E = ½ · C · V²"], [
    Q("Sığası 4 μF olan kondansatör 10 V'a bağlanıyor. Depoladığı yük kaç μC'dur?", ["0,4", "2,5", "14", "40", "400"], 3, "q = C·V = 4 · 10 = 40 μC", "kondansator"),
    Q("Paralel levhalı kondansatörde levhalar arası uzaklık 2 katına çıkarılırsa sığa ne olur?", ["2 katına çıkar", "4 katına çıkar", "Yarıya iner", "Dörtte birine iner", "Değişmez"], 2, "C ∝ 1/d → yarıya iner"),
    Q("2 μF'lık kondansatör 10 V'a bağlıysa depolanan enerji kaç μJ'dür?", ["10", "20", "100", "200", "1000"], 2, "E = ½ · 2 · 10² = 100 μJ")
  ]),
  K("fiz-manyetik", "Manyetizma ve manyetik kuvvet", [
    "Akım taşıyan düz telin etrafında, tel merkezli çember şeklinde manyetik alan oluşur; yönü sağ el kuralıyla bulunur.",
    "Düz telin alanı akımla doğru, uzaklıkla ters orantılıdır: B = 2k·I/d (k = 10⁻⁷).",
    "Manyetik alandaki akımlı tele F = B·I·L·sin θ kuvveti etki eder.",
    "Yüklü parçacığa etki eden manyetik kuvvet hıza diktir; hızın büyüklüğünü değil yönünü değiştirir."
  ], ["B = 2k · I / d", "F = B · I · L · sin θ", "F = q · v · B · sin θ"], [
    Q("Akım taşıyan düz telden uzaklık 2 katına çıkarsa manyetik alan ne olur?", ["2 katına çıkar", "4 katına çıkar", "Yarıya iner", "Dörtte birine iner", "Değişmez"], 2, "B ∝ 1/d", "manyetik"),
    Q("0,5 T'lık manyetik alana dik konulan 0,2 m'lik telden 4 A akım geçiyor. Tele etki eden kuvvet kaç N'dur?", ["0,1", "0,4", "1", "2,5", "10"], 1, "F = 0,5 · 4 · 0,2 = 0,4 N"),
    Q("Düzgün manyetik alana dik giren yüklü parçacık için hangisi doğrudur?", ["Hızı artar", "Hızı azalır", "Hızının büyüklüğü değişmez, yönü değişir", "Durur", "Doğrusal hareketine devam eder"], 2, "Kuvvet hıza dik olduğundan iş yapmaz; parçacık çembersel yörünge izler.")
  ]),
  K("fiz-induksiyon", "İndüksiyon ve alternatif akım", [
    "Bir bobinden geçen manyetik akı değişirse bobinde indüksiyon EMK'sı oluşur (Faraday).",
    "Lenz kuralı: İndüksiyon akımı, kendisini oluşturan akı değişimine karşı koyacak yöndedir.",
    "Jeneratörler alternatif akım üretir. Türkiye'de şebeke frekansı 50 Hz'dir.",
    "Transformatörler gerilimi sarım sayısı oranında değiştirir; sadece alternatif akımla çalışır."
  ], ["ε = −N · ΔΦ / Δt", "Vp / Vs = Np / Ns", "V(etkin) = V(max) / √2"], [
    Q("Primer sarım sayısı 1100, sekonder sarım sayısı 100 olan ideal transformatörün primerine 220 V uygulanıyor. Sekonder gerilim kaç V'tur?", ["10", "20", "100", "220", "2420"], 1, "220/Vs = 1100/100 → Vs = 20 V"),
    Q("50 sarımlı bobinden geçen akı 0,1 s'de 0,6 Wb'den 0,2 Wb'ye düşüyor. İndüksiyon EMK'sının büyüklüğü kaç V'tur?", ["4", "20", "40", "200", "400"], 3, "ε = 50 · 0,4 / 0,1 = 200 V"),
    Q("Frekansı 50 Hz olan alternatif akımın periyodu kaç saniyedir?", ["0,002", "0,02", "0,2", "2", "50"], 1, "T = 1/f = 1/50 = 0,02 s")
  ])
 ]},
 { ad: "Optik", konular: [
  K("fiz-yansima", "Yansıma ve aynalar", [
    "Yansıma kanunu: Gelme açısı yansıma açısına eşittir (açılar normalle ölçülür).",
    "Düz aynada görüntü düz, sanal, cisimle aynı boyda ve aynaya eşit uzaklıktadır.",
    "Çukur aynanın odak uzaklığı yarıçapın yarısıdır (f = r/2). Cisim merkezin dışındaysa görüntü ters, gerçek ve küçüktür.",
    "Tümsek aynada görüntü her zaman düz, sanal ve küçüktür (dikiz aynaları)."
  ], ["1/f = 1/d(cisim) + 1/d(görüntü)", "f = r / 2"], [
    Q("Düz aynaya normalle 35° açı yapacak şekilde gelen ışının yansıma açısı kaç derecedir?", ["35°", "55°", "70°", "90°", "145°"], 0, "Gelme açısı = yansıma açısı"),
    Q("Odak uzaklığı 10 cm olan çukur aynanın 30 cm önündeki cismin görüntüsü aynadan kaç cm uzakta oluşur?", ["7,5", "15", "20", "30", "40"], 1, "1/10 = 1/30 + 1/d → 1/d = 2/30 → d = 15 cm"),
    Q("Şekildeki çukur aynada cisim merkezin (M) dışındadır. Görüntü nasıldır?", ["Düz, sanal, büyük", "Ters, gerçek, küçük", "Ters, gerçek, büyük", "Düz, gerçek, eşit", "Görüntü oluşmaz"], 1, "M'nin dışındaki cismin görüntüsü F ile M arasında, ters ve küçük oluşur.", "cukurAyna")
  ]),
  K("fiz-kirilma", "Kırılma", [
    "Işık farklı ortama geçerken hızı değiştiği için doğrultusu değişir (kırılma).",
    "Az yoğun ortamdan çok yoğun ortama geçen ışık normale yaklaşır.",
    "Snell yasası: n₁·sin θ₁ = n₂·sin θ₂.",
    "Çok yoğundan az yoğuna geçerken gelme açısı sınır açıyı aşarsa tam yansıma olur (fiber optik)."
  ], ["n₁ · sin θ₁ = n₂ · sin θ₂", "n = c / v"], [
    Q("Havadan suya geçen ışık için hangisi doğrudur?", ["Normalden uzaklaşır", "Normale yaklaşır", "Hızı artar", "Kırılmaz", "Tam yansıma yapar"], 1, "Su daha yoğundur, ışık yavaşlar ve normale yaklaşır.", "kirilma"),
    Q("Havadan (n = 1) kırılma indisi √3 olan ortama 60° gelme açısıyla giren ışığın kırılma açısı kaç derecedir?", ["15°", "30°", "45°", "60°", "90°"], 1, "1 · sin 60° = √3 · sin θ → sin θ = 1/2 → θ = 30°"),
    Q("Tam yansıma için hangi koşul gerekir?", ["Işık az yoğundan çok yoğuna geçmeli", "Işık çok yoğundan az yoğuna geçmeli ve gelme açısı sınır açıdan büyük olmalı", "Gelme açısı 0° olmalı", "İki ortamın indisi eşit olmalı", "Işık beyaz olmalı"], 1, "Fiber optik kablolar bu ilkeyle çalışır.")
  ]),
  K("fiz-mercek", "Mercekler", [
    "İnce kenarlı (yakınsak) mercek paralel ışınları odakta toplar; kalın kenarlı (ıraksak) mercek dağıtır.",
    "İnce kenarlı mercekte cisim 2F'de ise görüntü diğer taraftaki 2F'de, ters, gerçek ve eşit boyda oluşur.",
    "Miyop göz kalın kenarlı, hipermetrop göz ince kenarlı mercekle düzeltilir.",
    "Merceğin gücü (yakınsaklığı) 1/f'dir; birimi diyoptri (f metre cinsinden)."
  ], ["1/f = 1/d(cisim) + 1/d(görüntü)", "Büyütme = h(görüntü) / h(cisim) = d(görüntü) / d(cisim)"], [
    Q("Odak uzaklığı 20 cm olan ince kenarlı merceğin 60 cm önüne konan cismin görüntüsü mercekten kaç cm uzakta oluşur?", ["15", "20", "30", "40", "60"], 2, "1/20 = 1/60 + 1/d → 1/d = 2/60 → d = 30 cm", { t: "mercek", tip: "ince" }),
    Q("Miyop bir göz hangi mercekle düzeltilir?", ["İnce kenarlı", "Kalın kenarlı", "Düz cam", "Prizma", "Çukur ayna"], 1, "Miyopta görüntü retinanın önünde oluşur; ışınları dağıtan kalın kenarlı mercek gerekir.", { t: "mercek", tip: "kalin" }),
    Q("Odak uzaklığı 0,5 m olan merceğin gücü kaç diyoptridir?", ["0,5", "1", "2", "5", "50"], 2, "P = 1/f = 1/0,5 = 2 D")
  ])
 ]}
]});
D.push({ id: "kim", ad: "Kimya", kisa: "KİM", renk: "#1E8A5C", uniteler: [
 { ad: "Etkileşim", konular: [
  K("kim-entalpi", "Tepkimelerde enerji", [
    "Isı veren tepkimeler ekzotermiktir (ΔH < 0); ısı alan tepkimeler endotermiktir (ΔH > 0).",
    "Ürünlerin potansiyel enerjisi girenlerinkinden düşükse tepkime ekzotermiktir.",
    "Hess yasası: Bir tepkimenin ΔH'si izlenen yoldan bağımsızdır; ara basamakların ΔH'leri toplanabilir.",
    "Tepkime ters çevrilirse ΔH'nin işareti, katsayılar n ile çarpılırsa ΔH de n ile çarpılır."
  ], ["ΔH = ΣH(ürünler) − ΣH(girenler)", "ΔH = Σ(kırılan bağ enerjileri) − Σ(oluşan bağ enerjileri)"], [
    Q("Ekzotermik bir tepkime için hangisi doğrudur?", ["ΔH > 0'dır", "Ortamdan ısı alır", "ΔH < 0'dır", "Ürünlerin enerjisi girenlerden yüksektir", "Kendiliğinden asla gerçekleşmez"], 2, "Isı veren tepkimelerde ΔH negatiftir.", "enerjiDiyagram"),
    Q("A → B ΔH = −100 kJ ve B → C ΔH = +40 kJ ise A → C tepkimesinin ΔH değeri kaç kJ'dür?", ["−140", "−60", "+60", "+140", "−40"], 1, "Hess yasası: −100 + 40 = −60 kJ"),
    Q("Şekildeki potansiyel enerji diyagramına göre tepkime için hangisi doğrudur?", ["Endotermiktir", "Ekzotermiktir", "ΔH = 0'dır", "Aktivasyon enerjisi yoktur", "Ürünler daha kararsızdır"], 1, "Ürünlerin enerjisi girenlerden düşük → ekzotermik.", { t: "enerjiDiyagram" })
  ]),
  K("kim-hiz", "Tepkime hızı", [
    "Tepkime hızı, birim zamanda girenlerin derişimindeki azalma ya da ürünlerin derişimindeki artıştır.",
    "Çarpışma teorisi: Tepkime için taneciklerin yeterli enerjiyle ve uygun yönelimle çarpışması gerekir (etkin çarpışma).",
    "Aktivasyon enerjisi (Ea), tepkimenin başlaması için gereken en düşük enerjidir. Ea küçükse tepkime hızlıdır.",
    "Hızlar katsayılarla orantılıdır: 2NO + O₂ → 2NO₂ için NO'nun harcanma hızı NO₂'nin oluşma hızına eşittir."
  ], ["Hız = Δ[derişim] / Δt", "Birim: mol / (L·s)"], [
    Q("Aktivasyon enerjisi nedir?", ["Tepkimede açığa çıkan toplam ısı", "Tepkimenin başlaması için gereken en düşük enerji", "Ürünlerin enerjisi", "Katalizörün kütlesi", "Tepkime entalpisi"], 1, "Taneciklerin aşması gereken enerji engelidir."),
    Q("2NO + O₂ → 2NO₂ tepkimesinde NO'nun harcanma hızı 0,4 mol/L·s ise NO₂'nin oluşma hızı kaçtır?", ["0,1", "0,2", "0,4", "0,8", "1,6"], 2, "Katsayılar eşit (2 ve 2) → hızlar eşit: 0,4 mol/L·s"),
    Q("Aşağıdakilerden hangisi etkin çarpışma için gerekli DEĞİLDİR?", ["Yeterli kinetik enerji", "Uygun çarpışma yönelimi", "Taneciklerin temas etmesi", "Katalizör bulunması", "Aktivasyon enerjisinin aşılması"], 3, "Katalizör hızı artırır ama tepkimenin olması için şart değildir.")
  ]),
  K("kim-hizfaktor", "Tepkime hızını etkileyen faktörler", [
    "Sıcaklık artınca taneciklerin kinetik enerjisi ve etkin çarpışma sayısı artar; hız artar.",
    "Derişim ve gazlarda basınç artınca çarpışma sayısı artar.",
    "Katılarda temas yüzeyi büyüdükçe (toz hâli) hız artar.",
    "Katalizör, aktivasyon enerjisi daha düşük yeni bir yol sunar; ΔH'yi ve denge konumunu değiştirmez.",
    "Hız denklemi r = k·[A]ᵐ·[B]ⁿ biçimindedir; üsler deneyle bulunur."
  ], ["r = k · [A]ᵐ · [B]ⁿ"], [
    Q("Şekilde katalizörün etkisi gösterilmiştir. Katalizör için hangisi doğrudur?", ["ΔH'yi düşürür", "Aktivasyon enerjisini düşürür", "Ürün miktarını artırır", "Tepkimede harcanır", "Dengeyi sağa kaydırır"], 1, "Katalizör yeni bir yol açarak Ea'yı düşürür; ΔH aynı kalır.", { t: "enerjiDiyagram", katalizor: true }),
    Q("r = k·[A]·[B]² hız denklemine göre [B] 2 katına çıkarılırsa hız kaç katına çıkar?", ["1", "2", "4", "6", "8"], 2, "2² = 4 kat"),
    Q("Toz şekerin kesme şekerden hızlı çözünmesi hangi faktörle açıklanır?", ["Sıcaklık", "Katalizör", "Temas yüzeyi", "Basınç", "Madde cinsi"], 2, "Toz hâlde yüzey alanı büyüktür.")
  ]),
  K("kim-denge", "Kimyasal denge", [
    "Tersinir tepkimede ileri ve geri tepkime hızları eşitlendiğinde denge kurulur; denge dinamiktir.",
    "Dengede derişimler sabittir ama eşit olmak zorunda değildir.",
    "Denge sabiti Kc ifadesine katılar ve saf sıvılar yazılmaz.",
    "Kc büyükse denge ürünler lehine, küçükse girenler lehinedir."
  ], ["aA + bB ⇌ cC + dD   Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)"], [
    Q("N₂(g) + 3H₂(g) ⇌ 2NH₃(g) tepkimesinin denge sabiti ifadesi hangisidir?", ["[NH₃] / ([N₂][H₂])", "[NH₃]² / ([N₂][H₂]³)", "[N₂][H₂]³ / [NH₃]²", "2[NH₃] / (3[H₂])", "[NH₃]²"], 1, "Ürünlerin derişimleri katsayı kadar üslü olarak paya yazılır."),
    Q("Şekildeki grafikte denge anı ile ilgili hangisi doğrudur?", ["Tepkime durmuştur", "İleri ve geri tepkime hızları eşittir", "Girenler tamamen bitmiştir", "Derişimler eşittir", "Sadece ileri tepkime devam eder"], 1, "Denge dinamiktir; iki yöndeki hızlar eşittir.", "dengeGrafik"),
    Q("CaCO₃(k) ⇌ CaO(k) + CO₂(g) tepkimesinin Kc ifadesi hangisidir?", ["[CaO][CO₂]/[CaCO₃]", "[CO₂]", "1/[CO₂]", "[CaO]/[CaCO₃]", "[CaCO₃]"], 1, "Katılar Kc ifadesine yazılmaz.")
  ]),
  K("kim-lechatelier", "Dengeyi etkileyen faktörler", [
    "Le Chatelier ilkesi: Dengedeki sisteme dışarıdan etki yapılırsa sistem bu etkiyi azaltacak yöne kayar.",
    "Bir maddenin derişimi artırılırsa denge o maddeyi harcayacak yöne kayar.",
    "Hacim azaltılırsa (basınç artarsa) denge gaz mol sayısı az olan tarafa kayar.",
    "Sıcaklık artışı dengeyi endotermik yöne kaydırır. Kc'yi değiştiren tek etken sıcaklıktır; katalizör dengeyi kaydırmaz."
  ], [], [
    Q("N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0 tepkimesinde sıcaklık artırılırsa denge hangi yöne kayar?", ["Ürünler yönüne", "Girenler yönüne", "Kaymaz", "Önce sağa sonra sola", "Tepkime durur"], 1, "İleri tepkime ekzotermik; ısı eklenince denge endotermik yöne (sola) kayar."),
    Q("Aynı tepkimede sabit sıcaklıkta kabın hacmi küçültülürse denge ne olur?", ["Sola kayar", "Sağa kayar", "Kaymaz", "Kc artar", "Kc azalır"], 1, "Solda 4 mol gaz, sağda 2 mol gaz var; basınç artınca az mol olan tarafa (sağa) kayar."),
    Q("Denge sabitinin (Kc) değerini değiştiren etken hangisidir?", ["Derişim", "Basınç", "Hacim", "Sıcaklık", "Katalizör"], 3, "Kc sadece sıcaklıkla değişir.")
  ]),
  K("kim-asitbaz", "Sulu çözelti dengeleri ve pH", [
    "Saf su az da olsa iyonlaşır: 25 °C'de [H⁺]·[OH⁻] = 10⁻¹⁴.",
    "pH = −log[H⁺]. pH < 7 asidik, pH = 7 nötr, pH > 7 baziktir (25 °C).",
    "Güçlü asit ve bazlar suda tamamen, zayıflar kısmen iyonlaşır.",
    "Asit ile baz tepkimeye girerek tuz ve su oluşturur (nötrleşme)."
  ], ["pH = −log[H⁺]", "pH + pOH = 14 (25 °C)"], [
    Q("[H⁺] = 10⁻³ M olan çözeltinin pH değeri kaçtır?", ["−3", "3", "7", "11", "14"], 1, "pH = −log(10⁻³) = 3"),
    Q("pH'ı 4 olan çözeltinin pOH değeri kaçtır? (25 °C)", ["4", "7", "10", "14", "18"], 2, "14 − 4 = 10"),
    Q("Aşağıdaki çözeltilerden hangisi baziktir? (25 °C)", ["pH = 2", "pH = 5", "pH = 7", "pH = 12", "[H⁺] = 10⁻¹ M"], 3, "pH > 7 bazik.")
  ])
 ]},
 { ad: "Çeşitlilik", konular: [
  K("kim-gaz", "Gazlar ve gaz yasaları", [
    "Gazlarda sıcaklık mutlaka Kelvin cinsinden kullanılır: T(K) = t(°C) + 273.",
    "Boyle: Sabit sıcaklıkta basınç ile hacim ters orantılıdır (P·V = sabit).",
    "Charles: Sabit basınçta hacim mutlak sıcaklıkla doğru orantılıdır.",
    "İdeal gaz denklemi P·V = n·R·T. Normal şartlarda (0 °C, 1 atm) 1 mol gaz 22,4 L hacim kaplar."
  ], ["P·V = n·R·T", "P₁V₁/T₁ = P₂V₂/T₂", "R = 0,082 L·atm/(mol·K)"], [
    Q("Sabit sıcaklıkta pistonlu kaptaki gazın basıncı 2 katına çıkarılırsa hacmi ne olur?", ["2 katına çıkar", "4 katına çıkar", "Yarıya iner", "Değişmez", "Dörtte birine iner"], 2, "Boyle: P·V sabit → V yarıya iner.", { t: "gazPiston" }),
    Q("27 °C'de 6 L hacim kaplayan gaz, sabit basınçta 327 °C'ye ısıtılırsa hacmi kaç L olur?", ["3", "6", "12", "18", "72"], 2, "300 K → 600 K, mutlak sıcaklık 2 katı → V = 12 L"),
    Q("Normal şartlarda 0,5 mol ideal gaz kaç L hacim kaplar?", ["5,6", "11,2", "22,4", "44,8", "0,5"], 1, "0,5 · 22,4 = 11,2 L")
  ]),
  K("kim-cozelti", "Çözeltiler ve çözünürlük", [
    "Molarite (M), 1 litre çözeltide çözünmüş maddenin mol sayısıdır.",
    "Çoğu katının sudaki çözünürlüğü sıcaklıkla artar; gazların çözünürlüğü ise sıcaklık arttıkça azalır.",
    "Gazların çözünürlüğü basınç arttıkça artar (gazlı içecekler).",
    "Doymuş çözelti o sıcaklıkta çözebileceği en fazla maddeyi çözmüştür."
  ], ["M = n / V(L)", "M₁·V₁ = M₂·V₂ (seyreltme)"], [
    Q("0,2 mol NaOH ile hazırlanan 500 mL çözeltinin molaritesi kaçtır?", ["0,1", "0,2", "0,4", "1", "2,5"], 2, "0,2 / 0,5 = 0,4 M"),
    Q("Yazın balıkların su yüzeyine çıkmasının nedeni hangisidir?", ["Su ısınınca oksijenin çözünürlüğü azalır", "Su ısınınca oksijen artar", "Basınç artar", "Tuzluluk azalır", "Işık azalır"], 0, "Gazların çözünürlüğü sıcaklık arttıkça azalır."),
    Q("2 M'lık 100 mL çözeltide kaç mol çözünen vardır?", ["0,02", "0,2", "2", "20", "200"], 1, "n = 2 · 0,1 = 0,2 mol")
  ]),
  K("kim-koligatif", "Koligatif özellikler", [
    "Koligatif özellikler çözünen taneciklerin cinsine değil sayısına bağlıdır.",
    "Çözeltinin kaynama noktası saf çözücüden yüksek, donma noktası düşüktür.",
    "İyonik bileşikler suda iyonlarına ayrılır: NaCl 2, CaCl₂ 3 tanecik verir.",
    "Kışın yollara tuz serpilmesi donma noktasını düşürmek içindir."
  ], ["ΔT = K · m · i  (i: tanecik sayısı)"], [
    Q("Aynı derişimdeki sulu çözeltilerden hangisinin donma noktası en düşüktür?", ["Şeker", "Üre", "NaCl", "CaCl₂", "Saf su"], 3, "CaCl₂ en çok tanecik (3) verir."),
    Q("Kışın yollara tuz serpilmesinin amacı hangisidir?", ["Suyun kaynama noktasını düşürmek", "Suyun donma noktasını düşürmek", "Yolu ısıtmak", "Sürtünmeyi azaltmak", "Buharlaşmayı artırmak"], 1, "Tuzlu su daha düşük sıcaklıkta donar.")
  ])
 ]},
 { ad: "Sürdürülebilirlik", konular: [
  K("kim-cevre", "Kimya, çevre ve kaynaklar", [
    "Yeşil kimya: atığı oluşmadan önlemek, daha az zararlı madde ve enerji kullanmak, yenilenebilir hammadde tercih etmektir.",
    "Fosil yakıtlardan çıkan SO₂ ve azot oksitleri asit yağmurlarına yol açar.",
    "İnsan kaynaklı sera etkisine en büyük katkı CO₂'den gelir.",
    "Geri dönüşüm hem hammaddeyi hem enerjiyi korur; alüminyumun geri dönüşümü büyük enerji tasarrufu sağlar."
  ], [], [
    Q("Asit yağmurlarına en çok yol açan gazlar hangileridir?", ["O₂ ve N₂", "SO₂ ve NOₓ", "He ve Ne", "H₂ ve O₂", "CH₄ ve Ar"], 1, "Bu gazlar havadaki suyla asit oluşturur."),
    Q("Aşağıdakilerden hangisi yeşil kimya ilkelerine UYMAZ?", ["Atığı baştan önlemek", "Yenilenebilir hammadde kullanmak", "Zararlı çözücüleri artırmak", "Enerji verimliliği", "Katalizör kullanımı"], 2, "Yeşil kimya zararlı madde kullanımını azaltmayı amaçlar."),
    Q("İnsan kaynaklı sera etkisine en çok katkı sağlayan gaz hangisidir?", ["O₂", "N₂", "CO₂", "Ar", "H₂"], 2, "Fosil yakıt kullanımıyla artan CO₂.")
  ])
 ]}
]});
D.push({ id: "biy", ad: "Biyoloji", kisa: "BİY", renk: "#12857F", uniteler: [
 { ad: "Tepki", konular: [
  K("biy-bitki", "Bitkilerde tepki ve hormonlar", [
    "Oksin hücre uzamasını sağlar; gölgede kalan tarafta birikerek gövdenin ışığa yönelmesine yol açar.",
    "Giberellin gövde uzaması ve tohum çimlenmesi, sitokinin hücre bölünmesi, absisik asit stoma kapanması ve dormansi, etilen meyve olgunlaşmasında etkilidir.",
    "Tropizma (yönelim) uyaranın yönüne bağlı büyüme hareketidir: fototropizma, gravitropizma, tigmotropizma.",
    "Nasti (irkilme) uyaranın yönünden bağımsızdır: küstüm otunun dokununca yapraklarını kapatması (tigmonasti)."
  ], [], [
    Q("Pencere önündeki bitkinin gövdesinin ışığa doğru eğilmesinden en çok hangi hormon sorumludur?", ["Etilen", "Oksin", "Absisik asit", "Sitokinin", "İnsülin"], 1, "Oksin gölgede kalan tarafta birikip o tarafın daha çok uzamasını sağlar."),
    Q("Ham meyvelerin olgun meyvelerle birlikte konulunca hızlı olgunlaşmasını sağlayan hormon hangisidir?", ["Oksin", "Giberellin", "Etilen", "Sitokinin", "Absisik asit"], 2, "Etilen gaz hâlinde bir hormondur."),
    Q("Küstüm otu yapraklarının dokununca kapanması hangi harekete örnektir?", ["Fototropizma", "Gravitropizma", "Tigmonasti", "Kemotropizma", "Fotonasti"], 2, "Dokunma uyarısına yönden bağımsız tepki.")
  ]),
  K("biy-duyu", "Duyu organları", [
    "Gözde retinadaki koni hücreleri renkli ve net görmeyi, çubuk hücreleri loş ışıkta görmeyi sağlar.",
    "Kör noktada görme siniri gözden çıkar; burada reseptör yoktur.",
    "İç kulakta salyangoz (koklea) işitmeyi, yarım daire kanalları ve dehliz dengeyi sağlar.",
    "Deride dokunma, basınç, sıcak-soğuk ve ağrı reseptörleri bulunur."
  ], [], [
    Q("Renkli görmeyi sağlayan reseptör hücreler hangileridir?", ["Çubuk hücreleri", "Koni hücreleri", "Tüy hücreleri", "Kas hücreleri", "Akyuvarlar"], 1, "Koniler parlak ışıkta çalışır."),
    Q("Vücudun dengesinin sağlanmasında rol alan yapı hangisidir?", ["Kulak zarı", "Örs kemiği", "Yarım daire kanalları", "Östaki borusu", "Kulak kepçesi"], 2, "İç kulaktaki yarım daire kanalları baş hareketlerini algılar."),
    Q("Retinada görüntü oluşmayan bölge hangisidir?", ["Sarı benek", "Kör nokta", "İris", "Göz merceği", "Kornea"], 1, "Kör noktada reseptör yoktur.")
  ]),
  K("biy-sinir", "Nöron ve sinir impulsu", [
    "Nöron çeşitleri: duyu nöronu, ara nöron ve motor nöron.",
    "Dinlenme hâlinde hücre içi dışa göre negatiftir. Uyarılınca Na⁺ içeri girer (depolarizasyon), ardından K⁺ dışarı çıkar (repolarizasyon).",
    "Miyelin kılıf impulsun iletim hızını artırır.",
    "Sinapsta iletim nörotransmitterlerle (ör. asetilkolin) ve tek yönlü olur. Nöron eşik değeri aşan uyarıya ya hep ya hiç yanıt verir."
  ], [], [
    Q("Nöronda depolarizasyon sırasında hangi olay gerçekleşir?", ["K⁺ içeri girer", "Na⁺ hücre içine girer", "Ca²⁺ dışarı çıkar", "Hücre içi daha negatif olur", "Miyelin oluşur"], 1, "Na⁺ kanalları açılır, hücre içi pozitifleşir.", "noron"),
    Q("Şekildeki nöronda miyelin kılıfın görevi nedir?", ["İmpulsu durdurmak", "İmpuls iletim hızını artırmak", "Nörotransmitter üretmek", "Besin depolamak", "Hücreyi bölmek"], 1, "İmpuls Ranvier boğumları arasında atlayarak hızla iletilir.", "noron"),
    Q("Sinapslarda iletimle ilgili hangisi doğrudur?", ["İki yönlüdür", "Tamamen elektrikseldir", "Nörotransmitterlerle ve tek yönlüdür", "Miyelinle sağlanır", "ATP gerektirmez"], 2, "Akson ucundan sonraki hücreye kimyasal iletim.")
  ]),
  K("biy-mss", "İnsanda sinir sistemi", [
    "Merkezî sinir sistemi beyin ve omurilikten, çevresel sinir sistemi somatik ve otonom sinirlerden oluşur.",
    "Beyincik denge ve kas koordinasyonunu, omurilik soğanı kalp atışı ve solunumu, hipotalamus vücut sıcaklığı ve susamayı düzenler.",
    "Uç beyin (beyin kabuğu) düşünme, öğrenme, bilinçli hareketlerin merkezidir.",
    "Sempatik sistem vücudu 'savaş ya da kaç' durumuna hazırlar; parasempatik sistem dinlenme durumuna döndürür."
  ], [], [
    Q("Bisiklet sürerken dengeyi ve kas koordinasyonunu sağlayan beyin bölümü hangisidir?", ["Omurilik soğanı", "Beyincik", "Hipotalamus", "Talamus", "Hipofiz"], 1, "Beyincik hareketlerin uyumlu olmasını sağlar."),
    Q("Sempatik sinir sisteminin etkisiyle hangisi gerçekleşir?", ["Kalp atışı yavaşlar", "Göz bebeği küçülür", "Kalp atışı hızlanır", "Sindirim hızlanır", "Bronşlar daralır"], 2, "Stres anında kalp hızlanır, göz bebeği büyür, bronşlar genişler."),
    Q("Solunumun ve kalp atışının düzenlendiği merkez hangisidir?", ["Uç beyin", "Beyincik", "Omurilik soğanı", "Ara beyin", "Omurilik"], 2, "Omurilik soğanı yaşamsal refleksleri yönetir.")
  ]),
  K("biy-refleks", "Refleks", [
    "Refleks, uyarıya karşı istemsiz ve hızlı verilen yanıttır.",
    "Refleks yayı: reseptör → duyu nöronu → omurilik (ara nöron) → motor nöron → efektör (kas/bez).",
    "Sıcak bir yere dokununca eli çekme ve diz kapağı refleksinde karar merkezi omuriliktir."
  ], [], [
    Q("Şekildeki refleks yayında karar veren merkez hangisidir?", ["Reseptör", "Duyu nöronu", "Omurilik", "Motor nöron", "Kas"], 2, "Bu reflekslerde beyne gitmeden omurilikte yanıt oluşur.", "refleks"),
    Q("Refleksle ilgili hangisi YANLIŞTIR?", ["İstemsizdir", "Hızlıdır", "Her zaman uç beyin tarafından kontrol edilir", "Vücudu korur", "Efektör kas veya bez olabilir"], 2, "Basit reflekslerde uç beyin devreye girmez.")
  ]),
  K("biy-hareket", "Destek ve hareket sistemi", [
    "İskelet kası çizgili ve istemli, düz kas çizgisiz ve istemsiz, kalp kası çizgili ve istemsizdir.",
    "Kayan iplikler modeli: Kasılmada aktin iplikleri miyozin üzerinde kayar; sarkomer, I bandı ve H bölgesi kısalır, A bandı değişmez.",
    "Kasılma için Ca²⁺ iyonları ve ATP gerekir.",
    "Eklemler kemikleri birbirine bağlar; oynar eklemlerde eklem sıvısı sürtünmeyi azaltır."
  ], [], [
    Q("Kas kasılması sırasında boyu DEĞİŞMEYEN bölüm hangisidir?", ["Sarkomer", "I bandı", "H bölgesi", "A bandı", "Z çizgileri arası"], 3, "A bandı miyozin uzunluğuna eşittir; miyozin kısalmaz.", { t: "sarkomer", kasili: true }),
    Q("Kas kasılmasında miyozin başlarının hareketi için doğrudan kullanılan enerji kaynağı hangisidir?", ["Glikoz", "ATP", "Yağ", "Protein", "Oksijen"], 1, "ATP'nin parçalanmasıyla açığa çıkan enerji kullanılır."),
    Q("Hem çizgili hem istemsiz çalışan kas çeşidi hangisidir?", ["İskelet kası", "Düz kas", "Kalp kası", "Mide kası", "Bağırsak kası"], 2, "Kalp kası çizgili görünür ama istemsiz çalışır.")
  ]),
  K("biy-bagisiklik", "Bağışıklık", [
    "Doğal (doğuştan) bağışıklık: deri, mukus, mide asidi, fagositoz, iltihap, ateş.",
    "Kazanılmış bağışıklık: B lenfositlerden oluşan plazma hücreleri antikor üretir; T lenfositler enfekte hücreleri yok eder.",
    "Aşı, zayıflatılmış ya da öldürülmüş mikrop içerir ve aktif bağışıklık oluşturur; serum hazır antikor verir (pasif bağışıklık).",
    "Alerji, zararsız bir maddeye (alerjen) karşı aşırı tepkidir; histamin salgılanır."
  ], [], [
    Q("Aşı ile kazanılan bağışıklık türü hangisidir?", ["Doğal pasif", "Yapay aktif", "Yapay pasif", "Doğal aktif", "Doğuştan"], 1, "Vücut kendi antikorlarını ve bellek hücrelerini üretir."),
    Q("Antikor üreten hücreler hangileridir?", ["Alyuvarlar", "Plazma hücreleri", "Trombositler", "Nöronlar", "Kas hücreleri"], 1, "B lenfositlerden farklılaşan plazma hücreleri."),
    Q("Alerjik tepkide salgılanan ve belirtilere yol açan madde hangisidir?", ["İnsülin", "Histamin", "Adrenalin", "Tiroksin", "Pepsin"], 1, "Histamin damarları genişletir, kaşıntı ve şişlik yapar.")
  ])
 ]},
 { ad: "Homeostazi", konular: [
  K("biy-homeostazi", "Homeostazi ve geri bildirim", [
    "Homeostazi, iç ortamın (sıcaklık, kan şekeri, su-tuz dengesi) belirli sınırlarda tutulmasıdır.",
    "Negatif geri bildirim değişimi tersine çevirir; vücuttaki düzenlemelerin çoğu böyledir.",
    "Pozitif geri bildirim değişimi güçlendirir: doğumda oksitosin, kanın pıhtılaşması.",
    "Vücut sıcaklığını düzenleyen merkez hipotalamustur."
  ], [], [
    Q("Şekildeki kan şekeri düzenlemesi hangi mekanizmaya örnektir?", ["Pozitif geri bildirim", "Negatif geri bildirim", "Refleks", "Tropizma", "Fotosentez"], 1, "Kan şekeri yükselince insülin onu düşürür; değişim tersine çevrilir.", "geriBildirim"),
    Q("Aşağıdakilerden hangisi pozitif geri bildirime örnektir?", ["Terleme ile vücudun soğuması", "İnsülinle kan şekerinin düşmesi", "Doğumda oksitosinin kasılmaları artırması", "Susayınca su içmek", "Titreme ile ısınma"], 2, "Kasılmalar arttıkça oksitosin de artar."),
    Q("Vücut sıcaklığını düzenleyen merkez neresidir?", ["Beyincik", "Hipotalamus", "Omurilik", "Pankreas", "Böbrek"], 1, "Hipotalamus vücudun termostatıdır.")
  ]),
  K("biy-endokrin", "Endokrin sistem", [
    "Pankreastan salgılanan insülin kan şekerini düşürür, glukagon yükseltir.",
    "Tiroit bezinden salgılanan tiroksin metabolizma hızını düzenler; yapısında iyot vardır.",
    "Paratiroit bezlerinin parathormonu kandaki kalsiyumu artırır; tiroidin kalsitonini düşürür.",
    "Böbrek üstü bezleri adrenalin, kortizol ve aldosteron salgılar. ADH (antidiüretik hormon) hipofizin arka lobundan salınır."
  ], [], [
    Q("Kan şekerini düşüren hormon hangisidir?", ["Glukagon", "Adrenalin", "İnsülin", "Kortizol", "Tiroksin"], 2, "İnsülin glikozun hücrelere alınmasını sağlar."),
    Q("Yapısında iyot bulunan hormon hangisidir?", ["İnsülin", "Tiroksin", "Adrenalin", "ADH", "Östrojen"], 1, "İyot eksikliğinde guatr görülebilir."),
    Q("Kandaki kalsiyum düzeyini artıran hormon hangisidir?", ["Kalsitonin", "Parathormon", "İnsülin", "Oksitosin", "Glukagon"], 1, "Parathormon kemikten kana Ca²⁺ geçişini artırır.")
  ]),
  K("biy-dolasim", "Dolaşım sistemi", [
    "Kalp 4 odacıklıdır: iki kulakçık, iki karıncık. Oksijenli ve oksijensiz kan karışmaz.",
    "Büyük dolaşım: sol karıncık → aort → vücut → toplardamarlar → sağ kulakçık.",
    "Küçük dolaşım: sağ karıncık → akciğer atardamarı → akciğerler → akciğer toplardamarı → sol kulakçık.",
    "Akciğer atardamarı oksijence fakir kan taşır. Lenf sistemi doku sıvısını kana geri döndürür ve bağışıklıkta görev alır."
  ], [], [
    Q("Kalbin sol karıncık duvarının en kalın olmasının nedeni nedir?", ["Akciğere kan pompalaması", "Kanı tüm vücuda pompalaması", "Kirli kan taşıması", "Kulakçık olması", "Kapakçık bulunmaması"], 1, "Büyük dolaşımda kan en uzak dokulara ulaşmalıdır."),
    Q("Oksijence fakir kan taşıyan atardamar hangisidir?", ["Aort", "Akciğer atardamarı", "Akciğer toplardamarı", "Böbrek atardamarı", "Koroner atardamar"], 1, "Sağ karıncıktan akciğere kirli kan götürür."),
    Q("Kan basıncının en yüksek olduğu damar hangisidir?", ["Kılcal damar", "Alt ana toplardamar", "Aort", "Akciğer toplardamarı", "Lenf damarı"], 2, "Sol karıncığın hemen çıkışındadır.")
  ]),
  K("biy-solunum", "Solunum sistemi", [
    "Soluk almada diyafram kasılarak düzleşir, göğüs boşluğu genişler, akciğerdeki basınç düşer ve hava içeri girer.",
    "Gaz değişimi alveoller ile kılcallar arasında difüzyonla olur.",
    "Oksijen kanda çoğunlukla hemoglobine bağlı, karbondioksit ise çoğunlukla bikarbonat (HCO₃⁻) olarak taşınır.",
    "Kanda CO₂ arttığında omurilik soğanı solunum hızını artırır."
  ], [], [
    Q("Soluk alma sırasında hangisi gerçekleşir?", ["Diyafram gevşer ve kubbeleşir", "Diyafram kasılır ve düzleşir", "Göğüs hacmi azalır", "Akciğer basıncı artar", "Kaburgalar aşağı iner"], 1, "Hacim artar, basınç düşer, hava girer."),
    Q("Karbondioksitin kanda en çok taşındığı şekil hangisidir?", ["Hemoglobine bağlı", "Plazmada çözünmüş", "Bikarbonat iyonu", "Alyuvar zarında", "Lenfte"], 2, "Yaklaşık %70'i bikarbonat olarak taşınır."),
    Q("Kandaki CO₂ miktarı artınca ne olur?", ["Solunum hızı azalır", "Solunum hızı artar", "Kalp durur", "Diyafram çalışmaz", "Değişiklik olmaz"], 1, "Omurilik soğanı CO₂ artışını algılar.")
  ]),
  K("biy-bosaltim", "Boşaltım sistemi", [
    "Böbreğin yapı ve görev birimi nefrondur.",
    "İdrar oluşumu: süzülme (glomerulus → Bowman kapsülü), geri emilim ve salgılama.",
    "ADH toplama kanallarından su geri emilimini artırır; idrar azalır ve yoğunlaşır. Aldosteron Na⁺ geri emilimini artırır.",
    "Sağlıklı bir bireyin idrarında glikoz ve protein bulunmaz."
  ], [], [
    Q("Kanda ADH miktarı artarsa ne olur?", ["İdrar miktarı artar", "İdrar miktarı azalır", "Kan şekeri düşer", "Kalp hızlanır", "Böbrek çalışmaz"], 1, "Su geri emilimi arttığı için idrar azalır."),
    Q("Nefronda süzülme olayı nerede gerçekleşir?", ["Toplama kanalında", "Henle kulpunda", "Glomerulus ve Bowman kapsülünde", "Mesanede", "Üreterde"], 2, "Kan basıncıyla küçük moleküller kapsüle süzülür."),
    Q("Sağlıklı bir bireyin idrarında aşağıdakilerden hangisi bulunmaz?", ["Su", "Üre", "Tuz", "Glikoz", "Ürik asit"], 3, "Glikoz tamamen geri emilir.")
  ])
 ]}
]});
D.push({ id: "edb", ad: "Türk Dili ve Edebiyatı", kisa: "EDB", renk: "#E2465A", uniteler: [
 { ad: "Bir Diyeceğim Var! (Düşünce yazıları)", konular: [
  K("edb-makale", "Makale", [
    "Makale, bir düşünceyi kanıtlarla savunan, gazete ve dergilerde yayımlanan yazıdır.",
    "Giriş-gelişme-sonuç düzeni vardır; dil nesnel, ciddi ve açıktır. Tanımlama, örnekleme, karşılaştırma, tanık gösterme gibi düşünceyi geliştirme yolları kullanılır.",
    "Türk edebiyatında ilk makale Şinasi'nin 1860'ta Tercüman-ı Ahvâl gazetesinde yayımlanan 'Mukaddime'sidir."
  ], [], [
    Q("Türk edebiyatında ilk makale kabul edilen yazı kime aittir?", ["Namık Kemal", "Şinasi", "Ziya Paşa", "Ahmet Mithat", "Tevfik Fikret"], 1, "Tercüman-ı Ahvâl Mukaddimesi (1860)."),
    Q("Makaleyi denemeden ayıran temel özellik hangisidir?", ["Konu sınırlaması olmaması", "Düşüncelerin kanıtlanma amacı taşıması", "Samimi bir dil kullanılması", "Yazarın kişisel duygularını anlatması", "Şiirsel bir dil kullanılması"], 1, "Denemede kanıtlama zorunluluğu yoktur, makalede vardır.")
  ]),
  K("edb-deneme", "Deneme, sohbet ve eleştiri", [
    "Deneme: Yazar herhangi bir konuda kişisel görüşlerini, kanıtlama kaygısı olmadan, samimi bir dille anlatır. Türün öncüsü Montaigne'dir; edebiyatımızda Nurullah Ataç önemli bir isimdir.",
    "Sohbet (söyleşi): Yazar okuyucuyla karşılıklı konuşuyormuş gibi yazar; Ahmet Rasim bu türün önemli temsilcisidir.",
    "Eleştiri: Bir eseri olumlu ve olumsuz yönleriyle değerlendiren yazıdır."
  ], [], [
    Q("Aşağıdakilerden hangisi denemenin özelliklerinden biri DEĞİLDİR?", ["Samimi bir dil", "Kişisel görüşler", "Her konuda yazılabilmesi", "Düşüncelerin mutlaka kanıtlanması", "Kesin yargılara varılmaması"], 3, "Kanıtlama zorunluluğu makalenin özelliğidir."),
    Q("Okuyucuyla konuşur gibi yazılan, konuşma dilinin sıcaklığını taşıyan tür hangisidir?", ["Makale", "Sohbet", "Eleştiri", "Biyografi", "Fabl"], 1, "Sohbette 'değil mi?', 'bakın' gibi okuyucuya seslenmeler sık görülür.")
  ])
 ]},
 { ad: "Kültür Yolculuğu", konular: [
  K("edb-gezi", "Gezi yazısı, hatıra ve biyografi", [
    "Gezi yazısı, gezip görülen yerlerin izlenimlerle anlatıldığı yazıdır. Evliya Çelebi'nin Seyahatname'si bu türün en önemli örneklerindendir.",
    "Hatırada (anı) yazar kendi yaşadıklarını ve tanık olduklarını anlatır.",
    "Biyografi bir kişinin hayatının başkası tarafından yazılmasıdır; kişi kendi hayatını yazarsa otobiyografi olur."
  ], [], [
    Q("Seyahatname adlı eserin yazarı kimdir?", ["Katip Çelebi", "Evliya Çelebi", "Piri Reis", "Ahmet Rasim", "Yahya Kemal"], 1, "17. yüzyılda yazılmış on ciltlik bir gezi eseridir."),
    Q("Bir kişinin hayatını başka birinin anlattığı yazı türü hangisidir?", ["Otobiyografi", "Hatıra", "Biyografi", "Günlük", "Mektup"], 2, "Kendi hayatını anlatırsa otobiyografi olur.")
  ]),
  K("edb-tiyatro", "Tiyatro", [
    "Tiyatro, sahnede oynanmak üzere yazılan, diyaloglara dayanan edebî türdür.",
    "Türk edebiyatında ilk yerli tiyatro eseri Şinasi'nin Şair Evlenmesi'dir (1860).",
    "Namık Kemal'in Vatan yahut Silistre'si vatan sevgisini işleyen önemli bir oyundur."
  ], [], [
    Q("Türk edebiyatında ilk yerli tiyatro eseri hangisidir?", ["Vatan yahut Silistre", "Şair Evlenmesi", "Zavallı Çocuk", "Akif Bey", "Celâleddin Harzemşah"], 1, "Şinasi'nin tek perdelik komedisidir.")
  ])
 ]},
 { ad: "Yaşamın İzinde (Anlatı ve şiir)", konular: [
  K("edb-hikaye", "Hikâye ve roman", [
    "İlk yerli roman Şemsettin Sami'nin Taaşşuk-ı Tal'at ve Fitnat'ıdır; ilk realist roman Recaizade Mahmut Ekrem'in Araba Sevdası'dır.",
    "Servetifünun döneminde Halit Ziya Uşaklıgil Mai ve Siyah, Aşk-ı Memnu gibi Batılı tekniklerle yazılmış romanlar verdi.",
    "Olay hikâyesinde (Maupassant tarzı) serim-düğüm-çözüm vardır; Ömer Seyfettin bu tarzın önemli temsilcisidir. Durum hikâyesinde (Çehov tarzı) bir an ya da kesit anlatılır; Sait Faik bu tarzın ustasıdır."
  ], [], [
    Q("Aşk-ı Memnu romanının yazarı kimdir?", ["Namık Kemal", "Halit Ziya Uşaklıgil", "Ahmet Mithat", "Reşat Nuri", "Yakup Kadri"], 1, "Servetifünun döneminin en önemli romanlarındandır."),
    Q("Serim-düğüm-çözüm planına uyan olay hikâyesinin edebiyatımızdaki önemli temsilcisi kimdir?", ["Sait Faik", "Ömer Seyfettin", "Memduh Şevket", "Sabahattin Ali", "Orhan Kemal"], 1, "Ömer Seyfettin, Maupassant tarzı olay hikâyesinin ustasıdır.")
  ]),
  K("edb-siir", "Şiir (Tanzimat'tan Millî Edebiyat'a)", [
    "Tanzimat şiirinde vatan, hürriyet, adalet gibi toplumsal konular işlendi (Namık Kemal).",
    "Servetifünun 'sanat için sanat' anlayışını benimsedi; aruz ölçüsü ve ağır bir dil kullandı (Tevfik Fikret, Cenap Şahabettin).",
    "Millî Edebiyat döneminde sade dil ve hece ölçüsü öne çıktı (Beş Hececiler).",
    "Mehmet Akif Ersoy aruzla, konuşma diline yakın bir anlatımla Safahat'ı yazdı."
  ], [], [
    Q("'Sanat için sanat' anlayışını benimseyen edebî topluluk hangisidir?", ["Tanzimat", "Servetifünun", "Millî Edebiyat", "Garip", "Halk şiiri"], 1, "Servetifünun sanatçıları toplumsal konulardan çok bireysel duygulara yöneldi."),
    Q("Safahat adlı şiir kitabı hangi şaire aittir?", ["Tevfik Fikret", "Ziya Gökalp", "Mehmet Akif Ersoy", "Yahya Kemal", "Faruk Nafiz"], 2, "Mehmet Akif'in yedi bölümden oluşan şiir kitabıdır.")
  ])
 ]},
 { ad: "Dil Bilgisi", konular: [
  K("edb-cumle", "Cümle türleri", [
    "Yüklemin türüne göre: isim cümlesi ve fiil cümlesi.",
    "Yüklemin yerine göre: yüklem sondaysa kurallı, değilse devrik cümle.",
    "Yapısına göre: basit, birleşik, sıralı ve bağlı (ama, fakat, ve, çünkü gibi bağlaçlarla) cümleler."
  ], [], [
    Q("'Yarın erkenden yola çıkacağız.' cümlesi için hangisi doğrudur?", ["Devrik isim cümlesi", "Kurallı fiil cümlesi", "Devrik fiil cümlesi", "Kurallı isim cümlesi", "Eksiltili cümle"], 1, "Yüklem 'çıkacağız' sonda ve çekimli fiildir."),
    Q("'Kitabı okudum ama beğenmedim.' cümlesi yapısına göre hangisidir?", ["Basit", "Birleşik", "Bağlı", "Eksiltili", "Devrik"], 2, "İki cümle 'ama' bağlacıyla bağlanmış.")
  ]),
  K("edb-yazim", "Yazım, noktalama ve anlatım bozuklukları", [
    "'de/da' bağlacı ve 'ki' bağlacı ayrı yazılır: 'Sen de gel.', 'Duydum ki…'",
    "Dil adlarına gelen ekler kesmeyle ayrılmaz: Türkçeyi, İngilizcede.",
    "Anlam bakımından gereksiz sözcük kullanımı bir anlatım bozukluğudur: 'geri iade' yerine 'iade', 'yaklaşık 50 kişi kadar' yerine 'yaklaşık 50 kişi'."
  ], [], [
    Q("Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?", ["Sen de mi geliyorsun?", "Duydum ki gidiyormuşsun.", "Türkçe'yi çok güzel konuşuyor.", "İzmir'e yarın gideceğiz.", "TBMM'nin önünden geçtik."], 2, "Doğrusu 'Türkçeyi'; dil adlarına gelen ekler kesmeyle ayrılmaz."),
    Q("Hangisinde gereksiz sözcük kullanımından kaynaklanan anlatım bozukluğu vardır?", ["Toplantıya herkes katıldı.", "Ürünü mağazaya geri iade ettim.", "Sınav sonuçları açıklandı.", "Kardeşim kitap okumayı sever.", "Yarın hava güzel olacakmış."], 1, "'İade' zaten geri vermek demektir.")
  ])
 ]}
]});

D.push({ id: "tar", ad: "Tarih", kisa: "TAR", renk: "#B5651D", uniteler: [
 { ad: "Değişen Dünyada Osmanlı (1683–1789)", konular: [
  K("tar-viyana", "II. Viyana'dan Pasarofça'ya", [
    "1683'teki II. Viyana Kuşatması başarısız oldu; Osmanlı'ya karşı Kutsal İttifak kuruldu.",
    "1699 Karlofça Antlaşması ile Osmanlı ilk kez büyük toprak kaybetti; Macaristan'ın büyük kısmı Avusturya'ya bırakıldı.",
    "1718 Pasarofça Antlaşması'ndan sonra Lale Devri başladı."
  ], [], [
    Q("Osmanlı Devleti'nin ilk kez büyük çapta toprak kaybettiği antlaşma hangisidir?", ["İstanbul", "Karlofça", "Pasarofça", "Küçük Kaynarca", "Zitvatorok"], 1, "1699 Karlofça Antlaşması.", "zamanCizelgesi"),
    Q("Lale Devri hangi antlaşmanın imzalanmasından sonra başlamıştır?", ["Karlofça", "Prut", "Pasarofça", "Belgrat", "Yaş"], 2, "1718 Pasarofça ile barış dönemi başladı.", "zamanCizelgesi")
  ]),
  K("tar-lale", "Lale Devri ve ıslahatlar", [
    "Lale Devri (1718–1730) Damat İbrahim Paşa'nın sadrazamlığında barış ve yeniliklerle geçti.",
    "İbrahim Müteferrika ilk Türk matbaasını kurdu (1727). Avrupa'ya geçici elçiler gönderildi (Yirmisekiz Mehmet Çelebi – Paris).",
    "Dönem 1730'da Patrona Halil İsyanı ile sona erdi."
  ], [], [
    Q("İlk Türk matbaasını kuran kişi kimdir?", ["Katip Çelebi", "İbrahim Müteferrika", "Damat İbrahim Paşa", "Yirmisekiz Mehmet Çelebi", "Şinasi"], 1, "1727'de matbaa kuruldu."),
    Q("Lale Devri hangi olayla sona ermiştir?", ["Kabakçı Mustafa İsyanı", "Patrona Halil İsyanı", "Vaka-i Hayriye", "31 Mart Vakası", "Celali İsyanları"], 1, "1730 Patrona Halil İsyanı.")
  ]),
  K("tar-avrupa", "Avrupa'da değişim ve Küçük Kaynarca", [
    "Aydınlanma ve bilimsel gelişmeler Avrupa'da akıl ve bilimi öne çıkardı.",
    "Sanayi İnkılabı 18. yüzyılda İngiltere'de buhar makinesiyle başladı; hammadde ve pazar arayışı sömürgeciliği artırdı.",
    "1774 Küçük Kaynarca Antlaşması'yla Kırım bağımsız oldu, Rusya Osmanlı'daki Ortodokslar adına söz hakkı kazandı ve Osmanlı ilk kez savaş tazminatı ödedi."
  ], [], [
    Q("Sanayi İnkılabı ilk olarak hangi ülkede başlamıştır?", ["Fransa", "Almanya", "İngiltere", "Rusya", "İtalya"], 2, "Kömür ve demir kaynakları, sermaye birikimi etkili oldu."),
    Q("Osmanlı Devleti'nin ilk kez savaş tazminatı ödediği antlaşma hangisidir?", ["Karlofça", "Küçük Kaynarca", "Yaş", "Edirne", "Paris"], 1, "1774 Küçük Kaynarca.")
  ])
 ]},
 { ad: "Dönüşüm Sürecinde Osmanlı (1789–1908)", konular: [
  K("tar-ihtilal", "Fransız İhtilali ve milliyetçilik", [
    "1789 Fransız İhtilali eşitlik, özgürlük ve milliyetçilik fikirlerini yaydı.",
    "Milliyetçilik, çok uluslu yapıdaki Osmanlı'yı en çok etkileyen fikir oldu; ilk ayaklanan Sırplardır (1804).",
    "Osmanlı'dan ayrılarak bağımsızlığını kazanan ilk devlet Yunanistan'dır (1829 Edirne Antlaşması / 1830)."
  ], [], [
    Q("Fransız İhtilali'nin yaydığı fikirlerden Osmanlı Devleti'ni en çok etkileyen hangisidir?", ["Laiklik", "Milliyetçilik", "Kapitalizm", "Liberalizm", "Mutlakiyet"], 1, "Farklı milletlerden oluşan devlette bağımsızlık hareketlerine yol açtı."),
    Q("Osmanlı'dan ayrılan ilk bağımsız devlet hangisidir?", ["Sırbistan", "Bulgaristan", "Yunanistan", "Romanya", "Karadağ"], 2, "1829 Edirne Antlaşması ile süreç başladı.")
  ]),
  K("tar-islahat", "Islahatlar: III. Selim'den I. Meşrutiyet'e", [
    "III. Selim Nizam-ı Cedit ordusunu kurdu. 1808 Sened-i İttifak ile padişahın yetkileri ilk kez ayanlarla yapılan bir belgeyle sınırlandı.",
    "II. Mahmut 1826'da Yeniçeri Ocağı'nı kaldırdı (Vaka-i Hayriye).",
    "1839 Tanzimat Fermanı can, mal, namus güvenliğini ve kanun üstünlüğünü kabul etti; 1856 Islahat Fermanı gayrimüslimlere yeni haklar verdi.",
    "1876'da ilk anayasa Kanun-i Esasi ilan edildi ve I. Meşrutiyet başladı."
  ], [], [
    Q("Padişahın yetkilerinin ilk kez sınırlandığı belge hangisidir?", ["Tanzimat Fermanı", "Sened-i İttifak", "Islahat Fermanı", "Kanun-i Esasi", "Mecelle"], 1, "1808'de ayanlarla imzalandı."),
    Q("Kanun üstünlüğü ilkesinin ilk kez kabul edildiği belge hangisidir?", ["Sened-i İttifak", "Tanzimat Fermanı", "Islahat Fermanı", "Kanun-i Esasi", "Mondros"], 1, "1839 Tanzimat Fermanı."),
    Q("Osmanlı'nın ilk anayasası hangisidir?", ["Mecelle", "Kanun-i Esasi", "Teşkilat-ı Esasiye", "Islahat Fermanı", "Tanzimat Fermanı"], 1, "1876'da ilan edildi.")
  ]),
  K("tar-ekonomi", "19. yüzyılda ekonomi ve dış borçlar", [
    "1838 Balta Limanı Ticaret Antlaşması ile İngiliz tüccarlarına ayrıcalıklar verildi; yerli üretim zayıfladı.",
    "Osmanlı ilk dış borcunu Kırım Savaşı sırasında (1854) aldı.",
    "Borçlar ödenemeyince 1881'de Duyun-u Umumiye İdaresi kuruldu; bazı gelirlerin yönetimi alacaklılara bırakıldı."
  ], [], [
    Q("Osmanlı Devleti ilk dış borcunu hangi savaş sırasında almıştır?", ["93 Harbi", "Kırım Savaşı", "Trablusgarp Savaşı", "Balkan Savaşları", "I. Dünya Savaşı"], 1, "1854."),
    Q("Osmanlı'nın borçlarını yönetmek için alacaklı devletlerce kurulan kurum hangisidir?", ["Divan-ı Hümayun", "Duyun-u Umumiye", "Meclis-i Mebusan", "Şura-yı Devlet", "Darülfünun"], 1, "1881 Muharrem Kararnamesi ile kuruldu.")
  ])
 ]},
 { ad: "Savaşlar Sarmalında Osmanlı (1908–1918)", konular: [
  K("tar-meşrutiyet", "II. Meşrutiyet ve İttihat ve Terakki", [
    "1908'de İttihat ve Terakki'nin baskısıyla II. Meşrutiyet ilan edildi.",
    "1909'da meşrutiyete karşı 31 Mart Vakası çıktı; Hareket Ordusu isyanı bastırdı.",
    "1913 Bab-ı Ali Baskını'yla İttihat ve Terakki yönetimi tamamen ele geçirdi."
  ], [], [
    Q("31 Mart Vakası'nı bastıran ordu hangisidir?", ["Kuva-yı Milliye", "Hareket Ordusu", "Nizam-ı Cedit", "Sekban-ı Cedit", "Asakir-i Mansure"], 1, "Selanik'ten gelen Hareket Ordusu."),
    Q("İttihat ve Terakki'nin yönetimi tamamen ele geçirdiği olay hangisidir?", ["31 Mart Vakası", "Bab-ı Ali Baskını", "Vaka-i Hayriye", "Kabakçı İsyanı", "Kuleli Vakası"], 1, "1913.")
  ]),
  K("tar-trablus-balkan", "Trablusgarp ve Balkan Savaşları", [
    "Trablusgarp Savaşı (1911–1912) İtalya ile yapıldı; Uşi Antlaşması ile Trablusgarp kaybedildi. Mustafa Kemal Derne ve Tobruk'ta görev yaptı.",
    "I. Balkan Savaşı'nda (1912–1913) Osmanlı büyük toprak kaybetti.",
    "II. Balkan Savaşı'nda (1913) Edirne geri alındı."
  ], [], [
    Q("Trablusgarp Savaşı hangi devletle yapılmıştır?", ["Fransa", "İngiltere", "İtalya", "Yunanistan", "Rusya"], 2, "İtalya, Trablusgarp'ı (Libya) işgal etti."),
    Q("Edirne hangi savaş sırasında geri alınmıştır?", ["I. Balkan Savaşı", "II. Balkan Savaşı", "Trablusgarp Savaşı", "Kırım Savaşı", "93 Harbi"], 1, "1913'te geri alındı.")
  ]),
  K("tar-ww1", "I. Dünya Savaşı ve Mondros", [
    "İtilaf Devletleri: İngiltere, Fransa, Rusya (sonradan İtalya, ABD). İttifak Devletleri: Almanya, Avusturya-Macaristan; Osmanlı ve Bulgaristan sonradan katıldı.",
    "Osmanlı cepheleri: Kafkas (Sarıkamış), Kanal, Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen ve Avrupa'daki yardım cepheleri.",
    "Çanakkale Cephesi'nde (1915) zafer kazanıldı; Mustafa Kemal ön plana çıktı ve savaş uzadı.",
    "Savaş 30 Ekim 1918 Mondros Ateşkes Antlaşması ile Osmanlı için sona erdi."
  ], [], [
    Q("Osmanlı'nın I. Dünya Savaşı'nda kesin başarı kazandığı cephe hangisidir?", ["Kafkas", "Kanal", "Çanakkale", "Suriye-Filistin", "Irak"], 2, "1915 Çanakkale Zaferi."),
    Q("Sarıkamış Harekâtı hangi cephede yapılmıştır?", ["Çanakkale", "Kafkas", "Kanal", "Irak", "Galiçya"], 1, "Ağır kış şartlarında büyük kayıplar verildi."),
    Q("Osmanlı Devleti için I. Dünya Savaşı'nı sona erdiren antlaşma hangisidir?", ["Sevr", "Mondros", "Lozan", "Mudanya", "Brest-Litovsk"], 1, "30 Ekim 1918.")
  ])
 ]}
]});

D.push({ id: "din", ad: "Din Kültürü ve Ahlak Bilgisi", kisa: "DİN", renk: "#6B7A2A", uniteler: [
 { ad: "İman ve Allah–İnsan İlişkisi", konular: [
  K("din-iman", "Allah–insan ilişkisi", [
    "İslam'a göre Allah insana şah damarından daha yakındır; insan dua ile Allah'a yönelir.",
    "Tövbe, yapılan hatadan pişmanlık duyup bir daha yapmamaya karar vermektir.",
    "Tevekkül, elinden gelen çabayı gösterdikten sonra sonucu Allah'a bırakmaktır; çalışmayı bırakmak anlamına gelmez."
  ], [], [
    Q("Tevekkül kavramının doğru tanımı hangisidir?", ["Hiç çaba göstermeden sonucu beklemek", "Gerekli çabayı gösterip sonucu Allah'a bırakmak", "Sadece dua etmek", "Kadere itiraz etmek", "Başkalarından yardım istemek"], 1, "İslam'da tevekkül çalışmakla birlikte olur.")
  ])
 ]},
 { ad: "İbadetler", konular: [
  K("din-ibadet", "İbadetler ve anlamı", [
    "Temel ibadetler: namaz, oruç, zekât ve hac.",
    "Zekât, belirli bir zenginliğe sahip Müslümanın malının bir bölümünü ihtiyaç sahiplerine vermesidir; toplumsal dayanışmayı güçlendirir.",
    "İbadetlerde ihlas, yani samimiyet ve yalnızca Allah rızasını gözetmek esastır."
  ], [], [
    Q("Mal ile yapılan ve toplumsal dayanışmayı güçlendiren ibadet hangisidir?", ["Namaz", "Oruç", "Zekât", "Dua", "Tövbe"], 2, "Zekât malî bir ibadettir."),
    Q("İbadette samimiyet ve sadece Allah rızasını gözetmeyi ifade eden kavram hangisidir?", ["Riya", "İhlas", "Kibir", "İsraf", "Gıybet"], 1, "Riya gösteriş için ibadet etmektir; ihlasın zıddıdır.")
  ])
 ]},
 { ad: "Ahlak İlkeleri", konular: [
  K("din-ahlak", "İslam ahlakının temel ilkeleri", [
    "Adalet, doğruluk, emanete riayet, merhamet, iyilik ve yardımlaşma temel ahlak ilkelerindendir.",
    "İslam ahlakının temel kaynakları Kur'an-ı Kerim ve Hz. Muhammed'in sünnetidir.",
    "Emanete riayet; sadece eşyayı değil, görevleri ve sırları da korumayı kapsar."
  ], [], [
    Q("İslam ahlakının temel kaynakları hangileridir?", ["Gelenekler", "Kur'an ve sünnet", "Sadece akıl", "Sadece kanunlar", "Atasözleri"], 1, "Ahlak ilkeleri Kur'an ve sünnete dayanır.")
  ])
 ]},
 { ad: "Örneklik: Hz. Muhammed", konular: [
  K("din-hzmuhammed", "Hz. Muhammed'in örnek ahlakı", [
    "Hz. Muhammed peygamberlikten önce de dürüstlüğüyle tanınmış ve 'el-Emin' (güvenilir) olarak anılmıştır.",
    "Önemli kararlarda istişare (danışma) yapmıştır.",
    "Merhameti, adaleti ve sade yaşamıyla örnek alınmıştır."
  ], [], [
    Q("Hz. Muhammed'e peygamberlikten önce verilen 'el-Emin' lakabı ne anlama gelir?", ["Cesur", "Güvenilir", "Cömert", "Bilgin", "Zengin"], 1, "Dürüstlüğü nedeniyle bu lakapla anıldı."),
    Q("Önemli konularda başkalarının görüşünü almak anlamına gelen kavram hangisidir?", ["İstişare", "İçtihat", "İcma", "Kıyas", "Tefsir"], 0, "Hz. Muhammed Uhud öncesinde de ashabıyla istişare etmiştir.")
  ])
 ]}
]});

D.push({ id: "fel", ad: "Felsefe", kisa: "FEL", renk: "#C2368F", uniteler: [
 { ad: "Felsefe ve Hayat", konular: [
  K("fel-cevre", "Çevre sorunları ve felsefe", [
    "İnsan merkezci (antroposentrik) yaklaşıma göre doğa insan için değerlidir.",
    "Doğa merkezci (ekosentrik) yaklaşıma göre doğanın insandan bağımsız bir değeri vardır.",
    "Hans Jonas 'sorumluluk ilkesi' ile gelecek kuşaklara karşı sorumluluğumuzu vurgular."
  ], [], [
    Q("Doğanın yalnızca insan için var olduğunu ve değerini insana yararından aldığını savunan yaklaşım hangisidir?", ["Ekosentrizm", "Antroposentrizm", "Biyosentrizm", "Nihilizm", "Agnostisizm"], 1, "İnsan merkezcilik.")
  ]),
  K("fel-teknoloji", "Teknoloji ve hayat", [
    "Teknoloji felsefesi teknolojinin insanı ve toplumu nasıl dönüştürdüğünü sorgular.",
    "Bazı düşünürlere göre teknoloji tarafsız bir araçtır; bazılarına göre ise kendi değerlerini ve yaşam biçimini dayatır.",
    "Yapay zekâ; sorumluluk, mahremiyet ve özerklik gibi yeni etik soruları gündeme getirir."
  ], [], [
    Q("'Teknoloji yalnızca bir araçtır; iyi ya da kötü olması insanın onu nasıl kullandığına bağlıdır.' görüşü teknoloji hakkında hangi yaklaşımı yansıtır?", ["Teknolojinin tarafsız (nötr) olduğu", "Teknolojinin her zaman zararlı olduğu", "Teknolojinin insanı yönettiği", "Teknolojinin bilinemeyeceği", "Teknolojinin doğaüstü olduğu"], 0, "Araç görüşü teknolojiyi değer bakımından tarafsız sayar.")
  ]),
  K("fel-akil-inanc", "Akıl ve inanç", [
    "Kozmolojik kanıt: Her şeyin bir nedeni vardır; nedenler zinciri bir ilk nedene dayanmalıdır.",
    "Teleolojik (düzen) kanıt: Evrendeki düzen ve amaçlılık bir düzenleyiciyi gösterir.",
    "Agnostisizm, Tanrı'nın varlığının ya da yokluğunun bilinemeyeceğini savunur. Fideizm, inancın akılla temellendirilemeyeceğini söyler."
  ], [], [
    Q("Evrendeki düzenden yola çıkarak bir düzenleyicinin varlığını savunan kanıt hangisidir?", ["Ontolojik", "Kozmolojik", "Teleolojik", "Ahlak", "Deneysel"], 2, "Düzen (tasarım) kanıtı."),
    Q("Tanrı'nın varlığının da yokluğunun da bilinemeyeceğini savunan görüş hangisidir?", ["Deizm", "Teizm", "Agnostisizm", "Panteizm", "Ateizm"], 2, "Bilinemezcilik.")
  ]),
  K("fel-edebiyat", "Edebiyat ve felsefe", [
    "Felsefi düşünceler roman, öykü ve tiyatro yoluyla da aktarılır.",
    "Sartre'a göre 'varoluş özden önce gelir'; insan kendini seçimleriyle oluşturur.",
    "Camus, insanın anlam arayışı ile anlamsız görünen dünya arasındaki çatışmaya 'absürd' der (Sisifos Söyleni, Yabancı)."
  ], [], [
    Q("'Varoluş özden önce gelir.' sözü hangi düşünüre aittir?", ["Platon", "Descartes", "Sartre", "Kant", "Aristoteles"], 2, "Varoluşçuluğun temel ilkesidir."),
    Q("'Absürd' kavramını eserlerinde işleyen yazar-düşünür kimdir?", ["Albert Camus", "John Locke", "David Hume", "Farabi", "Thomas Hobbes"], 0, "Sisifos Söyleni ve Yabancı.")
  ]),
  K("fel-anlam", "Hayatın anlamı", [
    "Nihilizm, hayatın ve değerlerin nesnel bir anlamı olmadığını savunur.",
    "Varoluşçular anlamın insan tarafından yaratıldığını düşünür.",
    "Psikiyatrist Viktor Frankl insanın temel güdüsünün anlam arayışı olduğunu ileri sürer."
  ], [], [
    Q("Değerlerin ve hayatın nesnel bir anlamı olmadığını savunan görüş hangisidir?", ["Nihilizm", "Rasyonalizm", "Pragmatizm", "İdealizm", "Faydacılık"], 0, "Latince 'nihil' (hiçlik) kökünden gelir.")
  ])
 ]}
]});

D.push({ id: "ing", ad: "İngilizce", kisa: "İNG", renk: "#44506B", uniteler: [
 { ad: "Grammar (Dil bilgisi)", konular: [
  K("ing-tenses", "Present perfect & past simple", [
    "Present perfect (have/has + V3): geçmişte başlayıp hâlâ devam eden ya da etkisi süren olaylar. 'since' (bir başlangıç noktası) ve 'for' (bir süre) ile kullanılır.",
    "Past simple (V2): geçmişte bitmiş, zamanı belli olaylar (yesterday, last year, in 2020)."
  ], ["I have lived here since 2015.", "I lived there in 2010."], [
    Q("I ___ in İzmir since 2015.", ["live", "lived", "have lived", "am living", "will live"], 2, "'since' + hâlâ devam eden durum → present perfect."),
    Q("She ___ her homework yesterday.", ["has finished", "finished", "finishes", "is finishing", "has been finishing"], 1, "'yesterday' → past simple.")
  ]),
  K("ing-modals", "Modals (must, should, might, can't)", [
    "must: güçlü çıkarım ya da zorunluluk. can't: olumsuz kesin çıkarım. might/may: olasılık.",
    "should: tavsiye. have to: dış kaynaklı zorunluluk."
  ], [], [
    Q("He has been working for ten hours. He ___ be very tired.", ["can't", "must", "shouldn't", "needn't", "mustn't"], 1, "Güçlü çıkarım → must."),
    Q("You look ill. You ___ see a doctor.", ["should", "can't", "mustn't", "might not", "needn't"], 0, "Tavsiye → should.")
  ]),
  K("ing-cond", "Conditionals", [
    "Type 1 (gerçek, gelecek): If + present simple, will + V1.",
    "Type 2 (hayalî, şimdi): If + past simple, would + V1. 'be' fiili tüm öznelerle 'were' olur.",
    "Type 3 (geçmişe dair pişmanlık): If + had + V3, would have + V3."
  ], ["If it rains, we will stay home.", "If I were rich, I would travel.", "If I had studied, I would have passed."], [
    Q("If I ___ rich, I would travel the world.", ["am", "were", "will be", "have been", "had"], 1, "Type 2 → were."),
    Q("If it rains tomorrow, we ___ at home.", ["stayed", "would stay", "will stay", "had stayed", "stay"], 2, "Type 1 → will + V1."),
    Q("If she had studied harder, she ___ the exam.", ["passes", "will pass", "would pass", "would have passed", "passed"], 3, "Type 3.")
  ]),
  K("ing-passive", "Passive voice", [
    "Edilgen yapı: be + V3. Eylemi yapan önemsiz ya da bilinmiyorsa kullanılır.",
    "Present: is/are + V3, Past: was/were + V3, Present perfect: has/have been + V3."
  ], [], [
    Q("The Bosphorus Bridge ___ in 1973.", ["opened", "was opened", "has opened", "is opening", "opens"], 1, "Geçmişte, edilgen → was + V3."),
    Q("English ___ in many countries.", ["speaks", "is spoken", "spoke", "has spoken", "speaking"], 1, "Genel gerçek, edilgen → is + V3.")
  ]),
  K("ing-reported", "Reported speech", [
    "Dolaylı anlatımda zaman genellikle bir derece geriye kayar: am/is → was, will → would, can → could.",
    "Zaman ve yer ifadeleri değişir: today → that day, here → there, tomorrow → the next day."
  ], [], [
    Q("She said, \"I am tired.\" → She said that she ___ tired.", ["is", "was", "has been", "will be", "be"], 1, "am → was.")
  ]),
  K("ing-relative", "Relative clauses", [
    "who: insanlar, which: nesne ve hayvanlar, whose: sahiplik, where: yer, when: zaman."
  ], [], [
    Q("The woman ___ car was stolen called the police.", ["who", "which", "whose", "where", "when"], 2, "Sahiplik → whose."),
    Q("This is the town ___ I was born.", ["which", "where", "who", "whose", "what"], 1, "Yer → where.")
  ])
 ]},
 { ad: "Vocabulary (Kelime)", konular: [
  K("ing-vocab", "Okul, teknoloji ve çevre kelimeleri", [
    "improve = geliştirmek (synonym: enhance), achieve = başarmak, renewable = yenilenebilir, pollution = kirlilik, device = cihaz, deadline = son teslim tarihi.",
    "11. sınıf İngilizce programı B1.3 düzeyinde 8 temadan oluşur; temaların sırası okulun yıllık planına göre işlenir."
  ], [], [
    Q("Choose the synonym of 'improve'.", ["reduce", "enhance", "ignore", "destroy", "borrow"], 1, "improve ≈ enhance (geliştirmek)."),
    Q("Solar energy is a ___ source of energy.", ["polluting", "renewable", "limited", "dangerous", "expensive"], 1, "Güneş enerjisi yenilenebilir.")
  ])
 ]}
]});
// Sayısal alan: ortak dersler + seçmeli Matematik, Fizik, Kimya, Biyoloji. Sıralama ana sayfadaki balon sırasıdır.
const SIRA = ["mat", "fiz", "kim", "biy", "edb", "tar", "ing", "fel", "din"];
D.sort((a, b) => SIRA.indexOf(a.id) - SIRA.indexOf(b.id));
window.ICERIK_11 = {
  sinif: 11, dersler: D,
  not: "Konu başlıkları MEB Maarif Modeli 11. sınıf programına göre hazırlandı (2026-2027). Alt başlıkların sırası okulun yıllık planına göre değişebilir."
};
})();
