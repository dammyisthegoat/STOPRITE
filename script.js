/* ===== EDITABLE CONFIG ===== */
const STORE = {
  name: 'Stoprite Super Store',
  whatsapp: '2349069442832',
  address: '50 Victor Fagbemi Road, Aboru, Iyana Ipaja, Lagos, Nigeria'
};
/* Sample deals: PLACEHOLDERS, not real promotions. */
const DEALS = [
  {tag:'Sample offer', title:'Weekly deal one', note:'Edit in DEALS'},
  {tag:'Sample offer', title:'Weekly deal two', note:'Edit in DEALS'},
  {tag:'Sample offer', title:'Weekly deal three', note:'Edit in DEALS'}
];
const CATS = [
  {id:'Groceries',tint:'#e3ecc9'},{id:'Beverages',tint:'#d3e6df'},{id:'Snacks',tint:'#f1e2bd'},
  {id:'Personal Care',tint:'#e8dcea'},{id:'Household',tint:'#d9e2ee'},{id:'Fresh Produce',tint:'#d8ebc0'}
];
/* price: set a number (naira) to show it; null = price not confirmed.
   img: set a photo URL/path to replace the placeholder art. */
const PRODUCTS = [
  {id:1,name:'Long-grain rice',cat:'Groceries',feat:1},
  {id:2,name:'Vegetable oil',cat:'Groceries',feat:1},
  {id:3,name:'Tomato paste',cat:'Groceries'},
  {id:4,name:'Spaghetti',cat:'Groceries'},
  {id:5,name:'Table salt',cat:'Groceries'},
  {id:6,name:'Bottled water',cat:'Beverages',feat:1},
  {id:7,name:'Soft drinks',cat:'Beverages'},
  {id:8,name:'Fruit juice',cat:'Beverages'},
  {id:9,name:'Malt drink',cat:'Beverages'},
  {id:10,name:'Biscuits',cat:'Snacks',feat:1},
  {id:11,name:'Plantain chips',cat:'Snacks'},
  {id:12,name:'Groundnuts',cat:'Snacks'},
  {id:13,name:'Toothpaste',cat:'Personal Care'},
  {id:14,name:'Bathing soap',cat:'Personal Care'},
  {id:15,name:'Body lotion',cat:'Personal Care'},
  {id:16,name:'Laundry detergent',cat:'Household'},
  {id:17,name:'Dish soap',cat:'Household'},
  {id:18,name:'Toilet tissue',cat:'Household'},
  {id:19,name:'Tomatoes',cat:'Fresh Produce'},
  {id:20,name:'Onions',cat:'Fresh Produce'}
].map(p=>({price:null,img:'',...p}));

/* ===== ICONS (placeholder product art, replaced by photos via img) ===== */
const IC = {
 'Groceries':'<path d="M20 12h24v8H20z"/><path d="M16 20h32v32a4 4 0 01-4 4H20a4 4 0 01-4-4z"/><path d="M24 32h16M24 40h16"/>',
 'Beverages':'<path d="M26 6h12v8l4 6v34a4 4 0 01-4 4H26a4 4 0 01-4-4V20l4-6z"/><path d="M22 30h20M22 42h20"/>',
 'Snacks':'<path d="M14 14h36l-3 38a4 4 0 01-4 4H21a4 4 0 01-4-4z"/><path d="M14 14c6-6 30-6 36 0"/><path d="M24 30l4 4 8-8"/>',
 'Personal Care':'<path d="M24 22h16v32a4 4 0 01-4 4h-8a4 4 0 01-4-4z"/><path d="M28 14h8v8h-8z"/><path d="M32 8v6M24 34h16"/>',
 'Household':'<path d="M20 26h24l4 10v18H16V36z"/><path d="M26 26v-8h12v8M20 44h24"/>',
 'Fresh Produce':'<path d="M32 18c-14-4-22 6-20 18 2 12 12 20 20 18 8 2 18-6 20-18 2-12-6-22-20-18z"/><path d="M32 18c0-6 4-10 10-12"/>'
};
const art = c => `<svg viewBox="0 0 64 64" fill="none" stroke="#134d38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[c]}</svg>`;
const tint = c => (CATS.find(x=>x.id===c)||{}).tint;
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const $ = s => document.querySelector(s);
const naira = n => '\u20A6' + n.toLocaleString('en-NG');

