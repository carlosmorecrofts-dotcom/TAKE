// Builds TAKE Canggu into site/: the café page (/) and the scooter page (/ride)
// from one source page, each with its own title, canonical, preview and
// structured data; the staff app; the catalogue for the browser
// (site/assets/js/data.js) and for the API (functions/api/_menu.js).
// Run: node build.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');

// What the owner still has to give us lives here. Empty = [ADD: ...] on the site.
const CONFIG = {
  name: 'TAKE Canggu',
  site: 'https://take-canggu.pages.dev',
  waEat: '6282240160894',          // delivery number on the eatery banner
  waRide: '6282240160894',         // rental WhatsApp, set by TAKE 2026-11-04
  ridePhones: ['0822 4016 0894'],
  street: 'Perum Prapta Canggu Asri Blok D No.1, Jl. Krisnantara 1, off Jl. Pantai Berawa',
  locality: 'Tibubeneng, Canggu', region: 'Bali', country: 'ID',
  address: 'Perum Prapta Canggu Asri Blok D No.1, Jl. Krisnantara 1, off Jl. Pantai Berawa, Tibubeneng, Canggu, Bali',
  hours: 'Open every day, 7am to 8pm',
  instagram: '',
  email: '',
  payLive: false,                 // true once the Xendit keys are set on the Pages project
};
// The two Google Maps places (ids from the place link, 2026-11-03).
const PLACES = {
  eat: { name: 'Take Coffee Canggu', lat: -8.6481201, lng: 115.1481354, cid: '11705024513808798293' },
  ride: { name: 'TAKE SCOOTER RENTAL', lat: -8.6481268, lng: 115.1481513, cid: '2267207769960955668' },
};
const mapsUrl = (p) => `https://maps.google.com/?cid=${p.cid}`;

// One source page, two pages out. Everything that differs lives here.
const VARIANTS = {
  eat: {
    file: 'index.html', path: '/',
    title: 'TAKE Coffee Canggu | Cafe & Restaurant in Berawa, Bali',
    description: 'TAKE Coffee & Eatery on Jl. Pantai Berawa, Canggu: coffee, nasi goreng and mi goreng from Rp 20K, pizza, pasta, breakfasts, coffee and fresh juice. Eat in, pick up or order delivery. Open every day, 7am to 8pm.',
    image: '/assets/img/og-eat.jpg', hero: '/assets/img/shop-front.jpg',
  },
  ride: {
    file: 'ride.html', path: '/ride',
    title: 'Scooter Rental Canggu from Rp 85K a day | TAKE Scooter Rental Berawa',
    description: 'Rent a Scoopy, Beat, Vario, NMAX, PCX, ADV or XMAX in Berawa, Canggu, from Rp 85K a day. Drivers for the airport, Ubud, Uluwatu and Mount Batur sunrise treks. Book online, confirm on WhatsApp.',
    image: '/assets/img/og-ride.jpg', hero: '/assets/img/shop-side.jpg',
  },
  member: {
    file: 'member.html', path: '/member', look: 'eat', place: 'eat',
    title: 'Member area | TAKE Canggu',
    description: 'Your TAKE member area: member card, points, food orders, scooter bookings and rider details.',
    image: '/assets/img/og-eat.jpg', hero: '/assets/img/shop-front.jpg',
  },
  terms: {
    file: 'terms.html', path: '/terms', look: 'ride', place: 'ride',
    title: 'Scooter rental terms | TAKE Scooter Rental Canggu',
    description: 'Rental terms for TAKE Scooter Rental in Berawa, Canggu: who can rent, licence and documents, payment in advance, pick-up and return, damage, accidents and cancellations.',
    image: '/assets/img/og-ride.jpg', hero: '/assets/img/shop-side.jpg',
  },
};

