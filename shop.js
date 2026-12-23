'use strict';
// Sweet Smell demo shop for GitHub Pages. Products come from products.json and no orders are placed.
// Pages: #/  #/shop  #/product/<code>  #/checkout  #/thanks  #/page/<name>

const $ = (q, el = document) => el.querySelector(q);
const main = $('#main'), cartBox = $('#cart');
const MAX = 20; // the most of one product per order; Strapi checks this too
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rs = (n) => '₹' + n.toLocaleString('en-IN');
const say = (t) => { $('#say').textContent = t; };
let products = [];
const find = (code) => products.find((p) => p.code === code);
const pic = (code) => esc(find(code)?.img || products[0].img);

/* ---------- wording you can change ---------- */
const SLIDES = [
  { code: 'praline', colour: '#5c1029', title: 'Find the sweet smell that suits you', text: 'Perfumes, body mists and gift sets for women, men and everyone.', label: 'Shop all perfumes', link: '#/shop' },
  { code: 'oud', colour: '#3a1c0f', title: 'Deep oud for the evening', text: 'Saffron and rose lead into oud and patchouli in Midnight Oud.', label: 'See Midnight Oud', link: '#/product/oud' },
  { code: 'nectar', colour: '#0b3b46', title: 'Sweet, bright and tropical', text: 'Island Nectar brings white flowers and a soft sugar finish.', label: 'See Island Nectar', link: '#/product/nectar' }
];
const TABS = {
  Everyone: ['praline', 'oud', 'citrus', 'sugar', 'amber', 'blossom'],
  Him: ['cedar', 'boxm', 'oud', 'clove', 'spice', 'toast'],
  Her: ['her', 'boxw', 'sparkle', 'praline', 'blossom', 'powder'],
  Mists: ['sparkle', 'moon', 'soft'],
  Gifting: ['her', 'vanilla', 'cocoa', 'boxw', 'boxm', 'boxs']
};
const CATEGORIES = [['Eau de parfum', 'blossom', 'Eau de parfum'], ['Eau de toilette', 'amber', 'Eau de toilette'], ['Body mists', 'moon', 'Body mist'], ['Gift sets', 'vanilla', 'Gift set']];
const MOODS = [['Sweet and cosy', 'sugar'], ['Fresh and bright', 'citrus'], ['Warm and woody', 'toast'], ['Soft and powdery', 'powder'], ['Rich and spicy', 'clove']];
// name, picture, word to search for, part of the picture to show
const NOTES = [['Oud', 'oud', 'oud', '100% 90%'], ['Floral', 'cedar', 'jasmine', '0% 96%'], ['Fruity', 'toffee', 'fruity', '100% 92%'], ['Musk', 'musk', 'musk', '100% 94%'], ['Vanilla', 'toast', 'vanilla', '100% 88%'], ['Citrus', 'citrus', 'orange', '100% 84%']];
const OCCASIONS = {
  office: { name: 'Office', text: 'Clean and light', codes: ['citrus', 'spice', 'powder', 'sparkle'] },
  date: { name: 'Date night', text: 'Warm and close', codes: ['oud', 'musk', 'clove', 'amber'] },
  everyday: { name: 'Everyday', text: 'Easy to wear', codes: ['moon', 'citrus', 'nectar', 'blossom'] },
  party: { name: 'Party', text: 'Sweet and bold', codes: ['amber', 'praline', 'toffee', 'sugar'] },
  gifts: { name: 'Gifts', text: 'Ready to give', codes: ['her', 'vanilla', 'cocoa', 'boxs'] },
  travel: { name: 'Travel', text: 'Small sizes', codes: ['spice', 'toffee', 'clove', 'jam', 'sparkle', 'moon', 'soft'] }
};
const PAGES = {
  choose: { guide: 1, pic: 'blossom', title: 'How to choose your perfume', text: ['Start with smells you already like. If you enjoy desserts, try a gourmand such as Petal Praline. If you like gardens, look for floral notes. If you like clean, fresh air, start with citrus.', 'Try one scent at a time on your skin and wait about 30 minutes. The first spray fades quickly, and what is left is what you will smell for most of the day.', 'If you are choosing online, a discovery box lets you wear six scents before you pick a full bottle.'] },
  strength: { guide: 1, pic: 'oud', title: 'Parfum, toilette or mist?', text: ['The type tells you how much perfume oil is inside. An eau de parfum usually has about 15 to 20%, an eau de toilette about 5 to 15%, and a body mist about 1 to 3%.', 'More oil usually means a stronger scent that lasts longer. One or two sprays of an eau de parfum are enough to start with.', 'A mist is the lightest. Spray it freely and again whenever you like.'] },
  last: { guide: 1, pic: 'amber', title: 'Make your scent last longer', text: ['Spray after a shower, on skin that has been moisturised with an unscented lotion. Dry skin lets perfume fade faster.', 'Aim for warm places such as your wrists, neck and inner elbows. Let it dry without rubbing.', 'Keep the bottle in a cool, dark place. Heat and sunlight change the smell over time.'] },
  layer: { guide: 1, pic: 'soft', title: 'How to layer two scents', text: ['Layering means wearing two scents together. Start with the heavier one, let it dry, then add the lighter one.', 'Pick scents that share a note. Moon Cream under Petal Praline keeps things creamy, and Citrus Grove lifts a woody scent.', 'Use one spray of each the first time. You can always add more.'] },
  contact: { title: 'Contact us', text: ['Email: hello@example.com', 'Phone: +91 00000 00000', 'Hours: Monday to Friday, 10 am to 6 pm', 'Address: Shop name, Street, City, State 000000', 'This is sample text. Replace it with your own contact details.'] },
  track: { title: 'Track your order', text: ['Send us your order number, which starts with SS, and we will tell you where your order is.', 'This is sample text. Replace it with your own tracking steps.'] },
  shipping: { title: 'Shipping and delivery', text: ['This is sample text. Write here where you deliver, how long it takes and what it costs.'] },
  returns: { title: 'Returns and refunds', text: ['This is sample text. Write here when a customer can return an order, how to do it and when the refund arrives.'] },
  privacy: { title: 'Privacy policy', text: ['This is sample text. Write here what customer details you keep, why you keep them and how a customer can ask you to delete them.'] },
  terms: { title: 'Terms and conditions', text: ['This is sample text. Write your terms of sale here before you start taking real orders.'] },
  about: { title: 'About Sweet Smell', text: ['Sweet Smell makes perfumes, body mists and gift sets for women, men and everyone.', 'This is sample text. Tell your own story here.'] }
};
const STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

