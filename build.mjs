// Static site generator for delfthpt.com. No dependencies: `node build.mjs` writes the site to ./dist
// Text content lives in src/data.mjs (English) and src/data.nl.mjs (Dutch). Layout and page structure live here.
// Every page is written twice: in English (/people) and in Dutch (/nl/people).
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as EN from './src/data.mjs';
import * as NL from './src/data.nl.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('public', OUT, { recursive: true });
mkdirSync(`${OUT}/nl`, { recursive: true });

/* ---------- languages ---------- */
// `L` is the language of the page that is being written, 'en' or 'nl', and `D` holds its texts.
let L = 'en';
let D = EN;
const warnings = new Set();

// The Dutch texts are laid over a copy of the English data. Lists are matched by the field named here (themes by
// `id`, people by their English `name`, and so on). A list that src/data.nl.mjs gives as a list replaces the English
// one, item by item. Whatever has no Dutch text stays English, and the build names it so that it can be translated.
const MATCH = { themes: 'id', projects: 'id', worlds: 'id', people: 'name', instruments: 'id', extra: 'img', news: 'url', gallery: 'img', views: 'key', funderLogos: 'name' };
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
function overlay(en, nl, where = '', prop = '') {
  if (nl === undefined) return en;
  if (Array.isArray(en) && isObj(nl)) {
    const field = MATCH[prop];
    return en.map((item) => {
      if (!(item[field] in nl)) { warnings.add(`no Dutch text for ${where} "${item[field]}"`); return item; }
      return overlay(item, nl[item[field]], `${where} "${item[field]}"`);
    });
  }
  if (Array.isArray(en) && Array.isArray(nl)) {
    if (en.length !== nl.length) warnings.add(`${where} has ${en.length} items in English and ${nl.length} in Dutch`);
    return isObj(en[0]) ? en.map((item, k) => overlay(item, nl[k], `${where}[${k}]`)) : nl;
  }
  if (isObj(en) && isObj(nl)) {
    const out = { ...en };
    for (const k of Object.keys(nl)) out[k] = overlay(en[k], nl[k], where ? `${where}.${k}` : k, k);
    return out;
  }
  return nl;
}
const { ui, breaks, ...nlTexts } = NL;
const DATA = { en: { ...EN }, nl: overlay({ ...EN }, nlTexts) };