/* ===== STATE ===== */
let cart = {}, cat = 'All', query = '';
try { cart = JSON.parse(localStorage.getItem('stoprite-cart') || '{}') } catch(e){}
const save = () => { try { localStorage.setItem('stoprite-cart', JSON.stringify(cart)) } catch(e){} };
const byId = id => PRODUCTS.find(p => p.id == id);
const qtyOf = id => cart[id] || 0;
const count = () => Object.values(cart).reduce((a,b)=>a+b,0);

/* ===== RENDER ===== */
function card(p, i){
  const q = qtyOf(p.id);
  const media = p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : art(p.cat) + '<span class="slot">Photo placeholder</span>';
  const price = p.price == null ? 'Price: <b>confirm with store</b>' : `<b>${naira(p.price)}</b>`;
  const act = q
    ? `<div class="qty"><button data-dec="${p.id}" aria-label="Decrease ${p.name}">&minus;</button><span>${q}</span><button data-inc="${p.id}" aria-label="Increase ${p.name}">+</button></div>`
    : `<button class="add" data-add="${p.id}">Add to list</button>`;
  return `<article class="card" style="animation-delay:${Math.min(i,12)*40}ms"><div class="ph" style="--t:${tint(p.cat)}">${media}<span class="tag">${p.cat}</span></div><div class="cb"><h3>${p.name}</h3><div class="pr">${price}</div>${act}</div></article>`;
}
function renderGrids(animate=false){
  $('#grid').classList.toggle('anim',animate);
  const list = PRODUCTS.filter(p => (cat==='All'||p.cat===cat) && p.name.toLowerCase().includes(query.toLowerCase().trim()));
  $('#grid').innerHTML = list.length ? list.map(card).join('') :
    `<div class="empty"><p>No products match &ldquo;${query.replace(/[<>&]/g,'')}&rdquo;.</p><button class="btn btn-dark" data-reset>Clear filters</button></div>`;
  $('#count').textContent = `${list.length} product${list.length===1?'':'s'}` + (cat!=='All' ? ` in ${cat}` : '');
  $('#featGrid').innerHTML = PRODUCTS.filter(p=>p.feat).map(card).join('');
}
function renderChips(){
  $('#chips').innerHTML = ['All',...CATS.map(c=>c.id)].map(c=>`<button class="chip ${c===cat?'on':''}" data-cat="${c}" aria-pressed="${c===cat}">${c}</button>`).join('');
}
function renderCats(){
  $('#cats').innerHTML = CATS.map((c,i)=>{
    const n = PRODUCTS.filter(p=>p.cat===c.id).length;
    return `<button class="cat" data-cat-go="${c.id}" style="--t:${c.tint}"><span class="ico"><svg class="ic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${IC[c.id]}</svg></span><div><h3>${c.id}</h3><span class="c">${n} sample items</span></div><span class="arrow">${arrow}</span></button>`;
  }).join('');
}
function renderDeals(){
  $('#deals-list').innerHTML = DEALS.map(d=>`<div class="glass deal"><div><small>${d.tag}</small><strong>${d.title}</strong></div><span>${d.note}</span></div>`).join('');
}
function renderCart(){
  const ids = Object.keys(cart);
  $('#badge').textContent = count();
  $('#tot').textContent = count() + ' item' + (count()===1?'':'s');
  $('#send').disabled = !ids.length;
  $('#items').innerHTML = ids.length ? ids.map(id=>{
    const p = byId(id);
    const th = p.img ? `<img src="${p.img}" alt="">` : art(p.cat);
    return `<div class="it"><div class="th" style="--t:${tint(p.cat)}">${th}</div><div><h4>${p.name}</h4><small>${p.cat}</small><div class="q"><button data-dec="${id}" aria-label="Decrease">&minus;</button><b style="min-width:26px;text-align:center">${cart[id]}</b><button data-inc="${id}" aria-label="Increase">+</button></div></div><button class="rm" data-rm="${id}">Remove</button></div>`;
  }).join('') : '<div class="demptycart"><p>Your list is empty.<br>Add items from the shelf to get started.</p></div>';
}
const refresh = () => { save(); renderGrids(); renderCart(); };

