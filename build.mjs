import fs from "fs";
import path from "path";
import tr from "./lang/tr.mjs";
import en from "./lang/en.mjs";
import zh from "./lang/zh.mjs";
import { TRUCK_DEFS, truckSvg } from "./truck.mjs";
import { modeScene, SERVICE_SCENE, LANE_SCENE, SECTOR_ICONS } from "./scenes.mjs";

// Icon index per card, for the home list and for the sectors page list.
const HOME_SECTOR_ICON = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const PAGE_SECTOR_ICON = [0, 2, 1, 4, 3, 11, 8, 9, 5, 6, 7, 10];
function sectorCard(item, i, order) {
  const icon = SECTOR_ICONS[order[i] ?? 0];
  return `<article class="sector sector-card"><span class="sector-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span><div class="sector-body"><strong>${esc(item.h)}</strong><p>${esc(item.p)}</p></div><span class="sector-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></article>`;
}

const BUILD_V = Date.now().toString(36);

const SITE = "https://tbglojistik.com";
const mail = "operation@tbglojistik.com";
const legalName = "TBG LOJİSTİK TİCARET LİMİTED ŞİRKETİ";
const address = "Gazi Osman Paşa Mah. Gazi Hasan Sağlık Sk. 1. Giriş No: 2/1 İç Kapı No: 7 Merkez / Yalova";
const languages = [tr, en, zh];
const INCO = ["EXW", "FCA", "FAS", "FOB", "CFR", "CIF", "CPT", "CIP", "DAP", "DPU", "DDP"];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function attr(s) {
  return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
function sameShape(a, b, where) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) throw new Error("length " + where);
    a.forEach((item, i) => sameShape(item, b[i], where + "[" + i + "]"));
    return;
  }
  if (a && typeof a === "object") {
    if (!b || typeof b !== "object" || Array.isArray(b)) throw new Error("object " + where);
    for (const key of Object.keys(a)) {
      if (!(key in b)) throw new Error("missing " + where + "." + key);
      sameShape(a[key], b[key], where + "." + key);
    }
  }
}
sameShape(tr, en, "en");
sameShape(tr, zh, "zh");

function locOf(lang, file) {
  if (!lang.folder) return file === "index.html" ? SITE + "/" : SITE + "/" + file;
  return file === "index.html" ? SITE + "/" + lang.folder + "/" : SITE + "/" + lang.folder + "/" + file;
}
function hrefTo(from, to, file) {
  const target = to.folder ? to.folder + "/" + file : file;
  return from.folder ? "../" + target : target;
}
function assetOf(lang) {
  return lang.folder ? "../" : "";
}
function fonts(lang) {
  const base = "family=Manrope:wght@400;500;600;700;800&family=Outfit:wght@500;600;700";
  const extra = lang.id === "zh" ? "&family=Noto+Sans+SC:wght@400;500;700" : "";
  return "https://fonts.googleapis.com/css2?" + base + extra + "&display=swap";
}
function crumbs(items, label) {
  return `<nav class="crumbs" aria-label="${attr(label)}">${items.map((item) => item.href ? `<a href="${item.href}">${esc(item.label)}</a>` : `<span>${esc(item.label)}</span>`).join('<span aria-hidden="true">/</span>')}</nav>`;
}
function cta(L) {
  return `<section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">${esc(L.ui.ctaEyebrow)}</p><h2>${esc(L.ui.ctaTitle)}</h2><p>${esc(L.ui.ctaText)}</p></div><div class="cta-actions"><a class="btn btn-orange" href="teklif.html">${esc(L.home.quoteBtn)}</a><a class="btn btn-line" href="iletisim.html">${esc(L.ui.contact)}</a></div></div></section>`;
}
function blocks(list) {
  return list.map((b) => b.h ? `<h2>${esc(b.h)}</h2>` : `<p>${esc(b.p)}</p>`).join("");
}
function quoteHref(q) {
  const params = new URLSearchParams();
  if (q?.mod) params.set("mod", q.mod);
  if (q?.yukleme) params.set("yukleme", q.yukleme);
  if (q?.teslim) params.set("teslim", q.teslim);
  const text = params.toString();
  return text ? "teklif.html?" + text : "teklif.html";
}
function orgLd(lang) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: "TBG Logistics",
    contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: mail, availableLanguage: ["Turkish", "English", "Chinese"] },
    legalName,
    alternateName: "Three Bridges Global",
    url: locOf(lang, "index.html"),
    logo: SITE + "/assets/logo.png",
    image: SITE + "/assets/img/hero.jpg",
    email: mail,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gazi Osman Paşa Mah. Gazi Hasan Sağlık Sk. 1. Giriş No: 2/1 İç Kapı No: 7",
      addressLocality: "Yalova",
      addressRegion: "Yalova",
      addressCountry: "TR"
    },
    areaServed: "Worldwide",
    description: lang.orgDescription
  });
}
const ORG_ID = SITE + "/#organization";
function orgRef(lang) {
  return { "@type": "Organization", "@id": ORG_ID, name: "TBG Logistics", url: SITE + "/", logo: SITE + "/assets/logo.png" };
}
function ld(obj) {
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...obj })}</script>`;
}
function breadcrumbLd(lang, page) {
  const nav = (page.body.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/) || [])[1];
  if (!nav) return "";
  const items = [...nav.matchAll(/<a href="([^"]+)">([^<]*)<\/a>|<span>([^<]*)<\/span>/g)].map((m) => (
    m[1] ? { name: m[2], url: locOf(lang, m[1]) } : { name: m[3], url: page.url }
  ));
  if (items.length < 2) return "";
  const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return ld({
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: unesc(it.name), item: it.url }))
  });
}
function pageLd(lang, page) {
  const out = [];
  const h1 = unescHtml((page.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || page.title);
  const image = page.photo ? `${SITE}/assets/img/${page.photo}` : `${SITE}/assets/img/hero.jpg`;
  if (page.kind === "service" || page.kind === "lane") {
    out.push(ld({
      "@type": "Service",
      name: h1,
      description: page.description,
      inLanguage: lang.htmlLang,
      url: page.url,
      image,
      provider: orgRef(lang),
      areaServed: page.kind === "lane" ? h1 : "Worldwide",
      serviceType: page.kind === "lane" ? "Freight transport" : h1
    }));
  }
  if (page.kind === "post") {
    out.push(ld({
      "@type": "Article",
      headline: h1,
      description: page.description,
      inLanguage: lang.htmlLang,
      image,
      mainEntityOfPage: page.url,
      author: orgRef(lang),
      publisher: orgRef(lang)
    }));
  }
  if (page.file === "index.html") {
    out.push(ld({ "@type": "WebSite", name: "TBG Logistics", alternateName: ["TBG Lojistik", "Three Bridges Global"], url: locOf(lang, "index.html"), inLanguage: lang.htmlLang, publisher: orgRef(lang) }));
  }
  const bc = breadcrumbLd(lang, page);
  if (bc) out.push(bc);
  return out.join("\n  ");
}
function unescHtml(s) {
  return s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
}

// Title / description clean-up applied to every page.
const DESC_TAIL = {
  tr: " Yalova merkezli TBG Logistics’ten yazılı teklif alın.",
  en: " Request a written quote from TBG Logistics, based in Yalova.",
  zh: "向位于亚洛瓦的 TBG Logistics 索取书面报价。"
};
const POST_TAIL = {
  tr: " TBG Logistics lojistik rehberi.",
  en: " A logistics guide from TBG Logistics.",
  zh: "TBG Logistics 物流指南。"
};
const LANE_TITLE = {
  tr: (n) => `${n} Lojistik ve Taşımacılık`,
  en: (n) => `${n} freight and logistics`,
  zh: (n) => `${n}物流与运输`
};
function seoText(lang, page) {
  let title = page.title;
  let description = page.description;
  const suffix = " | TBG Logistics";
  if (page.kind === "lane" && title.endsWith(suffix)) {
    title = LANE_TITLE[lang.id](title.slice(0, -suffix.length)) + suffix;
  }
  const isZh = lang.id === "zh";
  const limit = isZh ? 40 : 60;
  if ([...title].length > limit && title.endsWith(suffix)) title = title.slice(0, -suffix.length);
  const min = isZh ? 50 : 100;
  if (!page.robots && [...description].length < min) {
    const tail = (page.kind === "post" ? POST_TAIL : DESC_TAIL)[lang.id];
    const room = isZh ? 100 : 165;
    if ([...description + tail].length <= room) description += tail;
  }
  return { title, description };
}

function faqLd(L) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: L.htmlLang,
    mainEntity: L.faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  });
}

function layout(lang, page) {
  const A = assetOf(lang);
  const ui = lang.ui;
  const cur = (key) => page.active === key ? ' aria-current="page"' : "";
  const serviceKeys = new Set(["services", ...lang.services.map((item) => item.active)]);
  const hizmet = serviceKeys.has(page.active) ? ' aria-current="page"' : "";
  const robots = page.robots || "index,follow,max-image-preview:large,max-snippet:-1";
  const ogImage = `${SITE}/assets/img/${page.photo || "hero.jpg"}`;
  const alternates = languages.map((item) => `<link rel="alternate" hreflang="${item.htmlLang}" href="${locOf(item, page.file)}">`).join("\n  ");
  const langs = languages.map((item) => {
    const current = item.id === lang.id ? ' aria-current="page"' : "";
    return `<a href="${hrefTo(lang, item, page.file)}" hreflang="${item.htmlLang}"${current}>${esc(item.ui.short)}</a>`;
  }).join("");
  return `<!DOCTYPE html>