/* ---------- cart, remembered on this device ---------- */
let cart = {};
const store = {
  read() { try { return JSON.parse(localStorage.getItem('sweet-smell-demo-cart')) || {}; } catch { return {}; } },
  save() { try { localStorage.setItem('sweet-smell-demo-cart', JSON.stringify(cart)); } catch { /* private window: the cart lasts until the page closes */ } }
};
const lines = () => Object.entries(cart).map(([code, n]) => ({ p: find(code), n })).filter((l) => l.p);
const total = () => lines().reduce((a, l) => a + l.p.price * l.n, 0);
function setQty(code, n) {
  n = Math.min(MAX, Math.max(0, n));
  if (n) cart[code] = n; else delete cart[code];
  store.save(); showCount(); drawCart();
  if (route().page === 'checkout') lines().length ? $('#summary').innerHTML = summary() : draw();
}
const showCount = () => { $('#count').textContent = lines().reduce((a, l) => a + l.n, 0); };
const stepper = (code, n, name) => `<div class="qty" role="group" aria-label="Quantity of ${esc(name)}"><button type="button" data-act="step" data-by="-1" data-code="${esc(code)}" aria-label="One fewer">−</button><span>${n}</span><button type="button" data-act="step" data-by="1" data-code="${esc(code)}" aria-label="One more"${n >= MAX ? ' disabled' : ''}>+</button></div>`;