const add = (what) => `<span class="add">[ADD: ${what}]</span>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const cat = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'catalogue.json'), 'utf8'));
// every dish keeps a fixed number (data/catalogue.json 'no'): new dishes get the next one
let maxNo = Math.max(0, ...cat.menu.map((i) => i.no || 0)); cat.menu.forEach((i) => { if (!i.no) i.no = ++maxNo; });
// dishes without a TAKE photo get a credited example photo (data/menu-photos.json)
const menuPhotos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'menu-photos.json'), 'utf8')).photos;
cat.menu.forEach((i) => { const p = menuPhotos[i.id]; if (!i.img && p) { i.img = p.file; i.ex = { author: p.author, licence: p.licence, source: p.source }; } });
const k = (n) => (n == null ? null : (n / 1000) + 'K');
const priced = cat.bikes.filter((b) => b.day);
const minDay = Math.min(...priced.map((b) => b.day));
const minFood = Math.min(...cat.menu.filter((i) => i.price).map((i) => i.price));
const maxFood = Math.max(...cat.menu.filter((i) => i.price).map((i) => i.price));
const cc = cat.bikes.map((b) => b.cc);

// Reviews: real Google reviews only, word for word, never invented. They live in
// data/reviews.json; the wall, the averages and "show more" follow from it.
const REVIEWS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'reviews.json'), 'utf8')).reviews || [];
const SHOW = 9;
const reviewsHtml = REVIEWS.length
  ? REVIEWS.map((r, i) => `<figure class="card review${i >= SHOW ? ' more' : ''}"><div class="review-top"><div class="stars" aria-label="${r.stars} out of 5">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div><span class="chip">${r.place === 'ride' ? 'Scooters' : 'Café'}</span></div><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.name)}<small>${esc(r.when)} on Google</small></figcaption></figure>`).join('')
  : `<div class="card review">${add('paste the real Google reviews into data/reviews.json, word for word. The wall, the average rating and "show more" appear by themselves.')}</div>`;
const avg = (list) => (list.reduce((s, r) => s + r.stars, 0) / list.length).toFixed(1);
const sumFor = (place, label) => { const l = REVIEWS.filter((r) => r.place === place); return l.length ? `<div><b>${avg(l)}</b><span>${label} · ${l.length} review${l.length > 1 ? 's' : ''} shown</span></div>` : ''; };
const reviewSummary = REVIEWS.length ? `<div class="review-sum">${sumFor('eat', 'Café')}${sumFor('ride', 'Scooters')}</div>` : '';
const reviewMore = REVIEWS.length > SHOW ? `<button class="btn btn-ghost review-more" type="button" onclick="document.getElementById('reviewWall').classList.add('all');this.remove()">Show all ${REVIEWS.length} reviews</button>` : '';

// FAQ: only facts we have. Shown on the page and given to Google as FAQPage.
const FAQ = [
  ['Where is TAKE in Canggu?', `In Perum Prapta Canggu Asri, Blok D No.1, on Jl. Krisnantara 1, a quiet lane off Jalan Pantai Berawa in Tibubeneng. TAKE Coffee and TAKE Scooter Rental share the white house with the two signs.`],
  ['What are the opening hours?', 'Every day from 7am to 8pm, for the kitchen and the rental desk.'],
  ['Do you deliver food?', `Yes. Order on this page and choose delivery, or WhatsApp the kitchen on 0822 4016 0894.`],
  ['How much is a scooter a day?', `From Rp ${k(minDay)} a day: ${priced.map((b) => `${b.name} ${k(b.day)}`).join(', ')}.`],
  ['How do I book a scooter?', 'Choose a model and your dates on the scooter page and send the request. We confirm the bike and the price on WhatsApp, then you pick it up at the shop.'],
  ['How do I pay?', CONFIG.payLive ? 'Scooter rentals are paid in advance online when you book. Food can be paid online when you order, or at the counter. Online payment is by QRIS, e-wallets, bank transfer or card through Xendit.' : 'Online payment is coming soon. For now we confirm your scooter booking on WhatsApp and you pay at the shop; food is paid at the counter.'],
  ['How do TAKE Points work?', `Sign in as a member with your email. You get 1 point for every Rp ${k(cat.loyalty.perIDR)} you pay on food and scooter rentals. Our first ${cat.loyalty.founderMembers} members get Rp ${k(cat.loyalty.founderValue)} off for every ${cat.loyalty.redeemPoints} points; after that, ${cat.loyalty.redeemPoints} points take Rp ${k(cat.loyalty.redeemValue)} off. Every ${cat.loyalty.freeDayEvery} scooter rentals earn you a free day.`],
  ['Do you have drivers and tours?', `Yes: ${cat.trips.map((t) => t.name).join(', ')}. Send a request with the date and pick-up place.`],
];
const faqHtml = FAQ.map(([q, a]) => `<details class="card faq"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('');