<html lang="${lang.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>
    try {
      var skipIntro = sessionStorage.getItem("tbg-intro") === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (skipIntro) document.documentElement.classList.add("intro-skip");
      else document.documentElement.classList.add("intro-on");
    } catch (e) {}
  </script>
  <title>${attr(page.title)}</title>
  <meta name="description" content="${attr(page.description)}">
  <link rel="canonical" href="${page.url}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${locOf(tr, page.file)}">
  <meta name="robots" content="${robots}">
  <meta name="author" content="TBG Logistics">
  <meta name="theme-color" content="#0c2340">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${lang.locale}">
  <meta property="og:site_name" content="TBG Logistics">
  <meta property="og:title" content="${attr(page.fullTitle || page.title)}">
  <meta property="og:description" content="${attr(page.description)}">
  <meta property="og:url" content="${page.url}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1400">
  <meta property="og:image:height" content="933">
  <meta property="og:image:alt" content="${attr(page.fullTitle || page.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attr(page.fullTitle || page.title)}">
  <meta name="twitter:description" content="${attr(page.description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="icon" href="${A}assets/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="${A}assets/favicon.png">
  <link rel="manifest" href="${A}site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fonts(lang)}" rel="stylesheet">
  <link rel="stylesheet" href="${A}css/styles.css?v=${BUILD_V}">
  ${page.extra || ""}
  ${pageLd(lang, page)}
</head>
<body data-form-error="${attr(ui.formError)}" data-form-mail="${attr(ui.formMail)}">
  <div class="intro" id="intro" aria-hidden="true">
    <div class="intro-card">
      <img src="${A}assets/logo.png" alt="TBG Lojistik — Three Bridges Global">
    </div>
  </div>
  <header class="site-header">
    <div class="topbar">
      <div class="container topbar-inner">
        <span>${esc(ui.brandBar)}</span>
        <nav class="lang-switch" aria-label="${attr(ui.language)}">${langs}</nav>
        <div class="topbar-links">
          <a href="mailto:${mail}">${mail}</a>
          <span>${esc(ui.hours)}</span>
        </div>
      </div>
    </div>
    <div class="container nav-inner">
      <a class="logo" href="index.html"><img src="${A}assets/logo.png" alt="TBG Lojistik — Three Bridges Global" width="848" height="292"></a>
      <a class="btn btn-orange nav-cta" href="teklif.html">${esc(ui.quote)}</a>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${attr(ui.menuOpen)}" data-open="${attr(ui.menuOpen)}" data-close="${attr(ui.menuClose)}"><span></span><span></span><span></span></button>
      <nav class="nav" id="nav" aria-label="${attr(ui.menu)}">
        <a href="index.html"${cur("home")}>${esc(ui.home)}</a>
        <a href="hakkimizda.html"${cur("about")}>${esc(ui.about)}</a>
        <div class="drop">
          <button class="drop-btn" type="button" aria-expanded="false"${hizmet}>${esc(ui.services)} <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
          <div class="drop-panel">
            <a class="wide" href="hizmetler.html"${cur("services")}>${esc(ui.allServices)}</a>
            ${lang.services.map((item) => `<a href="${item.file}"${cur(item.active)}>${esc(item.nav)}</a>`).join("")}
          </div>
        </div>
        <a href="sektorler.html"${cur("sectors")}>${esc(ui.sectors)}</a>
        <a href="hatlar.html"${cur("lanes")}>${esc(ui.lanes)}</a>
        <a href="takip.html"${cur("track")}>${esc(ui.track)}</a>
        <a href="blog.html"${cur("blog")}>${esc(ui.guide)}</a>
        <a href="iletisim.html"${cur("contact")}>${esc(ui.contact)}</a>
        <a class="btn btn-orange nav-mobile-cta" href="teklif.html">${esc(ui.quote)}</a>
      </nav>
    </div>
  </header>
  <main id="icerik">
    ${page.body}
  </main>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a href="index.html"><img src="${A}assets/logo.png" alt="TBG Lojistik" width="848" height="292"></a>
        <p>${esc(ui.footerBlurb)}</p>
      </div>
      <div>
        <h2>${esc(ui.footerServices)}</h2>
        ${lang.services.map((item) => `<a href="${item.file}">${esc(item.nav)}</a>`).join("")}
      </div>
      <div>
        <h2>${esc(ui.footerCompany)}</h2>
        <a href="hakkimizda.html">${esc(ui.about)}</a>
        <a href="sektorler.html">${esc(ui.sectors)}</a>
        <a href="hatlar.html">${esc(ui.lanes)}</a>
        <a href="belgeler.html">${esc(ui.docs)}</a>
        <a href="ornek-dosya.html">${esc(ui.sample)}</a>
        <a href="sss.html">${esc(ui.faq)}</a>
        <a href="blog.html">${esc(ui.guideLong)}</a>
        <a href="kvkk.html">${esc(ui.privacy)}</a>
        <a href="cerez.html">${esc(ui.cookies)}</a>
      </div>
      <div>
        <h2>${esc(ui.footerContact)}</h2>
        <a href="mailto:${mail}">${mail}</a>
        <p>${esc(address)}</p>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <span>${esc(ui.rights)}</span>
        <a href="${A}assets/docs/tbg-tio-belge.pdf" target="_blank" rel="noopener">${esc(ui.tioDoc)}</a>
        <a href="teklif.html">${esc(ui.quote)}</a>
      </div>
    </div>
  </footer>
  <div class="cookie" id="cookie" hidden>
    <p>${esc(ui.cookieBefore)} <a href="cerez.html">${esc(ui.cookieLink)}</a>${esc(ui.cookieAfter)}</p>
    <button id="cookie-ok" type="button">${esc(ui.cookieOk)}</button>
  </div>
  <script src="${A}js/main.js?v=${BUILD_V}"></script>