// t('Some words'): the same words in the language of the page, from `ui` in src/data.nl.mjs.
// Names in braces are filled in: t('Show all {n} papers', { n: 12 }).
function t(s, vars) {
  let out = s;
  if (L === 'nl') {
    if (ui[s] != null) out = ui[s];
    else warnings.add(`no Dutch words in ui for "${s}"`);
  }
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : out;
}
// The address of a page of this site in the language of the page: u('/people') is /nl/people on a Dutch page.
const u = (href) => (L === 'nl' && /^\/(?!nl\/|img\/|css\/|js\/|scan\/)/.test(href) ? `/nl${href}` : href);
// The address of one page in a given language. Pages are written as people.html and published as /people.
const pathIn = (lang, file) => `${lang === 'nl' ? '/nl' : ''}${file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`}`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// English words on the Dutch pages are written between asterisks in src/data.nl.mjs (*piston cylinder*-pers) and
// shown in italics. `md` makes page text with the italics, `attr` drops the asterisks where italics are not
// possible (descriptions of photos, labels for screen readers), and `say` translates fixed words into page text.
const plain = (s) => String(s).replace(/\*/g, '');
const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<i lang="en">$1</i>');
const attr = (s) => esc(plain(s));
const say = (s, vars) => md(t(s, vars));
const en = () => (L === 'nl' ? ' lang="en"' : ''); // marks English words on a Dutch page, for screen readers
// A number as it is written in the language of the page: 3.5 in English, 3,5 in Dutch.
const num = (v) => (L === 'nl' ? String(v).replace('.', ',') : String(v));

// Review marks: hidden for visitors, shown when the site is opened with ?review=1
const todo = (label = 'to confirm') => `<span class="todo"${en()}>${esc(label)}</span>`;
const ver = (f) => createHash('sha1').update(readFileSync(`public/${f}`)).digest('hex').slice(0, 8);
const asset = (f) => `/${f}?v=${ver(f)}`;
const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- photos ---------- */
// Width and height of a JPEG or PNG in public/img, so that the page does not jump while photos load.
function imgSize(f) {
  const b = readFileSync(`public/img/${f}`);
  if (b[0] === 0x89 && b[1] === 0x50) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m === 0xff) { i++; continue; }
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error(`cannot read the size of public/img/${f}`);
}
const pic = (f, alt, attrs = '') => { const [w, h] = imgSize(f); return `<img src="/img/${f}" alt="${attr(alt)}" width="${w}" height="${h}" loading="lazy"${attrs}>`; };
// A photo that opens large when clicked (see "photos open large" in public/js/site.js). The large view uses the file
// of the same name in public/img/full when there is one. Without scripts the link simply opens the image.
// The caption keeps its asterisks: public/js/site.js shows the English words in it in italics.
const zoom = (p) => `<a class="zoom" href="/img/${existsSync(`public/img/full/${p.img}`) ? 'full/' : ''}${p.img}" data-cap="${esc(p.cap || '')}">${pic(p.img, p.alt)}</a>`;
const mark = (p) => (p.review ? ` ${todo(p.review)}` : '');
// Small photos under a main photo: one photo with its caption beside it, or a row of thumbnails with short labels.
const shots = (list = []) => (!list.length ? ''
  : list.length === 1 ? `<figure class="mini">${zoom(list[0])}<figcaption>${md(list[0].cap)}${mark(list[0])}</figcaption></figure>`
  : `<div class="shots">${list.map((x) => `<figure>${zoom(x)}<figcaption>${md(x.short || x.cap)}${mark(x)}</figcaption></figure>`).join('')}</div>`);

const logo = `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="#1a2233" stroke="#34415c"/><path d="M17 17 L31 9 A16 16 0 0 1 31 25 Z" fill="#b5653a"/><path d="M17 17 L27.5 11 A12 12 0 0 1 27.5 23 Z" fill="#e0a13a"/><path d="M17 17 L22.2 14 A6 6 0 0 1 22.2 20 Z" fill="#ffe9a8"/><circle cx="17" cy="17" r="16" fill="none" stroke="#ff8a3d" stroke-opacity=".55"/></svg>`;

// Funder logos at the bottom of every page (the list is in src/data.mjs).
// A logo can have words beside it (`lines`) and a second logo after a thin line (`pair`).
const funderImg = (f, alt) => `<img src="/img/${f.img}" alt="${attr(alt)}" width="${f.w}" height="${f.h}" loading="lazy">`;
const funderLogos = () => `<ul class="funders" aria-label="${attr(t('Funders'))}">${D.funderLogos.map((f) => {
  const inner = f.img
    ? funderImg(f, f.lines ? '' : f.name)
      + (f.lines ? `<span class="lines">${f.lines.map(esc).join('<br>')}</span>` : '')
      + (f.pair ? `<i class="rule"></i>${funderImg(f.pair, f.pair.name)}` : '')
    : `<span class="word" aria-hidden="true">${esc(f.text)}</span><span class="sr">${esc(f.name)}</span>`;
  return `<li>${f.url ? `<a href="${f.url}" rel="noopener" title="${attr(f.name)}">${inner}</a>` : `<span title="${attr(f.name)}">${inner}</span>`}</li>`;
}).join('')}</ul>`;

// The language switch at the top right: EN | NL. It leads to the same page in the other language; public/js/site.js
// adds the part of the address after # (such as #press), so that the visitor stays at the same place.
// On the page "not found" it leads to the home page of the other language.
const LANGS = [['en', 'EN', 'English'], ['nl', 'NL', 'Nederlands']];
const langSwitch = (file) => `<nav class="lang" aria-label="${attr(t('Choose language'))}">${LANGS.map(([lang, short, name]) => {
  const href = pathIn(lang, file === '404.html' ? 'index.html' : file);
  return `<a href="${href}" hreflang="${lang}" lang="${lang}"${lang === L ? ' aria-current="true"' : ''}><span class="sr">${name}</span><span aria-hidden="true">${short}</span></a>`;
}).join('')}</nav>`;

function layout({ file, title, desc, body, scripts = [], cls = '' }) {
  const full = file === 'index.html' ? `${D.site.name} | ${D.site.full}` : `${plain(title)} | ${D.site.name}`;
  const here = pathIn(L, file);
  const url = (lang) => `${D.site.url}${pathIn(lang, file)}`;
  const navHtml = D.nav.map(([label, href]) => `<a href="${u(href)}"${u(href) === here ? ' aria-current="page"' : ''}>${say(label)}</a>`).join('');
  // A Dutch address that does not exist (/nl/...) shows the Dutch version of this page.
  const toDutch404 = file === '404.html' && L === 'en' ? `\n<script>if(/^\\/nl(\\/|$)/.test(location.pathname))location.replace('/nl/404')</script>` : '';
  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>${toDutch404}
<meta name="description" content="${attr(desc)}">
${file === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(L)}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="nl" href="${url('nl')}">
<link rel="alternate" hreflang="x-default" href="${url('en')}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(D.site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${url(L)}">
<meta property="og:locale" content="${L === 'nl' ? 'nl_NL' : 'en_GB'}">
<meta property="og:locale:alternate" content="${L === 'nl' ? 'en_GB' : 'nl_NL'}">
<meta property="og:image" content="${D.site.url}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t('A banded planet under a field of stars, with the name of the laboratory'))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0e14">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${asset('css/site.css')}">
<script>(function(){var d=document.documentElement,l=location;d.classList.add('js');
/* an old address such as /people.html is shown as /people */
try{var p=l.pathname.replace(/\\/index\\.html$/,'/').replace(/\\.html$/,'');if(p!==l.pathname)history.replaceState(null,'',p+l.search+l.hash)}catch(e){}
try{var q=l.search;if(/[?&]review=1/.test(q))sessionStorage.setItem('review','1');if(/[?&]review=0/.test(q))sessionStorage.removeItem('review');if(sessionStorage.getItem('review'))d.classList.add('review')}catch(e){if(/[?&]review=1/.test(l.search))d.classList.add('review')}})()</script>
</head>
<body class="${cls}">
<a class="skip" href="#main">${say('Skip to content')}</a>
<div class="review-bar">${say('Review mode: yellow marks show what the lab still needs to confirm or fill in.')} <a href="?review=0">${say('Turn off')}</a></div>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${u('/')}">${logo}<span${en()}>${esc(D.site.name).replace(/ (\S+)$/, '\u00a0$1')}<small>Planetary materials laboratory</small></span></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">${say('Menu')}</button>
    <nav class="nav" id="nav" aria-label="${attr(t('Main'))}">${navHtml}</nav>
    ${langSwitch(file)}
  </div>
</header>
<main id="main">
${body}
</main>
<footer>
  <div class="wrap grid">
    <div>
      <h4${en()}>${esc(D.site.full)}</h4>
      <p>${D.site.contact.address.map(md).join('<br>')}</p>
    </div>
    <div>
      <h4>${say('Site')}</h4>
      <ul>${D.nav.slice(1).map(([l, h]) => `<li><a href="${u(h)}">${say(l)}</a></li>`).join('')}</ul>
    </div>
    <div class="foot-last">
      <div>
        <h4>${say('Contact')}</h4>
        <p>${esc(D.site.contact.name)}<br><a href="${u('/contact')}">${say('Send us a message')}</a></p>
        <p class="small">${say('Maintained by the lab team. No cookies, no tracking.')}</p>
      </div>
      ${funderLogos()}
    </div>
  </div>
</footer>
<script src="${asset('js/site.js')}" defer></script>
${scripts.map((s) => `<script src="${asset(s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

