"""Build the Shopify theme files for the Kenwood December landing page from concept.html."""
import json, re, pathlib
root = pathlib.Path(__file__).parent
s = (root / 'concept.html').read_text()
out = root / 'shopify'

def rep(src, a, b, count=1):
    assert src.count(a) == count, (src.count(a), a[:80])
    return src.replace(a, b)

# ---------------- CSS ----------------
css = s[s.index('<style>') + 7:s.index('</style>')]
css = re.sub(r'\.concept-bar\{.*?\n.*?\n.*?\n', '', css, count=1, flags=re.S)
css = rep(css, '.concept-bar b{background:#110d1c;color:#f6f3fb;padding:2px 8px;border-radius:999px;font-size:.7rem;letter-spacing:.04em}\n', '')
css = rep(css, 'header{top:calc(32px + env(safe-area-inset-top,0px))}\n#scrollBar{top:calc(32px + env(safe-area-inset-top,0px))}\n', '')
css = rep(css, '@media (max-width:600px){.concept-bar span{font-size:.7rem}header{top:calc(62px + env(safe-area-inset-top,0px))}#scrollBar{top:calc(62px + env(safe-area-inset-top,0px))}.hero{padding-top:170px!important}}\n', '')
assert 'concept-bar' not in css
css += '''
/* ---------- Shopify additions ---------- */
.product .art img{width:82%;height:82%;object-fit:contain;filter:drop-shadow(0 14px 18px rgba(0,0,0,.5))}
.product h3 a{color:inherit}
.btn[disabled]{opacity:.55;cursor:not-allowed}
.hero-card .art{max-width:220px;aspect-ratio:1/1;display:grid;place-items:center}
.hero-card .art img{width:100%;height:100%;object-fit:contain}
.form-ok.show,.form-err.show{display:block}
.form-err{display:none;color:#ff8a98;font-size:.85rem}
.count.ended{display:none}
.kwd-hide-hud .hud{display:none}
'''
(out / 'assets' / 'kenwood-december.css').write_text(css)