// Menu and scooters written into the HTML, so search engines see them without
// running JavaScript. main.js redraws the same cards with the + buttons.
// separators between the menu groups (data/catalogue.json menuGroups)
const groupOf = (c) => (cat.menuGroups || []).find((g) => g.cats.includes(c));
const sepHtml = (g) => `<div class="menu-sep"><h3>${esc(g.name)}</h3>${g.cats.length > 1 || g.cats[0] !== g.name ? `<div class="cats">${g.cats.map((x) => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div>`;
let lastGroup = null;
const menuStatic = cat.menu.map((i) => { const g = groupOf(i.cat); const sep = g && g !== lastGroup ? sepHtml(g) : ''; lastGroup = g; return sep + `<div class="card dish${i.img ? ' has-img' : ''}"><span class="dish-no">${i.no}</span>${i.img ? `<div class="dish-pic"><img class="dish-img" src="/assets/img/${i.img}" alt="${esc(i.name)}${i.ex ? ' (example photo)' : ' at TAKE'}" width="360" height="360" loading="lazy">${i.ex ? (i.ex.source ? `<a class="ex-tag" href="${i.ex.source}" target="_blank" rel="noopener" title="Photo: ${esc(i.ex.author)}, ${esc(i.ex.licence)}">Example photo</a>` : `<span class="ex-tag" title="${esc(i.ex.author)}">Example photo</span>`) : ''}</div>` : ''}<div class="dish-body"><span class="label">${esc(i.cat)}</span><h3>${esc(i.name)}</h3>${i.desc ? `<p class="dish-desc">${esc(i.desc)}</p>` : ''}<span class="price">${i.price ? k(i.price) : 'Price at the counter'}</span></div></div>`; }).join('');
const bikeImg = (id) => { const p = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'bike-photos.json'), 'utf8')).photos[id]; return p ? `<img class="bike-img${p.take ? ' take' : ''}" src="/assets/img/${p.file}" alt="" loading="lazy">` : ''; };
const fleetStatic = cat.bikes.map((b) => `<div class="card bike">${bikeImg(b.id)}<span class="label">${b.cc}cc · ${b.kind}</span><h3>${esc(b.name)}</h3><div class="rates"><div><b>${b.day ? k(b.day) : '?'}</b>day</div><div><b>${b.week ? k(b.week) : '?'}</b>week</div><div><b>${b.month ? k(b.month) : '?'}</b>month</div></div></div>`).join('');

const TOKENS = {
  '{{WA_EAT}}': CONFIG.waEat,
  '{{WA_RIDE}}': CONFIG.waRide,
  '{{ADDRESS}}': CONFIG.address,
  '{{HOURS}}': CONFIG.hours,
  '{{MAPS}}': mapsUrl(PLACES.eat),
  '{{MAPS_RIDE}}': mapsUrl(PLACES.ride),
  '{{RIDE_PHONES}}': CONFIG.ridePhones.map((p) => `<a href="https://wa.me/62${p.replace(/\D/g, '').slice(1)}" target="_blank" rel="noopener">${p}</a>`).join(' · '),
  '{{MAP_EMBED}}': `https://www.openstreetmap.org/export/embed.html?bbox=${PLACES.eat.lng - 0.006},${PLACES.eat.lat - 0.004},${PLACES.eat.lng + 0.006},${PLACES.eat.lat + 0.004}&layer=mapnik&marker=${PLACES.eat.lat},${PLACES.eat.lng}`,
  '{{REVIEWS}}': reviewsHtml,
  '{{REVIEW_SUMMARY}}': reviewSummary,
  '{{REVIEW_MORE}}': reviewMore,
  '{{FAQ}}': faqHtml,
  '{{MENU_STATIC}}': menuStatic,
  '{{FLEET_STATIC}}': fleetStatic,
  '{{BIKE_COUNT}}': String(cat.bikes.length),
  '{{BIKE_CC}}': `${Math.min(...cc)}cc to ${Math.max(...cc)}cc`,
  '{{TRIPS}}': cat.trips.map((t) => `<li>${t.name}<em>${t.price ? 'from ' + k(t.price) : add('price')}</em></li>`).join(''),
  '{{TRIP_OPTIONS}}': cat.trips.map((t) => `<option value="${t.name}">${t.name}</option>`).join(''),
  '{{ADD_DELIVERY}}': add('delivery area and fee'),
  '{{ADD_DEPOSIT}}': add('deposit and documents needed (passport? licence?)'),
  '{{ADD_PAY}}': 'Pay by cash, QRIS or bank transfer.',
  '{{ADD_STORY}}': add('owner name and a line about how TAKE started'),
  // rental terms: decisions only the owner can make
  '{{TERMS_VERSION}}': cat.rental.termsVersion,
  '{{ADD_PAY_LIVE}}': CONFIG.payLive ? '' : add('online payment switches on when the TAKE Xendit account is approved'),
  '{{ADD_AGE}}': add('minimum age, if not 18'),
  '{{ADD_DOC_HOLD}}': add('do you keep the passport, a copy, or nothing during the rental?'),
  '{{ADD_FUEL}}': add('what you charge if it comes back with less'),
  '{{ADD_INSURANCE}}': add('is there any insurance, and what the renter pays if there is an accident'),
  '{{ADD_DAMAGE}}': add('how damage is assessed and charged'),
  '{{ADD_LATE}}': add('charge per extra day or per hour'),
  '{{ADD_CANCEL}}': add('refund rules: e.g. full refund up to 24 hours before pick-up, none after'),
  '{{ADD_AREA}}': add('areas not allowed, e.g. Nusa islands by ferry, other islands, off-road'),
  '{{ADD_RETENTION}}': add('how long document photos are kept after the last rental'),
  '{{POINTS_RULE}}': `1 point for every Rp ${k(cat.loyalty.perIDR)} you pay on food and scooters. First ${cat.loyalty.founderMembers} members: ${cat.loyalty.redeemPoints} points = Rp ${k(cat.loyalty.founderValue)} off. Every ${cat.loyalty.freeDayEvery} rentals = 1 free day.` + (cat.loyalty.confirmed ? '' : ' ' + add('owner to confirm these rates')),
};
const fill = (s) => Object.entries(TOKENS).reduce((t, [a, b]) => t.split(a).join(b), s);

// structured data: the two businesses Google already lists, linked to their places
function structured(v) {
  const address = { '@type': 'PostalAddress', streetAddress: CONFIG.street, addressLocality: CONFIG.locality, addressRegion: CONFIG.region, addressCountry: CONFIG.country };
  const hours = { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '07:00', closes: '20:00' };
  const idr = (n) => ({ '@type': 'Offer', price: n, priceCurrency: 'IDR' });
  const cafe = {
    '@type': 'CafeOrCoffeeShop', '@id': CONFIG.site + '/#cafe', name: 'TAKE Coffee & Eatery', alternateName: PLACES.eat.name,
    url: CONFIG.site + '/', image: [CONFIG.site + '/assets/img/shop-front.jpg', CONFIG.site + '/assets/img/og-eat.jpg'],
    telephone: '+' + CONFIG.waEat, address, geo: { '@type': 'GeoCoordinates', latitude: PLACES.eat.lat, longitude: PLACES.eat.lng },
    hasMap: mapsUrl(PLACES.eat), openingHoursSpecification: hours, servesCuisine: ['Indonesian', 'Western', 'Coffee'],
    priceRange: `Rp ${k(minFood)} to Rp ${k(maxFood)}`, currenciesAccepted: 'IDR',
    hasMenu: {
      '@type': 'Menu', name: 'TAKE Coffee & Eatery menu',
      hasMenuSection: [...new Set(cat.menu.map((i) => i.cat))].map((c) => ({
        '@type': 'MenuSection', name: c,
        hasMenuItem: cat.menu.filter((i) => i.cat === c).map((i) => Object.assign({ '@type': 'MenuItem', name: i.name }, i.price ? { offers: idr(i.price) } : {})),
      })),
    },
  };
  const rental = {
    '@type': 'AutoRental', '@id': CONFIG.site + '/ride#rental', name: 'TAKE Scooter Rental', alternateName: PLACES.ride.name,
    url: CONFIG.site + '/ride', image: [CONFIG.site + '/assets/img/shop-side.jpg', CONFIG.site + '/assets/img/og-ride.jpg'],
    telephone: CONFIG.ridePhones.map((p) => '+62' + p.replace(/\D/g, '').slice(1)), address,
    geo: { '@type': 'GeoCoordinates', latitude: PLACES.ride.lat, longitude: PLACES.ride.lng },
    hasMap: mapsUrl(PLACES.ride), openingHoursSpecification: hours, priceRange: `Rp ${k(minDay)} a day and up`, currenciesAccepted: 'IDR',
    makesOffer: priced.map((b) => ({ '@type': 'Offer', name: b.name + ' scooter rental', priceCurrency: 'IDR',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: b.day, priceCurrency: 'IDR', unitCode: 'DAY', unitText: 'per day' },
      itemOffered: { '@type': 'Product', name: b.name, description: `${b.cc}cc ${b.kind.toLowerCase()} scooter` } })),
  };
  const page = { '@type': 'WebPage', '@id': CONFIG.site + VARIANTS[v].path, url: CONFIG.site + VARIANTS[v].path, name: VARIANTS[v].title,
    description: VARIANTS[v].description, about: { '@id': ((VARIANTS[v].place || v) === 'eat' ? cafe : rental)['@id'] }, inLanguage: 'en' };
  const faq = { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return { '@context': 'https://schema.org', '@graph': v === 'member' ? [page] : v === 'terms' ? [page, rental] : v === 'eat' ? [page, cafe, rental, faq] : [page, rental, cafe, faq] };
}

const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.9 3 3 6.6 3 11.1c0 2.5 1.2 4.7 3.2 6.2L5.5 21l3.9-2.1c.8.2 1.7.3 2.6.3 5.1 0 9-3.6 9-8.1S17.1 3 12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

function staffLayout(meta, body) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title><meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0c0a0a"><link rel="manifest" href="/staff.webmanifest"><link rel="icon" type="image/png" sizes="32x32" href="/assets/img/take-t-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/take-t-192.png">
<link rel="apple-touch-icon" href="/assets/img/take-t-180.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="TAKE staff">
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<link rel="stylesheet" href="/assets/css/style.css"><link rel="stylesheet" href="/assets/css/app.css">
</head><body class="page-${meta.slug}">
${fill(body)}
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script src="/assets/js/data.js"></script><script src="/assets/js/staff-voice-text.js"></script><script src="/assets/js/staff.js"></script>
<script src="/i18n.js" defer></script><script src="/assets/js/currency.js"></script>
</body></html>
`;
}

// The other variant's headline is kept for the instant switch, but as plain
// text: each page has exactly one <h1>, its own.
function oneH1(html, v) {
  const other = v === 'eat' ? 'only-ride' : 'only-eat';
  return html.replace(new RegExp(`(<section class="hero ${other}">[\\s\\S]*?)<h1>([\\s\\S]*?)</h1>`), '$1<p class="h1">$2</p>');
}

function layout(v, body) {
  const V = VARIANTS[v], url = CONFIG.site + V.path, P = PLACES[V.place || v], look = V.look || v;
  const pre = v === 'terms' ? '/ride' : ''; // section links from the terms page go to the scooter page
  return `<!doctype html>
<html lang="en" data-v="${look}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${V.title}</title>
<meta name="description" content="${esc(V.description)}">
${v === 'terms' ? '<meta name="dj-i18n" content="legal">' : ''}${v === 'member' ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${CONFIG.name}">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(V.title)}">
<meta property="og:description" content="${esc(V.description)}">
<meta property="og:image" content="${CONFIG.site}${V.image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="ID-BA"><meta name="geo.placename" content="Canggu, Bali"><meta name="geo.position" content="${P.lat};${P.lng}"><meta name="ICBM" content="${P.lat}, ${P.lng}">
<meta name="theme-color" content="#0c0a0a">
<link rel="icon" type="image/png" href="/assets/img/take-t-32.png"><link rel="apple-touch-icon" href="/assets/img/take-t-180.png">
<link rel="preload" as="image" href="${V.hero}" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Great+Vibes&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="stylesheet" href="/assets/css/fx.css">
<link rel="stylesheet" href="/assets/css/app.css">
<link rel="stylesheet" href="/assets/css/members.css">
<link rel="stylesheet" href="/assets/css/light.css">
<script>try{var q=new URLSearchParams(location.search).get('theme');if(q)localStorage.setItem('take_theme',q);if(localStorage.getItem('take_theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(structured(v)).replace(/</g, '\\u003c')}</script>
</head>
<body class="page-${v}">
<header class="nav">
  <a class="logo logo-neon" href="/" aria-label="TAKE Canggu, home"><img src="/assets/img/logo-word.png" alt="TAKE" width="150" height="50"><span><b>Canggu</b></span></a>
  <nav class="vswitch" aria-label="Coffee or scooters">
    <a data-to="eat" data-title="${esc(VARIANTS.eat.title)}" href="/"${v === 'eat' ? ' aria-current="page"' : ''}>Coffee &amp; Eatery</a>
    <a data-to="ride" data-title="${esc(VARIANTS.ride.title)}" href="/ride"${v === 'ride' ? ' aria-current="page"' : ''}>Scooters &amp; Transport</a>
  </nav>
  <nav id="menu" aria-label="On this page">
    <a class="only-eat" href="#menu-list">Menu</a><a class="only-eat" href="#order">Order</a>
    <a class="only-ride" href="${pre}#fleet">Scooters</a><a class="only-ride" href="${pre}#book">Book</a><a class="only-ride" href="${pre}#transport">Transport</a>
    <a href="${pre}#points">Points</a><a href="${pre}#faq">Questions</a><a href="${pre}#find">Find us</a><a href="/terms" class="only-ride">Terms</a>
  </nav>
  <span class="lang-slot" data-lang-slot></span>
  <button class="theme-btn" id="themeBtn" type="button" aria-label="Light or dark theme" aria-pressed="false"><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
  <a class="member-btn" id="memberBtn" href="/member"${v === 'member' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Member</span></a>
  <button class="burger" aria-label="Open menu" aria-controls="menu" aria-expanded="false"><span></span><span></span><span></span></button>
</header>
<main>
${v === 'terms' || v === 'member' ? fill(body) : oneH1(fill(body), v)}
</main>
<footer class="foot">
  <div class="wrap foot-grid">
    <div>
      <a class="logo foot-sign" href="/"><img src="/assets/img/logo-take.jpg" alt="TAKE Canggu, coffee and scooters" width="900" height="900"></a>
      <p class="mute">Coffee, food, scooters and drivers from one small house in Berawa, Canggu. ${CONFIG.hours}.</p>
      <p class="mute" style="font-size:14px">${CONFIG.address}</p>
    </div>
    <div><h4>Eat</h4><a href="/#menu-list">Menu</a><a href="/#order">Order food</a><a href="https://wa.me/${CONFIG.waEat}" target="_blank" rel="noopener">Delivery WhatsApp</a><a href="${mapsUrl(PLACES.eat)}" target="_blank" rel="noopener">Take Coffee on Google Maps</a></div>
    <div><h4>Ride</h4><a href="/ride#fleet">Scooter rental Canggu</a><a href="/ride#transport">Drivers &amp; tours</a><a href="https://wa.me/${CONFIG.waRide}" target="_blank" rel="noopener">Rental WhatsApp</a><a href="${mapsUrl(PLACES.ride)}" target="_blank" rel="noopener">TAKE Scooter Rental on Google Maps</a><a href="/terms">Rental terms</a></div>
  </div>
  <div class="wrap foot-base">
    <span>&copy; ${new Date().getFullYear()} TAKE Coffee &amp; Eatery, TAKE Scooter Rental</span>
    <span><a href="https://take-staff.pages.dev/" rel="nofollow">Staff</a> · Website by <a href="https://djinja-c.com" target="_blank" rel="noopener">Djinja-C</a></span>
  </div>
</footer>
<div class="chat-buddy">
  <div class="buddy-bubble" id="buddyBubble" hidden>
    <button class="buddy-x" type="button" aria-label="Close the greeting">&times;</button>
    <span id="buddyText">Welcome to TAKE!</span>
    <button class="buddy-ask" type="button" data-open-chat>Ask me a question</button>
  </div>
  <button class="chat-launch buddy" id="chatLaunch" type="button" aria-expanded="false" aria-controls="chatPanel" aria-label="Questions? Chat with TAKE">
    <img class="buddy-face" src="/assets/img/owner.jpg" alt="" width="64" height="64"><span class="buddy-label">Ask TAKE</span>
  </button>
</div>
<div class="chat" id="chatPanel" role="dialog" aria-label="Chat with TAKE" hidden>
  <div class="chat-head">
    <img src="/assets/img/owner.jpg" alt="" width="40" height="40">
    <div><b>TAKE assistant</b><small>Instant answers. A person is one tap away.</small></div>
    <button class="chat-x" type="button" aria-label="Close chat">&times;</button>
  </div>
  <div class="chat-log" id="chatLog" aria-live="polite"></div>
  <div class="chat-chips" id="chatChips"></div>
  <form class="chat-form" id="chatForm">
    <input id="chatInput" autocomplete="off" placeholder="Type your question" aria-label="Type your question">
    <button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8z"/></svg></button>
  </form>
  <a class="chat-human" id="chatHuman" href="https://wa.me/${look === 'eat' ? CONFIG.waEat : CONFIG.waRide}" target="_blank" rel="noopener">${ICON_WA}<span>Talk to a person on WhatsApp</span></a>
</div>
<button class="cart-fab only-eat" id="cartFab" type="button" hidden>Order <b id="cartCount">0</b> · <span id="cartTotal"></span></button>
<script src="/assets/js/data.js"></script>
<script src="/assets/js/pay.js"></script>
<script src="/assets/js/main.js"></script>
<script src="/assets/js/member.js"></script>
<script src="/assets/js/book.js"></script>
<script src="/assets/js/chat.js"></script>
<script src="/assets/js/zoom.js"></script>
<script src="/assets/js/theme.js"></script>
<script src="/i18n.js" defer></script>
<script src="/assets/js/currency.js"></script>
<script src="/assets/js/space.js"></script>
<script src="/assets/js/fx.js"></script>
</body>
</html>
`;
}

// pages
const pagesDir = path.join(ROOT, 'pages');
const outDir = path.join(ROOT, 'site');
const read = (f) => {
  const raw = fs.readFileSync(path.join(pagesDir, f), 'utf8');
  const m = raw.match(/^<!--meta\s+(\{[\s\S]*?\})\s*-->\s*/);
  if (!m) throw new Error(`${f}: first line must be <!--meta {...} -->`);
  return { meta: { ...JSON.parse(m[1]), slug: f.replace(/\.html$/, '') }, body: raw.slice(m[0].length) };
};
const home = read('index.html');
for (const v of ['eat', 'ride']) fs.writeFileSync(path.join(outDir, VARIANTS[v].file), layout(v, home.body));
fs.writeFileSync(path.join(outDir, VARIANTS.terms.file), layout('terms', read('terms.html').body));
fs.writeFileSync(path.join(outDir, VARIANTS.member.file), layout('member', read('member.html').body));
const staff = read('staff.html');
fs.writeFileSync(path.join(outDir, 'staff.html'), staffLayout(staff.meta, staff.body));

// catalogue for browser and server
const bikePhotos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'bike-photos.json'), 'utf8')).photos;
// today's exchange rates (rupiah -> other currencies) for the currency picker;
// the last good set is kept in data/rates.json so a build without internet still has rates
const RATE_CODES = ['IDR', 'USD', 'EUR', 'GBP', 'AUD', 'NZD', 'SGD', 'CAD', 'RUB', 'CNY', 'KRW', 'JPY'];
let rates = null;
try { rates = JSON.parse(fs.readFileSync('data/rates.json', 'utf8')); } catch (e) {}
try {
  const j = await (await fetch('https://open.er-api.com/v6/latest/IDR', { signal: AbortSignal.timeout(15000) })).json();
  if (j.result === 'success') { rates = { t: Date.now(), r: Object.fromEntries(RATE_CODES.filter((c) => j.rates[c]).map((c) => [c, j.rates[c]])) }; fs.writeFileSync('data/rates.json', JSON.stringify(rates, null, 1) + String.fromCharCode(10)); }
} catch (e) { console.log('exchange rates: using the saved set (' + e.message + ')'); }
const pub = { rates, bikePhotos, menu: cat.menu, menuGroups: cat.menuGroups || [], bikes: cat.bikes, trips: cat.trips, loyalty: cat.loyalty, rental: cat.rental, payLive: CONFIG.payLive, wa: { eat: CONFIG.waEat, ride: CONFIG.waRide } };
fs.writeFileSync(path.join(outDir, 'assets', 'js', 'data.js'), `// generated by build.mjs from data/catalogue.json\nwindow.TAKE = ${JSON.stringify(pub)};\n`);
// The server takes every price and rule from here, never from the browser.
const menuMap = Object.fromEntries(cat.menu.map((i) => [i.id, { name: i.no + '. ' + i.name, price: i.price }]));
const bikeMap = Object.fromEntries(cat.bikes.map((b) => [b.id, { name: b.name, day: b.day, week: b.week }]));
fs.writeFileSync(path.join(ROOT, 'functions', 'api', '_catalogue.js'), `// generated by build.mjs from data/catalogue.json\n` +
  `export const MENU = ${JSON.stringify(menuMap)};\nexport const BIKES = ${JSON.stringify(bikeMap)};\n` +
  `export const LOYALTY = ${JSON.stringify(cat.loyalty)};\nexport const RENTAL = ${JSON.stringify(cat.rental)};\n`);
if (fs.existsSync(path.join(ROOT, 'functions', 'api', '_menu.js'))) fs.unlinkSync(path.join(ROOT, 'functions', 'api', '_menu.js'));

// routing + SEO. /ride is served by ride.html (Pages drops .html); old links keep working.
fs.writeFileSync(path.join(outDir, '_redirects'), '/eat / 301\n/scooter /ride 301\n/scooters /ride 301\n/rental /ride 301\n');
fs.writeFileSync(path.join(outDir, '_headers'), '/staff\n  X-Robots-Tag: noindex, nofollow\n/api/*\n  X-Robots-Tag: noindex\n/assets/*\n  Cache-Control: public, max-age=604800\n');
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>${CONFIG.site}/</loc><lastmod>${today}</lastmod><image:image><image:loc>${CONFIG.site}/assets/img/shop-front.jpg</image:loc></image:image></url>
  <url><loc>${CONFIG.site}/terms</loc><lastmod>${today}</lastmod></url>
  <url><loc>${CONFIG.site}/ride</loc><lastmod>${today}</lastmod><image:image><image:loc>${CONFIG.site}/assets/img/shop-side.jpg</image:loc></image:image></url>
</urlset>
`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nDisallow: /staff\nDisallow: /api/\nSitemap: ${CONFIG.site}/sitemap.xml\n`);

const unpriced = [...cat.menu, ...cat.bikes.map((b) => ({ ...b, price: b.day })), ...cat.trips].filter((i) => i.price == null).length;
console.log(`built /, /ride and /staff; ${unpriced} items still without a price; ${REVIEWS.length} reviews`);

// Cache busting: every build stamps its scripts and styles, so a new deploy
// reaches visitors at once even though /assets/* is cached for a week.
const STAMP = Date.now().toString(36);
for (const f of fs.readdirSync(outDir).filter((x) => x.endsWith('.html'))) {
  const p = path.join(outDir, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/(\/assets\/(?:js|css)\/[\w.-]+\.(?:js|css))(?=")/g, `$1?v=${STAMP}`));
}

// ---------------- the staff app is its own web app (2026-12-11): staff-site/ is deployed
// to the Cloudflare Pages project take-staff, with the same functions/ and the same D1
// database, so orders and bookings are shared. The website no longer serves it.
const STAFF_URL = 'https://take-staff.pages.dev';
const SD = path.join(ROOT, 'staff-site');
fs.rmSync(SD, { recursive: true, force: true });
const sdPut = (rel, data) => { const p = path.join(SD, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); };
const sdCopy = (rel) => sdPut(rel, fs.readFileSync(path.join(outDir, rel)));
sdPut('index.html', fs.readFileSync(path.join(outDir, 'staff.html'), 'utf8').replace('<a class="logo" href="/">', `<a class="logo" href="${CONFIG.site}/" target="_blank" rel="noopener">`));
const man = JSON.parse(fs.readFileSync(path.join(outDir, 'staff.webmanifest'), 'utf8'));
Object.assign(man, { id: '/', start_url: '/', scope: '/' });
man.shortcuts = (man.shortcuts || []).map((s) => ({ ...s, url: s.url.replace(/^\/staff/, '/') }));
sdPut('staff.webmanifest', JSON.stringify(man, null, 2) + '\n');
sdPut('staff-sw.js', fs.readFileSync(path.join(outDir, 'staff-sw.js'), 'utf8')
  .replace("['/staff',", "['/',").replace(/u\.pathname === '\/staff' \|\| u\.pathname === '\/staff\.html' \? '\/staff'/, "u.pathname === '/' || u.pathname === '/index.html' ? '/'")
  .replace("u.pathname === '/staff.html' ? '/staff'", "u.pathname === '/index.html' ? '/'"));
['assets/css/style.css', 'assets/css/app.css', 'assets/js/data.js', 'assets/js/staff.js', 'assets/js/staff-voice-text.js', 'assets/js/currency.js', 'i18n.js', 'assets/img/logo-word.png', 'favicon.ico',
  ...fs.readdirSync(path.join(outDir, 'i18n')).map((f) => 'i18n/' + f),
  ...fs.readdirSync(path.join(outDir, 'assets', 'img')).filter((f) => /^take-t/.test(f)).map((f) => 'assets/img/' + f)].forEach(sdCopy);
sdPut('_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n/assets/*\n  Cache-Control: public, max-age=604800\n');
sdPut('robots.txt', 'User-agent: *\nDisallow: /\n');
// the website: /staff goes to the new app; an old installed copy unregisters itself
fs.appendFileSync(path.join(outDir, '_redirects'), `/staff ${STAFF_URL}/ 301\n/staff.html ${STAFF_URL}/ 301\n`);
fs.writeFileSync(path.join(outDir, 'staff.html'), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${STAFF_URL}/"><title>TAKE staff</title><p>The staff app has moved: <a href="${STAFF_URL}/">${STAFF_URL}</a></p>\n`);
fs.writeFileSync(path.join(outDir, 'staff-sw.js'), `// the staff app moved to ${STAFF_URL}: this old copy clears itself\nself.addEventListener('install', () => self.skipWaiting());\nself.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.map((x) => caches.delete(x)))).then(() => self.registration.unregister())));\n`);
console.log('staff app built in staff-site/ for ' + STAFF_URL);

// ---------------- 2026-12-12: TAKE's staff tools are now the Djinja-C apps 2DKitchen and 2DRide
// (source: OneDrive\Djinja\2DStaff). The old take-staff address becomes a page with the two,
// and an old installed copy of the staff app clears itself.
const CHOOSER = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>TAKE staff</title><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@900&family=Inter:wght@500;600&display=swap" rel="stylesheet">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#03060d;color:#eaf4ff;font:500 16px Inter,sans-serif}main{max-width:520px;padding:24px;text-align:center}
h1{font:900 26px Orbitron,sans-serif;margin:0 0 8px}p{color:#9db2c7}a.app{display:block;margin:16px 0;padding:20px;border-radius:18px;border:1px solid rgba(0,200,255,.3);background:linear-gradient(160deg,rgba(16,28,48,.92),rgba(6,12,22,.96));color:#fff;text-decoration:none}
a.app b{font:900 24px Orbitron,sans-serif;display:block}a.app b span{color:#00ffaa}a.app small{color:#9db2c7}.code{font-weight:600;color:#00ffaa}</style></head>
<body><main><h1>TAKE staff</h1><p>Sign in with business code <span class="code">take</span> and your usual PIN.</p>
<a class="app" href="https://2dkitchen.pages.dev/"><b><span>2D</span>Kitchen</b><small>Orders, kitchen screen, till and takings</small></a>
<a class="app" href="https://2dride.pages.dev/"><b><span>2D</span>Ride</b><small>Bookings, fleet, hand-over and live map</small></a>
<p><small>by Djinja-C</small></p></main>
<script>if (navigator.serviceWorker) navigator.serviceWorker.getRegistrations().then(function (r) { r.forEach(function (x) { x.unregister(); }); });</script></body></html>
`;
fs.writeFileSync(path.join(SD, 'index.html'), CHOOSER);
fs.writeFileSync(path.join(SD, 'staff-sw.js'), "self.addEventListener('install', () => self.skipWaiting());\nself.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.map((x) => caches.delete(x)))).then(() => self.registration.unregister())));\n");
console.log('take-staff is now the page with 2DKitchen and 2DRide');
