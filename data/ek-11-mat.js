// 11. sınıf Matematik – ek bilgi ve sorular
EK(11, {
 "mat-aci": { b: [
   "1 radyan, yarıçap uzunluğundaki yayı gören merkez açıdır; yaklaşık 57,3°'dir.",
   "Negatif yönlü açılar saat yönünde ölçülür. Esas ölçü bulunurken 360°'nin katları eklenir: −60°'nin esas ölçüsü 300°'dir.",
   "Eksenler üzerindeki değerler: cos 0° = 1, sin 90° = 1, cos 180° = −1, sin 270° = −1.",
   "Radyanda esas ölçü için 2π'nin katları atılır: 17π/3 = 4π + 5π/3 → esas ölçü 5π/3.",
   "Birim çemberde sinüs noktanın y, kosinüs x koordinatıdır; bu yüzden ikisi de −1 ile 1 arasındadır."
  ], s: [
   [1, "π/4 radyan kaç derecedir?", ["30°", "45°", "60°", "90°", "180°"], 1, "π/4 · 180/π = 45°"],
   [1, "−60° açısının esas ölçüsü kaç derecedir?", ["60°", "120°", "240°", "300°", "330°"], 3, "−60 + 360 = 300°"],
   [2, "17π/3 radyanlık açının esas ölçüsü nedir?", ["π/3", "2π/3", "4π/3", "5π/3", "7π/3"], 3, "17π/3 = 4π + 5π/3 → 5π/3"],
   [2, "Esas ölçüsü 210° olan açı hangi bölgededir?", ["I. bölge", "II. bölge", "III. bölge", "IV. bölge", "Eksen üzerinde"], 2, "180° < 210° < 270° → III. bölge"],
   [2, "sin 135° kaçtır?", ["−√2/2", "−1/2", "1/2", "√2/2", "1"], 3, "sin(180° − 45°) = sin 45° = √2/2"],
   [2, "Aşağıdakilerden hangisi negatiftir?", ["sin 100°", "cos 300°", "tan 200°", "cos 160°", "sin 30°"], 3, "II. bölgede kosinüs negatiftir. tan 200° III. bölgede pozitiftir."],
   [3, "cos x = −1/2 ve π < x < 3π/2 ise x kaç radyandır?", ["2π/3", "4π/3", "5π/3", "7π/6", "5π/4"], 1, "III. bölgede: x = π + π/3 = 4π/3"],
   [3, "Birim çember üzerindeki P(−3/5, a) noktası II. bölgede ise a kaçtır?", ["−4/5", "−3/5", "3/5", "4/5", "1"], 3, "x² + y² = 1 → a² = 16/25; II. bölgede y > 0 → a = 4/5", { t: "birimCember", aci: 127, etiket: "α" }]
 ]},
 "mat-trig": { b: [
   "tan x · cot x = 1 (tanımlı olduğu her x için).",
   "sin²x + cos²x = 1 özdeşliğinden 1 + tan²x = 1/cos²x ve 1 + cot²x = 1/sin²x elde edilir.",
   "sin(−x) = −sin x, cos(−x) = cos x, tan(−x) = −tan x.",
   "Özel üçgenler: 30-60-90 üçgeninde kenarlar 1 : √3 : 2, 45-45-90 üçgeninde 1 : 1 : √2 oranındadır.",
   "tan x verilip ifade istenirse pay ve paydayı cos x'e bölmek işi kolaylaştırır."
  ], f: ["1 + tan²x = 1 / cos²x"], s: [
   [1, "tan 45° + cos 60° kaçtır?", ["1/2", "1", "3/2", "2", "5/2"], 2, "1 + 1/2 = 3/2"],
   [1, "sin 30° · cos 60° kaçtır?", ["1/4", "1/2", "√3/4", "3/4", "1"], 0, "1/2 · 1/2 = 1/4"],
   [2, "x dar açı ve cos x = 5/13 ise sin x kaçtır?", ["5/12", "12/13", "13/12", "12/5", "5/13"], 1, "5-12-13 üçgeni: sin x = 12/13"],
   [2, "tan x = 2 ise (sin x + cos x)/(sin x − cos x) kaçtır?", ["1/3", "1", "2", "3", "−3"], 3, "cos x'e böl: (tan x + 1)/(tan x − 1) = 3/1 = 3"],
   [2, "sin²20° + sin²70° kaçtır?", ["0", "1/2", "1", "√2", "2"], 2, "sin 70° = cos 20° → sin²20° + cos²20° = 1"],
   [2, "Hipotenüsü 10 cm olan dik üçgende 30°'lik açının karşısındaki kenar kaç cm'dir?", ["5", "5√2", "5√3", "10√3", "20"], 0, "sin 30° = karşı/10 → 5 cm", { t: "dikUcgen", alt: "", sol: "?", hip: "10", aci: "30°" }],
   [3, "(1 − cos²x)/(1 − sin²x) neye eşittir?", ["1", "sin²x", "cos²x", "tan²x", "cot²x"], 3, "sin²x / cos²x = tan²x"],
   [3, "x dar açı ve sin x + cos x = √2 ise x kaç derecedir?", ["15°", "30°", "45°", "60°", "75°"], 2, "x = 45°: √2/2 + √2/2 = √2 (dar açılarda bu toplam en fazla √2 olur)"]
 ]},
 "mat-trig-grafik": { b: [
   "y = sin x grafiği orijinden geçer; x = π/2'de en büyük (1), x = 3π/2'de en küçük (−1) değerini alır.",
   "y = cos x grafiği (0, 1) noktasından başlar; sin x grafiğinin π/2 birim sola kaydırılmış hâlidir.",
   "tan x, x = π/2 + kπ noktalarında tanımsızdır; grafikte bu noktalarda dikey asimptotlar vardır.",
   "f(x) = a·sin x + d fonksiyonunun değer aralığı [d − |a|, d + |a|]'dır.",
   "sin²x ve cos²x'in periyodu π'dir: sin²x = (1 − cos 2x)/2."
  ], s: [
   [1, "y = sin x fonksiyonunun en küçük değeri kaçtır?", ["−2", "−1", "0", "1", "2"], 1, "sin x ∈ [−1, 1]"],
   [1, "f(x) = cos 3x fonksiyonunun esas periyodu nedir?", ["π/3", "2π/3", "π", "3π", "6π"], 1, "2π/3"],
   [2, "f(x) = 4sin x − 1 fonksiyonunun değer aralığı nedir?", ["[−4, 4]", "[−5, 3]", "[−3, 5]", "[−1, 3]", "[−5, 4]"], 1, "−4 − 1 = −5 ve 4 − 1 = 3"],
   [2, "f(x) = tan(x/2) fonksiyonunun esas periyodu nedir?", ["π/2", "π", "2π", "4π", "π/4"], 2, "π / (1/2) = 2π"],
   [2, "f(x) = 3 + 2cos x fonksiyonu kaç farklı tam sayı değeri alır?", ["3", "4", "5", "6", "7"], 2, "Değer aralığı [1, 5] → 1, 2, 3, 4, 5"],
   [2, "y = sin x grafiği hangi noktadan geçer?", ["(0, 1)", "(π/2, 0)", "(π, 0)", "(π, 1)", "(3π/2, 1)"], 2, "sin π = 0"],
   [3, "f(x) = sin²x fonksiyonunun esas periyodu nedir?", ["π/2", "π", "2π", "4π", "π/4"], 1, "sin²x = (1 − cos 2x)/2 → 2π/2 = π"],
   [3, "a > 0 ve f(x) = a·cos x + b fonksiyonunun en büyük değeri 7, en küçük değeri −1 ise a·b kaçtır?", ["4", "8", "12", "16", "28"], 2, "a + b = 7, −a + b = −1 → b = 3, a = 4 → 12"]
 ]},
 "mat-ustel": { b: [
   "a⁰ = 1 (a ≠ 0) ve a⁻ⁿ = 1/aⁿ.",
   "Tabanları eşit üstel ifadelerde aᵐ = aⁿ ise m = n'dir (a > 0, a ≠ 1).",
   "f(x) = aˣ fonksiyonu ℝ'den pozitif gerçek sayılara birebir ve örtendir; tersi logaritmadır.",
   "Radyoaktif bozunmada kalan miktar M = M₀·(1/2)^(t/T) ile bulunur (T: yarı ömür).",
   "Üstel fonksiyonun grafiği x eksenine yaklaşır ama onu kesmez (y = 0 yatay asimptot)."
  ], f: ["M = M₀ · (1/2)^(t/T)"], s: [
   [1, "2⁻³ kaçtır?", ["−8", "−1/8", "1/8", "1/6", "8"], 2, "1/2³ = 1/8"],
   [1, "f(x) = (1/3)ˣ fonksiyonu için hangisi doğrudur?", ["Artandır", "Azalandır", "Sabittir", "(0, 0)'dan geçer", "Negatif değer alır"], 1, "Taban 0 ile 1 arasında → azalan"],
   [2, "3ˣ⁺¹ = 81 ise x kaçtır?", ["2", "3", "4", "5", "27"], 1, "81 = 3⁴ → x + 1 = 4 → x = 3"],
   [2, "9ˣ = 27 ise x kaçtır?", ["2/3", "1", "3/2", "2", "3"], 2, "3²ˣ = 3³ → x = 3/2"],
   [2, "Yarı ömrü 6 saat olan 160 mg'lık maddenin 18 saat sonra kaç mg'ı kalır?", ["10", "20", "40", "60", "80"], 1, "3 yarı ömür: 160 → 80 → 40 → 20"],
   [2, "Yıllık %10 bileşik faizle yatırılan 1000 TL 2 yıl sonra kaç TL olur?", ["1100", "1200", "1210", "1221", "1331"], 2, "1000 · 1,1² = 1210"],
   [3, "2ˣ + 2ˣ⁺¹ + 2ˣ⁺² = 56 ise x kaçtır?", ["1", "2", "3", "4", "5"], 2, "2ˣ(1 + 2 + 4) = 56 → 2ˣ = 8 → x = 3"],
   [3, "4ˣ − 5·2ˣ + 4 = 0 denkleminin köklerinin toplamı kaçtır?", ["0", "1", "2", "4", "5"], 2, "t = 2ˣ: t² − 5t + 4 = 0 → t = 1 veya 4 → x = 0 veya 2"]
 ]},
 "mat-log": { b: [
   "logₐ(aˣ) = x ve a^(logₐ x) = x (x > 0).",
   "log 10 = 1, log 100 = 2, log 1000 = 3; ln e = 1.",
   "Zincir kuralı: logₐ b · log_b c = logₐ c.",
   "f(x) = logₐ x grafiği (1, 0) noktasından geçer; a > 1 ise artan, 0 < a < 1 ise azalandır.",
   "logₐ b = 1 / log_b a."
  ], s: [
   [1, "log₅ 25 kaçtır?", ["1", "2", "5", "10", "25"], 1, "5² = 25"],
   [1, "log 0,01 kaçtır?", ["−2", "−1", "0,01", "1", "2"], 0, "10⁻² = 0,01"],
   [2, "log₂ 6 − log₂ 3 kaçtır?", ["1", "2", "3", "log₂ 3", "log₂ 18"], 0, "log₂(6/3) = log₂ 2 = 1"],
   [2, "log₃ x = 4 ise x kaçtır?", ["7", "12", "64", "81", "243"], 3, "3⁴ = 81"],
   [2, "log₂ 3 · log₃ 8 kaçtır?", ["1", "2", "3", "6", "8"], 2, "Zincir kuralı: log₂ 8 = 3"],
   [2, "f(x) = log₂ x grafiği hangi noktadan geçer?", ["(0, 1)", "(1, 0)", "(2, 0)", "(0, 2)", "(1, 1)"], 1, "log₂ 1 = 0", "ustelLog"],
   [3, "log 2 = a ve log 3 = b ise log 12 neye eşittir?", ["a + b", "2a + b", "a + 2b", "2ab", "a²b"], 1, "12 = 2² · 3 → 2a + b"],
   [3, "log₃(x − 1) + log₃(x + 1) = 1 denkleminin çözümü nedir?", ["x = −2", "x = 1", "x = 2", "x = ±2", "x = 3"], 2, "(x − 1)(x + 1) = 3 → x² = 4; x − 1 > 0 olmalı → x = 2"]
 ]},
 "mat-bileske": { b: [
   "f∘g'nin tanımlı olması için g'nin aldığı değerler f'nin tanım kümesinde olmalıdır.",
   "Birim fonksiyon I(x) = x için f∘I = I∘f = f.",
   "Bir fonksiyonun tersinin olması için birebir ve örten olması gerekir.",
   "f⁻¹ bulunurken y = f(x) yazılır, x yalnız bırakılır, sonra x ile y yer değiştirir.",
   "f ve f⁻¹ grafikleri y = x doğrusuna göre simetriktir."
  ], s: [
   [1, "f(x) = x + 4 ve g(x) = 3x ise (f + g)(2) kaçtır?", ["6", "10", "12", "14", "18"], 2, "f(2) = 6, g(2) = 6 → 12"],
   [1, "f(x) = 5x − 2 ise f(1) + f⁻¹(3) kaçtır?", ["2", "3", "4", "5", "8"], 2, "f(1) = 3; 5x − 2 = 3 → f⁻¹(3) = 1 → 3 + 1 = 4"],
   [2, "f(x) = x² + 1 ve g(x) = x − 3 ise (f∘g)(x) nedir?", ["x² − 2", "x² − 6x + 10", "x² − 6x + 8", "x² + 4", "x³ − 3"], 1, "(x − 3)² + 1 = x² − 6x + 10"],
   [2, "f(x) = (2x + 1)/(x − 3) ise f⁻¹(x) nedir?", ["(3x + 1)/(x − 2)", "(x − 3)/(2x + 1)", "(3x − 1)/(x + 2)", "(x + 1)/(x − 2)", "(2x − 1)/(x + 3)"], 0, "y(x − 3) = 2x + 1 → x(y − 2) = 3y + 1 → x = (3y + 1)/(y − 2)"],
   [2, "f(x) = 2x − 1 ise (f∘f)(3) kaçtır?", ["5", "7", "9", "11", "13"], 2, "f(3) = 5, f(5) = 9"],
   [2, "f(x + 2) = 3x − 1 ise f(5) kaçtır?", ["8", "10", "11", "14", "16"], 0, "x + 2 = 5 → x = 3 → 3·3 − 1 = 8"],
   [3, "f(x) = 3x + a ve (f∘f)(1) = 21 ise a kaçtır?", ["2", "3", "4", "5", "6"], 1, "f(1) = 3 + a; f(3 + a) = 9 + 4a = 21 → a = 3"],
   [3, "(f∘g)(x) = 6x + 5 ve g(x) = 2x + 1 ise f(x) nedir?", ["3x + 2", "3x + 1", "3x", "2x + 3", "6x + 4"], 0, "6x + 5 = 3(2x + 1) + 2 → f(x) = 3x + 2"]
 ]},
 "mat-cokgen": { b: [
   "Düzgün n-genin bir iç açısı (n − 2)·180°/n'dir.",
   "Bir köşeden çizilen köşegenler çokgeni (n − 2) üçgene ayırır; bir köşeden n − 3 köşegen çizilir.",
   "Bir köşedeki iç açı ile dış açının toplamı 180°'dir.",
   "Düzgün altıgen 6 eşkenar üçgenden oluşur; kenarı a ise alanı 6·(a²√3/4)'tür.",
   "Her yeni kenar, iç açılar toplamını 180° artırır."
  ], s: [
   [1, "Beşgenin iç açıları toplamı kaç derecedir?", ["360°", "450°", "540°", "720°", "900°"], 2, "(5 − 2)·180 = 540°", { t: "cokgen", n: 5 }],
   [1, "Düzgün sekizgenin bir dış açısı kaç derecedir?", ["30°", "40°", "45°", "60°", "135°"], 2, "360/8 = 45°", { t: "cokgen", n: 8 }],
   [2, "Bir köşesinden 7 köşegen çizilebilen çokgen kaç kenarlıdır?", ["7", "8", "9", "10", "11"], 3, "n − 3 = 7 → n = 10"],
   [2, "Düzgün onikigenin bir iç açısı kaç derecedir?", ["120°", "135°", "140°", "150°", "160°"], 3, "Dış açı 30° → iç açı 150°"],
   [2, "Kenarı 2 cm olan düzgün altıgenin alanı kaç cm²'dir?", ["3√3", "4√3", "6√3", "12", "12√3"], 2, "6 · (4√3/4) = 6√3", { t: "cokgen", n: 6 }],
   [2, "Köşegen sayısı 20 olan çokgen kaç kenarlıdır?", ["6", "7", "8", "9", "10"], 2, "n(n − 3)/2 = 20 → n = 8"],
   [3, "Bir düzgün çokgenin iç açısı dış açısının 4 katıdır. Kaç kenarlıdır?", ["8", "9", "10", "12", "15"], 2, "5·dış = 180 → dış = 36° → n = 10"],
   [3, "Bir çokgenin kenar sayısı 2 artırılırsa iç açıları toplamı nasıl değişir?", ["180° artar", "360° artar", "540° artar", "Değişmez", "90° artar"], 1, "Her ek kenar 180° ekler → 360°"]
 ]},
 "mat-dortgen": { b: [
   "Karşılıklı iki açısının toplamı 180° olan dörtgen bir çembere çizilebilir (kirişler dörtgeni).",
   "Köşegenleri dik kesişen dörtgenin alanı e·f/2'dir.",
   "Kenar orta noktalarının oluşturduğu paralelkenarın çevresi köşegenler toplamına, alanı dörtgenin alanının yarısına eşittir.",
   "Dörtgende iç açılar toplamı her zaman 360°'dir; dış açılar toplamı da 360°'dir."
  ], s: [
   [1, "Köşegenleri dik kesişen ve 8 cm ile 10 cm olan dörtgenin alanı kaç cm²'dir?", ["18", "36", "40", "80", "160"], 2, "8 · 10 / 2 = 40"],
   [1, "Bir dörtgenin açıları 2x, 3x, 4x ve x ise en büyük açı kaç derecedir?", ["36°", "72°", "108°", "144°", "160°"], 3, "10x = 360 → x = 36 → 4x = 144°"],
   [2, "Köşegenleri 6 cm ve 10 cm olan dörtgenin kenar orta noktaları birleştiriliyor. Oluşan paralelkenarın çevresi kaç cm'dir?", ["8", "16", "30", "32", "60"], 1, "Çevre = köşegenler toplamı = 16"],
   [2, "Alanı 50 cm² olan dörtgenin kenar orta noktalarının oluşturduğu paralelkenarın alanı kaç cm²'dir?", ["12,5", "20", "25", "40", "100"], 2, "Yarısı: 25"],
   [2, "Bir çembere çizilebilen ABCD dörtgeninde m(A) = 110° ise m(C) kaç derecedir?", ["50°", "70°", "90°", "110°", "180°"], 1, "Karşılıklı açılar toplamı 180° → 70°"],
   [3, "Köşegenleri 12 cm ve 9 cm, aralarındaki açı 150° olan dörtgenin alanı kaç cm²'dir?", ["27", "27√3", "54", "54√3", "108"], 0, "(12 · 9 · sin 150°)/2 = 54/2 = 27"]
 ]},
 "mat-paralel": { b: [
   "Paralelkenarın bir köşegeni onu iki eş üçgene ayırır; iki köşegen alanı dört eşit parçaya böler.",
   "Eşkenar dörtgende alan = kenar × yükseklik = (köşegen₁ × köşegen₂)/2.",
   "Paralelkenarda bir köşenin açıortayı, karşı kenarla bir ikizkenar üçgen oluşturur.",
   "Paralelkenar kuralı: köşegenlerin kareleri toplamı, kenarların kareleri toplamının iki katıdır: e² + f² = 2(a² + b²)."
  ], f: ["e² + f² = 2(a² + b²)"], s: [
   [1, "Paralelkenarda bir açı 65° ise ona komşu açı kaç derecedir?", ["25°", "65°", "105°", "115°", "295°"], 3, "180 − 65 = 115°"],
   [1, "Kenarı 5 cm olan eşkenar dörtgenin çevresi kaç cm'dir?", ["10", "15", "20", "25", "30"], 2, "4 · 5 = 20"],
   [2, "Alanı 48 cm² olan paralelkenarda köşegenlerin oluşturduğu dört üçgenden birinin alanı kaç cm²'dir?", ["6", "8", "12", "16", "24"], 2, "48/4 = 12", { t: "dortgen", tip: "paralelkenar", kosegen: true }],
   [2, "Bir açısı 60° ve kenarı 4 cm olan eşkenar dörtgenin kısa köşegeni kaç cm'dir?", ["2", "2√3", "4", "4√3", "8"], 2, "Kısa köşegen iki eşkenar üçgen oluşturur → 4 cm"],
   [2, "Kenarları 6 cm ve 10 cm, aralarındaki açı 30° olan paralelkenarın alanı kaç cm²'dir?", ["15", "30", "30√3", "60", "120"], 1, "6 · 10 · sin 30° = 30"],
   [2, "ABCD paralelkenarında |AB| = 9 cm, |AD| = 5 cm. A açısının açıortayı DC'yi E'de kesiyor. |EC| kaç cm'dir?", ["3", "4", "5", "6", "9"], 1, "ADE ikizkenar: |DE| = 5 → |EC| = 9 − 5 = 4"],
   [3, "Köşegenleri 10 cm ve 24 cm olan eşkenar dörtgenin yüksekliği kaç cm'dir?", ["120/13", "10", "12", "60/13", "13"], 0, "Kenar √(5² + 12²) = 13; alan 120 = 13·h → h = 120/13"],
   [3, "Kenarları 7 ve 9 olan paralelkenarın bir köşegeni 8 ise diğer köşegeni kaçtır?", ["8", "10", "12", "14", "16"], 3, "64 + f² = 2(49 + 81) = 260 → f² = 196 → f = 14"]
 ]},
 "mat-yamuk": { b: [
   "Yamukta aynı yan kenara komşu iki açının toplamı 180°'dir.",
   "Dik yamukta yan kenarlardan biri tabanlara diktir ve yüksekliğe eşittir.",
   "İkizkenar yamukta üst tabandan indirilen dikmeler, alt tabandan (a − c)/2'şer uzunluk ayırır.",
   "Deltoidde ana köşegen diğer köşegeni dik keser ve ortalar; ana köşegen simetri eksenidir.",
   "Yamukta köşegenlerin kesişiminden tabanlara paralel çizilen doğrunun yamuk içindeki uzunluğu 2ac/(a + c)'dir."
  ], s: [
   [1, "Yamukta bir yan kenara komşu açılardan biri 70° ise diğeri kaç derecedir?", ["70°", "90°", "100°", "110°", "290°"], 3, "180 − 70 = 110°"],
   [1, "Orta tabanı 12 cm, yüksekliği 5 cm olan yamuğun alanı kaç cm²'dir?", ["30", "45", "60", "72", "120"], 2, "Orta taban × yükseklik = 60"],
   [2, "İkizkenar yamuğun alt taban açısı 65° ise üst tabandaki açılardan biri kaç derecedir?", ["65°", "90°", "105°", "115°", "125°"], 3, "180 − 65 = 115°"],
   [2, "Tabanları 6 cm ve 14 cm, yan kenarları 5 cm olan ikizkenar yamuğun yüksekliği kaç cm'dir?", ["2", "3", "4", "5", "6"], 1, "(14 − 6)/2 = 4 → h = √(25 − 16) = 3", { t: "dortgen", tip: "yamuk" }],
   [2, "Alanı 80 cm², yüksekliği 8 cm olan yamuğun bir tabanı 12 cm ise diğeri kaç cm'dir?", ["4", "6", "8", "10", "20"], 2, "(12 + x)·8/2 = 80 → x = 8"],
   [2, "Deltoidin simetri ekseni hangisidir?", ["Kısa köşegen", "Eş kenar çiftlerinin birleştiği köşeleri bağlayan köşegen", "Her iki köşegen", "Hiçbiri", "Bir kenarın orta dikmesi"], 1, "Ana köşegen simetri eksenidir."],
   [3, "Tabanları 4 cm ve 12 cm olan yamukta köşegenlerin kesişim noktasından tabanlara paralel çizilen doğrunun yamuk içindeki uzunluğu kaç cm'dir?", ["6", "7", "8", "9", "10"], 0, "2 · 4 · 12 / (4 + 12) = 96/16 = 6"]
 ]},
 "mat-kare": { b: [
   "Köşegeni d olan karenin alanı d²/2'dir.",
   "Dikdörtgenin köşegenlerinin kesişim noktası çevrel çemberin merkezidir; yarıçap köşegenin yarısıdır.",
   "Karede köşegenler kenarlarla 45° açı yapar.",
   "Çevresi sabit dikdörtgenler arasında alanı en büyük olan karedir.",
   "Kenarı a olan karenin iç teğet çemberinin yarıçapı a/2, çevrel çemberinin yarıçapı a√2/2'dir."
  ], s: [
   [1, "Alanı 49 cm² olan karenin çevresi kaç cm'dir?", ["7", "14", "21", "28", "49"], 3, "Kenar 7 → çevre 28"],
   [1, "Köşegeni 10 cm olan karenin alanı kaç cm²'dir?", ["25", "50", "50√2", "100", "200"], 1, "d²/2 = 100/2 = 50"],
   [2, "Kenarları 6 cm ve 8 cm olan dikdörtgenin çevrel çemberinin yarıçapı kaç cm'dir?", ["3", "4", "5", "7", "10"], 2, "Köşegen 10 → yarıçap 5"],
   [2, "Çevresi 40 cm olan dikdörtgenlerin alabileceği en büyük alan kaç cm²'dir?", ["64", "84", "96", "100", "400"], 3, "Kare olunca: kenar 10 → 100"],
   [2, "Bir karenin kenarı %20 artırılırsa alanı yüzde kaç artar?", ["20", "40", "44", "48", "64"], 2, "1,2² = 1,44 → %44"],
   [3, "Kenarlarının oranı 3 : 4 ve köşegeni 20 cm olan dikdörtgenin alanı kaç cm²'dir?", ["96", "150", "192", "240", "300"], 2, "3k-4k-5k: 5k = 20 → k = 4 → 12 · 16 = 192"]
 ]},
 "mat-ist-surec": { b: [
   "Nicel değişkenler kesikli (kardeş sayısı) ya da sürekli (boy, sıcaklık) olabilir.",
   "Rastgele örneklem seçimi yanlılığı azaltır.",
   "Anket soruları yönlendirici olmamalıdır; aksi hâlde veriler yanlı olur.",
   "Ortalama uç değerlerden çok etkilenir; ortanca (medyan) daha az etkilenir.",
   "Açıklık, en büyük değer ile en küçük değer arasındaki farktır."
  ], s: [
   [1, "Aşağıdakilerden hangisi sürekli nicel değişkendir?", ["Kardeş sayısı", "Göz rengi", "Vücut sıcaklığı", "Okul numarası", "Sınıf mevcudu"], 2, "Ölçümle elde edilir ve ara değerler alabilir."],
   [1, "Okulun tamamının görüşünü öğrenmek için sadece basketbol takımına anket yapmak hangi soruna yol açar?", ["Rastgelelik", "Örneklem yanlılığı", "Fazla veri", "Ortanca hatası", "Ölçüm hassasiyeti"], 1, "Örneklem ana kütleyi temsil etmez."],
   [2, "2, 3, 3, 4, 38 veri grubu için hangisi doğrudur?", ["Ortalama ortancadan küçüktür", "Ortanca 3'tür ve uç değerden az etkilenir", "Ortalama 3'tür", "Tepe değer yoktur", "Açıklık 4'tür"], 1, "Ortanca 3; ortalama 10 → uç değer ortalamayı büyütür."],
   [2, "5, 7, 8, 10, 15 verilerinin ortalaması kaçtır?", ["7", "8", "9", "10", "11"], 2, "45/5 = 9"],
   [2, "Aşağıdaki anket sorularından hangisi yönlendirici değildir?", ["Sağlıksız fast food'u neden tercih ediyorsunuz?", "Herkes gibi siz de spor yapıyor musunuz?", "Haftada kaç saat kitap okuyorsunuz?", "Harika okulumuzu sever misiniz?", "Gereksiz ödevler sizi yoruyor mu?"], 2, "Tarafsız ve ölçülebilir bir sorudur."],
   [3, "8 kişilik grubun yaş ortalaması 15'tir. Gruba 24 yaşında biri katılırsa yeni ortalama kaç olur?", ["15", "15,5", "16", "16,5", "17"], 2, "(8 · 15 + 24)/9 = 144/9 = 16"]
 ]},
 "mat-ist-sacilim": { b: [
   "Korelasyon katsayısı r, −1 ile 1 arasındadır; |r| 1'e yaklaştıkça doğrusal ilişki güçlenir.",
   "r > 0 pozitif, r < 0 negatif ilişkiyi gösterir; r ≈ 0 ise belirgin doğrusal ilişki yoktur.",
   "Saçılım grafiğine en iyi uyan doğruyla (regresyon doğrusu) tahmin yapılabilir.",
   "Aykırı noktalar ilişkiyi olduğundan güçlü ya da zayıf gösterebilir.",
   "Veri aralığının dışında tahmin yapmak (dış değerleme) yanıltıcı olabilir."
  ], s: [
   [1, "r = −0,9 ise ilişki için ne söylenebilir?", ["Güçlü pozitif", "Zayıf pozitif", "İlişki yok", "Zayıf negatif", "Güçlü negatif"], 4, "Negatif işaret, 1'e yakın büyüklük."],
   [1, "Aşağıdakilerden hangisi bir korelasyon katsayısı OLAMAZ?", ["−1", "−0,4", "0", "0,8", "1,3"], 4, "r her zaman −1 ile 1 arasındadır."],
   [2, "Aynı yolu giden araçlarda hız ile varış süresi arasındaki ilişki nasıldır?", ["Pozitif", "Negatif", "İlişki yok", "Her zaman sıfır", "Belirlenemez"], 1, "Hız artınca süre azalır."],
   [2, "Regresyon doğrusu y = 2x + 30 (x: çalışma saati, y: puan) ise 10 saat çalışan öğrencinin tahmini puanı kaçtır?", ["32", "40", "50", "60", "70"], 2, "2 · 10 + 30 = 50"],
   [2, "Aynı doğruyla 100 saat çalışan öğrenci için 230 puan tahmin etmek neden hatalıdır?", ["Hesap hatalı", "Veri aralığının dışına çıkılmıştır", "Korelasyon negatiftir", "Doğru eğimsizdir", "Ortalama kullanılmamıştır"], 1, "Dış değerleme gerçek dışı sonuç verir; puan 100'ü aşamaz."],
   [3, "Tek bir aykırı nokta çıkarılınca r 0,3'ten 0,85'e yükseliyor. En doğru yorum hangisidir?", ["Aykırı nokta ilişkiyi zayıf gösteriyordu", "İlişki negatiftir", "Veriler yanlıştır", "Korelasyon nedenselliği kanıtlar", "r değişmez"], 0, "Uç değerler korelasyonu belirgin biçimde etkiler.", "sacilim"]
 ]}
});