# ---------------- JS ----------------
js = s[s.index('<script>\n/* ================= content') + 8:s.rindex('</script>')]
a = js.index('const CAPS=['); b = js.index('const COLS_=')
js = js[:a] + '''const DATA=JSON.parse(document.getElementById('kwd-data').textContent);
const CAPS=DATA.caps;
const PROJ=[];
const GC={protect:0xe0344c,build:0xe8bd62,automate:0x3fae7a};
// prices arrive from Shopify in the smallest unit (cents)
const PRODUCTS=DATA.products.map(p=>({n:p.title,c:p.sku||'',o:Math.round((p.compare&&p.compare>p.price?p.compare:p.price)/100),p:Math.round(p.price/100),id:p.variant,url:p.url,img:p.image,avail:p.available,t:p.type}));
''' + js[b:]
js = rep(js, "const lek=n=>'Lek '+n.toLocaleString('en-US');", "const lek=n=>(DATA.currency||'Lek')+' '+n.toLocaleString('en-US');")
js = rep(js, "const pct=p=>Math.round((1-p.p/p.o)*100);", "const pct=p=>p.o>p.p?Math.round((1-p.p/p.o)*100):0;")
js = rep(js, "function appSVG(p){\n  const c=COLS_[p.col]||'#c9ccd3'", "function appSVG(p){\n  p={...p,t:guessType(p)};\n  const c=COLS_[p.col]||'#c9ccd3'")
js = rep(js, "function appSVG(p){", """function guessType(p){const s=(p.t+' '+p.n).toLowerCase();
  return /chef|robot|kvl|kvc|kzm/.test(s)?'mixer':/shtryd|juic|jmp/.test(s)?'juicer':/multipro|fdp|procesor/.test(s)?'processor':/sup|soup|cbl/.test(s)?'soup':/rrah|hmp|hand mixer/.test(s)?'handmixer':/ngroh|kettle|sjm/.test(s)?'kettle':/grir|chop|chp/.test(s)?'chopper':'stick'}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const art=p=>p.img?`<img src="${esc(p.img)}" alt="${esc(p.n)}" loading="lazy" width="600" height="600">`:appSVG(p);
function appSVG(p){""")
old_render = js[js.index('function renderProducts(mode){'):js.index('// savings bars')]
js = js.replace(old_render, '''function renderProducts(mode){
  const list=[...PRODUCTS].sort((a,b)=>mode==='low'?a.p-b.p:mode==='high'?b.p-a.p:(pct(b)-pct(a))||(b.o-b.p)-(a.o-a.p));
  prodEl.innerHTML=list.map(p=>`<article class="glass product">${pct(p)?`<span class="pct">−${pct(p)}%</span>`:''}<a class="art" href="${esc(p.url)}">${art(p)}</a><span class="code">${esc(p.c)}</span><h3><a href="${esc(p.url)}">${esc(p.n)}</a></h3>${p.o>p.p?`<span class="old">${lek(p.o)}</span>`:'<span class="old" style="visibility:hidden">.</span>'}<div class="row2"><span class="price">${lek(p.p)}</span><button class="btn ghost heart" type="button" aria-pressed="false" aria-label="Shto ${esc(p.n)} te të preferuarat">♡</button></div><button class="btn add" type="button" data-id="${p.id}" ${p.avail?'':'disabled'} style="margin-top:10px;justify-content:center">${p.avail?DATA.t.add:DATA.t.soldout}</button></article>`).join('');
  wire3D(prodEl);wireShop(prodEl);
}
// cart: Shopify AJAX API
const bagEl=document.getElementById('bagCount'),totEl=document.getElementById('bagTotal');
function showCart(c){bagEl.textContent=c.item_count;totEl.textContent=lek(Math.round(c.total_price/100))}
showCart(DATA.cart);
// wishlist hearts are kept in this browser only
let wish=[];try{wish=JSON.parse(localStorage.getItem('kwd-wish')||'[]')}catch(e){}
function wireShop(root){
  root.querySelectorAll('.add').forEach(b=>{if(b.dataset.w)return;b.dataset.w=1;b.addEventListener('click',async()=>{
    const t=b.textContent;b.disabled=true;
    try{const r=await fetch((window.Shopify&&Shopify.routes?Shopify.routes.root:'/')+'cart/add.js',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:[{id:+b.dataset.id,quantity:1}]})});
      if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.description||'error')}
      const c=await (await fetch((window.Shopify&&Shopify.routes?Shopify.routes.root:'/')+'cart.js')).json();showCart(c);b.textContent=DATA.t.added;
    }catch(e){b.textContent=DATA.t.error}
    setTimeout(()=>{b.textContent=t;b.disabled=false},1600)})});
  root.querySelectorAll('.heart').forEach(b=>{if(b.dataset.w)return;b.dataset.w=1;const id=b.closest('.product')?.querySelector('.add')?.dataset.id;
    const set=on=>{b.classList.toggle('on',on);b.textContent=on?'♥':'♡';b.setAttribute('aria-pressed',on)};set(wish.includes(id));
    b.addEventListener('click',()=>{const on=!wish.includes(id);wish=on?[...wish,id]:wish.filter(x=>x!==id);try{localStorage.setItem('kwd-wish',JSON.stringify(wish))}catch(e){}set(on)})});
}
document.querySelectorAll('#toolbar .btn').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#toolbar .btn').forEach(x=>x.classList.toggle('on',x===b));renderProducts(b.dataset.sort)}));
''')
js = rep(js, "const top5=[...PRODUCTS].sort((a,b)=>(b.o-b.p)-(a.o-a.p)).slice(0,6),maxS=top5[0].o-top5[0].p;",
         "const top5=PRODUCTS.filter(p=>p.o>p.p).sort((a,b)=>(b.o-b.p)-(a.o-a.p)).slice(0,6),maxS=top5.length?top5[0].o-top5[0].p:1;")
js = rep(js, "map(p=>`<div class=\"bar rv\"><span class=\"name\">${p.n} <span class=\"mono\" style=\"color:var(--dim);font-size:.75rem\">${p.c}</span></span>",
         "map(p=>`<div class=\"bar rv\"><span class=\"name\"><a href=\"${esc(p.url)}\">${esc(p.n)}</a> <span class=\"mono\" style=\"color:var(--dim);font-size:.75rem\">${esc(p.c)}</span></span>")