/* ===== ACTIONS ===== */
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),1900); }
function setQty(id,d){ const n=qtyOf(id)+d; if(n<=0) delete cart[id]; else cart[id]=Math.min(n,99); refresh(); }
function openCart(o){ if(o) closeMenu(); $('#drawer').classList.toggle('on',o); $('#scrim').classList.toggle('on',o); $('#drawer').setAttribute('aria-hidden',!o); document.body.style.overflow=o?'hidden':''; }
function goShop(c, q=''){ cat=c; query=q; $('#q').value=q; renderChips(); renderGrids(true); $('#shop').scrollIntoView({behavior:'smooth'}); }

document.addEventListener('click', e=>{
  const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-rm],[data-cat],[data-cat-go],[data-reset]');
  if(!t) return;
  const d = t.dataset;
  if(d.add){ setQty(d.add,1); toast(byId(d.add).name + ' added to your list'); }
  else if(d.inc) setQty(d.inc,1);
  else if(d.dec) setQty(d.dec,-1);
  else if(d.rm){ delete cart[d.rm]; refresh(); }
  else if(d.cat){ cat=d.cat; renderChips(); renderGrids(true); }
  else if(d.catGo) goShop(d.catGo);
  else if('reset' in d) goShop('All');
});
$('#q').addEventListener('input', e=>{ query=e.target.value; renderGrids(true); });
$('#heroSearch').addEventListener('submit', e=>{ e.preventDefault(); goShop('All', $('#heroQ').value); });
$('#openCart').onclick = ()=>openCart(true);
$('#closeCart').onclick = $('#scrim').onclick = ()=>openCart(false);
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ openCart(false); closeMenu(); } });
$('#clear').onclick = ()=>{ if(!count()) return; cart={}; refresh(); toast('List cleared'); };

/* WhatsApp checkout */
$('#send').onclick = ()=>{
  const ids = Object.keys(cart); if(!ids.length) return;
  const name = $('#cName').value.trim(), note = $('#cNote').value.trim();
  const priced = ids.every(id=>byId(id).price!=null);
  let total = 0;
  const lines = ids.map(id=>{
    const p=byId(id), q=cart[id];
    if(p.price!=null) total += p.price*q;
    return `${p.name} -- ${q}` + (p.price!=null ? ` (${naira(p.price*q)})` : '');
  });
  const msg = [
    `Hello ${STORE.name},`,
    'I would like to enquire about these items:',
    '',
    '*My list*',
    ...lines,
    '',
    `*Total items:* ${count()}`,
    priced ? `*Estimated total:* ${naira(total)}` : 'Please confirm availability and prices.',
    ...(name || note ? [''] : []),
    ...(name ? [`*Name:* ${name}`] : []),
    ...(note ? [`*Note:* ${note}`] : []),
    '',
    '_Sent from the Stoprite website_'
  ].join('\n');
  window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
};

/* Maps */
$('#dirs').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(STORE.address);

/* Nav */
const hdr=$('#hdr'), links=$('#links'), burger=$('#burger');
const onScroll=()=>hdr.classList.toggle('solid', scrollY>40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
function closeMenu(){ hdr.classList.remove('menu'); document.body.style.overflow=''; links.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
burger.onclick = ()=>{ const o=links.classList.toggle('open'); hdr.classList.toggle('menu',o); document.body.style.overflow=o?'hidden':''; burger.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); };
links.addEventListener('click', e=>{ if(e.target.tagName==='A') closeMenu(); });

/* Scroll reveal */
const io = new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

if(getComputedStyle(document.documentElement).getPropertyValue('--hero-img').trim().startsWith('url')) $('#hero').classList.add('photo');
/* Init */
renderCats(); renderChips(); renderDeals(); renderGrids(); renderCart();