</body>
</html>
`;
}

const ROAD_ICONS = [
  `<path d="M8 3 5 21M16 3l3 18M12 4v3M12 10.5v3M12 17v3"/>`,
  `<path d="M3 16l2.2 4h13.6L21 16l-9-3zM12 13V5h5v4M7 10h5"/>`,
  `<path d="M21 15v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5.5z"/>`,
  `<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><circle cx="9" cy="14" r=".7"/><circle cx="15" cy="14" r=".7"/>`,
  `<path d="M3 10l9-6 9 6v10H3zM8 20v-6h8v6"/>`,
  `<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 13.5l2 2 3.5-4"/>`
];
const ROAD_LINKS = ["karayolu.html", "denizyolu.html", "havayolu.html", "demiryolu.html", "depolama.html", "gumruk.html"];

function roadScene(L) {
  const r = L.home.road;
  return `
${TRUCK_DEFS}
<section class="road-scene" id="road-scene" data-active="0">
  <div class="skyline" aria-hidden="true"></div>
  <div class="fog fog-a" aria-hidden="true"></div>
  <div class="fog fog-b" aria-hidden="true"></div>
  <div class="container road-top">
    <div class="road-copy reveal">
      <p class="eyebrow">${esc(r.kicker)}</p>
      <h2>${esc(r.title)}</h2>
      <p class="lede">${esc(r.text)}</p>
      <p class="road-cta"><a class="btn btn-orange" href="hizmetler.html">${esc(L.ui.allServices)}</a></p>
    </div>
    <div class="cargo-panel reveal">
      <p class="cargo-tab"><span>${esc(r.panel)}</span></p>
      <div class="cargo-tiles">
        ${r.tiles.map((t, i) => `<a class="cargo-tile" href="${ROAD_LINKS[i]}" data-i="${i}"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ROAD_ICONS[i]}</svg><strong>${esc(t.h)}</strong><span>${esc(t.p)}</span></a>`).join("")}
      </div>
    </div>
  </div>
  <div class="road-stage" role="img" aria-label="${attr(r.alt)}">
    <div class="truck truck-far" aria-hidden="true"><div class="flip">${truckSvg({ brand: false })}</div></div>
    <div class="road-ground" aria-hidden="true"><i class="lane"></i></div>
    <div class="truck truck-main">
      ${truckSvg({ zones: true })}
      <div class="refl" aria-hidden="true">${truckSvg()}</div>
    </div>
  </div>
</section>`;
}

function home(L) {
  const A = assetOf(L);
  const h = L.home;
  const cards = [
    ["karayolu.html", "road.jpg"],
    ["karayolu.html", "port.jpg"],
    ["denizyolu.html", "sea.jpg"],
    ["havayolu.html", "air.jpg"],
    ["demiryolu.html", "rail.jpg"],
    ["proje-kargo.html", "project.jpg"],
    ["karayolu.html", "ship.jpg"],
    ["depolama.html", "warehouse.jpg"],
    ["hizmetler.html", "docs.jpg"],
    ["gumruk.html", "docs.jpg"]
  ];
  return `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <h1>${esc(h.h1a)}<br><em>${esc(h.h1em)}</em></h1>
      <p class="lede">${esc(h.lede)}</p>
      <div class="hero-actions">
        <a class="btn btn-orange" href="teklif.html">${esc(h.quoteBtn)}</a>
        <a class="btn btn-ghost" href="takip.html">${esc(h.trackBtn)}</a>
      </div>
      <div class="hero-metrics">
        ${h.metrics.map(([n, l]) => `<div><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join("")}
      </div>
    </div>
    <form class="quote-card" id="home-quote" action="teklif.html" method="get">
      <p class="eyebrow">${esc(h.formKicker)}</p>
      <h2>${esc(h.formTitle)}</h2>
      <div class="stack">
        <label class="field">${esc(h.modeLabel)}
          <select name="mod">
            ${L.modes.map((m) => `<option value="${attr(m.v)}">${esc(m.t)}</option>`).join("")}
          </select>
        </label>
        <label class="field">${esc(h.loadLabel)}<input name="yukleme" placeholder="${attr(h.loadPh)}" required></label>
        <label class="field">${esc(h.delLabel)}<input name="teslim" placeholder="${attr(h.delPh)}" required></label>
        <button class="btn btn-orange" type="submit">${esc(h.formBtn)}</button>
      </div>
      <p class="fine">${esc(h.formFine)}</p>
    </form>
  </div>