js = rep(js, 'const tiers=[["Nën 5,000 Lek","Dhurata të vogla, gëzim i madh",p=>p.p<5000],["5,000 – 10,000 Lek","Për kuzhinierin e familjes",p=>p.p>=5000&&p.p<=10000],["Mbi 10,000 Lek","Dhurata e madhe e vitit",p=>p.p>10000]];',
         'const B1=DATA.tiers.low,B2=DATA.tiers.high,n_=n=>n.toLocaleString("en-US");\nconst tiers=[[DATA.t.under+" "+n_(B1)+" "+(DATA.currency||"Lek"),DATA.t.tier1,p=>p.p<B1],[n_(B1)+" – "+n_(B2)+" "+(DATA.currency||"Lek"),DATA.t.tier2,p=>p.p>=B1&&p.p<=B2],[DATA.t.over+" "+n_(B2)+" "+(DATA.currency||"Lek"),DATA.t.tier3,p=>p.p>B2]];')
js = rep(js, "map(p=>`<li><span>${p.n} <span class=\"mono\" style=\"color:var(--dim);font-size:.72rem\">${p.c}</span></span><b>${lek(p.p)}</b></li>`)",
         "map(p=>`<li><span><a href=\"${esc(p.url)}\">${esc(p.n)}</a> <span class=\"mono\" style=\"color:var(--dim);font-size:.72rem\">${esc(p.c)}</span></span><b>${lek(p.p)}</b></li>`)")
js = rep(js, "function tickCount(){const now=new Date(),end=new Date(now.getFullYear(),11,31,23,59,59);let d=Math.max(0,end-now);",
         "const END=new Date(DATA.end);\nfunction tickCount(){const now=new Date(),end=isNaN(END)?new Date(now.getFullYear(),11,31,23,59,59):END;let d=Math.max(0,end-now);if(!d){document.querySelectorAll('[data-count],.count-label').forEach(e=>e.style.display='none');return}")
js = rep(js, "el.innerHTML=`<span class=\"idx mono\">0${i+1}</span><div class=\"tag\">${c.tag}</div><h3>${c.title}</h3><p>${c.desc}</p><ul>${c.items.map(x=>`<li>${x}</li>`).join('')}</ul>`;",
         "el.innerHTML=`<span class=\"idx mono\">0${i+1}</span><div class=\"tag\">${esc(c.tag)}</div><h3>${c.url?`<a href=\"${esc(c.url)}\">${esc(c.title)}</a>`:esc(c.title)}</h3><p>${esc(c.desc)}</p><ul>${c.items.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;")
js = rep(js, "{const cb=document.querySelector('.concept-bar'),hd=document.getElementById('top'),sb=document.getElementById('scrollBar');const fit=()=>{const h=cb.offsetHeight+'px';hd.style.top=h;sb.style.top=h};fit();addEventListener('resize',fit)}\n", '')
old_form = js[js.index("document.getElementById('form').addEventListener('submit'"):js.index('// binary ticker')]
js = js.replace(old_form, '')
js = rep(js, "const tick=document.getElementById('tick');\nsetInterval(()=>{tick.textContent=Array.from({length:8},()=>Math.random()>.5?1:0).join('')},450);", '')
js = rep(js, "`module 0${state.cap+1} / 06`", "`0${state.cap+1} / 0${CAPS.length}`")
# the featured card's add button is part of the static markup: wire it through the same handler
js = rep(js, "window.wire3D();renderProducts('save');wireShop(document);", "window.wire3D();renderProducts('save');wireShop(document);")
assert 'PRODUCTS=[{' not in js and 'concept' not in js.lower(), 'leftover concept data'
(out / 'assets' / 'kenwood-december.js').write_text(js)

# ---------------- section markup ----------------
m = s[s.index('<canvas id="stage"'):s.index('</footer>') + 9]
m = re.sub(r'<div class="concept-bar".*?</div>\n', '', m)
m = rep(m, '<a href="#hero" class="brand" aria-label="Kenwood Shqipëri">', '<a href="{{ routes.root_url }}" class="brand" aria-label="{{ shop.name | escape }}">')
m = rep(m, '<li><a href="#transporti">Transporti</a></li>', '<li><a href="#transporti">Transporti</a></li>\n      <li><a href="{{ routes.all_products_collection_url }}">{{ section.settings.shop_link_label | escape }}</a></li>')
m = rep(m, '<a href="#ofertat" class="btn nav-cta cart-cta">Shporta · <span id="bagCount">0</span> · <span id="bagTotal">Lek 0</span></a>',
        '<a href="{{ routes.cart_url }}" class="btn nav-cta cart-cta">Shporta · <span id="bagCount">{{ cart.item_count }}</span> · <span id="bagTotal">{{ cart.total_price | money_without_trailing_zeros }}</span></a>')