function drawCart() {
  const at = document.activeElement?.dataset || {}, focus = cartBox.contains(document.activeElement) && at.act ? `[data-act="${at.act}"]${at.code ? `[data-code="${at.code}"]` : ''}${at.by ? `[data-by="${at.by}"]` : ''}` : '';
  const list = lines();
  cartBox.innerHTML = `<div class="drawer"><header><h2 id="cart-title">Your cart</h2><button class="icon" type="button" data-act="close" aria-label="Close cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></header>
    <div class="list">${list.length ? list.map(({ p, n }) => `<div class="line"><img src="${esc(p.img)}" alt=""><div class="mid"><span><b>${esc(p.name)}</b><br><span class="meta">${esc(p.size)}</span></span>${stepper(p.code, n, p.name)}<button class="text" type="button" data-act="remove" data-code="${esc(p.code)}">Remove<span class="hide"> ${esc(p.name)}</span></button></div><b>${rs(p.price * n)}</b></div>`).join('') : '<p class="empty">Your cart is empty.</p>'}</div>
    <div class="end">${list.length ? `<p class="sum big"><span>Total</span><span>${rs(total())}</span></p><a class="btn full" href="#/checkout">Go to checkout</a>` : ''}<button class="btn ghost full" type="button" data-act="close">Keep shopping</button></div></div>`;
  if (focus) ($(focus + ':not([disabled])', cartBox) || $('[data-act=close]', cartBox)).focus();
}
function openCart() { drawCart(); if (!cartBox.open) cartBox.showModal(); }

/* ---------- pieces ---------- */
const card = (p) => `<article class="card"><a href="#/product/${esc(p.code)}"><img src="${esc(p.img)}" alt="" loading="lazy"><h3>${esc(p.name)}</h3></a><p class="meta">${esc(p.productType)}, ${esc(p.size)}</p><p class="price">${rs(p.price)}</p><button class="btn full" type="button" data-act="add" data-code="${esc(p.code)}">Add to cart<span class="hide">, ${esc(p.name)}</span></button></article>`;
const cards = (codes) => codes.map(find).filter(Boolean).map(card).join('');
const rail = (title, codes, link) => `<section class="block"><div class="wrap"><div class="rowhead"><h2>${title}</h2><a href="${link}">View all</a></div><div class="rail">${cards(codes)}</div></div></section>`;