const head = (eyebrow, h1, lead) => `<div class="page-head"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;

const viz = (kind, title, fallback) => `<figure class="viz" data-viz="${kind}">
  <figcaption class="viz-title">${md(title)}</figcaption>
  <canvas role="img" aria-label="${attr(title)}: ${attr(t('interactive illustration'))}"></canvas>
  <div class="bar"></div>
  <p class="cap">${fallback}</p>
</figure>`;

/* ---------- People: one card ---------- */
// A person with a photo or a biography gets a wide card: the photo on the left with the fields of expertise and
// the links under it, the text on the right. The others get a small card until their details arrive.
// "Send a message" is not one of the links: it stands by itself at the bottom of the card, in grey.
const detailed = (p) => Boolean(p.photo || p.bio);
const personCard = (p) => {
  const F = D.site.contact.form;
  const links = (p.links || []).map((l) => `<li><a href="${l[1]}" rel="noopener">${md(l[0])}</a></li>`);
  const msg = p.contact && F.people.includes(p.contact)
    ? `<a class="p-msg" href="${u(`/contact#${slug(p.contact)}`)}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M1.75 3.5h12.5v9H1.75zM2 4l6 4.6L14 4"/></svg>${say('Send a message')}</a>` : '';
  let photo = `<div class="avatar" aria-hidden="true">${esc(p.init)}</div>`;
  if (p.photo) {
    const [w, h] = imgSize(p.photo);
    const cls = `portrait${w / h > 1.25 ? ' wide' : ''}`;
    const img = pic(p.photo, p.alt || t('Portrait of {name}', { name: L === 'nl' ? p.name.replace(/^Dr\. /, 'dr. ') : p.name })); // "dr." within a Dutch sentence
    photo = existsSync(`public/img/full/${p.photo}`)
      ? `<a class="zoom ${cls}" href="/img/full/${p.photo}" data-cap="${esc(p.name)}">${img}</a>`
      : `<div class="${cls}">${img}</div>`;
  }
  const meta = `${p.tags.length ? `<p class="p-label">${say('Expertise')}</p><div class="tags">${p.tags.map((x) => `<span class="tag">${md(x)}</span>`).join('')}</div>` : ''}${links.length ? `<ul class="links">${links.join('')}</ul>` : ''}${msg}`;
  return `<div class="card person${detailed(p) ? '' : ' small'} reveal">
      <div class="p-photo">${photo}</div>
      <div class="p-text">
        <h3>${esc(p.name)}</h3>
        ${p.role ? `<p class="role">${md(p.role)}</p>` : `<p class="role">${todo('role to add')}</p>`}
        <p${p.bio ? '' : ' class="muted"'}>${p.bio ? md(p.bio) : say('Bio coming soon.')}${p.bio ? '' : ` ${todo('bio and photo to add')}`}${p.bio && !p.photo ? ` ${todo('photo to add')}` : ''}${mark(p)}</p>
      </div>
      ${meta ? `<div class="p-meta">${meta}</div>` : ''}
    </div>`;
};

/* ---------- Publications: one list ---------- */
// Publications stay English on the Dutch pages, apart from the status of a paper that is under review.
const journal = (j) => (L === 'nl' ? j.replace('under review', t('under review')) : j);
// So is the number of authors after "et al.", such as "(15 authors, including I. Iakubivskyi)".
const authors = (a) => (L === 'nl' ? a.replace(/\((\d+) authors(?:, including ([^)]+))?\)/, (m, n, name) => `(${name ? t('{n} authors, including {name}', { n, name }) : t('{n} authors', { n })})`) : a);
const pubItem = (p) => `<li><span class="yr">${p.y}</span>${esc(authors(p.a))}. <i${en()}>${esc(p.t)}</i>. ${esc(journal(p.j))}.${p.doi ? ` <a href="https://doi.org/${p.doi}" rel="noopener">doi:${esc(p.doi)}</a>` : ''}</li>`;
// A list of more than five papers sits in a frame that shows about five and scrolls, with a button that opens the whole list.
const pubList = (list, label) => (list.length <= 5 ? `<ul class="pubs">${list.map(pubItem).join('')}</ul>`
  : `<div class="pubframe" tabindex="0" role="region" aria-label="${attr(label)}: ${attr(t('{n} papers, scroll to see all', { n: list.length }))}">
      <ul class="pubs">${list.map(pubItem).join('')}</ul>
    </div>
    <p class="pubmore"><button class="btn" type="button" aria-expanded="false" data-all="${attr(t('Show all {n} papers', { n: list.length }))}" data-few="${attr(t('Show fewer'))}">${say('Show all {n} papers', { n: list.length })}</button></p>`);

/* ---------- the pages ---------- */
function pages() {
  const list = [];
  const name = { name: D.site.name };

  /* ---------- Home ---------- */
  list.push({
    file: 'index.html', title: t('Home'), cls: 'home',
    desc: t('The TU Delft High-Pressure/Temperature Laboratory for Planetary Materials recreates the interiors, surfaces and atmospheres of planets and moons in the laboratory.'),
    scripts: [],
    body: `