m = rep(m, '<div class="eyebrow rv">Ofertat e Dhjetorit</div>', '<div class="eyebrow rv">{{ section.settings.hero_eyebrow | escape }}</div>')
m = rep(m, '<h1 class="rv">Dhurata që gatuajnë.<br><span class="grad">Deri në −42%.</span></h1>', '<h1 class="rv">{{ section.settings.hero_title | escape }}<br><span class="grad">{{ section.settings.hero_title_accent | escape }}</span></h1>')
m = rep(m, '<p class="lead rv">Robotë kuzhine, blendera e grirëse Kenwood me çmime dhjetori. Transport në gjithë Shqipërinë, pagesë cash në dorë te korrieri.</p>', '<p class="lead rv">{{ section.settings.hero_text | escape }}</p>')
m = rep(m, '<div class="count-label rv">Oferta mbaron më 31 dhjetor</div>', '<div class="count-label rv">{{ section.settings.countdown_label | escape }}</div>')
m = rep(m, '<div class="ticker mono">❄ <em id="tick">dhjetor</em></div>', '<div class="ticker mono">❄ <em id="tick">{{ section.settings.hero_eyebrow | escape }}</em></div>')
fs = m.index('<section class="feature"'); fe = m.index('</section>', fs) + 10
m = m[:fs] + '''<section class="feature" id="dhurata-vitit" data-scene="assemble">
    {%- liquid
      assign fp = section.settings.featured_product
      if fp == blank
        assign fp = section.settings.collection.products.first
      endif
      assign fv = fp.selected_or_first_available_variant
    -%}
    <div class="wrap">
      <div>
        <div class="eyebrow rv">{{ section.settings.feature_eyebrow | escape }}</div>
        <h2 class="rv">{{ section.settings.feature_title | escape }}</h2>
        <p class="lead rv">{{ section.settings.feature_text | escape }}</p>
        <ul class="ticks rv">
          {%- for i in (1..3) -%}
            {%- capture k -%}feature_point_{{ i }}{%- endcapture -%}
            {%- if section.settings[k] != blank -%}<li>{{ section.settings[k] | escape }}</li>{%- endif -%}
          {%- endfor -%}
        </ul>
      </div>
      {%- if fp != blank -%}
      <div class="glass hero-card rv">
        {%- if fv.compare_at_price > fv.price -%}
          {%- assign saved = fv.compare_at_price | minus: fv.price -%}
          {%- assign pc = saved | times: 100.0 | divided_by: fv.compare_at_price | round -%}
          <span class="save">Kurseni {{ saved | money_without_trailing_zeros }} · −{{ pc }}%</span>
        {%- endif -%}
        {%- if fp.featured_image -%}<a class="art" href="{{ fp.url }}">{{ fp.featured_image | image_url: width: 600 | image_tag: loading: 'lazy', alt: fp.title }}</a>{%- endif -%}
        <div class="product-code mono" style="color:var(--dim);font-size:.8rem">{{ fv.sku | escape }}</div>
        <h3 style="font-size:1.6rem;font-weight:700"><a href="{{ fp.url }}">{{ fp.title | escape }}</a></h3>
        {%- if fv.compare_at_price > fv.price -%}<div><span class="old">{{ fv.compare_at_price | money_without_trailing_zeros }}</span></div>{%- endif -%}
        <div class="new">{{ fv.price | money_without_trailing_zeros }}</div>
        <button class="btn add" type="button" data-id="{{ fv.id }}" {% unless fv.available %}disabled{% endunless %} style="justify-self:start;margin-top:8px">{% if fv.available %}Shto në shportë →{% else %}{{ section.settings.t_soldout | escape }}{% endif %}</button>
      </div>
      {%- endif -%}
    </div>
  </section>''' + m[fe:]