/* ---------- pages ---------- */
function home() {
  const slide = (s, i) => `<div class="slide" style="background:${s.colour}"${i ? ' hidden' : ''}><img src="${pic(s.code)}" alt=""><div class="wrap"><${i ? 'h2' : 'h1'}>${s.title}</${i ? 'h2' : 'h1'}><p>${s.text}</p><a class="btn lime" href="${s.link}">${s.label}</a></div></div>`;
  return `<section class="slides" aria-label="Highlights">${SLIDES.map(slide).join('')}<div class="controls"><div class="wrap"><button class="icon" type="button" data-act="slide" data-by="-1" aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button><button class="icon" type="button" data-act="slide" data-by="1" aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button><button class="icon" type="button" data-act="pause" id="pause"></button></div></div></section>
  <section class="block"><div class="wrap"><div class="rowhead"><h2>Featured perfumes</h2><div class="tabs" role="group" aria-label="Show perfumes for">${Object.keys(TABS).map((t, i) => `<button type="button" data-act="tab" data-tab="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div><div class="rail" id="featured">${cards(TABS.Everyone)}</div></div></section>
  <section class="block" style="padding-top:0"><div class="wrap"><h2 class="hide">Shop by type</h2><div class="tiles cats">${CATEGORIES.map(([n, c, t]) => `<a class="tile" href="#/shop?type=${encodeURIComponent(t)}"><span class="pic"><img src="${pic(c)}" alt="" loading="lazy"></span><b>${n}</b></a>`).join('')}</div></div></section>
  <section class="block" style="padding-top:0"><div class="wrap"><h2>What is your mood?</h2><div class="tiles moods">${MOODS.map(([n, c]) => `<a class="tile" href="#/product/${c}"><img src="${pic(c)}" alt="" loading="lazy"><span><b>${n}</b>${esc(find(c)?.name)}</span></a>`).join('')}</div></div></section>
  <section class="banner"><img src="${pic('cocoa')}" alt="" loading="lazy"><div class="wrap"><h2>Three perfumes, one gift</h2><p>Trios in floral, vanilla and cocoa, each with three 30 ml bottles.</p><a class="btn lime" href="#/shop?type=Gift set">Shop gift sets</a></div></section>
  <section class="block"><div class="wrap"><h2>Shop by notes</h2><div class="tiles six notes">${NOTES.map(([n, c, q, at]) => `<a class="tile" href="#/shop?q=${q}"><span class="pic"><img src="${pic(c)}" alt="" loading="lazy" style="--at:${at}"></span><b>${n}</b></a>`).join('')}</div></div></section>
  ${rail('For the evening', ['oud', 'amber', 'musk', 'toast', 'clove', 'soft'], '#/shop?set=date')}
  <section class="block" style="padding-top:0"><div class="wrap"><h2>Shop by occasion</h2><div class="tiles six">${Object.entries(OCCASIONS).map(([k, o]) => `<a class="tile" href="#/shop?set=${k}"><span class="pic"><img src="${pic(o.codes[0])}" alt="" loading="lazy"></span><b>${o.name}</b><span class="meta">${o.text}</span></a>`).join('')}</div></div></section>
  ${rail('Small bottles, 30 ml', ['jam', 'spice', 'toffee', 'clove'], '#/shop?set=travel').replace('"block"', '"block" style="padding-top:0"')}
  <section class="block facts"><div class="wrap"><h2 class="hide">Why Sweet Smell</h2><ul><li><h3>Know what you will smell</h3><p>Scent details are listed on every product page.</p></li><li><h3>Try before a full bottle</h3><p>Discovery boxes hold six 5 ml sprays.</p></li><li><h3>Something for everyone</h3><p>Most of our perfumes are made to be shared.</p></li></ul></div></section>
  <section class="block"><div class="wrap"><h2>Perfume guides</h2><div class="tiles guides">${Object.entries(PAGES).filter(([, g]) => g.guide).map(([k, g]) => `<a href="#/page/${k}"><img src="${pic(g.pic)}" alt="" loading="lazy"><h3>${g.title}</h3></a>`).join('')}</div></div></section>`;
}

function shop(q) {
  const type = q.get('type') || '', who = q.get('who') || '', word = (q.get('q') || '').trim(), set = OCCASIONS[q.get('set')], sort = q.get('sort') || '';
  let list = products.filter((p) => (!type || p.productType === type) && (!who || p.audience === who || p.audience === 'Unisex') && (!set || set.codes.includes(p.code))
    && word.toLowerCase().split(/\s+/).every((w) => p.search.includes(w)));
  if (who) list = [...list].sort((a, b) => (b.audience === who) - (a.audience === who));
  if (sort) list = [...list].sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));
  const pick = (id, label, now, options) => `<div class="field"><label for="${id}">${label}</label><select id="${id}" data-filter="${id}">${options.map(([v, t]) => `<option value="${v}"${v === now ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`;
  const title = word ? `Results for “${esc(word)}”` : set ? `${set.name} perfumes` : type ? { 'Body mist': 'Body mists', 'Gift set': 'Gift sets', 'Discovery box': 'Discovery boxes' }[type] || esc(type) : who ? `Perfumes for ${esc(who.toLowerCase())}` : 'Shop all perfumes';
  return `<section class="block"><div class="wrap"><h1>${title}</h1><div class="filters">
    ${pick('type', 'Type', type, [['', 'All types'], ...['Eau de parfum', 'Eau de toilette', 'Body mist', 'Gift set', 'Discovery box'].map((t) => [t, t])])}
    ${pick('who', 'For', who, [['', 'Everyone'], ['Women', 'Women, with unisex'], ['Men', 'Men, with unisex']])}
    ${pick('sort', 'Sort by', sort, [['', 'Featured'], ['low', 'Price, low to high'], ['high', 'Price, high to low']])}</div>
    <p role="status">${list.length} ${list.length === 1 ? 'product' : 'products'}</p>
    ${list.length ? `<div class="grid">${list.map(card).join('')}</div>` : '<p class="empty">Nothing matches. <a href="#/shop">Show all perfumes</a></p>'}</div></section>`;
}

let qty = 1;
function product(code) {
  const p = find(code);
  if (!p) return missing();
  const more = products.filter((o) => o !== p && o.productType === p.productType).concat(products.filter((o) => o !== p && o.productType !== p.productType)).slice(0, 6);
  return `<section class="block"><div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/shop?type=${encodeURIComponent(p.productType)}">${esc(p.productType)}</a> / ${esc(p.name)}</p>
    <div class="product"><img src="${esc(p.img)}" alt="Sweet Smell ${esc(p.name)}, ${esc(p.size)}"><div class="info"><h1>Sweet Smell ${esc(p.name)}</h1><p>${esc(p.description)}</p><p class="price">${rs(p.price)}</p>
    <dl class="spec"><dt>Type</dt><dd>${esc(p.productType)}</dd><dt>Size</dt><dd>${esc(p.size)}</dd><dt>For</dt><dd>${p.audience === 'Unisex' ? 'Everyone (unisex)' : esc(p.audience)}</dd>${p.family ? `<dt>Scent family</dt><dd>${esc(p.family)}</dd>` : ''}</dl>
    <div class="buy"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-act="qty" data-by="-1" aria-label="One fewer">−</button><span id="qty" aria-live="polite">1</span><button type="button" data-act="qty" data-by="1" aria-label="One more">+</button></div><button class="btn ghost" type="button" data-act="add" data-code="${esc(p.code)}" data-many="1">Add to cart</button><button class="btn" type="button" data-act="buy" data-code="${esc(p.code)}">Buy now</button></div></div></div></div></section>
    ${p.details.length ? `<section class="block facts"><div class="wrap"><h2>${/set|box/i.test(p.productType) ? 'What is inside' : 'What you will smell'}</h2><dl class="scent">${p.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.text)}</dd></div>`).join('')}</dl></div></section>` : ''}
    ${rail('You may also like', more.map((o) => o.code), '#/shop')}`;
}

const summary = () => `<h2>Your order</h2><div>${lines().map(({ p, n }) => `<div class="line"><img src="${esc(p.img)}" alt=""><div class="mid"><span>${esc(p.name)}<br><span class="meta">${esc(p.size)}</span></span>${stepper(p.code, n, p.name)}</div><b>${rs(p.price * n)}</b></div>`).join('')}</div><p class="sum big"><span>Total</span><span>${rs(total())}</span></p><p class="meta">If there is a delivery charge, we will tell you before we send your order.</p>`;
function checkout() {
  if (!lines().length) return `<section class="block"><div class="wrap"><h1>Checkout</h1><p>Your cart is empty, so there is nothing to check out yet.</p><p><a class="btn" href="#/shop">Shop all perfumes</a></p></div></section>`;
  const f = (id, label, more = '', cls = '') => `<div class="field ${cls}"><label for="${id}">${label}</label><input id="${id}" name="${id}" aria-describedby="${id}-err" ${more}><span class="err" id="${id}-err"></span></div>`;
  return `<section class="block"><div class="wrap"><h1>Checkout</h1><p>This is a demo. Your details are not sent or saved, so please use made-up ones.</p><div class="checkout"><form data-form="order" novalidate>
    <fieldset><legend>Contact</legend>${f('customerName', 'Full name', 'autocomplete="name" maxlength="100" required', 'wide')}${f('phone', 'Mobile number', 'type="tel" autocomplete="tel" maxlength="20" required')}${f('email', 'Email (optional)', 'type="email" autocomplete="email" maxlength="200"')}</fieldset>
    <fieldset><legend>Delivery address</legend>${f('address', 'House number, street and area', 'autocomplete="street-address" maxlength="500" required', 'wide')}${f('city', 'City', 'autocomplete="address-level2" maxlength="100" required')}${f('pincode', 'PIN code', 'inputmode="numeric" autocomplete="postal-code" maxlength="6" required')}
      <div class="field wide"><label for="state">State</label><select id="state" name="state" autocomplete="address-level1" aria-describedby="state-err" required><option value="">Choose your state</option>${STATES.map((s) => `<option>${s}</option>`).join('')}</select><span class="err" id="state-err"></span></div>
      <div class="field wide"><label for="note">Note for us (optional)</label><textarea id="note" name="note" rows="2" maxlength="500"></textarea></div></fieldset>
    <fieldset><legend>Payment</legend><label class="pay wide"><input type="radio" name="pay" checked><span>Cash on delivery<small>Pay when your order arrives.</small></span></label></fieldset>
    <p class="alert" id="order-err" role="alert"></p><button class="btn" type="submit" id="place">Place order</button></form>
    <aside class="summary" id="summary" aria-label="Order summary">${summary()}</aside></div></div></section>`;
}
let placed = null;
const thanks = () => (placed ? `<section class="block"><div class="wrap"><div class="done"><h1>Thank you for your order</h1><p>Your order number is <b>${esc(placed.orderNumber)}</b>. Please keep it.</p><p>This was a demo order for ${rs(placed.total)}. Nothing was sent, and there is nothing to pay.</p><a class="btn" href="#/shop">Keep shopping</a></div></div></section>` : missing());
const missing = () => `<section class="block"><div class="wrap"><h1>We could not find that page</h1><p><a class="btn" href="#/shop">Shop all perfumes</a></p></div></section>`;
const page = (name) => { const g = Object.hasOwn(PAGES, name) && PAGES[name]; return g ? `<section class="block"><div class="wrap"><h1>${g.title}</h1><div class="prose">${g.text.map((t) => `<p>${t}</p>`).join('')}</div></div></section>` : missing(); };

function footer() {
  const list = (title, items) => `<div><h2>${title}</h2><ul>${items.map(([t, h]) => `<li><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}</ul></div>`;
  $('#footer').innerHTML = `<div class="wrap"><div class="join"><h2>Hear about new perfumes first</h2><form data-form="join" novalidate><label for="join">Email address</label><div class="put"><input id="join" name="email" type="email" autocomplete="email" maxlength="200"><button class="btn lime" type="submit">Sign up</button></div><p id="joined" role="status"></p></form></div>
  <div class="cols">${list('Shop by category', [['Eau de parfum', '#/shop?type=Eau de parfum'], ['Eau de toilette', '#/shop?type=Eau de toilette'], ['Body mists', '#/shop?type=Body mist'], ['Gift sets', '#/shop?type=Gift set'], ['Discovery boxes', '#/shop?type=Discovery box']])}
  ${list('Customer service', [['Contact us', '#/page/contact'], ['Track your order', '#/page/track'], ['Shipping and delivery', '#/page/shipping'], ['Returns and refunds', '#/page/returns'], ['Privacy policy', '#/page/privacy'], ['Terms and conditions', '#/page/terms']])}
  ${list('Sweet Smell', [['About us', '#/page/about'], ['How to choose', '#/page/choose'], ['Strength guide', '#/page/strength'], ['Instagram', 'https://www.instagram.com/'], ['Facebook', 'https://www.facebook.com/']])}
  <div><h2>Contact us</h2><p>Monday to Friday, 10 am to 6 pm</p><p>hello@example.com</p><p>+91 00000 00000</p><p>Shop name, Street, City, State 000000</p></div></div>
  <p class="small"><span>© ${new Date().getFullYear()} Sweet Smell</span><span>Demo project. Pictures are computer-made images.</span></p></div>`;
}

/* ---------- moving between pages ---------- */
function route() {
  const [path, query = ''] = decodeURI(location.hash.replace(/^#\/?/, '')).split('?');
  const [name = '', arg = ''] = path.split('/');
  return { page: name, arg, q: new URLSearchParams(query) };
}
let last = null;
function draw() {
  const { page: name, arg, q } = route();
  if (cartBox.open) cartBox.close();
  closeMenu();
  qty = 1;
  main.innerHTML = name === '' ? home() : name === 'shop' ? shop(q) : name === 'product' ? product(arg) : name === 'checkout' ? checkout() : name === 'thanks' ? thanks() : name === 'page' ? page(arg) : missing();
  const h = $('h1', main).textContent;
  document.title = name ? `${h} | Sweet Smell` : 'Sweet Smell perfumes';
  $('#q').value = name === 'shop' ? q.get('q') || '' : '';
  const here = decodeURI(location.hash || '#/');
  for (const a of document.querySelectorAll('#nav a')) a.getAttribute('href') === here ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  startSlides(name === '');
  // On a new page go to the top. When only a filter changed, stay where the visitor is.
  if (last !== null && last !== name + arg + (q.get('q') || '')) { scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }
  last = name + arg + (q.get('q') || '');
}
const closeMenu = () => { $('#nav').classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); };

let timer, moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function step(by) {
  const all = [...main.querySelectorAll('.slide')], now = all.findIndex((s) => !s.hidden);
  if (now < 0) return;
  all[now].hidden = true; all[(now + by + all.length) % all.length].hidden = false;
}
function startSlides(on) {
  clearInterval(timer);
  const b = $('#pause');
  if (!on || !b) return;
  b.setAttribute('aria-label', moving ? 'Pause slides' : 'Play slides');
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${moving ? 'M8 5v14M16 5v14' : 'm8 5 11 7-11 7z'}"/></svg>`;
  if (moving) timer = setInterval(() => { if (!$('.slides:hover, .slides:focus-within')) step(1); }, 6000);
}

/* ---------- clicks and forms ---------- */
const add = (code, n) => { const p = find(code); if (!p) return; setQty(code, (cart[code] || 0) + n); say(`${p.name} added to cart`); };
const acts = {
  skip: (b, e) => { e.preventDefault(); main.focus(); },
  menu: (b) => { const open = $('#nav').classList.toggle('open'); b.setAttribute('aria-expanded', open); },
  cart: openCart,
  close: () => cartBox.close(),
  add: (b) => { add(b.dataset.code, b.dataset.many ? qty : 1); openCart(); },
  buy: (b) => { add(b.dataset.code, qty); location.hash = '#/checkout'; },
  step: (b) => setQty(b.dataset.code, (cart[b.dataset.code] || 0) + Number(b.dataset.by)),
  remove: (b) => setQty(b.dataset.code, 0),
  qty: (b) => { qty = Math.min(MAX, Math.max(1, qty + Number(b.dataset.by))); $('#qty').textContent = qty; },
  slide: (b) => { step(Number(b.dataset.by)); startSlides(true); },
  pause: () => { moving = !moving; startSlides(true); },
  tab: (b) => { for (const t of b.parentNode.children) t.setAttribute('aria-pressed', t === b); const r = $('#featured'); r.innerHTML = cards(TABS[b.dataset.tab]); r.scrollLeft = 0; }
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (b) acts[b.dataset.act](b, e);
  else if (e.target === cartBox) cartBox.close();
  else if (e.target.closest('#cart a, #nav a')) { cartBox.close(); closeMenu(); }
});
document.addEventListener('change', (e) => {
  const id = e.target.dataset?.filter;
  if (!id) return;
  const { q } = route();
  e.target.value ? q.set(id, e.target.value) : q.delete(id);
  if (id === 'type') q.delete('set');
  history.replaceState(null, '', '#/shop' + (q.size ? '?' + q.toString().replace(/\+/g, '%20') : ''));
  draw(); $('#' + id).focus();
});

// Demo: nothing is sent or saved. The order number is made up in the browser.
async function send(url, data) {
  if (url === '/api/orders') return { orderNumber: 'DEMO-' + String(Math.floor(Math.random() * 1e6)).padStart(6, '0'), total: data.items.reduce((sum, i) => sum + find(i.code).price * i.quantity, 0) };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) throw new Error('Please check your email address.');
  return { joined: true };
}
const RULES = {
  customerName: (v) => v ? '' : 'Enter your full name.',
  phone: (v) => /^(\+91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a 10-digit mobile number.',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Check your email address.',
  address: (v) => v ? '' : 'Enter your address.',
  city: (v) => v ? '' : 'Enter your city.',
  pincode: (v) => /^[1-9]\d{5}$/.test(v) ? '' : 'Enter a 6-digit PIN code.',
  state: (v) => v ? '' : 'Choose your state.'
};
const checkField = (el) => { const m = RULES[el.id](el.value.trim()); $(`#${el.id}-err`).textContent = m; m ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); return !m; };
document.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) checkField(e.target); });

