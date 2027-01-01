// Kuyu tanıtım sitesi + akıllı /go/ yönlendirici + /press/ basın kiti üretici (13 Aralık 2026, 1.4.6):
// node Magaza/site/uret.js → index.html (EN) + tr/index.html (TR) + go/index.html + press/index.html + sitemap.xml + robots.txt
const fs = require("fs");
const path = require("path");

const BASE = "https://flookiii25.github.io/kuyugame/";
const GO = BASE + "go/";
const PRESS = BASE + "press/";
const PLAY = "https://play.google.com/store/apps/details?id=com.kuyugames.kuyu";
const IOS = "https://apps.apple.com/app/id6844213174";
const PRIVACY = "https://flookiii25.github.io/kuyu-gizlilik/";
const SAME = ["https://x.com/quietmind_games", "https://www.youtube.com/@kuyugame", "https://www.tiktok.com/@kuyugames", PLAY, IOS];

// Gerçek oyun kaynaşmaları (Assets/_Kuyu/Core/Fusions.Table.cs'den birebir): 8 ikonik taş x 8 = 36 kaynaşma!
const LAB_STONES = [
  { id: "Ember",   tr: "Kor",      en: "Ember",     color: "#ff6b35" },
  { id: "Frost",   tr: "Buz",      en: "Frost",     color: "#38d9ff" },
  { id: "Weight",  tr: "Ağırlık",  en: "Weight",    color: "#a88bfa" },
  { id: "Magnet",  tr: "Mıknatıs", en: "Magnet",    color: "#4fd1c5" },
  { id: "Whirl",   tr: "Girdap",   en: "Whirl",     color: "#b968ff" },
  { id: "Lantern", tr: "Fener",    en: "Lantern",   color: "#f6ce72" },
  { id: "Meteor",  tr: "Göktaşı",  en: "Meteorite", color: "#ff8c24" },
  { id: "Deluge",  tr: "Tufan",    en: "Deluge",    color: "#29b6f6" },
];