m = rep(m, '<div class="eyebrow rv">Kategoritë</div>', '<div class="eyebrow rv">{{ section.settings.caps_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Gjashtë mënyra për ta bërë kuzhinën festë.</h2>', '<h2 class="rv">{{ section.settings.caps_title | escape }}</h2>')
m = rep(m, '<p class="rv">Nga robotët e kuzhinës te grirëset e vogla. Rrëshqit nëpër kategori dhe shiko secilën të ndizet.</p>', '<p class="rv">{{ section.settings.caps_text | escape }}</p>')
m = rep(m, '<div class="eyebrow rv">Të gjitha ofertat</div>', '<div class="eyebrow rv">{{ section.settings.offers_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Çmimet e dhjetorit.</h2>', '<h2 class="rv">{{ section.settings.offers_title | escape }}</h2>')
m = rep(m, '<p class="note rv">Produktet dhe çmimet sipas kenwoodal.com; ilustrimet e produkteve janë koncept.</p>', '{%- if section.settings.collection != blank -%}<p class="note rv"><a href="{{ section.settings.collection.url }}">{{ section.settings.offers_link_label | escape }} →</a></p>{%- endif -%}')
m = rep(m, '<div class="eyebrow rv">Kursimet më të mëdha</div>', '<div class="eyebrow rv">{{ section.settings.savings_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Ku kurseni më shumë këtë dhjetor.</h2>', '<h2 class="rv">{{ section.settings.savings_title | escape }}</h2>')
m = rep(m, '<div class="eyebrow rv">Udhëzuesi i dhuratave</div>', '<div class="eyebrow rv">{{ section.settings.guide_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Një dhuratë për çdo buxhet.</h2>', '<h2 class="rv">{{ section.settings.guide_title | escape }}</h2>')
m = rep(m, '<div class="eyebrow rv">Porosit pa merak</div>', '<div class="eyebrow rv">{{ section.settings.ship_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Dhuratat mbërrijnë para festave.</h2>', '<h2 class="rv">{{ section.settings.ship_title | escape }}</h2>')
info = m[m.index('<div class="info">'):m.index('</div>\n    </div>\n  </section>\n\n  <section class="news"')]
m = m.replace(info, '''<div class="info">
        {%- for i in (1..3) -%}
          {%- capture kb -%}info_{{ i }}_big{%- endcapture -%}{%- capture kt -%}info_{{ i }}_title{%- endcapture -%}{%- capture kx -%}info_{{ i }}_text{%- endcapture -%}
          <div class="glass rv"><b>{{ section.settings[kb] | escape }}</b><h3>{{ section.settings[kt] | escape }}</h3><p>{{ section.settings[kx] | escape }}</p></div>
        {%- endfor -%}
      ''')
m = rep(m, '<div class="eyebrow rv">Newsletter</div>', '<div class="eyebrow rv">{{ section.settings.news_eyebrow | escape }}</div>')
m = rep(m, '<h2 class="rv">Merrni ofertat e para.</h2>', '<h2 class="rv">{{ section.settings.news_title | escape }}</h2>')
m = rep(m, '<p class="lead rv">Ofertat e festave, produktet e reja dhe receta për tryezën e dhjetorit. Pa spam.</p>', '<p class="lead rv">{{ section.settings.news_text | escape }}</p>')
fs = m.index('<form class="glass newsform rv"'); fe = m.index('</form>') + 7
m = m[:fs] + '''{%- form 'customer', id: 'form', class: 'glass newsform rv' -%}
        <input type="hidden" name="contact[tags]" value="newsletter,dhjetor">
        <label>Email<input id="f-email" type="email" name="contact[email]" required autocomplete="email" placeholder="emri@shembull.com"></label>
        <label>Më interesojnë
          <select id="capSelect" name="contact[note][interes]"><option>Robotë kuzhine</option><option>Blendera</option><option>Grirëse</option><option>Të gjitha ofertat</option></select>
        </label>
        <button class="btn" type="submit" style="justify-self:start">Abonohu →</button>
        {%- if form.posted_successfully? -%}<div class="form-ok show" role="status">{{ section.settings.news_success | escape }}</div>{%- endif -%}
        {%- if form.errors -%}<div class="form-err show" role="alert">{{ form.errors | default_errors }}</div>{%- endif -%}
      {%- endform -%}''' + m[fe:]