const forms = {
  search: (f) => { const v = f.q.value.trim(); location.hash = '#/shop' + (v ? '?q=' + encodeURIComponent(v) : ''); },
  async join(f) {
    try { await send('/api/subscribers', { email: f.email.value }); f.reset(); $('#joined').textContent = 'Thank you. This is a demo, so your address was not saved.'; }
    catch (err) { $('#joined').textContent = err.message; }
  },
  async order(f) {
    const wrong = Object.keys(RULES).map((id) => $('#' + id)).filter((el) => !checkField(el));
    if (wrong.length) { wrong[0].focus(); return; }
    const b = $('#place'), { pay, ...data } = Object.fromEntries(new FormData(f));
    if (b.disabled) return;
    b.disabled = true; b.textContent = 'Placing your order'; $('#order-err').textContent = '';
    try {
      placed = await send('/api/orders', { ...data, items: lines().map((l) => ({ code: l.p.code, quantity: l.n })) });
      cart = {}; store.save(); showCount(); location.hash = '#/thanks';
    } catch (err) { $('#order-err').textContent = err.message; b.disabled = false; b.textContent = 'Place order'; }
  }
};
document.addEventListener('submit', (e) => { e.preventDefault(); forms[e.target.dataset.form]?.(e.target); });

/* ---------- start ---------- */
(async () => {
  footer();
  try {
    const res = await fetch('products.json');
    if (!res.ok) throw new Error(res.status);
    // Products marked as not in stock are left out of the shop.
    products = (await res.json()).data.filter((p) => p.inStock).map((p) => ({ ...p, img: p.photo?.url || '', details: p.details || [],
      search: [p.name, p.productType, p.family, p.description, ...(p.details || []).map((d) => d.text)].join(' ').toLowerCase() }));
  } catch { main.innerHTML = '<p class="wrap empty">The shop could not load. Please refresh the page.</p>'; return; }
  if (!products.length) { main.innerHTML = '<p class="wrap empty">There are no products in the shop yet.</p>'; return; }
  for (const [code, n] of Object.entries(store.read())) if (find(code) && Number.isInteger(n) && n > 0) cart[code] = Math.min(MAX, n);
  showCount();
  addEventListener('hashchange', draw);
  draw();
})();