</section>
<div class="marquee" aria-hidden="true"><div class="marquee-track"><p>${esc(h.marquee)}</p><p>${esc(h.marquee)}</p></div></div>
${roadScene(L)}
<section class="section">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">${esc(h.brandKicker)}</p><h2>${esc(h.brandTitle)}</h2><p>${esc(h.brandText)}</p></div>
    <div class="bridge-grid">
      ${h.bridges.map((b, i) => `<article class="bridge ${["navy", "sand", "orange"][i]} reveal"><i class="bar"></i><h3>${esc(b.h)}</h3><p>${esc(b.p)}</p></article>`).join("")}
    </div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">${esc(h.svcKicker)}</p><h2>${esc(h.svcTitle)}</h2><p>${esc(h.svcText)}</p></div>
    <div class="bento">
      ${cards.map(([href, img], i) => `<a class="svc" href="${href}"><img src="${A}assets/img/${img}" alt=""><div><span>${String(i + 1).padStart(2, "0")}</span><h3>${esc(h.svc[i].h)}</h3><p>${esc(h.svc[i].p)}</p></div></a>`).join("")}
    </div>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">${esc(h.stepKicker)}</p><h2>${esc(h.stepTitle)}</h2><p>${esc(h.stepText)}</p></div>
    <div class="steps">
      ${h.steps.map((s, i) => `<article class="step"><div class="num">0${i + 1}</div><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></article>`).join("")}
    </div>
  </div>
</section>
<section class="section lux">
  <div class="container desk-grid">
    <div class="reveal"><p class="eyebrow">${esc(h.deskKicker)}</p><h2>${esc(h.deskTitle)}</h2><p class="lede" style="margin-top:12px">${esc(h.deskLede)}</p></div>
    <div class="desk-list">${h.desk.map((d) => `<article class="desk-card"><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></article>`).join("")}</div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">${esc(h.laneKicker)}</p><h2>${esc(h.laneTitle)}</h2><p>${esc(h.laneText)}</p></div>
    <div class="sector-grid">
      ${h.regions.map((region) => `<article class="sector"><strong>${esc(region.h)}</strong><p>${esc(region.p)}</p></article>`).join("")}
    </div>
    <p style="margin-top:18px"><a class="btn btn-line" href="hatlar.html">${esc(h.laneBtn)}</a></p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="container">
    <div class="section-head"><p class="eyebrow">${esc(h.toolKicker)}</p><h2>${esc(h.toolTitle)}</h2></div>
    <div class="why-grid">
      ${h.tools.map((t) => `<article class="why"><h3>${esc(t.h)}</h3><p>${esc(t.p)}</p></article>`).join("")}
    </div>
    <p class="tool-note">${esc(h.toolNote)}</p>
    <div class="hero-actions" style="margin-top:16px">
      <a class="btn btn-orange" href="teklif.html">${esc(h.quoteBtn)}</a>
      <a class="btn btn-navy" href="iletisim.html">${esc(L.ui.contact)}</a>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">${esc(h.secKicker)}</p><h2>${esc(h.secTitle)}</h2><p>${esc(h.secText)}</p></div>
    <div class="sector-grid">${h.sectors.map((s, i) => sectorCard(s, i, HOME_SECTOR_ICON)).join("")}</div>
    <p style="margin-top:18px"><a class="btn btn-line" href="sektorler.html">${esc(h.sectorsBtn)}</a></p>
  </div>
</section>
<section class="section" style="background:#fff">
  <div class="container split">
    <img src="${A}assets/img/port.jpg" alt="${attr(h.whyAlt)}" width="800" height="520">
    <div>
      <p class="eyebrow">${esc(h.whyKicker)}</p>
      <h2>${esc(h.whyTitle)}</h2>
      <ul class="check">${h.why.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head"><p class="eyebrow">${esc(h.faqKicker)}</p><h2>${esc(h.faqTitle)}</h2></div>
    <div class="faq">
      ${L.faqs.slice(0, 4).map(([q, a]) => `<div class="acc"><button type="button" aria-expanded="false">${esc(q)}</button><div class="panel-a" hidden>${esc(a)}</div></div>`).join("")}
    </div>
    <p style="margin-top:16px"><a class="btn btn-line" href="sss.html">${esc(h.faqBtn)}</a></p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head"><p class="eyebrow">${esc(h.guideKicker)}</p><h2>${esc(h.guideTitle)}</h2></div>
    <div class="cards-3">
      ${L.posts.slice(0, 3).map((post) => `<a class="post-card" href="${post.file}"><img src="${A}assets/img/${post.photo}" alt=""><span>${esc(post.cardTag)}</span><h3>${esc(post.cardTitle)}</h3><p>${esc(post.cardText)}</p></a>`).join("")}
    </div>
  </div>
</section>
${cta(L)}`;
}

function servicePage(L, o) {
  const A = assetOf(L);
  return `
<section class="page-hero ${o.img}">
  <div class="container">
    ${crumbs([{ href: "index.html", label: L.ui.home }, { href: "hizmetler.html", label: L.ui.services }, { label: o.crumb }], L.ui.crumbs)}
    <p class="eyebrow">${esc(o.kicker)}</p>
    <h1>${esc(o.h1)}</h1>
    <p class="lede">${esc(o.lede)}</p>
  </div>
</section>
${modeScene(SERVICE_SCENE[o.file], o.alt)}
<article class="prose"><div class="container split"><div>
  <h2>${esc(L.ui.serviceAbout)}</h2>
  ${o.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}
  <h2>${esc(L.ui.serviceScope)}</h2>
  <ul class="check">${o.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  <div class="related">
    <a href="teklif.html">${esc(L.ui.quote)}</a>
    <a href="takip.html">${esc(L.ui.track)}</a>
    <a href="belgeler.html">${esc(L.ui.docs)}</a>
    <a href="hizmetler.html">${esc(L.ui.allServices)}</a>
  </div>
</div><img src="${A}assets/img/${o.photo}" alt="${attr(o.alt)}"></div></article>
${cta(L)}`;
}

function servicesIndex(L) {
  const A = assetOf(L);
  const s = L.servicesPage;
  return `
<section class="page-hero img-ship"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.ui.services }], L.ui.crumbs)}
  <p class="eyebrow">${esc(s.kicker)}</p><h1>${esc(s.h1)}</h1><p class="lede">${esc(s.lede)}</p>
</div></section>
<section class="section"><div class="container info-grid">
  ${L.services.map((item, i) => `<a class="post-card" href="${item.file}"><img src="${A}assets/img/${item.photo}" alt="${attr(item.alt)}"><span>${String(i + 1).padStart(2, "0")}</span><h3>${esc(item.nav)}</h3><p>${esc(item.card)}</p></a>`).join("")}
</div>
<div class="container"><div class="related">
  <a href="hatlar.html">${esc(L.ui.lanes)}</a>
  <a href="belgeler.html">${esc(L.ui.docs)}</a>
  <a href="ornek-dosya.html">${esc(L.ui.sample)}</a>
</div></div></section>
${cta(L)}`;
}

function about(L) {
  const A = assetOf(L);
  const a = L.about;
  return `
<section class="page-hero"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.ui.about }], L.ui.crumbs)}
  <p class="eyebrow">${esc(a.kicker)}</p><h1>${esc(a.h1)}</h1><p class="lede">${esc(a.lede)}</p>