m = rep(m, '<span>© <span id="yr"></span> Kenwood Shqipëri · Ofertat e Dhjetorit</span>\n    <span>Koncept dizajni · nuk është faqja zyrtare</span>',
        '<span>© <span id="yr"></span> {{ shop.name | escape }} · {{ section.settings.hero_eyebrow | escape }}</span>\n    <span><a href="{{ routes.root_url }}">{{ section.settings.shop_link_label | escape }}</a></span>')
assert 'demo' not in m.lower() and 'koncept' not in m.lower(), 'leftover demo text'

data = '''<script type="application/json" id="kwd-data">
{
  "end": {{ section.settings.end_date | json }},
  "currency": {{ section.settings.currency_label | json }},
  "tiers": {"low": {{ section.settings.tier_low | json }}, "high": {{ section.settings.tier_high | json }}},
  "cart": {"item_count": {{ cart.item_count | json }}, "total_price": {{ cart.total_price | json }}},
  "t": {
    "add": {{ section.settings.t_add | json }}, "added": {{ section.settings.t_added | json }},
    "error": {{ section.settings.t_error | json }}, "soldout": {{ section.settings.t_soldout | json }},
    "under": "Nën", "over": "Mbi",
    "tier1": {{ section.settings.tier1_sub | json }}, "tier2": {{ section.settings.tier2_sub | json }}, "tier3": {{ section.settings.tier3_sub | json }}
  },
  "caps": [
    {%- for block in section.blocks -%}
      {%- if block.type == 'category' -%}
      {"tag": {{ block.settings.tag | json }}, "group": {{ block.settings.group | json }}, "title": {{ block.settings.title | json }}, "desc": {{ block.settings.text | json }}, "url": {{ block.settings.link | json }}, "items": [{{ block.settings.item_1 | json }}, {{ block.settings.item_2 | json }}, {{ block.settings.item_3 | json }}]}{% unless forloop.last %},{% endunless %}
      {%- endif -%}
    {%- endfor -%}
  ],
  "products": [
    {%- for product in section.settings.collection.products limit: section.settings.products_limit -%}
      {%- assign v = product.selected_or_first_available_variant -%}
      {"title": {{ product.title | json }}, "sku": {{ v.sku | json }}, "price": {{ v.price | json }}, "compare": {{ v.compare_at_price | default: 0 | json }}, "variant": {{ v.id | json }}, "available": {{ v.available | json }}, "url": {{ product.url | json }}, "type": {{ product.type | json }}, "image": {% if product.featured_image %}{{ product.featured_image | image_url: width: 600 | json }}{% else %}null{% endif %}}{% unless forloop.last %},{% endunless %}
    {%- endfor -%}
  ]
}
</script>'''

def t(id, label, default, kind='text'):
    d = {"type": kind, "id": id, "label": label}
    if default != "":
        d["default"] = default
    return d