const LAB_FUSIONS = {
  "Ember+Ember":     { id: 0,   r: "rare",      tr: "Lav Pınarı",       en: "Lava Spring",     dtr: "3 blok derinlikte sütunu eritir, çevredeki barutları tutuşturur.", den: "Melts 3 blocks deep and ignites nearby powder kegs." },
  "Ember+Frost":     { id: 15,  r: "common",    tr: "Buhar Bulutu",     en: "Steam Cloud",     dtr: "3×3 alanı patlatır ve tahtadaki zehri tamamen arındırır.", den: "Blasts a 3×3 area and purifies poison across the board." },
  "Ember+Weight":    { id: 16,  r: "rare",      tr: "Meteor",           en: "Meteor",          dtr: "Sütunu dibe kadar ezer ve çarpma noktasında 3×3 patlama açar.", den: "Crushes the column and triggers a 3×3 blast on impact." },
  "Ember+Magnet":    { id: 18,  r: "common",    tr: "Erimiş Demir",     en: "Molten Iron",     dtr: "3×3 patlatır ve altındaki 2 tek boşluğu sağlam taşla örer.", den: "Blasts 3×3 and seals 2 single-cell gaps underneath." },
  "Ember+Whirl":     { id: 28,  r: "rare",      tr: "Ateş Hortumu",     en: "Fire Twister",    dtr: "6 gevşek taşı merkeze yutar ve geniş alanda barutları ateşler.", den: "Swallows 6 loose blocks and ignites a wide blast radius." },
  "Ember+Lantern":   { id: 26,  r: "rare",      tr: "Meşale",           en: "Torch",           dtr: "5 blok derinlikte sütunu eritir, yakındaki özel taşları yükler.", den: "Melts 5 blocks deep and charges nearby special stones." },
  "Ember+Meteor":    { id: 127, r: "rare",      tr: "Kızıl Kuyruklu",   en: "Red Comet",       dtr: "Kayalar dahil sütunu yarar, patlama ve ateş dalgası yayar.", den: "Smashes rock columns to the floor with a fiery shockwave." },
  "Ember+Deluge":    { id: 143, r: "rare",      tr: "Buhar Gayzeri",    en: "Steam Geyser",    dtr: "Kapalı boşlukları suyla doldururken çevrede 3×3 patlama yaratır.", den: "Floods sealed hollows while blasting a 3×3 core." },
  "Frost+Frost":     { id: 1,   r: "rare",      tr: "Buzul",            en: "Glacier",         dtr: "2 satırdaki sıradan taşları kırılgan buza çevirerek hızla temizler.", den: "Turns 2 full rows of stone into crisp frost for fast clears." },
  "Frost+Weight":    { id: 29,  r: "common",    tr: "Buz Kırığı Seli",  en: "Ice Shard Flood", dtr: "Sütunu ezer ve 2 boşluğu buz bloğuyla tamamlar.", den: "Crushes the column and fills 2 gaps with frost blocks." },
  "Frost+Magnet":    { id: 31,  r: "common",    tr: "Buz Kutbu",        en: "Ice Pole",        dtr: "Serbest taşları ortaya çeker ve bir satırı buza dönüştürür.", den: "Pulls loose blocks inward and freezes a full row." },
  "Frost+Whirl":     { id: 41,  r: "rare",      tr: "Buz Fırtınası",    en: "Ice Storm",       dtr: "6 taşı yutup 3 boşluğu buzla örerek zincir satır hazırlar.", den: "Swallows 6 blocks and fills 3 gaps with frost for chains." },
  "Frost+Lantern":   { id: 39,  r: "rare",      tr: "Kuzey Işığı",      en: "Northern Light",  dtr: "6 taş boyunca ×2 puan verir ve bir satırı buza çevirir.", den: "Grants 2× score for 6 drops and freezes a row." },
  "Frost+Meteor":    { id: 128, r: "rare",      tr: "Buz Kuyruklu",     en: "Ice Comet",       dtr: "Kayaları dibe kadar kırar ve 2 satırı kristal buza çevirir.", den: "Smashes rock to the floor and turns 2 rows into frost." },
  "Frost+Deluge":    { id: 144, r: "rare",      tr: "Donmuş Göl",       en: "Frozen Lake",     dtr: "Tüm kapalı boşlukları doldurur ve 2 satırı buza çevirir.", den: "Fills every trapped hollow and freezes 2 rows." },
  "Weight+Weight":   { id: 2,   r: "rare",      tr: "Göçük",            en: "Cave-in",         dtr: "Sütunu tüm ağırlığıyla dibe kadar ezer ve 2 blok daha deler.", den: "Crushes the entire column straight down and bores deeper." },
  "Weight+Magnet":   { id: 43,  r: "rare",      tr: "Demir Yumruk",     en: "Iron Fist",       dtr: "Yan yana 2 sütunu birden dibe kadar ezer.", den: "Crushes 2 adjacent columns all the way to the floor." },
  "Weight+Whirl":    { id: 53,  r: "rare",      tr: "Çöküş",            en: "Collapse",        dtr: "9 gevşek taşı içine çeker ve sütunu dibe kadar ezer.", den: "Swallows up to 9 loose blocks and crushes the column." },
  "Weight+Lantern":  { id: 51,  r: "rare",      tr: "Yıldız Çekici",    en: "Star Hammer",     dtr: "2 sütunu ezer ve çevredeki barutları ateşler.", den: "Crushes 2 columns and detonates nearby powder kegs." },
  "Weight+Meteor":   { id: 129, r: "rare",      tr: "Krater",           en: "Crater",          dtr: "Göktaşı darbesiyle kayaları kırar ve 3 sütunu birden ezer.", den: "Smashes rock and crushes 3 full columns at once." },
  "Weight+Deluge":   { id: 145, r: "rare",      tr: "Baraj Yıkımı",     en: "Dam Burst",       dtr: "Kapalı boşlukları suyla doldurup 2 sütunu ezer.", den: "Floods trapped gaps and crushes 2 columns." },
  "Magnet+Magnet":   { id: 4,   r: "rare",      tr: "Kutup Fırtınası",  en: "Polar Storm",     dtr: "Tahtadaki bütün serbest taşları merkeze çekip satırları hizalar.", den: "Pulls every loose stone inward to snap rows into place." },
  "Magnet+Whirl":    { id: 74,  r: "rare",      tr: "Kasırga",          en: "Hurricane",       dtr: "Taşları ortaya çeker ve geniş alanda 6 bloğu yutar.", den: "Pulls stones inward and swallows 6 blocks across a wide zone." },
  "Magnet+Lantern":  { id: 72,  r: "rare",      tr: "Elektrik Fırtınası", en: "Electric Storm", dtr: "Tahtadaki tüm özel taşları yükler ve serbest taşları çeker.", den: "Charges every special stone on the board and pulls pieces in." },
  "Magnet+Meteor":   { id: 131, r: "rare",      tr: "Demir Yıldız",     en: "Iron Star",       dtr: "Kayaları yarıp geçerken serbest blokları merkeze toplar.", den: "Smashes through rock while magnetically aligning the board." },
  "Magnet+Deluge":   { id: 147, r: "common",    tr: "Akıntı",           en: "Current",         dtr: "Boşlukları doldurur ve serbest taşları merkeze çeker.", den: "Floods sealed gaps and pulls loose blocks toward center." },
  "Whirl+Whirl":     { id: 14,  r: "legendary", tr: "Kara Delik",       en: "Black Hole",      dtr: "EFSANEVİ: Dev 5×5 alanı tek hamlede yutup patlatır!", den: "LEGENDARY: Devours and blasts a massive 5×5 zone in one move!" },
  "Whirl+Lantern":   { id: 118, r: "legendary", tr: "Süpernova",        en: "Supernova",       dtr: "EFSANEVİ: 3×3 patlama + geniş ateşleme + tüm özel taşları tam yükler!", den: "LEGENDARY: Blasts, ignites wide, and supercharges every special stone!" },
  "Whirl+Meteor":    { id: 141, r: "legendary", tr: "Kara Kuyruklu",    en: "Dark Comet",      dtr: "EFSANEVİ: Kayaları kırarak iner ve 10 bloğu tek seferde yutar!", den: "LEGENDARY: Smashes rock to the floor and swallows 10 blocks!" },
  "Whirl+Deluge":    { id: 157, r: "legendary", tr: "Anafor",           en: "Maelstrom",       dtr: "EFSANEVİ: Tüm kapalı boşlukları doldurur ve 10 taşı yutar!", den: "LEGENDARY: Floods every hollow and swallows 10 blocks!" },
  "Lantern+Lantern": { id: 12,  r: "legendary", tr: "Güneş",            en: "Sun",             dtr: "EFSANEVİ: Tahtadaki bütün özel taşları yükler, tüm zehri temizler!", den: "LEGENDARY: Charges every special stone and purifies the entire board!" },
  "Lantern+Meteor":  { id: 139, r: "legendary", tr: "Gök Feneri",       en: "Sky Beacon",      dtr: "EFSANEVİ: Kayaları parçalar ve tahtadaki her özel taşı yükler!", den: "LEGENDARY: Smashes rock columns and charges every special stone!" },
  "Lantern+Deluge":  { id: 155, r: "legendary", tr: "Işıklı Derinlik",  en: "Glowing Deep",    dtr: "EFSANEVİ: Tüm boşlukları doldurur ve her özel taşı tam yükler!", den: "LEGENDARY: Floods every gap and charges all special stones!" },
  "Meteor+Meteor":   { id: 126, r: "legendary", tr: "Çifte Çarpışma",   en: "Double Impact",   dtr: "EFSANEVİ: 5 sütun genişliğinde kayalar dahil dibe kadar parçalar!", den: "LEGENDARY: Obliterates 5 columns wide straight to the floor!" },
  "Meteor+Deluge":   { id: 158, r: "legendary", tr: "Volkan",           en: "Volcano",         dtr: "EFSANEVİ: Kuyunun en alt 3 satırını kayalar dahil tamamen siler!", den: "LEGENDARY: Vaporizes the bottom 3 rows of the well, rocks included!" },
  "Deluge+Deluge":   { id: 142, r: "legendary", tr: "Büyük Sel",        en: "Great Flood",     dtr: "EFSANEVİ: Kuyudaki tüm boşlukları yükseltir + 4 taş boyunca ×2 puan!", den: "LEGENDARY: Massive rising flood fill + 2× score for 4 drops!" },
};