</div></section>
${modeScene("about", a.h1)}
<article class="prose"><div class="container split"><div>
  ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
  <h2>${esc(a.how)}</h2>
  <ul class="check">${a.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
</div><img src="${A}assets/logo.png" alt="${attr(a.logoAlt)}" style="background:#fff;padding:28px;border-radius:28px;height:auto;object-fit:contain"></div></article>
<section class="section" style="padding-top:0"><div class="container why-grid">
  ${a.cards.map((c) => `<article class="why"><h3>${esc(c.h)}</h3><p>${esc(c.p)}</p></article>`).join("")}
</div></section>
${cta(L)}`;
}

function sectors(L) {
  const s = L.sectors;
  return `
<section class="page-hero img-road"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.ui.sectors }], L.ui.crumbs)}
  <p class="eyebrow">${esc(s.kicker)}</p><h1>${esc(s.h1)}</h1><p class="lede">${esc(s.lede)}</p>
</div></section>
${modeScene("sectors", s.h1)}
<section class="section"><div class="container sector-grid">
  ${s.items.map((item, i) => sectorCard(item, i, PAGE_SECTOR_ICON)).join("")}
</div></section>
<section class="section" style="padding-top:0"><div class="container"><div class="sector-close">
  <h2>${esc(s.closeH)}</h2>
  <p>${esc(s.closeP)}</p>
  <div class="cta-actions" style="justify-content:center">
    <a class="btn btn-orange" href="teklif.html">${esc(s.closeQuote)}</a>
    <a class="btn btn-line" href="iletisim.html">${esc(s.closeContact)}</a>
  </div>
</div></div></section>`;
}

function fieldOptions(list) {
  return list.map((item) => `<option value="${attr(item.v)}">${esc(item.t)}</option>`).join("");
}

function quote(L) {
  const q = L.quote;
  return `
<section class="page-hero img-docs"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: q.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(q.kicker)}</p><h1>${esc(q.h1)}</h1><p class="lede">${esc(q.lede)}</p>
</div></section>
<section class="section"><div class="container-s">
  <form class="card wizard" id="quote-form" data-ajax data-subject="${attr(q.subject)}" data-summary="${attr(JSON.stringify(L.ui.summary))}" novalidate>
    <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="dil" value="${attr(L.id)}">
    <ol class="progress" aria-label="${attr(q.stepsLabel)}">${q.steps.map((step, i) => `<li${i === 0 ? ' class="on"' : ""}>${esc(step)}</li>`).join("")}</ol>
    <div data-step="1">
      <h2 style="margin-bottom:12px">${esc(q.modeTitle)}</h2>
      <div class="modes">${q.modes.map((m) => `<label class="mode"><input type="radio" name="mod" value="${attr(m.v)}" data-scope="${attr(m.scope)}"><span>${esc(m.t)}<small>${esc(m.s)}</small></span></label>`).join("")}</div>
      <p class="err" hidden>${esc(q.errMode)}</p>
      <div class="wizard-nav"><span></span><button class="btn btn-orange" type="button" data-next>${esc(q.next)}</button></div>
    </div>
    <div data-step="2" hidden>
      <h2>${esc(q.routeTitle)}</h2>
      <div class="scope-toggle" id="scope-toggle" hidden>
        <button type="button" data-scope-pick="domestic">${esc(q.scopeDomestic)}</button>
        <button type="button" data-scope-pick="international">${esc(q.scopeIntl)}</button>
      </div>
      <div id="route-intl" hidden>
        <p class="fine">${esc(q.opLabel)}</p>
        <div class="ops">${q.ops.map((op, i) => `<label class="op"><input type="radio" name="operasyon" value="${attr(op.v)}"${i === 0 ? " checked" : ""}> ${esc(op.t)}</label>`).join("")}</div>
      </div>
      <div class="form-grid">
        <label class="field" data-intl>${esc(q.loadCountry)}<input name="yukleme_ulke" placeholder="${attr(q.loadCountryPh)}"></label>
        <label class="field" data-intl>${esc(q.deliverCountry)}<input name="teslim_ulke" placeholder="${attr(q.deliverCountryPh)}"></label>
        <label class="field">${esc(q.loadCity)}<input name="yukleme" required placeholder="${attr(q.loadCityPh)}"></label>
        <label class="field">${esc(q.deliverCity)}<input name="teslim" required placeholder="${attr(q.deliverCityPh)}"></label>
        <label class="field">${esc(q.loadAddr)}<input name="yukleme_adres" placeholder="${attr(q.loadAddrPh)}"></label>
        <label class="field">${esc(q.deliverAddr)}<input name="teslim_adres" placeholder="${attr(q.deliverAddrPh)}"></label>
        <label class="field">${esc(q.ready)}<input type="date" name="hazir_tarih"></label>
        <label class="field">${esc(q.deliverBy)}<input type="date" name="teslim_tarih"></label>
        <label class="field full" data-intl>${esc(q.inco)}<select name="incoterm"><option value="">${esc(q.incoPh)}</option>${INCO.map((x) => `<option>${x}</option>`).join("")}</select></label>
      </div>
      <div class="wizard-nav"><button class="btn btn-line" type="button" data-prev>${esc(q.back)}</button><button class="btn btn-orange" type="button" data-next>${esc(q.next)}</button></div>
    </div>
    <div data-step="3" hidden>
      <h2>${esc(q.cargoTitle)}</h2>
      <div class="form-grid">
        <label class="field full">${esc(q.goods)}<input name="mal" required placeholder="${attr(q.goodsPh)}"></label>
        <label class="field">${esc(q.gtip)}<input name="gtip" placeholder="${attr(q.gtipPh)}"></label>
        <label class="field">${esc(q.pack)}<select name="ambalaj">${fieldOptions(q.packs)}</select></label>
      </div>
      <div id="konteyner-wrap" hidden>
        <h3>${esc(q.containerTitle)}</h3>
        <div class="form-grid">
          <label class="field">${esc(q.container)}<select name="konteyner">${fieldOptions(q.containers)}</select></label>
          <label class="field">${esc(q.boxCount)}<input name="konteyner_adet" inputmode="numeric" value="1"></label>
        </div>
        <label class="op"><input type="checkbox" name="farkli_konteyner" value="Evet"> ${esc(q.boxMix)}</label>
      </div>
      <h3>${esc(q.dimsTitle)}</h3>
      <div id="cargo-groups">
        <div class="cargo-group" data-group>
          <strong>${esc(q.groupTitle)} 1</strong>
          <div class="form-grid">
            <label class="field">${esc(q.pieces)}<input name="kap" inputmode="numeric" value="1" data-pieces></label>
            <label class="field">${esc(q.unitWeight)}<input name="birim_agirlik" inputmode="decimal" data-weight></label>
            <label class="field">${esc(q.len)}<input name="uzunluk" inputmode="decimal" data-l></label>
            <label class="field">${esc(q.wid)}<input name="genislik" inputmode="decimal" data-w></label>
            <label class="field">${esc(q.hei)}<input name="yukseklik" inputmode="decimal" data-h></label>
            <label class="field">${esc(q.volLabel)}<input data-vol readonly></label>
          </div>
        </div>
      </div>
      <button class="btn btn-line" type="button" id="add-group" style="width:100%;margin-top:10px">${esc(q.addLine)}</button>
      <div class="cargo-totals" id="cargo-totals" data-pieces="${attr(q.totalPieces)}" data-kg="${attr(q.totalKg)}" data-m3="${attr(q.totalM3)}"></div>
      <input type="hidden" name="yuk_olculeri" id="yuk-olculeri">
      <div class="form-grid">
        <fieldset class="field full"><legend>${esc(q.stackLabel)}</legend>${q.stackOpts.map((op, i) => `<label class="op"><input type="radio" name="istif" value="${attr(op.v)}"${i === 2 ? " checked" : ""}> ${esc(op.t)}</label>`).join("")}</fieldset>
        <fieldset class="field full"><legend>${esc(q.dg)}</legend>${q.dgOpts.map((op, i) => `<label class="op"><input type="radio" name="tehlikeli" value="${attr(op.v)}"${i === 0 ? " checked" : ""}> ${esc(op.t)}</label>`).join("")}</fieldset>
      </div>
      <p class="fine">${esc(q.extrasLabel)}</p>
      <div class="extras">${q.extras.map((item) => `<label class="op"><input type="checkbox" name="ek_hizmet" value="${attr(item)}"> ${esc(item)}</label>`).join("")}</div>
      <label class="file-drop">${esc(q.fileTitle)}<span>${esc(q.fileText)}</span><small>${esc(q.fileTypes)}</small><input type="file" name="dosya" accept=".pdf,.xls,.xlsx,.jpg,.jpeg,.png" multiple></label>
      <label class="field">${esc(q.note)}<textarea name="not" placeholder="${attr(q.notePh)}"></textarea></label>
      <div class="wizard-nav"><button class="btn btn-line" type="button" data-prev>${esc(q.back)}</button><button class="btn btn-orange" type="button" data-next>${esc(q.next)}</button></div>
    </div>
    <div data-step="4" hidden>
      <div id="summary"></div>
      <div class="form-grid">
        <label class="field">${esc(q.name)}<input name="ad" required></label>
        <label class="field">${esc(q.company)}<input name="firma" required></label>
        <label class="field">${esc(q.email)}<input type="email" name="eposta" required></label>
        <label class="consent full"><input type="checkbox" name="kvkk" value="Evet" required><span><a href="kvkk.html" target="_blank" rel="noopener">${esc(L.ui.readNotice)}</a>${esc(L.ui.consentTail)}</span></label>
      </div>
      <p class="send-error" hidden></p>
      <div class="wizard-nav">
        <button class="btn btn-line" type="button" data-prev>${esc(q.back)}</button>
        <button class="btn btn-orange" type="submit">${esc(q.send)}</button>
      </div>
    </div>
  </form>
  <div class="success" hidden><h2>${esc(q.successTitle)}</h2><p>${esc(q.successText)}</p></div>
  <div class="related"><a href="belgeler.html">${esc(L.ui.docs)}</a><a href="ornek-dosya.html">${esc(L.ui.sample)}</a></div>