schema = {
  "name": "Kenwood Dhjetor 3D",
  "tag": "div",
  "class": "kwd-section",
  "settings": [
    {"type": "header", "content": "Oferta"},
    {"type": "collection", "id": "collection", "label": "Koleksioni i ofertave", "info": "Produktet me çmim krahasimi (compare-at) shfaqen me ulje."},
    {"type": "range", "id": "products_limit", "label": "Numri maksimal i produkteve", "min": 4, "max": 48, "step": 4, "default": 24},
    t("end_date", "Data e mbarimit të ofertës", "2026-12-31T23:59:59+01:00"),
    t("currency_label", "Monedha", "Lek"),
    t("shop_link_label", "Lidhja për dyqanin", "Dyqani"),
    {"type": "checkbox", "id": "show_hud", "label": "Shfaq panelin teknik 3D (HUD)", "default": False},
    {"type": "header", "content": "Hero"},
    t("hero_eyebrow", "Mbititull", "Ofertat e Dhjetorit"),
    t("hero_title", "Titulli", "Dhurata që gatuajnë."),
    t("hero_title_accent", "Titulli (ngjyrë)", "Deri në −42%."),
    t("hero_text", "Teksti", "Robotë kuzhine, blendera e grirëse Kenwood me çmime dhjetori. Transport në gjithë Shqipërinë, pagesë cash në dorë te korrieri.", "textarea"),
    t("countdown_label", "Teksti i numëruesit", "Oferta mbaron më 31 dhjetor"),
    {"type": "header", "content": "Dhurata e vitit"},
    {"type": "product", "id": "featured_product", "label": "Produkti kryesor", "info": "Bosh = produkti i parë i koleksionit."},
    t("feature_eyebrow", "Mbititull", "Dhurata e vitit"),
    t("feature_title", "Titulli", "Robot Chef XL. Ylli i tryezës së festave."),
    t("feature_text", "Teksti", "Tas 6.7 litra për brumëra, ëmbëlsira e gatime për gjithë familjen. Ulja më e madhe e dhjetorit.", "textarea"),
    t("feature_point_1", "Pika 1", "Tas 6.7 L për receta të mëdha festash"),
    t("feature_point_2", "Pika 2", "Kursim 25,000 Lek në dhjetor"),
    t("feature_point_3", "Pika 3", "Edhe Robot Chef 4.6L për Lek 29,000"),
    {"type": "header", "content": "Kategoritë"},
    t("caps_eyebrow", "Mbititull", "Kategoritë"),
    t("caps_title", "Titulli", "Gjashtë mënyra për ta bërë kuzhinën festë."),
    t("caps_text", "Teksti", "Nga robotët e kuzhinës te grirëset e vogla. Rrëshqit nëpër kategori dhe shiko secilën të ndizet.", "textarea"),
    {"type": "header", "content": "Ofertat"},
    t("offers_eyebrow", "Mbititull", "Të gjitha ofertat"),
    t("offers_title", "Titulli", "Çmimet e dhjetorit."),
    t("offers_link_label", "Lidhja e koleksionit", "Shiko gjithë koleksionin"),
    t("t_add", "Butoni: shto", "Shto në shportë"),
    t("t_added", "Butoni: u shtua", "U shtua ✓"),
    t("t_error", "Butoni: gabim", "Provo përsëri"),
    t("t_soldout", "Butoni: mbaroi", "Mbaroi"),
    {"type": "header", "content": "Kursimet"},
    t("savings_eyebrow", "Mbititull", "Kursimet më të mëdha"),
    t("savings_title", "Titulli", "Ku kurseni më shumë këtë dhjetor."),
    {"type": "header", "content": "Udhëzuesi i dhuratave"},
    t("guide_eyebrow", "Mbititull", "Udhëzuesi i dhuratave"),
    t("guide_title", "Titulli", "Një dhuratë për çdo buxhet."),
    {"type": "number", "id": "tier_low", "label": "Kufiri i parë i buxhetit", "default": 5000},
    {"type": "number", "id": "tier_high", "label": "Kufiri i dytë i buxhetit", "default": 10000},
    t("tier1_sub", "Nëntitulli 1", "Dhurata të vogla, gëzim i madh"),
    t("tier2_sub", "Nëntitulli 2", "Për kuzhinierin e familjes"),
    t("tier3_sub", "Nëntitulli 3", "Dhurata e madhe e vitit"),
    {"type": "header", "content": "Transporti"},
    t("ship_eyebrow", "Mbititull", "Porosit pa merak"),
    t("ship_title", "Titulli", "Dhuratat mbërrijnë para festave."),
    t("info_1_big", "Karta 1: numri", "200 L"), t("info_1_title", "Karta 1: titulli", "Transport në Tiranë"), t("info_1_text", "Karta 1: teksti", "Rrethet 300 L. Dërgesa në gjithë Shqipërinë."),
    t("info_2_big", "Karta 2: numri", "Cash"), t("info_2_title", "Karta 2: titulli", "Pagesa në dorë"), t("info_2_text", "Karta 2: teksti", "Paguani te korrieri kur merrni porosinë."),
    t("info_3_big", "Karta 3: numri", "100%"), t("info_3_title", "Karta 3: titulli", "Suport"), t("info_3_text", "Karta 3: teksti", "Kemi gjithçka që ju nevojitet, para dhe pas blerjes."),
    {"type": "header", "content": "Newsletter"},
    t("news_eyebrow", "Mbititull", "Newsletter"),
    t("news_title", "Titulli", "Merrni ofertat e para."),
    t("news_text", "Teksti", "Ofertat e festave, produktet e reja dhe receta për tryezën e dhjetorit. Pa spam.", "textarea"),
    t("news_success", "Mesazhi i suksesit", "Faleminderit! U abonuat me sukses."),
  ],
  "blocks": [{
    "type": "category", "name": "Kategori", "limit": 6,
    "settings": [
      t("tag", "Etiketa e shkurtër (shfaqet e madhe në 3D)", "Robotë"),
      t("title", "Titulli", "Robotë kuzhine"),
      t("text", "Përshkrimi", "", "textarea"),
      {"type": "url", "id": "link", "label": "Lidhja"},
      {"type": "select", "id": "group", "label": "Ngjyra", "default": "protect", "options": [{"value": "protect", "label": "E kuqe"}, {"value": "build", "label": "Ari"}, {"value": "automate", "label": "E gjelbër"}]},
      t("item_1", "Etiketa 1", ""), t("item_2", "Etiketa 2", ""), t("item_3", "Etiketa 3", ""),
    ]}],
  "max_blocks": 6,
  "presets": [{"name": "Kenwood Dhjetor 3D"}]
}

