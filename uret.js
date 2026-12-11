// Kuyu tanıtım sitesi üretici: node uret.js → index.html (EN) + tr/index.html (TR) + sitemap.xml + robots.txt
const fs = require("fs");
const path = require("path");
const BASE = "https://flookiii25.github.io/kuyugame/";
const PLAY = "https://play.google.com/store/apps/details?id=com.kuyugames.kuyu";
const IOS = "https://apps.apple.com/app/id6844213174";
const PRIVACY = "https://flookiii25.github.io/kuyu-gizlilik/";
const SAME = ["https://x.com/TrueIQapp", "https://www.youtube.com/@kuyugame", PLAY, IOS];

const T = {
  en: {
    lang: "en", url: BASE, alt: BASE + "tr/", altLang: "tr", altName: "Türkçe",
    title: "Kuyu: Block Puzzle Duel – Offline Brain Game, No Ads | Android & iPhone",
    desc: "Kuyu is a free offline block puzzle and brain game with live 1v1 duels, a Weekly Cup and 110 levels. Every stone order is provably solvable: no luck, no forced ads.",
    h1: "Kuyu: Block Puzzle Duel",
    lead: "The fair block puzzle. Every stone order is provably solvable, so every win is pure skill. Duel real players live, climb the Weekly Cup and play 110 levels fully offline.",
    play: "Get it on Google Play", ios: "Download on the App Store",
    featH: "Why players love Kuyu",
    feats: [
      ["No luck, ever", "Stones arrive in a new order on every try, and every order is proven solvable. When you lose, it was the move, not the draw."],
      ["Live 1v1 duels", "Race a real rival in the same well, in real time. Send stones to their board with master moves."],
      ["Weekly Cup", "Every Monday the same 100-stone well for everyone, with curses and a featured stone. Climb from Bronze to Legend."],
      ["Build your own bag", "15 special stones and 160 element fusions: fire, ice, magnets, meteors and floods. Pick your bag, shape your strategy."],
      ["Offline brain game", "110 levels across 6 worlds and 12 Well Wardens. No wifi, no account and no energy timers needed."],
      ["No forced ads", "Kuyu never interrupts you with ads. Play as long as you like."],
    ],
    shotsH: "Screenshots",
    shots: [["1-canli-duello", "Live duel against a real player"], ["3-goktasi", "Meteor master stone"], ["5-torba", "Build your stone bag"], ["6-oynanis", "Gameplay in the well"], ["8-arena", "Arena and Weekly Cup"]],
    faqH: "FAQ",
    faq: [
      ["Is Kuyu free?", "Yes. Kuyu is free to download on Google Play and the App Store. Optional in-app purchases add cosmetics and extra stones; there are no forced ads."],
      ["Can I play Kuyu offline?", "Yes. All 110 levels, Zen mode and the daily well work without an internet connection. Live duels and the Weekly Cup need a connection."],
      ["What kind of game is Kuyu?", "A block puzzle and brain game. Stones fall into a well and you clear rows, but unlike classic falling-block games, every order is provably solvable."],
      ["Which languages does Kuyu support?", "English, Turkish, Portuguese, Spanish, German and Indonesian."],
    ],
    foot: "Privacy policy", rights: "Kuyu Games",
  },
  tr: {
    lang: "tr", url: BASE + "tr/", alt: BASE, altLang: "en", altName: "English",
    title: "Kuyu: Blok Bulmaca Düello – İnternetsiz Zeka Oyunu, Reklamsız | Android ve iPhone",
    desc: "Kuyu; canlı düello, Haftalık Kupa ve 110 bölümlük ücretsiz, internetsiz bir blok bulmaca ve zeka oyunu. Her taş sırası kanıtlı çözülebilir: şans yok, zorla reklam yok.",
    h1: "Kuyu: Blok Bulmaca Düello",
    lead: "Adil blok bulmaca. Her taş sırası kanıtlı çözülebilir, yani her galibiyet tamamen yeteneğin. Gerçek oyuncularla canlı düello yap, Haftalık Kupa'da yüksel, 110 bölümü internetsiz oyna.",
    play: "Google Play'den indir", ios: "App Store'dan indir",
    featH: "Oyuncular Kuyu'yu neden seviyor",
    feats: [
      ["Şans yok", "Taşlar her denemede farklı sırayla gelir ve her sıranın çözülebildiği kanıtlıdır. Kaybedersen sebep sıra değil, hamlendir."],
      ["Canlı düello", "Gerçek bir rakiple aynı kuyuda, gerçek zamanlı yarış. Usta hamlelerle rakibine taş yolla."],
      ["Haftalık Kupa", "Her pazartesi herkese aynı 100 taşlık kuyu, lanetler ve haftanın taşı. Bronzdan Efsane ligine tırman."],
      ["Torbanı kendin kur", "15 özel taş ve 160 element kaynaşması: ateş, buz, mıknatıs, göktaşı ve tufan. Torbanı seç, stratejini kur."],
      ["İnternetsiz zeka oyunu", "6 dünyada 110 bölüm ve 12 Kuyu Bekçisi. Wifi, hesap ya da can bekleme gerekmez."],
      ["Zorla reklam yok", "Kuyu seni asla reklamla bölmez. İstediğin kadar oyna."],
    ],
    shotsH: "Ekran görüntüleri",
    shots: [["1-canli-duello", "Gerçek oyuncuya karşı canlı düello"], ["3-goktasi", "Göktaşı usta taşı"], ["5-torba", "Taş torbanı kur"], ["6-oynanis", "Kuyuda oynanış"], ["8-arena", "Arena ve Haftalık Kupa"]],
    faqH: "Sık sorulan sorular",
    faq: [
      ["Kuyu ücretsiz mi?", "Evet. Kuyu, Google Play ve App Store'da ücretsiz. İsteğe bağlı uygulama içi satın almalar süs ve ek taş ekler; zorla reklam yoktur."],
      ["Kuyu internetsiz oynanır mı?", "Evet. 110 bölüm, Zen modu ve Günün Kuyusu internet olmadan çalışır. Canlı düello ve Haftalık Kupa için bağlantı gerekir."],
      ["Kuyu nasıl bir oyun?", "Bir blok bulmaca ve zeka oyunu. Taşlar kuyuya düşer, sıraları temizlersin; ama klasik düşen blok oyunlarından farklı olarak her sıra kanıtlı çözülebilir."],
      ["Kuyu hangi dilleri destekliyor?", "Türkçe, İngilizce, Portekizce, İspanyolca, Almanca ve Endonezce."],
    ],
    foot: "Gizlilik politikası", rights: "Kuyu Games",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page(t, rel) {
  const ld = [
    {
      "@context": "https://schema.org", "@type": "MobileApplication", name: t.h1, alternateName: "Kuyu",
      operatingSystem: "Android, iOS", applicationCategory: "GameApplication", applicationSubCategory: "Puzzle",
      description: t.desc, url: t.url, image: BASE + "img/icon-512.png", inLanguage: t.lang,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Organization", name: "Kuyu Games", url: BASE }, sameAs: SAME,
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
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
<meta name="twitter:site" content="@TrueIQapp">
<meta name="theme-color" content="#120d0a">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--bg:#120d0a;--card:#1d1612;--gold:#e7b85a;--text:#f3ead8;--mute:#b9aa92}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--gold)}.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 0}
header .brand{display:flex;align-items:center;gap:10px;font-weight:700;color:var(--text);text-decoration:none}
header img{width:40px;height:40px;border-radius:10px}
.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center;padding:30px 0 50px}
h1{font-size:clamp(32px,5vw,52px);line-height:1.1;margin:0 0 16px}h2{font-size:30px;margin:0 0 22px}
.lead{color:var(--mute);font-size:19px;margin:0 0 26px}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-block;padding:14px 22px;border-radius:12px;background:var(--gold);color:#1a120b;font-weight:700;text-decoration:none}
.btn.alt{background:transparent;color:var(--text);border:2px solid var(--gold)}
.hero img{width:100%;max-width:340px;border-radius:22px;box-shadow:0 20px 60px #000a;justify-self:center}
section{padding:40px 0}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:var(--card);border-radius:16px;padding:22px}.card h3{margin:0 0 8px;color:var(--gold);font-size:19px}.card p{margin:0;color:var(--mute)}
.shots{display:flex;gap:16px;overflow-x:auto;padding-bottom:10px;scroll-snap-type:x mandatory}
.shots figure{margin:0;flex:0 0 220px;scroll-snap-align:start}.shots img{width:220px;border-radius:16px;display:block}
.shots figcaption{color:var(--mute);font-size:14px;margin-top:6px}
details{background:var(--card);border-radius:12px;padding:16px 20px;margin-bottom:10px}summary{cursor:pointer;font-weight:600}
footer{color:var(--mute);font-size:14px;padding:40px 0;border-top:1px solid #2c221b;margin-top:30px}
@media(max-width:760px){.hero{grid-template-columns:1fr}.grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
<header><a class="brand" href="${t.url}"><img src="${rel}img/icon-192.png" alt="Kuyu icon" width="40" height="40">Kuyu</a><a href="${t.alt}" hreflang="${t.altLang}">${t.altName}</a></header>
<main>
<div class="hero">
<div>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
<div class="btns"><a class="btn" href="${PLAY}" rel="noopener">${esc(t.play)}</a><a class="btn alt" href="${IOS}" rel="noopener">${esc(t.ios)}</a></div>
</div>
<img src="${rel}img/${t.lang}-1-canli-duello.jpg" alt="${esc(t.shots[0][1])}" width="480" height="853">
</div>
<section><h2>${esc(t.featH)}</h2><div class="grid">
${t.feats.map(([h, p]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("\n")}
</div></section>
<section><h2>${esc(t.shotsH)}</h2><div class="shots">
${t.shots.map(([f, c]) => `<figure><img src="${rel}img/${t.lang}-${f}.jpg" alt="${esc(c)}" width="480" height="853" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join("\n")}
</div></section>
<section><h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
</section>
<section><div class="btns"><a class="btn" href="${PLAY}" rel="noopener">${esc(t.play)}</a><a class="btn alt" href="${IOS}" rel="noopener">${esc(t.ios)}</a></div></section>
</main>
<footer>© 2026 ${t.rights} · <a href="${PRIVACY}">${esc(t.foot)}</a> · <a href="https://x.com/TrueIQapp" rel="noopener">X</a> · <a href="https://www.youtube.com/@kuyugame" rel="noopener">YouTube</a></footer>
</div>
</body>
</html>
`;
}

const dir = __dirname;
fs.writeFileSync(path.join(dir, "index.html"), page(T.en, ""));
fs.writeFileSync(path.join(dir, "tr", "index.html"), page(T.tr, "../"));
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${BASE}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="tr" href="${BASE}tr/"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/></url>
<url><loc>${BASE}tr/</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="tr" href="${BASE}tr/"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/></url>
</urlset>
`);
fs.writeFileSync(path.join(dir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
fs.writeFileSync(path.join(dir, ".nojekyll"), "");
console.log("tamam");