const T = {
  en: {
    lang: "en", url: BASE, alt: BASE + "tr/", altLang: "tr", altName: "Türkçe",
    title: "The Dark Well: Block Puzzle Duel – No Ads, Offline Falling Blocks & 160 Fusions",
    desc: "The Dark Well is a free offline falling-block strategy puzzle with 15 elemental stones, 160 fusions, 110 solver-verified levels, and live 1v1 duels. Zero forced ads.",
    h1: "Falling Blocks. Zero Luck. 160 Fusions.",
    lead: "Build your own bag of 15 elemental stones, trigger chain reactions, and duel real rivals live. Every single level sequence is mathematically proven solvable — with zero forced ads and full offline play.",
    chips: ["No Forced Ads", "Plays Offline", "110 Proven Levels", "Live 1v1 Duels"],
    play: "Google Play", ios: "App Store", pressBtn: "Press & Creator Kit",
    labH: "Interactive Fusion Lab",
    labLead: "Pick any 2 elemental stones below to preview real in-game reactions (36 shown here out of 160 total fusions in The Dark Well):",
    labRarity: { common: "COMMON", rare: "RARE", legendary: "★ LEGENDARY" },
    featH: "Why players love The Dark Well",
    feats: [
      ["No luck, ever", "Stones arrive in a new order on every try, and every order is proven solvable. When you lose, it was the move — never impossible RNG."],
      ["15 stones · 160 fusions", "Ember, Frost, Whirl, Magnet, Meteorite, Deluge and more. Stack two powers to trigger Black Holes, Supernovas, and Volcanoes."],
      ["Live 1v1 duels", "Jump into Quick Match or send a 6-character code to race friends with the exact same stones — online or over local Wi-Fi."],
      ["Build your own bag", "Choose how many special stones you bring into each level and preview the arrival order before you drop."],
      ["Weekly Cup & 12 Keepers", "Every Monday, everyone competes in the same 100-stone well. Climb from Bronze to Legend and defeat 12 Keepers."],
      ["Zero forced ads", "No 30-second ad breaks, no energy walls, no account required. Play all 110 levels offline at your own pace."],
    ],
    shotsH: "In-Game Screenshots",
    shots: [
      ["1-goktasi", "Meteorite smashing through elemental blocks"],
      ["2-kaynasma", "15 special stones & 160 elemental fusions"],
      ["3-canli-duello", "Live 1v1 duel against a real rival"],
      ["4-tufan", "Deluge master stone & treasure"],
      ["5-torba", "Build your own stone bag"],
      ["7-arena", "Arena, 12 Keepers & Weekly Cup"],
    ],
    faqH: "FAQ",
    faq: [
      ["Is The Dark Well really free with no forced ads?", "Yes. The Dark Well is free on Google Play and the App Store with zero forced ads, zero energy timers, and no account required. Optional in-app purchases only add cosmetics or speed up unlocks."],
      ["Can I play The Dark Well offline?", "Yes. All 110 levels, the 12 Keepers, and the Daily Well work completely offline. Live 1v1 online duels and global Cup leaderboards use an internet connection (local Wi-Fi duels work without internet too)."],
      ["How can every level be proven solvable?", "Before shipping, a deterministic solver verifies the level and its stone sequences from start to finish. Every run gives a fresh solvable puzzle."],
      ["Which languages are supported?", "English, Turkish, Portuguese (Brazil), Spanish, German, and Indonesian."],
    ],
    ctaH: "Ready to clear the well?",
    ctaSub: "Free on iPhone & Android — zero forced ads.",
    foot: "Privacy Policy", rights: "Kuyu Games",
  },
  tr: {
    lang: "tr", url: BASE + "tr/", alt: BASE, altLang: "en", altName: "English",
    title: "Kuyu: Blok Bulmaca Düello – Reklamsız, İnternetsiz, 160 Kaynaşma",
    desc: "Kuyu; 15 özel taş, 160 element kaynaşması, kanıtlı çözülebilir 110 bölüm ve canlı 1v1 düellolu ücretsiz, reklamsız ve internetsiz blok bulmaca oyunu.",
    h1: "Düşen Bloklar. Sıfır Şans. 160 Kaynaşma.",
    lead: "15 özel taştan kendi torbanı kur, iki elementi buluşturup zincir patlamalar yarat, gerçek rakiple canlı 1v1 yarış. Her taş sırası matematiksel kanıtlı — zorla reklam yok, internetsiz oynanır.",
    chips: ["Zorla Reklam Yok", "İnternetsiz", "110 Kanıtlı Bölüm", "Canlı 1v1 Düello"],
    play: "Google Play", ios: "App Store", pressBtn: "Basın & Yayıncı Kiti",
    labH: "İnteraktif Kaynaşma Laboratuvarı",
    labLead: "Aşağıdan 2 özel taş seç, oyundaki gerçek tepkimeyi anında gör (Kuyu'daki 160 kaynaşmadan 36 örnek):",
    labRarity: { common: "SIRADAN", rare: "NADİR", legendary: "★ EFSANEVİ" },
    featH: "Oyuncular Kuyu'yu neden seviyor",
    feats: [
      ["Şansa yer yok", "Taşlar her denemede yeni sırayla gelir ama her sıranın çözülebildiği kanıtlıdır. Kaybedersen sebep sıra değil, hamlendir."],
      ["15 özel taş · 160 kaynaşma", "Kor, Buz, Girdap, Mıknatıs, Göktaşı, Tufan... İki özel taş üst üste binince Kara Delik, Süpernova ve Volkan doğar."],
      ["Canlı 1v1 düello", "Hızlı Eşleş'e gir ya da 6 haneli kodu arkadaşına at: internetten veya aynı Wi-Fi'de aynı taşlarla canlı yarış."],
      ["Torbanı sen kur", "Bölüme girmeden hangi özel taştan kaç tane istediğini seç, geliş sırasını gör ve stratejini belirle."],
      ["Haftalık Kupa & 12 Bekçi", "Her pazartesi herkese aynı 100 taşlık kuyu açılır. Bronzdan Efsane ligine yüksel, 12 Bekçiyi devir."],
      ["Sıfır zorla reklam", "30 saniyelik reklam kesintisi, can bekleme veya hesap zorunluluğu yok. 110 bölümü tamamen çevrimdışı oyna."],
    ],
    shotsH: "Oyun İçi Ekran Görüntüleri",
    shots: [
      ["1-goktasi", "Göktaşı element bloklarını yarıp geçiyor"],
      ["2-kaynasma", "15 özel taş ve 160 element kaynaşması"],
      ["3-canli-duello", "Gerçek rakiple canlı 1v1 düello"],
      ["4-tufan", "Tufan usta taşı ve hazine sandıkları"],
      ["5-torba", "Kendi taş torbanı kur"],
      ["7-arena", "Arena, 12 Bekçi ve Haftalık Kupa"],
    ],
    faqH: "Sık Sorulan Sorular",
    faq: [
      ["Kuyu gerçekten reklamsız ve ücretsiz mi?", "Evet. Google Play ve App Store'da ücretsizdir; zorla reklam, can/enerji bekleme veya hesap zorunluluğu yoktur. İsteğe bağlı satın almalar yalnızca kozmetik ve hızlandırma sunar."],
      ["Kuyu internetsiz oynanır mı?", "Evet. 110 bölüm, 12 Bekçi ve Günün Kuyusu internet olmadan çalışır. Çevrimiçi canlı 1v1 düello ve küresel Kupa sıralaması internet kullanır (aynı Wi-Fi düellosu internetsiz de çalışır)."],
      ["Her bölüm nasıl kanıtlı çözülebilir oluyor?", "Her bölüm ve taş sırası yayından önce deterministik çözücüyle baştan sona oynanıp doğrulanır. İmkânsız sıra oyuna girmez."],
      ["Hangi dilleri destekliyor?", "Türkçe, İngilizce, Portekizce (Brezilya), İspanyolca, Almanca ve Endonezce."],
    ],
    ctaH: "Kuyuyu temizlemeye hazır mısın?",
    ctaSub: "iPhone ve Android'de ücretsiz — sıfır zorla reklam.",
    foot: "Gizlilik Politikası", rights: "Kuyu Games",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function mainPage(t, rel) {
  const isTr = t.lang === "tr";
  const ld = [
    {
      "@context": "https://schema.org", "@type": "MobileApplication", name: isTr ? "Kuyu: Blok Bulmaca Düello" : "The Dark Well: Block Puzzle",
      alternateName: isTr ? ["Kuyu", "The Dark Well"] : ["The Dark Well", "Kuyu"], operatingSystem: "Android, iOS", applicationCategory: "GameApplication", applicationSubCategory: "Puzzle",
      description: t.desc, url: t.url, image: BASE + "img/icon-512.png", inLanguage: t.lang,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Organization", name: "Kuyu Games", url: BASE }, sameAs: SAME,
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  const labData = JSON.stringify({ stones: LAB_STONES, fusions: LAB_FUSIONS, lang: t.lang, rarity: t.labRarity, rel });

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${t.url}">
<link rel="alternate" hreflang="${t.lang}" href="${t.url}">
<link rel="alternate" hreflang="${t.altLang}" href="${t.alt}">
<link rel="alternate" hreflang="x-default" href="${BASE}">
<link rel="icon" href="${rel}img/icon-192.png">
<link rel="apple-touch-icon" href="${rel}img/icon-192.png">
<meta name="google-play-app" content="app-id=com.kuyugames.kuyu">
<meta name="apple-itunes-app" content="app-id=6844213174">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${t.url}">
<meta property="og:image" content="${BASE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@quietmind_games">
<meta name="twitter:image" content="${BASE}img/og.jpg">
<meta name="theme-color" content="#0d1026">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--bg:#0b0e22;--card:#151a38;--card2:#1c2248;--gold:#f5cb6c;--gold2:#c98a28;--mint:#34d399;--text:#f5eedc;--mute:#b4bcd8}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 50% 0%,#1f2556 0%,#0b0e22 46%,#070915 100%);color:var(--text);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--gold);text-decoration:none}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 0;gap:14px}
header .brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:21px;letter-spacing:.06em;color:var(--text)}
header img{width:44px;height:44px;border-radius:12px;border:1.5px solid rgba(245,203,108,.65)}
nav{display:flex;align-items:center;gap:18px;font-weight:600;font-size:15px}
.hero{display:grid;grid-template-columns:1.18fr .82fr;gap:42px;align-items:center;padding:24px 0 48px}
h1{font-size:clamp(34px,5.2vw,56px);line-height:1.06;margin:0 0 18px;background:linear-gradient(180deg,#fff9df 0%,#f6ce72 52%,#d08e2c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
h2{font-size:clamp(26px,3.6vw,34px);margin:0 0 14px}
.lead{color:var(--mute);font-size:19px;margin:0 0 22px}
.chips{display:flex;flex-wrap:wrap;gap:9px;margin:0 0 26px}
.chip{padding:7px 14px;border-radius:999px;background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.45);color:#9eeccf;font-size:14px;font-weight:700}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:14px;background:linear-gradient(180deg,#ffe8ac,#e7ad46);color:#171107;font-weight:800;box-shadow:0 10px 28px rgba(240,174,64,.32);transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.alt{background:rgba(255,255,255,.06);color:var(--text);border:2px solid rgba(245,203,108,.65);box-shadow:none}
.phoneFrame{justify-self:center;width:100%;max-width:300px;aspect-ratio:9/16;border-radius:30px;overflow:hidden;border:4px solid rgba(245,203,108,.75);box-shadow:0 28px 80px rgba(0,0,0,.78),0 0 54px rgba(245,190,82,.24);background:#000}
.phoneFrame video{width:100%;height:100%;object-fit:cover;display:block}
section{padding:44px 0}
.lab{background:linear-gradient(155deg,rgba(24,30,66,.92),rgba(14,17,38,.96));border:1.5px solid rgba(245,203,108,.35);border-radius:24px;padding:28px;box-shadow:0 24px 64px rgba(0,0,0,.5)}
.labLead{color:var(--mute);margin:0 0 20px}
.stones{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;margin-bottom:22px}
.st{cursor:pointer;background:rgba(255,255,255,.04);border:2px solid rgba(255,255,255,.12);border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--text);font:600 13px/1.1 inherit;transition:all .15s}
.st img{width:54px;height:54px;display:block}
.st:hover{background:rgba(255,255,255,.1);transform:translateY(-2px)}
.st.selA{border-color:#f6ce72;background:rgba(246,206,114,.16);box-shadow:0 0 22px rgba(246,206,114,.35)}
.st.selB{border-color:#38d9ff;background:rgba(56,217,255,.16);box-shadow:0 0 22px rgba(56,217,255,.35)}
.labRes{display:flex;align-items:center;gap:22px;background:rgba(8,10,24,.78);border-radius:18px;padding:20px 24px;border:1.5px solid rgba(255,255,255,.12);flex-wrap:wrap}
.pair{display:flex;align-items:center;gap:12px;flex-shrink:0}
.pair img{width:64px;height:64px}
.pair .op{font-size:28px;font-weight:800;color:var(--gold)}
.rInfo{flex:1;min-width:220px}
.rBadge{display:inline-block;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:.08em;margin-bottom:6px}
.rBadge.common{background:rgba(148,163,184,.2);color:#cbd5e1}
.rBadge.rare{background:rgba(56,217,255,.2);color:#7ce8ff}
.rBadge.legendary{background:rgba(245,203,108,.22);color:#ffe494;border:1px solid rgba(245,203,108,.55)}
.rName{font-size:25px;font-weight:800;color:#fff;margin:0 0 4px}
.rDesc{color:var(--mute);margin:0;font-size:16px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--card);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:22px}
.card h3{margin:0 0 8px;color:var(--gold);font-size:19px}
.card p{margin:0;color:var(--mute);font-size:15.5px}
.shots{display:flex;gap:16px;overflow-x:auto;padding-bottom:12px;scroll-snap-type:x mandatory}
.shots figure{margin:0;flex:0 0 225px;scroll-snap-align:start}
.shots img{width:225px;border-radius:18px;display:block;border:1.5px solid rgba(245,203,108,.3);box-shadow:0 14px 34px rgba(0,0,0,.5)}
.shots figcaption{color:var(--mute);font-size:13.5px;margin-top:8px}
details{background:var(--card);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:16px 20px;margin-bottom:10px}
summary{cursor:pointer;font-weight:700}
details p{color:var(--mute);margin:10px 0 0}
.ctaBox{background:linear-gradient(135deg,rgba(32,38,84,.9),rgba(14,17,40,.95));border:1.5px solid rgba(245,203,108,.45);border-radius:24px;padding:34px;text-align:center}
.ctaBox .btns{justify-content:center;margin-top:18px}
footer{color:var(--mute);font-size:14px;padding:36px 0;border-top:1px solid rgba(255,255,255,.1);margin-top:30px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}
@media(max-width:820px){.hero{grid-template-columns:1fr}.grid{grid-template-columns:1fr}.stones{grid-template-columns:repeat(4,1fr)}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <a class="brand" href="${t.url}"><img src="${rel}img/icon-192.png" alt="${isTr ? "Kuyu" : "The Dark Well"} icon" width="44" height="44">${isTr ? "KUYU" : "THE DARK WELL"}</a>
  <nav>
    <a href="${PRESS}">${esc(t.pressBtn)}</a>
    <a href="${t.alt}" hreflang="${t.altLang}">${t.altName}</a>
  </nav>
</header>
<main>
<div class="hero">
  <div>
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="chips">${t.chips.map((c) => `<span class="chip">✓ ${esc(c)}</span>`).join("")}</div>
    <div class="btns">
      <a class="btn" href="${PLAY}" rel="noopener">${esc(t.play)}</a>
      <a class="btn alt" href="${IOS}" rel="noopener">${esc(t.ios)}</a>
      <a class="btn alt" href="${BASE}play/${isTr ? "?lang=tr" : ""}">${isTr ? "▶ Tarayıcıda 60 sn dene" : "▶ Try it in your browser (60s)"}</a>
    </div>
  </div>
  <div class="phoneFrame">
    <video autoplay muted loop playsinline poster="${rel}img/${t.lang}-1-goktasi.jpg">
      <source src="${rel}img/hero-loop.mp4" type="video/mp4">
    </video>
  </div>
</div>

<section>
  <div class="lab">
    <h2>⚡ ${esc(t.labH)}</h2>
    <p class="labLead">${esc(t.labLead)}</p>
    <div class="stones" id="labStones"></div>
    <div class="labRes" id="labRes"></div>
  </div>
</section>

<section><h2>${esc(t.featH)}</h2><div class="grid">
${t.feats.map(([h, p]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("\n")}
</div></section>

<section><h2>${esc(t.shotsH)}</h2><div class="shots">
${t.shots.map(([f, c]) => `<figure><img src="${rel}img/${t.lang}-${f}.jpg" alt="${esc(c)}" width="480" height="853" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join("\n")}
</div></section>

<section><h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
</section>

<section>
  <div class="ctaBox">
    <h2>${esc(t.ctaH)}</h2>
    <p class="lead" style="margin-bottom:0">${esc(t.ctaSub)}</p>
    <div class="btns">
      <a class="btn" href="${PLAY}" rel="noopener">${esc(t.play)}</a>
      <a class="btn alt" href="${IOS}" rel="noopener">${esc(t.ios)}</a>
      <a class="btn alt" href="${BASE}play/${isTr ? "?lang=tr" : ""}">${isTr ? "▶ Tarayıcıda 60 sn dene" : "▶ Try it in your browser (60s)"}</a>
    </div>
  </div>
</section>
</main>
<footer>
  <span>© 2026 ${t.rights}</span>
  <span><a href="${PRESS}">${esc(t.pressBtn)}</a> · <a href="${PRIVACY}">${esc(t.foot)}</a> · <a href="https://www.youtube.com/@kuyugame" rel="noopener">YouTube</a> · <a href="https://www.tiktok.com/@kuyugames" rel="noopener">TikTok</a> · <a href="https://x.com/quietmind_games" rel="noopener">X</a></span>
</footer>
</div>
<script>
(function(){
  var D=${labData};
  var order=D.stones.map(function(s){return s.id;});
  var a="Meteor", b="Whirl", nextSlot="b";
  var grid=document.getElementById("labStones"), res=document.getElementById("labRes");
  function find(x,y){
    var ia=order.indexOf(x), ib=order.indexOf(y);
    var k=ia<=ib ? x+"+"+y : y+"+"+x;
    return D.fusions[k];
  }
  function render(){
    grid.innerHTML="";
    D.stones.forEach(function(s){
      var el=document.createElement("button");
      el.type="button";
      el.className="st"+(s.id===a?" selA":"")+(s.id===b?" selB":"");
      el.innerHTML='<img src="'+D.rel+'img/stones/'+s.id+'.png" alt="'+s[D.lang]+'"><span>'+s[D.lang]+'</span>';
      el.onclick=function(){ if(nextSlot==="a"){a=s.id;nextSlot="b";}else{b=s.id;nextSlot="a";} render(); };
      grid.appendChild(el);
    });
    var f=find(a,b);
    if(!f) return;
    var name=D.lang==="tr"?f.tr:f.en, desc=D.lang==="tr"?f.dtr:f.den;
    res.innerHTML='<div class="pair"><img src="'+D.rel+'img/stones/'+a+'.png"><span class="op">+</span><img src="'+D.rel+'img/stones/'+b+'.png"><span class="op">=</span></div>'
      +'<div class="rInfo"><span class="rBadge '+f.r+'">'+D.rarity[f.r]+' · #'+(f.id+1)+' / 160</span><div class="rName">'+name+'</div><p class="rDesc">'+desc+'</p></div>';
  }
  render();
})();
</script>
</body>
</html>`;
}

// Akıllı çapraz platform mağaza yönlendiricisi + davet köprüsü: /go/index.html
// 1.4.7: oyun içi davetler https://.../go/?room=KOD, ?duel=KUYU-..., ?cup=weekly gönderir (kuyu://
// sohbet uygulamalarında tıklanmıyordu). Parametre yoksa eskisi gibi mobilde doğru mağazaya gider.
const goHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Dark Well: Block Puzzle — Free on iOS &amp; Android</title>
<meta name="description" content="Free offline falling-block strategy puzzle with 15 elemental stones, 160 fusions, and live 1v1 duels. Zero forced ads.">
<meta name="robots" content="noindex">
<link rel="canonical" href="${BASE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Dark Well">
<meta property="og:title" content="⚔️ The Dark Well: Block Puzzle Duel — play me">
<meta property="og:description" content="Same stones, same well — can you beat me? Free on iOS &amp; Android, zero forced ads, works offline.">
<meta property="og:url" content="${GO}">
<meta property="og:image" content="${BASE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}img/og.jpg">
<link rel="icon" href="../img/icon-192.png">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;
  background:radial-gradient(ellipse at 50% 20%,#242a64 0%,#0b0e22 55%,#060813 100%);color:#f5eedc;
  font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}
.card{max-width:460px;width:100%;background:rgba(18,22,48,.92);border:1.5px solid rgba(245,203,108,.45);
  border-radius:28px;padding:30px 26px;box-shadow:0 28px 80px rgba(0,0,0,.7)}
.icon{width:104px;height:104px;border-radius:24px;border:3px solid rgba(245,203,108,.85);box-shadow:0 12px 34px rgba(0,0,0,.6)}
h1{margin:14px 0 6px;font-size:28px;letter-spacing:.03em;color:#f6ce72;line-height:1.2}
p{margin:0 0 18px;color:#b4bcd8}
.btns{display:flex;flex-direction:column;gap:12px}
.btn{display:block;padding:15px 20px;border-radius:14px;font-weight:800;font-size:17px;text-decoration:none;border:0;cursor:pointer;font-family:inherit;width:100%}
.btn.gold{background:linear-gradient(180deg,#ffe8ac,#e7ad46);color:#161006}
.btn.line{background:rgba(255,255,255,.08);color:#fff;border:2px solid rgba(245,203,108,.7)}
.code{margin:4px 0 18px;padding:14px 12px;border-radius:16px;background:rgba(5,8,20,.75);border:1.5px dashed rgba(120,200,255,.55)}
.code b{display:block;font:800 22px/1.25 ui-monospace,Menlo,Consolas,monospace;color:#bfe9ff;letter-spacing:.06em;word-break:break-all}
.code small{display:block;color:#8e98ba;font-size:13px;margin-top:6px}
.qr{margin:20px auto 6px;padding:12px;background:#fff;border-radius:16px;display:inline-block}
.qr img{display:block;width:156px;height:156px}
.small{font-size:13px;color:#8e98ba;margin-top:10px}
.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 18px}
.chips span{font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:99px;background:rgba(245,203,108,.12);color:#f5cb6c;border:1px solid rgba(245,203,108,.35)}
a.home{color:#f5cb6c;text-decoration:none;font-size:14px;display:inline-block;margin-top:14px}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="card">
  <img class="icon" src="../img/icon-512.png" alt="The Dark Well icon">
  <h1 id="h">THE DARK WELL</h1>
  <p id="sub">Block Puzzle Duel · Zero Forced Ads · Offline</p>
  <div class="chips" id="chips"><span>0 ads</span><span>Offline</span><span>110 levels</span><span>1v1 duels</span></div>
  <div class="code" id="codeBox" hidden><b id="code"></b><small id="codeHint"></small></div>
  <div class="btns">
    <a class="btn gold" id="open" href="#" hidden>Open in The Dark Well</a>
    <a class="btn gold" id="play" href="${PLAY}">Get it on Google Play (Android)</a>
    <a class="btn line" id="ios" href="${IOS}">Download on the App Store (iPhone)</a>
  </div>
  <div class="qr" id="qrBox"><img id="qr" alt="QR code" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&amp;margin=4&amp;data=${encodeURIComponent(GO)}"></div>
  <div class="small" id="qrHint">Scan with your phone camera — opens the right store automatically.</div>
  <a class="home" id="home" href="../">Explore The Dark Well &amp; Interactive Fusion Lab →</a>
</div>
<script>
(function(){
  var PLAY = "${PLAY}", IOS = "${IOS}", PKG = "com.kuyugames.kuyu";
  var ua = navigator.userAgent || "";
  var isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var q = new URLSearchParams(location.search);
  var kind = q.get("room") ? "room" : q.get("duel") ? "duel" : q.get("cup") ? "cup" : "";
  var value = kind ? (q.get(kind) || "").trim().slice(0, 600) : "";
  var tr = /^tr/i.test(navigator.language || "");
  function $(id){ return document.getElementById(id); }

  if (!kind) {
    if (q.get("stay") !== "1") {
      if (isIos) location.replace(IOS);
      else if (isAndroid) location.replace(PLAY);
    }
    if (tr) {
      $("play").textContent = "Google Play'den ücretsiz indir (Android)";
      $("ios").textContent = "App Store'dan ücretsiz indir (iPhone)";
      $("qrHint").textContent = "Telefon kamerasıyla tara — doğru mağaza kendiliğinden açılır.";
      $("sub").textContent = "Blok Bulmaca Düello · Zorunlu reklam yok · İnternetsiz";
      $("chips").innerHTML = "<span>0 reklam</span><span>İnternetsiz</span><span>110 bölüm</span><span>1v1 düello</span>";
      $("home").textContent = "Kuyu'yu keşfet →"; $("home").href = "../tr/";
      $("h").textContent = "KUYU";
    }
    return;
  }

  var T = tr ? {
    room: "Canlı düelloya davetlisin", duel: "Düelloya meydan okundu", cup: "Haftalık Kupa açıldı",
    subRoom: "Arkadaşın odada seni bekliyor. Aynı taşlar, canlı 1v1.",
    subDuel: "Aynı taşlarla aynı kuyu: arkadaşının puanını geçebilir misin?",
    subCup: "Herkese aynı kuyu. Bronzdan Efsane ligine tırman.",
    open: "Kuyu'da aç", play: "Kuyu'yu ücretsiz indir (Google Play)", ios: "Kuyu'yu ücretsiz indir (App Store)",
    hintRoom: "Oda kodu · Kuyu'da Arena → Düello ekranında gir",
    hintDuel: "Düello kodu panoya kopyalanır; oyunu açınca davet kendiliğinden sorulur.",
    copied: "Kopyalandı ✓", qr: "Telefonunla tara, daveti orada aç.",
    chips: "<span>0 reklam</span><span>İnternetsiz</span><span>Ücretsiz</span>", home: "Kuyu nedir? →", homeHref: "../tr/"
  } : {
    room: "You're invited to a live duel", duel: "You've been challenged", cup: "The Weekly Cup is open",
    subRoom: "Your friend is waiting in the room. Same stones, live 1v1.",
    subDuel: "Same well, same stones: can you beat your friend's score?",
    subCup: "Everyone gets the same well. Climb from Bronze to Legend.",
    open: "Open in The Dark Well", play: "Get The Dark Well free (Google Play)", ios: "Get The Dark Well free (App Store)",
    hintRoom: "Room code · enter it in The Dark Well under Arena → Duel",
    hintDuel: "The duel code is copied; open the game and the invite pops up by itself.",
    copied: "Copied ✓", qr: "Scan with your phone to open the invite there.",
    chips: "<span>0 ads</span><span>Offline</span><span>Free</span>", home: "What is The Dark Well? →", homeHref: "../"
  };

  document.title = (kind === "cup" ? T.cup : kind === "room" ? T.room : T.duel) + (tr ? " · Kuyu" : " · The Dark Well");
  $("h").textContent = kind === "cup" ? T.cup : kind === "room" ? T.room : T.duel;
  $("sub").textContent = kind === "cup" ? T.subCup : kind === "room" ? T.subRoom : T.subDuel;
  $("chips").innerHTML = T.chips;
  $("home").textContent = T.home; $("home").href = T.homeHref;
  $("play").textContent = T.play; $("ios").textContent = T.ios;

  if (kind !== "cup") {
    $("codeBox").hidden = false;
    $("code").textContent = value;
    $("codeHint").textContent = kind === "room" ? T.hintRoom : T.hintDuel;
  }

  // Kod panoya: oyunu sonradan kuran oyuncu menüde daveti görür (düello kodu panodan okunur).
  function copyCode(){
    if (kind === "cup" || !value) return;
    try { if (navigator.clipboard) navigator.clipboard.writeText(value).then(function(){ $("codeHint").textContent = T.copied; }); } catch (e) {}
  }
  $("codeBox").addEventListener("click", copyCode);
  $("play").addEventListener("click", copyCode);
  $("ios").addEventListener("click", copyCode);

  var path = kind + "/" + encodeURIComponent(value);
  var scheme = "kuyu://" + path;
  var intent = "intent://" + path + "#Intent;scheme=kuyu;package=" + PKG + ";S.browser_fallback_url=" + encodeURIComponent(PLAY) + ";end";
  var open = $("open");
  open.textContent = T.open;

  if (isAndroid) {
    // Kuruluysa oyun açılır; değilse Chrome kendiliğinden Google Play'e gider.
    open.href = intent; open.hidden = false; $("ios").hidden = true;
    open.addEventListener("click", copyCode);
    $("qrBox").hidden = true; $("qrHint").hidden = true;
    setTimeout(function(){ location.href = intent; }, 250);
  } else if (isIos) {
    // iOS: kurulu değilse Safari hata gösterir; bu yüzden otomatik deneme yok, iki net düğme var.
    open.href = scheme; open.hidden = false; open.className = "btn line";
    $("ios").className = "btn gold"; $("play").hidden = true;
    open.parentNode.insertBefore($("ios"), open);
    $("qrBox").hidden = true; $("qrHint").hidden = true;
  } else {
    $("qr").src = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=4&data=" + encodeURIComponent(location.href);
    $("qrHint").textContent = T.qr;
  }
})();
</script>
</body>
</html>`;

// Basın ve İçerik Üretici Kiti: /press/index.html
const pressHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Dark Well — Press &amp; Creator Kit</title>
<meta name="description" content="Official press kit, high-res key art, app icon, screenshots, and creator pitch for The Dark Well: Block Puzzle Duel (iOS &amp; Android).">
<meta property="og:title" content="The Dark Well: Block Puzzle Duel — Press &amp; Creator Kit">
<meta property="og:image" content="${BASE}img/og.jpg">
<link rel="icon" href="../img/icon-192.png">
<style>
:root{--bg:#0b0e22;--card:#151a38;--gold:#f5cb6c;--text:#f5eedc;--mute:#b4bcd8}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 50% 0%,#1f2556 0%,#0b0e22 50%,#070915 100%);color:var(--text);font:16.5px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--gold)}
.wrap{max-width:980px;margin:0 auto;padding:24px 20px 60px}
header{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px}
header .brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:20px;color:var(--text);text-decoration:none}
header img{width:42px;height:42px;border-radius:11px;border:1.5px solid rgba(245,203,108,.65)}
h1{font-size:clamp(30px,4.5vw,46px);margin:0 0 12px;color:var(--gold)}
h2{font-size:24px;margin:34px 0 14px;color:var(--gold)}
.card{background:var(--card);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:22px;margin-bottom:18px}
.facts{display:grid;grid-template-columns:repeat(2,1fr);gap:10px 24px}
.facts b{color:#fff} .facts span{color:var(--mute)}
.mediaGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.mItem{background:rgba(0,0,0,.3);border-radius:14px;padding:12px;border:1px solid rgba(255,255,255,.1);text-align:center}
.mItem img{width:100%;height:150px;object-fit:contain;border-radius:10px;background:#090b1a;display:block;margin-bottom:10px}
.btn{display:inline-block;padding:10px 18px;border-radius:10px;background:linear-gradient(180deg,#ffe8ac,#e7ad46);color:#161006;font-weight:800;text-decoration:none;font-size:14px;cursor:pointer;border:none}
.btn.alt{background:rgba(255,255,255,.08);color:#fff;border:1.5px solid rgba(245,203,108,.65)}
.copyRow{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
@media(max-width:740px){.facts,.mediaGrid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <a class="brand" href="../"><img src="../img/icon-192.png" alt="The Dark Well">THE DARK WELL</a>
  <div><a href="../">EN Site</a> · <a href="../tr/">TR Site</a> · <a href="../go/">Download (/go)</a></div>
</header>

<h1>Press &amp; Creator Kit</h1>
<p style="color:var(--mute);font-size:18px;margin-top:0">Everything journalists, mobile game reviewers (MiniReview, Pocket Gamer, TouchArcade), and YouTube/TikTok creators need to cover <b>The Dark Well: Block Puzzle Duel</b>.</p>

<div class="card">
  <h2 style="margin-top:0">Fast Facts</h2>
  <div class="facts">
    <div><b>Title:</b> <span>The Dark Well: Block Puzzle (Turkish: Kuyu: Blok Bulmaca Düello)</span></div>
    <div><b>Developer:</b> <span>Hüseyin Kara (Solo Indie Developer, Kuyu Games)</span></div>
    <div><b>Platforms:</b> <span>iOS (App Store) &amp; Android (Google Play)</span></div>
    <div><b>Price &amp; Monetization:</b> <span>Free · ZERO forced ads · ZERO energy timers · Optional IAP</span></div>
    <div><b>Release:</b> <span>December 2026 (v1.4.6)</span></div>
    <div><b>Languages:</b> <span>English, Turkish, Portuguese (BR), Spanish, German, Indonesian</span></div>
    <div><b>Offline Support:</b> <span>100% offline for 110 levels, Keepers &amp; Daily Well</span></div>
    <div><b>Smart Link:</b> <span><a href="${GO}">${GO}</a></span></div>
  </div>
  <div class="copyRow">
    <button class="btn" onclick="navigator.clipboard.writeText('${GO}');this.textContent='Copied /go link!'">Copy Smart Link (/go)</button>
    <a class="btn alt" href="${PLAY}" rel="noopener">Google Play</a>
    <a class="btn alt" href="${IOS}" rel="noopener">App Store</a>
  </div>
</div>

<div class="card">
  <h2 style="margin-top:0">Pitch (English)</h2>
  <p><b>The Dark Well</b> is a solo-developed falling-block strategy puzzle built to eliminate the two biggest frustrations in mobile block games: forced ads and unfair RNG. Every stone order across all 110 handcrafted levels is verified solvable by a deterministic solver, so every win and loss is 100% skill. Before each level, players build their own bag from 15 special elemental stones (Ember, Frost, Whirl, Magnet, Anchor, Mirror, Meteorite, Deluge...) that combine into <b>160 explosive elemental fusions</b>. Includes 12 Well Keepers, a Weekly Cup (same 100-stone well every Monday), Daily Well, and Live 1v1 Duels (online Quick Match, friend room codes, and local Wi-Fi).</p>
  <h2>Kısa Tanıtım (Türkçe)</h2>
  <p><b>Kuyu</b>, mobil blok oyunlarındaki zorla reklam ve şansa yenilme sorununu ortadan kaldırmak için tek geliştirici tarafından yapılan stratejik bir düşen blok bulmacasıdır. 110 bölümdeki her taş sırası matematiksel çözücüyle kanıtlıdır. Oyuncu bölümden önce 15 özel taştan kendi torbasını kurar; taşlar üst üste binince <b>160 element kaynaşması</b> (Kara Delik, Süpernova, Volkan...) doğar. 12 Kuyu Bekçisi, Haftalık Kupa, Günün Kuyusu ve canlı 1v1 düello içerir — sıfır zorla reklam, tamamen çevrimdışı oynanabilir.</p>
</div>

<h2>Downloadable High-Res Media Assets</h2>
<div class="mediaGrid">
  <div class="mItem"><img src="../img/icon-512.png" alt="App Icon"><a class="btn" href="../img/icon-512.png" download="kuyu-icon-512.png">App Icon (512px PNG)</a></div>
  <div class="mItem"><img src="../img/feature-1024x500.png" alt="Feature Graphic"><a class="btn" href="../img/feature-1024x500.png" download="kuyu-feature-1024x500.png">Feature Graphic (1024×500)</a></div>
  <div class="mItem"><img src="../img/keyart.jpg" alt="Clean Key Art"><a class="btn" href="../img/keyart.jpg" download="kuyu-keyart-clean.jpg">Clean Key Art (16:9, No Text)</a></div>
  <div class="mItem"><img src="../img/og.jpg" alt="Social Card"><a class="btn" href="../img/og.jpg" download="kuyu-og-1200x630.jpg">Social Banner (1200×630)</a></div>
  <div class="mItem"><img src="../img/en-1-goktasi.jpg" alt="Screenshot 1"><a class="btn" href="../img/en-1-goktasi.jpg" download="kuyu-shot1-meteor.jpg">Screenshot 1 (Meteorite)</a></div>
  <div class="mItem"><img src="../img/en-2-kaynasma.jpg" alt="Screenshot 2"><a class="btn" href="../img/en-2-kaynasma.jpg" download="kuyu-shot2-fusions.jpg">Screenshot 2 (160 Fusions)</a></div>
</div>

<div class="card" style="margin-top:24px">
  <h2 style="margin-top:0">Creator Note &amp; Video Permission</h2>
  <p style="margin:0;color:var(--mute)">YouTubers, TikTokers, streamers, and journalists have full permission to record, stream, review, and monetize The Dark Well gameplay and use all assets on this page. Need clean 1080p raw gameplay B-roll or a quick dev quote? Reach out via <a href="https://www.youtube.com/@kuyugame" rel="noopener">YouTube @kuyugame</a> or <a href="https://x.com/quietmind_games" rel="noopener">X @quietmind_games</a>.</p>
</div>
</div>
</body>
</html>`;

const dir = __dirname;
fs.mkdirSync(path.join(dir, "tr"), { recursive: true });
fs.mkdirSync(path.join(dir, "go"), { recursive: true });
fs.mkdirSync(path.join(dir, "press"), { recursive: true });

fs.writeFileSync(path.join(dir, "index.html"), mainPage(T.en, ""));
fs.writeFileSync(path.join(dir, "tr", "index.html"), mainPage(T.tr, "../"));
fs.writeFileSync(path.join(dir, "go", "index.html"), goHtml);
fs.writeFileSync(path.join(dir, "press", "index.html"), pressHtml);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${BASE}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="tr" href="${BASE}tr/"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/></url>
<url><loc>${BASE}tr/</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="tr" href="${BASE}tr/"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/></url>
<url><loc>${BASE}play/</loc><lastmod>${today}</lastmod></url>
<url><loc>${PRESS}</loc><lastmod>${today}</lastmod></url>
</urlset>
`);
fs.writeFileSync(path.join(dir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
fs.writeFileSync(path.join(dir, ".nojekyll"), "");
console.log("site tamam: index.html, tr/, go/, press/");