section = ('{{ \'kenwood-december.css\' | asset_url | stylesheet_tag }}\n'
  '<div class="{% unless section.settings.show_hud %}kwd-hide-hud{% endunless %}">\n'
  + m + '\n</div>\n' + data + '\n'
  + '\n'.join(l for l in s[s.index('<script src="https://cdnjs'):s.index('<script>\n/* ================= content')].splitlines() if l.strip()).replace('"></script>', '" defer></script>')
  + '\n<script src="{{ \'kenwood-december.js\' | asset_url }}" defer></script>\n\n{% schema %}\n'
  + json.dumps(schema, ensure_ascii=False, indent=2) + '\n{% endschema %}\n')
(out / 'sections' / 'kenwood-december.liquid').write_text(section)

# ---------------- template (default category blocks) ----------------
cats = [("Robotë","protect","Robotë kuzhine","Robot Chef dhe Robot Kuzhine për brumëra, ëmbëlsira e gatime të mëdha festash.",["Robot Chef XL","Robot Chef 4.6L","Robot Kuzhine KZM35"]),
 ("Blendera","build","Blendera & frulatorë","Blendera me gota, frulatorë dore 2 në 1 dhe 4 në 1, dhe Multipro Go Blend.",["Blender dore","Blender me 2 gota","Multipro Go"]),
 ("Grirëse","automate","Grirëse","Grirëse të vogla e të shpejta, me tas qelqi ose me dy tasa, për përgatitje të përditshme.",["CHP61","CHP62 qelqi","Me 2 tasa"]),
 ("Rrahëse","protect","Rrahëse dore","Rrahëse dore me ngjyra të gëzuara, për kremra e brumëra të shpejta.",["E kuqe","E gjelbër",""]),
 ("Shtrydhëse","build","Shtrydhëse slow","Shtrydhje e ngadaltë për lëngje të freskëta frutash e perimesh.",["JMP85","",""]),
 ("Supë","automate","Supë & ngrohëse","Paisja e supës CBL01 dhe ngrohësja SJM490 për ditët e ftohta të dhjetorit.",["CBL01","SJM490",""])]
blocks = {f"cat{i}": {"type": "category", "settings": {"tag": a, "group": g, "title": ti, "text": tx, "item_1": it[0], "item_2": it[1], "item_3": it[2]}} for i, (a, g, ti, tx, it) in enumerate(cats)}
tpl = {"layout": "kenwood-landing", "sections": {"main": {"type": "kenwood-december", "blocks": blocks, "block_order": list(blocks), "settings": {}}}, "order": ["main"]}
(out / 'templates' / 'page.dhjetor.json').write_text(json.dumps(tpl, ensure_ascii=False, indent=2) + '\n')

# ---------------- layout ----------------
(out / 'layout' / 'kenwood-landing.liquid').write_text('''<!doctype html>
<html lang="{{ request.locale.iso_code }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#110d1c">
  <title>{{ page_title }}{% unless page_title contains shop.name %} · {{ shop.name }}{% endunless %}</title>
  {%- if page_description %}<meta name="description" content="{{ page_description | escape }}">{% endif %}
  <link rel="canonical" href="{{ canonical_url }}">
  <meta property="og:title" content="{{ page_title | escape }}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{{ canonical_url }}">
  {%- if settings.favicon %}<link rel="icon" href="{{ settings.favicon | image_url: width: 64 }}">{% endif %}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
  {{ content_for_header }}
</head>
<body>
  {{ content_for_layout }}
</body>
</html>
''')
print('built')