</div></section>`;
}

function track(L) {
  const t = L.track;
  return `
<section class="page-hero img-sea"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: t.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(t.kicker)}</p><h1>${esc(t.h1)}</h1><p class="lede">${esc(t.lede)}</p>
</div></section>
${modeScene("track", t.h1)}
<section class="section"><div class="container two-col"><div>
  <form class="card wizard" id="track-form" data-ajax data-subject="${attr(t.subject)}">
    <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="dil" value="${attr(L.id)}">
    <div class="form-grid">
      <label class="field">${esc(t.refType)}<select name="referans_tipi" required>${fieldOptions(t.refs)}</select></label>
      <label class="field">${esc(t.number)}<input name="numara" required placeholder="${attr(t.numberPh)}"></label>
      <label class="field">${esc(t.name)}<input name="ad" required placeholder="${attr(t.namePh)}"></label>
      <label class="field">${esc(t.company)}<input name="firma" placeholder="${attr(t.companyPh)}"></label>
      <label class="field">${esc(t.email)}<input type="email" name="eposta" required placeholder="${attr(t.emailPh)}"></label>
      <label class="field full">${esc(t.note)}<textarea name="not" placeholder="${attr(t.notePh)}"></textarea></label>
      <label class="consent full"><input type="checkbox" name="kvkk" value="Evet" required><span><a href="kvkk.html">${esc(L.ui.readNotice)}</a>${esc(L.ui.consentShort)}</span></label>
    </div>
    <p class="send-error" hidden></p>
    <div class="wizard-nav"><span></span><button class="btn btn-orange" type="submit">${esc(t.send)}</button></div>
  </form>
  <div class="success" hidden><h2>${esc(t.successTitle)}</h2><p>${esc(t.successText)}</p></div>
</div>
<aside class="card" style="padding:22px">
  <h2 style="font-size:1.35rem">${esc(t.sideTitle)}</h2>
  <p style="color:var(--muted);margin:8px 0 14px">${esc(t.sideText)}</p>
  ${t.carrierGroups.map((group) => `<h3 class="carrier-h">${esc(group.h)}</h3><div class="track-links">${group.items.map((item) => `<a href="${attr(item.href)}" target="_blank" rel="noopener noreferrer">${esc(item.t)}</a>`).join("")}</div>`).join("")}
  <p class="fine">${esc(t.sideNote)}</p>
</aside></div></section>`;
}

function contact(L) {
  const c = L.contact;
  return `
<section class="page-hero"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.ui.contact }], L.ui.crumbs)}
  <p class="eyebrow">${esc(c.kicker)}</p><h1>${esc(c.h1)}</h1><p class="lede">${esc(address)}</p>
</div></section>
<section class="section"><div class="container two-col"><div>
  <div class="info-grid" style="grid-template-columns:1fr;margin-bottom:16px">
    <article class="why"><h3>${esc(c.mailH)}</h3><p><a href="mailto:${mail}">${mail}</a></p></article>
    <article class="why"><h3>${esc(c.addressH)}</h3><p>${esc(address)}</p></article>
  </div>
  <iframe class="map-frame" title="${attr(c.mapTitle)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Gazi%20Osman%20Pa%C5%9Fa%20Mah.%20Gazi%20Hasan%20Sa%C4%9Fl%C4%B1k%20Sk.%20No%3A2%20Merkez%20Yalova&z=16&output=embed"></iframe>
