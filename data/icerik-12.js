// 12. sınıf (Sayısal) içerik. 2026-2027'de 12. sınıfta uygulanan programın başlıklarına göre hazırlandı.
// 2027-2028'de 12. sınıfta Maarif Modeli başlayınca başlıklar MEB'in yeni programına göre güncellenmelidir.
(function () {
const K = (id, ad, bilgi, formul, sorular) => ({ id, ad, bilgi, formul, sorular });
const Q = (s, c, d, a, sekil) => ({ s, c, d, a, sekil });
const D = [
{ id: "mat", ad: "Matematik", kisa: "MAT", renk: "#3B4BD8", uniteler: [
 { ad: "Diziler ve Trigonometri", konular: [
  K("m12-dizi", "Aritmetik ve geometrik diziler", ["Aritmetik dizide ardışık terimler arasındaki fark (d) sabittir: aₙ = a₁ + (n − 1)·d.", "Geometrik dizide ardışık terimlerin oranı (r) sabittir: aₙ = a₁·rⁿ⁻¹."], ["Sₙ = n·(a₁ + aₙ)/2 (aritmetik)"], [
    Q("İlk terimi 3, ortak farkı 4 olan aritmetik dizinin 10. terimi kaçtır?", ["36", "39", "40", "43", "47"], 1, "3 + 9·4 = 39"),
    Q("2, 6, 18, … geometrik dizisinin 5. terimi kaçtır?", ["54", "108", "162", "324", "486"], 2, "2·3⁴ = 162")]),
  K("m12-trig", "Toplam-fark ve iki kat açı formülleri", ["sin(a ± b) = sin a·cos b ± cos a·sin b", "sin 2x = 2·sin x·cos x, cos 2x = cos²x − sin²x"], [], [
    Q("sin x · cos x = 1/4 ise sin 2x kaçtır?", ["1/8", "1/4", "1/2", "1", "2"], 2, "sin 2x = 2·(1/4) = 1/2")])
 ]},
 { ad: "Limit, Türev ve İntegral", konular: [
  K("m12-limit", "Limit ve süreklilik", ["Limit, x bir değere yaklaşırken fonksiyonun yaklaştığı değerdir.", "0/0 belirsizliğinde çarpanlara ayırma ile sadeleştirme yapılır."], [], [
    Q("lim(x→2) (x² − 4)/(x − 2) kaçtır?", ["0", "2", "4", "8", "Tanımsız"], 2, "(x − 2)(x + 2)/(x − 2) = x + 2 → 4")]),
  K("m12-turev", "Türev ve kuralları", ["(xⁿ)' = n·xⁿ⁻¹, (c)' = 0.", "Türevin geometrik anlamı: f'(a), grafiğe x = a noktasında çizilen teğetin eğimidir."], ["(f·g)' = f'g + fg'", "(f∘g)' = f'(g(x))·g'(x)"], [
    Q("f(x) = 3x² + 2x ise f'(1) kaçtır?", ["5", "6", "8", "10", "12"], 2, "f'(x) = 6x + 2 → 8"),
    Q("f(x) = x² − 6x + 5 fonksiyonu x'in hangi değerinde en küçük değerini alır?", ["−3", "0", "3", "5", "6"], 2, "f'(x) = 2x − 6 = 0 → x = 3")]),
  K("m12-integral", "İntegral", ["İntegral türevin ters işlemidir: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.", "Belirli integral, eğri altında kalan alanı verir."], ["∫ₐᵇ f(x) dx = F(b) − F(a)"], [
    Q("∫₀² 3x² dx kaçtır?", ["4", "6", "8", "12", "24"], 2, "x³ |₀² = 8")]),
  K("m12-cember", "Çemberin analitik incelemesi", ["Merkezi (a, b), yarıçapı r olan çemberin denklemi (x − a)² + (y − b)² = r²'dir."], [], [
    Q("x² + y² − 6x + 8y = 0 çemberinin yarıçapı kaçtır?", ["3", "4", "5", "7", "25"], 2, "(x − 3)² + (y + 4)² = 25 → r = 5")])
 ]}
]},
{ id: "fiz", ad: "Fizik", kisa: "FİZ", renk: "#7B4FD6", uniteler: [
 { ad: "Çembersel ve Harmonik Hareket", konular: [
  K("f12-cembersel", "Düzgün çembersel hareket", ["Hızın büyüklüğü sabit, yönü sürekli değişir; ivme merkeze doğrudur.", "Merkezcil ivme a = v²/r, açısal hız ω = 2π/T."], ["a = v² / r", "F = m·v² / r"], [
    Q("5 m yarıçaplı çembersel yörüngede 10 m/s hızla dönen cismin merkezcil ivmesi kaç m/s²'dir?", ["2", "10", "20", "50", "500"], 2, "100/5 = 20")]),
  K("f12-bhh", "Basit harmonik hareket", ["Basit sarkacın periyodu T = 2π√(L/g), yay-kütle sisteminin periyodu T = 2π√(m/k).", "Sarkacın periyodu kütleye bağlı değildir."], [], [
    Q("Basit sarkacın ipinin uzunluğu 4 katına çıkarılırsa periyodu ne olur?", ["Değişmez", "2 katına çıkar", "4 katına çıkar", "Yarıya iner", "16 katına çıkar"], 1, "T ∝ √L → √4 = 2")])
 ]},
 { ad: "Dalgalar ve Modern Fizik", konular: [
  K("f12-dalga", "Dalga mekaniği ve Doppler", ["Girişim ve kırınım dalgaların özelliğidir.", "Doppler olayı: Kaynak yaklaşırken algılanan frekans artar, uzaklaşırken azalır."], [], [
    Q("Yaklaşan ambulansın siren sesi için hangisi doğrudur?", ["Frekans düşük algılanır", "Frekans yüksek algılanır", "Ses hızı artar", "Ses duyulmaz", "Değişiklik olmaz"], 1, "Doppler olayı.")]),
  K("f12-atom", "Atom fiziği ve radyoaktivite", ["Radyoaktif ışımalar: alfa (He çekirdeği), beta (elektron/pozitron), gama (elektromanyetik dalga).", "Yarı ömür, radyoaktif maddenin yarısının bozunması için geçen süredir."], [], [
    Q("Yarı ömrü 5 gün olan 80 g radyoaktif maddenin 15 gün sonra kaç gramı bozunmadan kalır?", ["5", "10", "20", "40", "70"], 1, "3 yarı ömür: 80 → 40 → 20 → 10 g")]),
  K("f12-modern", "Fotoelektrik olay ve modern fizik", ["Fotoelektrik olayda kopan elektronların kinetik enerjisi ışığın frekansına bağlıdır, şiddetine bağlı değildir.", "Foton enerjisi E = h·f'dir. Einstein bu olayı açıklayarak ışığın tanecik özelliğini gösterdi."], ["E = h · f", "Ek(max) = h·f − W₀"], [
    Q("Fotoelektrik olayda kopan elektronların maksimum kinetik enerjisi neye bağlıdır?", ["Işığın şiddetine", "Işığın frekansına", "Işığa maruz kalma süresine", "Metalin kütlesine", "Ortam sıcaklığına"], 1, "Ek = hf − W₀")])
 ]}
]},
{ id: "kim", ad: "Kimya", kisa: "KİM", renk: "#1E8A5C", uniteler: [
 { ad: "Kimya ve Elektrik", konular: [
  K("k12-redoks", "Redoks ve piller", ["Elektron veren tanecik yükseltgenir, elektron alan indirgenir.", "Galvanik pilde anotta yükseltgenme, katotta indirgenme olur; elektronlar dış devrede anottan katoda akar.", "Elektrolizde dışarıdan elektrik enerjisi verilerek istemsiz tepkime gerçekleştirilir."], [], [
    Q("Zn → Zn²⁺ + 2e⁻ yarı tepkimesi için hangisi doğrudur?", ["İndirgenmedir", "Yükseltgenmedir", "Nötrleşmedir", "Çökelmedir", "Elektroliz değildir ama indirgenmedir"], 1, "Elektron veriliyor."),
    Q("Demirin paslanmasını önlemek için demire bağlanan magnezyum ne görevi görür?", ["Katalizör", "Kurban anot", "Elektrolit", "İndirgen olmayan metal", "Yalıtkan"], 1, "Magnezyum daha aktif olduğu için kendisi yükseltgenir (katodik koruma).")])
 ]},
 { ad: "Karbon ve Organik Kimya", konular: [
  K("k12-karbon", "Karbon kimyasına giriş", ["Karbon 4 bağ yapar. CH₄'te karbon sp³ hibritleşmesi yapar ve bağ açısı yaklaşık 109,5°'dir.", "Elmas ve grafit karbonun allotroplarıdır; grafit elektriği iletir."], [], [
    Q("CH₄ molekülünde karbonun hibritleşme türü hangisidir?", ["sp", "sp²", "sp³", "sp³d", "Hibritleşme yoktur"], 2, "Dört tekli bağ → sp³")]),
  K("k12-organik", "Organik bileşikler", ["Fonksiyonel gruplar: alkol (−OH), aldehit (−CHO), karboksilik asit (−COOH), ester (−COO−).", "Sirkede bulunan asetik asit CH₃COOH'tir."], [], [
    Q("CH₃COOH bileşiği hangi organik sınıfa aittir?", ["Alkol", "Aldehit", "Karboksilik asit", "Ester", "Eter"], 2, "−COOH grubu içerir.")]),
  K("k12-enerji", "Enerji kaynakları", ["Fosil yakıtlar (kömür, petrol, doğal gaz) yenilenemez.", "Güneş, rüzgâr, hidroelektrik ve jeotermal yenilenebilir kaynaklardır. Hidrojen yanınca sadece su oluşur."], [], [
    Q("Aşağıdakilerden hangisi yenilenemez enerji kaynağıdır?", ["Güneş", "Rüzgâr", "Kömür", "Jeotermal", "Hidroelektrik"], 2, "Fosil yakıttır.")])
 ]}
]},
{ id: "biy", ad: "Biyoloji", kisa: "BİY", renk: "#12857F", uniteler: [
 { ad: "Genden Proteine", konular: [
  K("b12-protein", "Protein sentezi", ["Transkripsiyon: DNA'daki bilgi mRNA'ya aktarılır (ökaryotlarda çekirdekte).", "Translasyon: Ribozomda mRNA'daki kodonlara göre amino asitler dizilir. Her kodon üç nükleotittir.", "mRNA'da timin yerine urasil bulunur."], [], [
    Q("DNA'daki AAT dizisinden oluşan mRNA kodonu hangisidir?", ["TTA", "UUA", "AAU", "UUT", "GGC"], 1, "A → U, T → A")])
 ]},
 { ad: "Canlılarda Enerji Dönüşümleri", konular: [
  K("b12-fotosentez", "Fotosentez", ["Işığa bağlı tepkimeler tilakoit zarda, ışıktan bağımsız tepkimeler (Calvin döngüsü) stromada gerçekleşir.", "Fotosentezde açığa çıkan oksijen sudan gelir."], [], [
    Q("Fotosentezde açığa çıkan oksijenin kaynağı hangisidir?", ["CO₂", "H₂O", "Glikoz", "Klorofil", "ATP"], 1, "Suyun fotolizi.")]),
  K("b12-solunum", "Hücresel solunum", ["Oksijenli solunum: glikoliz (sitoplazma) → Krebs döngüsü (mitokondri) → elektron taşıma sistemi.", "En çok ATP elektron taşıma sisteminde üretilir. Oksijen yoksa fermantasyon yapılır."], [], [
    Q("Oksijenli solunumda en fazla ATP hangi aşamada üretilir?", ["Glikoliz", "Krebs döngüsü", "Elektron taşıma sistemi", "Fermantasyon", "Calvin döngüsü"], 2, "Oksidatif fosforilasyon.")])
 ]},
 { ad: "Bitki Biyolojisi ve Ekoloji", konular: [
  K("b12-bitki", "Bitkilerde taşıma", ["Odun borusu (ksilem) su ve mineralleri köklerden yapraklara, soymuk borusu (floem) organik besinleri taşır.", "Terleme, suyun yapraklardan buhar olarak çıkmasıdır ve suyun yukarı çekilmesine yardım eder."], [], [
    Q("Fotosentez ürünlerini bitkinin diğer bölümlerine taşıyan doku hangisidir?", ["Odun borusu", "Soymuk borusu", "Epidermis", "Kambiyum", "Stoma"], 1, "Floem.")]),
  K("b12-ekoloji", "Canlılar ve çevre", ["Besin zincirinde bir basamaktan diğerine enerjinin yaklaşık %10'u aktarılır.", "Azot döngüsünde azot bağlayıcı bakteriler havadaki azotu bitkilerin kullanabileceği hâle getirir."], [], [
    Q("Besin zincirinde enerji aktarımı ile ilgili hangisi doğrudur?", ["Enerji her basamakta artar", "Enerjinin büyük kısmı ısı olarak kaybolur", "Enerji döngüsel olarak geri döner", "Tüketiciler üreticilerden fazla enerjiye sahiptir", "Ayrıştırıcılar enerji üretir"], 1, "Her basamakta yaklaşık %10 aktarılır.")])
 ]}
]},
{ id: "edb", ad: "Türk Dili ve Edebiyatı", kisa: "EDB", renk: "#E2465A", uniteler: [
 { ad: "Cumhuriyet Dönemi Edebiyatı", konular: [
  K("e12-siir", "Cumhuriyet dönemi şiiri", ["Garip akımı (Orhan Veli, Melih Cevdet, Oktay Rifat) şiiri ölçü, uyak ve söz sanatlarından arındırdı; sıradan insanı anlattı.", "İkinci Yeni (Cemal Süreya, Edip Cansever, Turgut Uyar) imgeye ve anlam kapalılığına önem verdi."], [], [
    Q("Şiirde ölçü, uyak ve söz sanatlarını reddeden akım hangisidir?", ["Servetifünun", "Garip", "Beş Hececiler", "Fecriâti", "Yedi Meşaleciler"], 1, "Orhan Veli öncülüğünde.")]),
  K("e12-roman", "Cumhuriyet dönemi romanı", ["Yaşar Kemal İnce Memed'de Çukurova'yı ve eşkıyalığı anlattı.", "Ahmet Hamdi Tanpınar Saatleri Ayarlama Enstitüsü'nde Doğu-Batı arasında kalan toplumu ironik bir dille işledi."], [], [
    Q("İnce Memed romanının yazarı kimdir?", ["Orhan Kemal", "Yaşar Kemal", "Kemal Tahir", "Sait Faik", "Reşat Nuri"], 1, "Dört ciltlik roman.")]),
  K("e12-fiilimsi", "Fiilimsiler", ["İsim-fiil: -ma, -ış, -mak. Sıfat-fiil: -an, -ası, -mez, -ar, -dik, -ecek, -miş. Zarf-fiil: -ip, -arak, -ince, -ken, -dıkça…"], [], [
    Q("'Koşarak gelen çocuk kapıyı açtı.' cümlesinde hangi fiilimsi türleri vardır?", ["Sadece isim-fiil", "Zarf-fiil ve sıfat-fiil", "Sadece sıfat-fiil", "İsim-fiil ve zarf-fiil", "Fiilimsi yoktur"], 1, "koşarak (zarf-fiil), gelen (sıfat-fiil)")])
 ]}
]},
{ id: "tar", ad: "İnkılap Tarihi ve Atatürkçülük", kisa: "İNK", renk: "#B5651D", uniteler: [
 { ad: "Millî Mücadele", konular: [
  K("t12-hazirlik", "Millî Mücadele'nin hazırlık dönemi", ["Amasya Genelgesi (22 Haziran 1919): 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.' Millî egemenliğe vurgu yapıldı.", "Erzurum Kongresi'nde 'manda ve himaye kabul olunamaz' kararı alındı; Sivas Kongresi'nde manda kesin olarak reddedildi ve cemiyetler birleştirildi.", "Misak-ı Millî, son Osmanlı Mebusan Meclisi'nde 28 Ocak 1920'de kabul edildi."], [], [
    Q("Millî egemenliğe ilk kez vurgu yapılan belge hangisidir?", ["Havza Genelgesi", "Amasya Genelgesi", "Misak-ı Millî", "Mondros", "Sevr"], 1, "'Milletin azim ve kararı' ifadesi."),
    Q("'Manda ve himaye kabul olunamaz' kararının ilk alındığı kongre hangisidir?", ["Sivas", "Erzurum", "Balıkesir", "Alaşehir", "Pozantı"], 1, "Erzurum Kongresi (1919).")]),
  K("t12-cepheler", "TBMM ve cepheler", ["TBMM 23 Nisan 1920'de açıldı.", "Sakarya Meydan Muharebesi'nden sonra Mustafa Kemal'e Mareşal rütbesi ve Gazi unvanı verildi.", "Büyük Taarruz 26 Ağustos 1922'de başladı; Mudanya Ateşkes Antlaşması'yla silahlı mücadele bitti."], [], [
    Q("Sakarya Meydan Muharebesi'nden sonra Mustafa Kemal'e verilen unvan ve rütbe hangisidir?", ["Başkomutan ve Paşa", "Gazi ve Mareşal", "Atatürk ve Mareşal", "Gazi ve Paşa", "Başkomutan ve Gazi"], 1, "TBMM tarafından verildi.")]),
  K("t12-lozan", "Lozan ve Cumhuriyet", ["Lozan Barış Antlaşması 24 Temmuz 1923'te imzalandı; yeni Türk devletinin bağımsızlığı uluslararası alanda tanındı.", "Cumhuriyet 29 Ekim 1923'te ilan edildi."], [], [
    Q("Cumhuriyet hangi tarihte ilan edilmiştir?", ["23 Nisan 1920", "1 Kasım 1922", "24 Temmuz 1923", "29 Ekim 1923", "3 Mart 1924"], 3, "29 Ekim 1923.")])
 ]},
 { ad: "Atatürk İnkılapları ve İlkeleri", konular: [
  K("t12-inkilap", "İnkılaplar", ["Saltanat 1 Kasım 1922'de, halifelik 3 Mart 1924'te kaldırıldı; aynı gün Tevhid-i Tedrisat Kanunu kabul edildi.", "Harf inkılabı 1 Kasım 1928'de yapıldı. Kadınlara milletvekili seçme ve seçilme hakkı 1934'te verildi; Soyadı Kanunu da 1934'te çıktı."], [], [
    Q("Eğitim ve öğretimin birleştirilmesini sağlayan kanun hangisidir?", ["Soyadı Kanunu", "Tevhid-i Tedrisat Kanunu", "Medeni Kanun", "Şapka Kanunu", "Teşkilat-ı Esasiye"], 1, "3 Mart 1924.")]),
  K("t12-ilkeler", "Atatürk ilkeleri", ["Atatürk ilkeleri: cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık.", "Devletçilik, özel sermayenin yetersiz kaldığı alanlarda devletin ekonomiye yön vermesidir."], [], [
    Q("Doğrudan ekonomi alanıyla ilgili Atatürk ilkesi hangisidir?", ["Laiklik", "Halkçılık", "Devletçilik", "Cumhuriyetçilik", "İnkılapçılık"], 2, "Ekonomide devletin rolü.")])
 ]}
]},
{ id: "din", ad: "Din Kültürü ve Ahlak Bilgisi", kisa: "DİN", renk: "#6B7A2A", uniteler: [
 { ad: "İslam ve Bilim, Dinler", konular: [
  K("d12-bilim", "İslam medeniyetinde bilim", ["Harezmî cebirin kurucularındandır; 'algoritma' kelimesi onun adından gelir.", "İbn Sina'nın el-Kanun fi't-Tıb eseri yüzyıllarca tıp eğitiminde okutuldu. Bîrûnî astronomi ve coğrafyada çalıştı."], [], [
    Q("'Algoritma' kelimesinin adından türediği bilgin kimdir?", ["İbn Sina", "Harezmî", "Bîrûnî", "Farabi", "Uluğ Bey"], 1, "Latince 'Algoritmi'.")]),
  K("d12-dinler", "Hint ve Çin dinleri", ["Hinduizm'de reenkarnasyon ve karma inancı vardır.", "Budizm'in kurucusu Siddhartha Gautama'dır (Buda). Konfüçyüsçülük ahlak ve toplum düzenine, Taoizm doğayla uyuma önem verir."], [], [
    Q("Budizm'in kurucusu kimdir?", ["Konfüçyüs", "Lao Tzu", "Siddhartha Gautama", "Zerdüşt", "Mahavira"], 2, "Buda olarak anılır.")])
 ]}
]},
{ id: "ing", ad: "İngilizce", kisa: "İNG", renk: "#44506B", uniteler: [
 { ad: "Grammar & Vocabulary", konular: [
  K("i12-gerund", "Gerund & infinitive", ["enjoy, avoid, finish, mind + V-ing", "want, decide, hope, plan + to V"], [], [
    Q("I really enjoy ___ in the sea.", ["swim", "to swim", "swimming", "swam", "swum"], 2, "enjoy + V-ing"),
    Q("They decided ___ a new car.", ["buy", "buying", "to buy", "bought", "buys"], 2, "decide + to V")]),
  K("i12-linkers", "Linking words", ["although / even though: -e rağmen (+ cümle), however: ancak, therefore: bu yüzden, despite + isim/V-ing."], [], [
    Q("___ it was raining, we went for a walk.", ["Although", "Therefore", "Because of", "Despite", "So"], 0, "Although + cümle.")])
 ]}
]}
];
window.ICERIK_12 = { sinif: 12, dersler: D, not: "12. sınıf başlıkları 2026-2027'de 12. sınıfta uygulanan programa göredir. 2027-2028'de 12. sınıfta Maarif Modeli başlayınca güncellenmelidir." };
})();