<section class="hero">
  <canvas id="hero-canvas" aria-hidden="true"></canvas>
  <div class="wrap">
    <h1 class="hero-name"${en()}>TU Delft High-Pressure/Temperature Laboratory for Planetary Materials</h1>
    <p class="q" id="q" data-questions="${esc(JSON.stringify(D.questions.map(plain)))}">${attr(D.questions[0])}</p>
    <p class="lead">${md(D.site.tagline)}</p>
    <div class="btns"><a class="btn primary" href="${u('/equipment')}">${say('Explore the equipment')}</a><a class="btn" href="${u('/research')}">${say('Our research')}</a></div>
  </div>
</section>

<section>
  <div class="wrap grid g2 intro">
    <div class="prose reveal">
      <p class="eyebrow">${say('Welcome')}</p>
      <h2>${say('Extreme conditions, made in Delft')}</h2>
      <p>${md(D.intro[0])}</p>
      <p>${md(D.goal)}</p>
      <p><a href="${u('/research')}">${say('More about our research')}</a></p>
    </div>
    <div class="grid g2 stats reveal">
      ${D.stats.map((s) => `<div class="card stat"><b data-count="${s.v}" data-dec="${s.dec || 0}">${num(s.v)}</b><em>${esc(s.unit)}</em><span>${md(s.label)}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <p class="eyebrow">${say('Research')}</p>
    <h2>${say('What we work on')}</h2>
    <div class="grid g2">
      ${D.themes.map((th) => `<a class="card reveal" href="${u(`/research#${th.id}`)}"><h3>${md(th.t)}</h3><p class="muted">${md(th.d)}</p></a>`).join('')}
      <a class="card more reveal" href="${u('/research#projects')}"><h3>${say('Funded projects')}</h3><p class="muted">${say('The ERC, NWO, NWA and M2i projects behind this research.')}</p></a>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <p class="eyebrow">${say('Worlds')}</p>
    <h2>${say('From the laboratory to other planets')}</h2>
    <p class="prose muted">${say('One set of instruments, many destinations. The same experiment means something different on each body, because gravity, composition and atmosphere all change the answer.')}</p>
    <div class="worlds">
      ${D.worlds.map((w) => `<div class="world reveal"><i class="orb ${w.id}"></i><h3>${md(w.name)}</h3><p class="muted">${md(w.d)}${mark(w)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <p class="eyebrow">${say('Equipment')}</p>
    <h2>${say('The instruments')}</h2>
    <div class="grid g4">
      ${D.instruments.map((i) => `<a class="card reveal" href="${u(`/equipment#${i.id}`)}">${i.img ? pic(i.img, i.alt) : `<div class="ph">${md(i.short)}${todo('photo to add')}</div>`}<h3>${md(i.short)}</h3><p class="muted">${md(i.card)}</p></a>`).join('')}
    </div>
  </div>
</section>

<section>
  <div class="wrap grid g2">
    <div>
      <p class="eyebrow">${say('News')}</p>
      <h2>${say('Latest')}</h2>
      <ul class="newslist">
        ${D.news.slice(0, 3).map((n) => `<li><span class="date">${esc(n.date)}</span><a href="${n.url}" rel="noopener">${md(n.t)}</a></li>`).join('')}
      </ul>
      <p><a href="${u('/news')}">${say('All news')}</a></p>
    </div>
    <div class="card cta">
      <h3>${say('Work with us')}</h3>
      <p class="muted">${say('For questions about the laboratory, collaborations or student projects, please get in touch.')}</p>
      <a class="btn primary" href="${u('/contact')}">${say('Contact')}</a>
    </div>
  </div>
</section>`,
  });

  /* ---------- Research ---------- */
  list.push({
    file: 'research.html', title: t('Research'),
    desc: t('Research themes and funded projects of the {name}: Venus, planetary differentiation, lava rheology, cloud chemistry and green steelmaking.', name),
    body: `
${head(say('Research'), say('How planets work, tested in the laboratory'), md(D.intro[1]))}
<section>
  <div class="wrap grid g2 intro">
    <div class="prose">
      ${D.intro.slice(3).map((p) => `<p>${md(p)}</p>`).join('')}
    </div>
    <p class="note big">${md(D.goal)}</p>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <p class="eyebrow">${say('Themes')}</p>
    <h2>${say('Research themes')}</h2>
    <div class="grid g2">
      ${D.themes.map((th) => `<div class="card reveal" id="${th.id}"><h3>${md(th.t)}</h3><p>${md(th.long || th.d)}</p>${th.link ? `<p><a href="${u(th.link[1])}">${md(th.link[0])}</a></p>` : ''}</div>`).join('')}
      <a class="card more reveal" href="${u('/equipment')}"><h3>${say('See the experiments')}</h3><p class="muted">${say('How each instrument maps onto the interior, surface or atmosphere of another world.')}</p></a>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <p class="eyebrow">${say('Funding')}</p>
    <h2 id="projects">${say('Projects')}</h2>
    <div class="grid g2">
      ${D.projects.map((p) => `<div class="card reveal" id="${p.id}"><p class="role">${md(p.funder)}${p.year ? ` · ${esc(p.year)}` : ''}</p><h3>${md(p.name)}</h3><p${p.d ? '' : ' class="muted"'}>${p.d ? md(p.d) : say('Project description coming soon.')}${mark(p)}</p>${p.src ? `<p><a href="${p.src}" rel="noopener">${p.srcLabel ? md(p.srcLabel) : say('Read more')}</a></p>` : ''}</div>`).join('')}
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <p class="eyebrow">${say('Worlds')}</p>
    <h2>${say('Bodies we study')}</h2>
    <ul class="orbrow">
      ${D.worlds.map((w) => `<li class="reveal"><i class="orb ${w.id}"></i>${md(w.name)}</li>`).join('')}
    </ul>
    <p><a class="btn" href="${u('/equipment')}">${say('See how the experiments map onto each world')}</a></p>
  </div>
</section>`,
  });

  /* ---------- Equipment ---------- */
  const FAC = D.facilities;
  list.push({
    file: 'equipment.html', title: t('Equipment and experiments'),
    desc: t('The instruments of the {name} and what they simulate: a piston cylinder press, a high-temperature rheometer, the Venus Surface Simulator and a gas-mixing furnace.', name),
    scripts: ['js/viz.js'],
    body: `
${head(say('Equipment and experiments'), say('A solar system of conditions in one laboratory'), say('Each instrument recreates one part of a planet: the pressure of its interior, the flow of its lavas, the heat and weight of its atmosphere, or the chemistry of its gases. Each illustration plays by itself. Use the controls under it to see which world an experiment corresponds to, and press Play to let it run again.'))}
<div class="wrap">
  <nav class="jump" aria-label="${attr(t('On this page'))}">
    ${D.instruments.map((i) => `<a href="#${i.id}">${md(i.short)}</a>`).join('')}<a href="#clouds">${say('Venus clouds')}</a><a href="#facilities">${say('Shared facilities')}</a>
  </nav>
  ${D.instruments.map((i) => `
  <article class="instrument" id="${i.id}" data-gallery>
    <div class="photo reveal">
      ${i.img ? zoom(i) : `<div class="ph tall">${md(i.short)}<small>${say('Photo coming soon')}</small>${todo('photo to add')}</div>`}
      ${shots(i.extra)}
    </div>
    <div class="reveal">
      <h2>${md(i.name)}</h2>
      <div class="specs">${i.specs.map((s) => `<div class="spec"><b>${md(s[0])}</b><span>${md(s[1])}</span></div>`).join('')}</div>
      <p>${md(i.text)}</p>
      ${D.scan.views.some((v) => v.key === i.id) ? `<p class="small"><a href="${u(`/tour#${i.id}`)}">${say('Find it in the 3D model of the laboratory →')}</a></p>` : ''}
    </div>
    <div class="full reveal">
      ${viz(i.id, i.vizTitle, md(i.vizFallback))}
      <p class="small muted">${md(i.vizNote)} ${todo('numbers to check')}</p>
      ${i.explain ? `<div class="note explain"><h3>${md(i.explain.t)}</h3>${i.explain.p.map((p) => `<p>${md(p)}</p>`).join('')}${mark(i.explain)}</div>` : ''}
    </div>
  </article>`).join('')}
  <article class="instrument" id="clouds" data-gallery>
    <div class="full reveal">
      <p class="eyebrow">${say('Beyond rock')}</p>
      <h2>${say('The clouds of Venus and ionic liquids')}</h2>
      <div class="withfig">
        <div class="prose">${D.clouds.text.map((p) => `<p>${md(p)}</p>`).join('')}</div>
        <figure class="sidefig">${zoom(D.clouds.photo)}<figcaption>${md(D.clouds.photo.cap)}${mark(D.clouds.photo)}</figcaption></figure>
      </div>
      ${viz('clouds', t('Inside the clouds of Venus'), md(D.clouds.fallback))}
      <p class="small muted">${md(D.clouds.note)} ${todo('text to confirm')}</p>
      <p class="small"${en()}>${D.clouds.refs.map((r) => `<a href="${r[1]}" rel="noopener">${esc(r[0])}</a>`).join(' · ')}</p>
    </div>
  </article>
  <article class="instrument" id="facilities" data-gallery>
    <div class="photo reveal">
      <figure class="plainfig">${zoom(FAC.photo)}<figcaption>${md(FAC.photo.cap)}</figcaption></figure>
    </div>
    <div class="reveal">
      <p class="eyebrow">${say('Around the instruments')}</p>
      <h2>${md(FAC.title)}</h2>
      <p>${md(FAC.lead)}</p>
      <dl class="fac">${FAC.groups.map((g) => `<dt>${md(g.t)}</dt><dd>${md(g.d)}</dd>`).join('')}</dl>
      <p class="small">${say('More about these facilities:')} ${FAC.links.map((l) => `<a href="${l[1]}" rel="noopener">${md(l[0])}</a>`).join(' · ')}${mark(FAC)}</p>
      <p class="small"><a href="${u('/tour#prep')}">${say('Find the preparation bench in the 3D model of the laboratory →')}</a></p>
    </div>
  </article>
</div>`,
  });

  /* ---------- People ---------- */
  list.push({
    file: 'people.html', title: t('People'),
    desc: t('The team of the {name}, led by Dr. Edgar Steenstra.', name),
    body: `
${head(say('People'), say('The team'), say('We are a young but fast-growing team with members at every career stage: experimentalists, geochemists, materials scientists and planetary scientists at the Faculty of Aerospace Engineering of TU Delft.'))}
<section>
  <div class="wrap">
    <div class="people">
      ${D.people.filter(detailed).map(personCard).join('')}
    </div>
    ${D.people.some((p) => !detailed(p)) ? `<div class="grid team">
      ${D.people.filter((p) => !detailed(p)).map(personCard).join('')}
    </div>` : ''}
  </div>
</section>
<section class="alt">
  <div class="wrap grid g2">
    <div class="prose"><h2>${say('Join the lab')}</h2><p>${say('For questions about student projects, positions or collaborations, please write to us through the contact form.')}</p><p><a class="btn" href="${u('/contact')}">${say('Contact form')}</a></p></div>
  </div>
</section>`,
  });

  /* ---------- Publications ---------- */
  list.push({
    file: 'publications.html', title: t('Publications'),
    desc: t('Publications of the {name} and earlier work by its members.', name),
    body: `
${head(say('Publications'), say('Publications'), say('Papers from the laboratory, followed by selected earlier work of lab members.'))}
<section>
  <div class="wrap">
    <h2>${say('Group publications')}</h2>
    ${pubList(D.groupPubs, t('Group publications'))}
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <h2>${say('Earlier work by Edgar Steenstra')}</h2>
    <p class="muted">${say('Compiled from public university profiles and the publishers’ records. A complete and current list is on')} <a href="https://scholar.google.nl/citations?user=RnRn5XYAAAAJ&amp;hl=nl" rel="noopener">Google Scholar</a>. ${todo('list to confirm')}</p>
    ${pubList(D.piPubs, t('Earlier work by Edgar Steenstra'))}
  </div>
</section>
<section>
  <div class="wrap">
    <h2>${say('Venus clouds and ionic liquids')}</h2>
    <p class="muted">${say('Work by Iaroslav Iakubivskyi and co-authors. His complete list is on')} <a href="${D.scholar.iakubivskyi}" rel="noopener">Google Scholar</a>. ${todo('list to confirm')}</p>
    ${pubList(D.cloudPubs, t('Venus clouds and ionic liquids'))}
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <h2>${say('Space missions, instruments and field analogues')}</h2>
    <p class="muted">${say('Earlier work by Iaroslav Iakubivskyi and co-authors, from the Comet Interceptor mission to electric solar wind sails and nanospacecraft.')} ${todo('list to confirm')}</p>
    ${pubList(D.missionPubs, t('Space missions, instruments and field analogues'))}
  </div>
</section>`,
  });

  /* ---------- News ---------- */
  list.push({
    file: 'news.html', title: t('News'),
    desc: t('News from the {name}.', name),
    body: `
${head(say('News'), say('News'), say('Announcements and coverage of the laboratory.'))}
<section>
  <div class="wrap grid two">
    ${D.news.map((n) => `<a class="card reveal" href="${n.url}" rel="noopener"><p class="role">${esc(n.date)} · ${esc(n.src)}</p><h3>${md(n.t)}</h3><p class="muted">${md(n.d)}</p></a>`).join('')}
  </div>
</section>`,
  });

  /* ---------- Virtual tour ---------- */
  // The 3D scan. Without scripts, or in a browser that cannot draw it, visitors see the picture of the scan and the
  // texts of all views below it. public/js/tour.js puts the model over the picture and shows one text at a time.
  // The labels in the model keep their asterisks: public/js/tour.js shows the English words in them in italics.
  const SC = D.scan;
  const scanData = {
    step: SC.step, origin: SC.origin, box: SC.box,
    mesh: { url: asset(`scan/${SC.mesh.file}`), bytes: SC.mesh.bytes },
    textures: SC.textures.map((x) => ({ url: asset(`scan/${x.file}`), size: x.size, bytes: x.bytes })),
    views: SC.views.map((v) => ({ key: v.key, label: v.label || v.name, at: v.at, look: v.look, cut: v.cut || 0, spot: v.spot || null, rest: v.rest, turn: v.turn })),
  };
  const spotNo = (v) => SC.views.filter((x) => x.spot).indexOf(v) + 1;
  const [posterW, posterH] = imgSize(SC.poster);
  const scanInfo = (v) => `<div class="scan-info" data-key="${v.key}">
      ${v.img ? zoom({ img: v.img, alt: v.alt, cap: v.name }) : ''}
      <div>
        ${v.spot ? `<h3><b>${spotNo(v)}</b>${md(v.name)}</h3>` : ''}
        <p>${md(v.text)}${v.review ? ` ${todo(v.review)}` : ''}</p>
        ${v.href ? `<p><a href="${u(v.href)}">${md(v.more)} →</a></p>` : `<p class="hint"><span class="for-mouse">${md(SC.hint.mouse)}</span><span class="for-touch">${md(SC.hint.touch)}</span></p>`}
      </div>
    </div>`;
  list.push({
    file: 'tour.html', title: t('Virtual tour'),
    desc: t('A 3D scan of the {name}: turn the model of the laboratory and find its instruments.', name),
    scripts: ['js/tour.js'],
    body: `
${head(say('Virtual tour'), say('Step inside the laboratory'), say('Turn a 3D scan of the laboratory, zoom in, and find the instruments. Press Play for a short tour.'))}
<section>
  <div class="wrap">
    <figure class="scan" id="tour-embed" data-scan="${esc(JSON.stringify(scanData))}" data-gallery>
      <div class="scan-title">${md(SC.title)}</div>
      <div class="scan-stage"><img class="scan-poster" src="/img/${SC.poster}" alt="${attr(SC.alt)}" width="${posterW}" height="${posterH}"></div>
      <div class="bar"><div class="seg" role="group" aria-label="${attr(t('Views of the laboratory'))}">${SC.views.map((v) => `<button type="button" data-key="${v.key}">${v.spot ? `<b>${spotNo(v)}</b>` : ''}${md(v.name)}</button>`).join('')}</div></div>
      <figcaption class="scan-text">
    ${SC.views.map(scanInfo).join('\n    ')}
      </figcaption>
    </figure>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <h2>${say('In the lab')}</h2>
    <div class="gallery" data-gallery>
      ${D.gallery.map((g) => `<figure class="reveal">${zoom(g)}<figcaption>${md(g.cap)}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>`,
  });

  /* ---------- Contact ---------- */
  // The form sends the English topic (the mail service in worker/mail.js knows only those); a Dutch page shows the
  // Dutch words for it. The names under "To" are sent as they are.
  const F = D.site.contact.form;
  const names = F.people.length > 1 ? `${F.people.slice(0, -1).join(', ')} ${t('and')} ${F.people[F.people.length - 1]}` : F.people.join('');
  const topicLabels = F.topicLabels || F.topics;
  list.push({
    file: 'contact.html', title: t('Contact'),
    desc: t('Contact form and address of the {name} at the Faculty of Aerospace Engineering, TU Delft.', name),
    scripts: ['js/contact.js'],
    body: `
${head(say('Contact'), say('Get in touch'), say('Questions about the laboratory, collaborations or student projects are welcome.'))}
<section>
  <div class="wrap grid contact">
    <div class="card">
      <h3>${say('Send us a message')}</h3>
      <form class="form" id="contact-form" action="${F.endpoint}" method="post" novalidate data-email="${F.email}">
        <p class="muted">${say('Your message goes by email to the lab team: {names}. You can also send it to one of them only. Whoever receives it will answer by email.', { names })}</p>
        <div class="field"><label for="cf-to">${say('To')}</label><select id="cf-to" name="to"><option value="">${say('The whole lab team')}</option>${F.people.map((p) => `<option value="${esc(p)}" data-slug="${slug(p)}">${esc(p)}</option>`).join('')}</select></div>
        <div class="field"><label for="cf-name">${say('Your name')}</label><input id="cf-name" name="name" type="text" autocomplete="name" maxlength="100" required></div>
        <div class="field"><label for="cf-email">${say('Your email address')}</label><input id="cf-email" name="email" type="email" autocomplete="email" maxlength="200" required></div>
        <div class="field"><label for="cf-topic">${say('Topic')}</label><select id="cf-topic" name="topic">${F.topics.map((x, k) => `<option value="${esc(x)}">${md(topicLabels[k] || x)}</option>`).join('')}</select></div>
        <div class="field"><label for="cf-message">${say('Message')}</label><textarea id="cf-message" name="message" rows="7" maxlength="5000" required></textarea></div>
        <div class="hp" aria-hidden="true"><label for="cf-extra">${say('Leave this field empty')}</label><input id="cf-extra" name="leave-this-empty" type="text" tabindex="-1" autocomplete="off"></div>
        <button class="btn primary" type="submit">${say('Send message')}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p class="small muted">${say('Your message is sent by email and is not stored on this website. A message for one person goes to that person only. If that mailbox cannot be reached, it goes to the rest of the team instead.')}</p>
      </form>
      <div class="form-done" id="contact-done" tabindex="-1" hidden><h3>${say('Message sent')}</h3><p>${say('Thank you. Your message is on its way to the lab team, and one of us will answer by email.')}</p></div>
      <p class="nojs">${say('The form needs JavaScript. You can also write to')} <a href="mailto:${F.email}">${F.email}</a>.</p>
    </div>
    <div class="stack">
      <div class="card">
        <h3>${esc(D.site.contact.name)}</h3>
        <p class="role">${md(D.site.contact.role)}</p>
        <p>${D.site.contact.address.map(md).join('<br>')}</p>
        <p><a href="https://www.openstreetmap.org/search?query=Kluyverweg%201%2C%20Delft" rel="noopener">${say('Show on a map')}</a></p>
      </div>
      <div class="card" id="acknowledgements">
        <h3>${say('Acknowledgements')}</h3>
        <p>${say('The experimental facilities and research have been supported by:')}</p>
        <ul class="plain">${D.funders.map((f) => `<li>${md(f)}</li>`).join('')}</ul>
        <p class="small muted">${md(D.euStatement)}</p>
        <p>${todo('funder list and acknowledgement wording to confirm')}</p>
      </div>
    </div>
  </div>
</section>`,
  });

  /* ---------- 404 ---------- */
  list.push({
    file: '404.html', title: t('Page not found'),
    desc: t('Page not found.'),
    body: `${head('404', say('This page is not here'), say('The page you are looking for does not exist.'))}<section><div class="wrap"><a class="btn primary" href="${u('/')}">${say('Back to the home page')}</a></div></section>`,
  });
  return list;
}

// Soft hyphens at the break points listed in `breaks` (src/data.nl.mjs), in the visible text of a Dutch page only:
// not in its head, its scripts or the values of attributes, where the words must stay whole.
const SHY = (breaks || []).flatMap((w) => {
  const whole = w.replace(/\|/g, ''), soft = w.replace(/\|/g, '\u00ad');
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  return [[whole, soft], [cap(whole), cap(soft)]];
});
function shy(html) {
  const at = html.indexOf('<body');
  return html.slice(0, at) + html.slice(at).replace(/(<script[\s\S]*?<\/script>|<[^>]*>)|([^<]+)/g, (m, tag, text) => {
    if (tag) return tag;
    for (const [whole, soft] of SHY) if (text.includes(whole)) text = text.split(whole).join(soft);
    return text;
  });
}

/* ---------- write the site ---------- */
const urls = [];
let count = 0;
for (const lang of ['en', 'nl']) {
  L = lang;
  D = DATA[lang];
  for (const p of pages()) {
    const html = layout(p);
    writeFileSync(`${OUT}${lang === 'nl' ? '/nl' : ''}/${p.file}`, lang === 'nl' ? shy(html) : html);
    if (p.file !== '404.html') urls.push(`${D.site.url}${pathIn(lang, p.file)}`);
    count++;
  }
}
L = 'en';
D = DATA.en;

writeFileSync(`${OUT}/CNAME`, 'delfthpt.com\n');
writeFileSync(`${OUT}/.nojekyll`, '');
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${D.site.url}/sitemap.xml\n`);
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((x) => `  <url><loc>${x}</loc></url>`).join('\n')}\n</urlset>\n`);
for (const w of warnings) console.warn(`Dutch: ${w}`);
console.log(`Built ${count} pages into ${OUT}/ (English, and Dutch under /nl/)`);