</div><div>
  <form class="card wizard" data-ajax data-subject="${attr(c.subject)}">
    <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="dil" value="${attr(L.id)}">
    <div class="form-grid">
      <label class="field">${esc(c.name)}<input name="ad" required></label>
      <label class="field">${esc(c.company)}<input name="firma"></label>
      <label class="field">${esc(c.email)}<input type="email" name="eposta" required></label>
      <label class="field full">${esc(c.message)}<textarea name="mesaj" required></textarea></label>
      <label class="consent full"><input type="checkbox" name="kvkk" value="Evet" required><span><a href="kvkk.html">${esc(L.ui.readNotice)}</a>${esc(L.ui.consentShort)}</span></label>
    </div>
    <p class="send-error" hidden></p>
    <div class="wizard-nav"><span></span><button class="btn btn-orange" type="submit">${esc(c.send)}</button></div>
  </form>
  <div class="success" hidden><h2>${esc(c.successTitle)}</h2><p>${esc(c.successText)}</p></div>
</div></div></section>`;
}

function faqPage(L) {
  return `
<section class="page-hero img-docs"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.faqPage.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(L.faqPage.kicker)}</p><h1>${esc(L.faqPage.h1)}</h1>
</div></section>
<section class="section"><div class="container-s faq">
  ${L.faqs.map(([q, a]) => `<div class="acc"><button type="button" aria-expanded="false">${esc(q)}</button><div class="panel-a" hidden><p>${esc(a)}</p></div></div>`).join("")}
</div></section>
${cta(L)}`;
}

function article(L, post) {
  const A = assetOf(L);
  return `
<section class="page-hero ${post.img}"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { href: "blog.html", label: L.ui.guide }, { label: post.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(post.kicker)}</p><h1>${esc(post.h1)}</h1><p class="lede">${esc(post.lede)}</p>
</div></section>
<article class="prose article"><div class="container-s">
  <img src="${A}assets/img/${post.photo}" alt="${attr(post.alt)}" style="width:100%;height:320px;object-fit:cover;border-radius:24px;margin-bottom:18px">
  ${blocks(post.blocks)}
  ${post.table.length ? `<table class="spec"><thead><tr>${post.tableHead.map((cell) => `<th>${esc(cell)}</th>`).join("")}</tr></thead><tbody>${post.table.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : ""}
  ${post.calc ? `<form class="calc" data-calc="${attr(post.calc)}"><h2>${esc(post.calcTitle)}</h2><div class="form-grid"><label class="field">${esc(post.calcL)}<input data-calc-l inputmode="decimal" placeholder="120"></label><label class="field">${esc(post.calcW)}<input data-calc-w inputmode="decimal" placeholder="80"></label><label class="field">${esc(post.calcH)}<input data-calc-h inputmode="decimal" placeholder="100"></label><label class="field">${esc(post.calcOut)}<input data-calc-out readonly></label></div><p class="fine">${esc(post.calcNote)}</p></form>` : ""}
  <div class="related"><a href="teklif.html">${esc(L.ui.articleQuote)}</a><a href="blog.html">${esc(L.ui.backGuide)}</a></div>
</div></article>`;
}

function blogIndex(L) {
  const A = assetOf(L);
  const b = L.blog;
  return `
<section class="page-hero img-ship"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: L.ui.guide }], L.ui.crumbs)}
  <p class="eyebrow">${esc(b.kicker)}</p><h1>${esc(b.h1)}</h1><p class="lede">${esc(b.lede)}</p>
</div></section>
${modeScene("guide", b.h1)}
<section class="section"><div class="container cards-3">
  ${L.posts.map((post) => `<a class="post-card" href="${post.file}"><img src="${A}assets/img/${post.photo}" alt=""><span>${esc(post.cardTag)}</span><h3>${esc(post.cardTitle)}</h3><p>${esc(post.cardText)}</p></a>`).join("")}
</div></section>`;
}

function legal(L, page, crumb) {
  return `
<section class="page-hero"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: crumb }], L.ui.crumbs)}
  <h1>${esc(page.h1)}</h1>
  ${page.lede ? `<p class="lede">${esc(page.lede)}</p>` : ""}
</div></section>
<article class="prose article"><div class="container-s">${blocks(page.blocks)}</div></article>`;
}

function docs(L) {
  const d = L.docs;
  return `
<section class="page-hero img-docs"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: d.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(d.kicker)}</p><h1>${esc(d.h1)}</h1><p class="lede">${esc(d.lede)}</p>
</div></section>
<article class="prose article"><div class="container-s">
  <p class="disclaimer">${esc(d.note)}</p>
  ${d.groups.map((g) => `<h2>${esc(g.h)}</h2><ul class="check">${g.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`).join("")}
  <div class="related"><a href="teklif.html">${esc(L.ui.quote)}</a><a href="gumruk.html">${esc(L.ui.customs)}</a></div>
</div></article>`;
}

function sample(L) {
  const s = L.sample;
  return `
<section class="page-hero img-port"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: s.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(s.kicker)}</p><h1>${esc(s.h1)}</h1><p class="lede">${esc(s.lede)}</p>
</div></section>
<article class="prose"><div class="container-s">
  <p class="disclaimer">${esc(s.disclaimer)}</p>
  <div class="why-grid" style="margin:18px 0">${s.facts.map((f) => `<article class="why"><h3>${esc(f.h)}</h3><p>${esc(f.p)}</p></article>`).join("")}</div>
  <h2>${esc(s.flow)}</h2>
  <div class="steps">${s.steps.map((step, i) => `<article class="step"><div class="num">0${i + 1}</div><h3>${esc(step.h)}</h3><p>${esc(step.p)}</p></article>`).join("")}</div>
  <h2>${esc(s.linesTitle)}</h2>
  <ul class="check">${s.lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
  <div class="related"><a href="${quoteHref(s.quote)}">${esc(L.ui.quote)}</a><a href="belgeler.html">${esc(L.ui.docs)}</a></div>
</div></article>`;
}

function lanesIndex(L) {
  const A = assetOf(L);
  const page = L.lanesPage;
  return `
<section class="page-hero img-sea"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { label: page.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(page.kicker)}</p><h1>${esc(page.h1)}</h1><p class="lede">${esc(page.lede)}</p>
</div></section>
<section class="section"><div class="container cards-3">
  ${L.lanes.map((lane) => `<a class="post-card" href="${lane.file}"><img src="${A}assets/img/${lane.photo}" alt="${attr(lane.alt)}"><span>${esc(lane.kicker)}</span><h3>${esc(lane.cardTitle)}</h3><p>${esc(lane.cardText)}</p></a>`).join("")}
</div></section>
${cta(L)}`;
}

function lanePage(L, lane) {
  const A = assetOf(L);
  return `
<section class="page-hero ${lane.img}"><div class="container">
  ${crumbs([{ href: "index.html", label: L.ui.home }, { href: "hatlar.html", label: L.ui.lanes }, { label: lane.crumb }], L.ui.crumbs)}
  <p class="eyebrow">${esc(lane.pageKicker || lane.kicker)}</p><h1>${esc(lane.h1)}</h1><p class="lede">${esc(lane.lede)}</p>
</div></section>
${modeScene(LANE_SCENE[lane.file], lane.alt)}
<article class="prose"><div class="container split"><div>
  <h2>${esc(L.ui.serviceAbout)}</h2>
  ${lane.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
  <h2>${esc(L.ui.serviceScope)}</h2>
  <ul class="check">${lane.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  <div class="related">
    <a href="${quoteHref(lane.quote)}">${esc(L.ui.quote)}</a>
    <a href="hatlar.html">${esc(L.ui.lanes)}</a>
    <a href="belgeler.html">${esc(L.ui.docs)}</a>
  </div>
</div><img src="${A}assets/img/${lane.photo}" alt="${attr(lane.alt)}"></div></article>
${cta(L)}`;
}

function thanks(L) {
  return `<section class="section"><div class="container-s success"><h2>${esc(L.thanks.h1)}</h2><p>${esc(L.thanks.p)}</p><p style="margin-top:16px"><a class="btn btn-navy" href="index.html">${esc(L.ui.home)}</a></p></div></section>`;
}
function notFound(L) {
  return `<section class="section"><div class="container-s"><p class="eyebrow">404</p><h1>${esc(L.notFound.h1)}</h1><p class="lede" style="margin:12px 0 20px">${esc(L.notFound.p)}</p><a class="btn btn-orange" href="index.html">${esc(L.ui.home)}</a></div></section>`;
}

function pagesOf(L) {
  const url = (file) => locOf(L, file);
  const pages = [
    { file: "index.html", title: L.home.title, description: L.home.description, active: "home", body: home(L), extra: `<script type="application/ld+json">${orgLd(L)}</script>` },
    { file: "hakkimizda.html", title: L.about.title, description: L.about.description, active: "about", body: about(L) },
    { file: "hizmetler.html", title: L.servicesPage.title, description: L.servicesPage.description, active: "services", body: servicesIndex(L) },
    { file: "sektorler.html", title: L.sectors.title, description: L.sectors.description, active: "sectors", body: sectors(L) },
    { file: "teklif.html", title: L.quote.title, description: L.quote.description, active: "quote", body: quote(L) },
    { file: "takip.html", title: L.track.title, description: L.track.description, active: "track", body: track(L) },
    { file: "iletisim.html", title: L.contact.title, description: L.contact.description, active: "contact", body: contact(L), extra: `<script type="application/ld+json">${orgLd(L)}</script>` },
    { file: "sss.html", title: L.faqPage.title, description: L.faqPage.description, active: "", body: faqPage(L), extra: `<script type="application/ld+json">${faqLd(L)}</script>` },
    { file: "blog.html", title: L.blog.title, description: L.blog.description, active: "blog", body: blogIndex(L) },
    { file: "belgeler.html", title: L.docs.title, description: L.docs.description, active: "", body: docs(L) },
    { file: "ornek-dosya.html", title: L.sample.title, description: L.sample.description, active: "", body: sample(L) },
    { file: "hatlar.html", title: L.lanesPage.title, description: L.lanesPage.description, active: "lanes", body: lanesIndex(L) },
    { file: "kvkk.html", title: L.kvkk.title, description: L.kvkk.description, active: "", body: legal(L, L.kvkk, L.kvkk.crumb) },
    { file: "cerez.html", title: L.cookies.title, description: L.cookies.description, active: "", body: legal(L, L.cookies, L.cookies.crumb) },
    { file: "tesekkurler.html", title: L.thanks.title, description: L.thanks.description, active: "", robots: "noindex,follow", body: thanks(L) },
    { file: "404.html", title: L.notFound.title, description: L.notFound.description, active: "", robots: "noindex,follow", body: notFound(L) }
  ];
  L.services.forEach((item) => pages.push({ file: item.file, title: item.title, description: item.description, active: item.active, kind: "service", photo: item.photo, body: servicePage(L, item) }));
  L.lanes.forEach((item) => pages.push({ file: item.file, title: item.title, description: item.description, active: "lanes", kind: "lane", photo: item.photo, body: lanePage(L, item) }));
  L.posts.forEach((item) => pages.push({ file: item.file, title: item.title, description: item.description, active: "blog", kind: "post", photo: item.photo, body: article(L, item) }));
  return pages.map((page) => {
    const full = { ...page, url: url(page.file), shortTitle: page.title };
    const seo = seoText(L, full);
    full.fullTitle = page.title;
    full.title = seo.title;
    full.description = seo.description;
    return full;
  });
}

const sitemapRows = [];
let count = 0;
for (const lang of languages) {
  const dir = lang.folder ? path.join(lang.folder) : ".";
  if (lang.folder) fs.mkdirSync(dir, { recursive: true });
  for (const page of pagesOf(lang)) {
    fs.writeFileSync(path.join(dir, page.file), layout(lang, page), "utf8");
    count += 1;
    if (!page.robots) {
      sitemapRows.push({ file: page.file, loc: page.url });
    }
  }
}

const files = [...new Set(sitemapRows.map((row) => row.file))];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${files.map((file) => {
  const links = languages.map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang.htmlLang}" href="${locOf(lang, file)}"/>`).join("\n");
  const locs = languages.map((lang) => locOf(lang, file));
  return locs.map((loc) => `  <url><loc>${loc}</loc>\n${links}\n  </url>`).join("\n");
}).join("\n")}
</urlset>
`;
fs.writeFileSync("sitemap.xml", sitemap, "utf8");
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\nDisallow: /tesekkurler.html\nDisallow: /404.html\nDisallow: /en/tesekkurler.html\nDisallow: /en/404.html\nDisallow: /zh/tesekkurler.html\nDisallow: /zh/404.html\n\nSitemap: ${SITE}/sitemap.xml\n`, "utf8");
fs.writeFileSync("site.webmanifest", JSON.stringify({
  name: "TBG Logistics",
  short_name: "TBG",
  start_url: "/",
  display: "browser",
  background_color: "#fbfaf7",
  theme_color: "#0c2340",
  lang: "tr",
  icons: [{ src: "assets/favicon.png", sizes: "512x512", type: "image/png", purpose: "any" }]
}, null, 2), "utf8");
fs.writeFileSync(".htaccess", "AddDefaultCharset UTF-8\nDirectoryIndex index.html\nErrorDocument 404 /404.html\n", "utf8");
console.log("pages", count);
