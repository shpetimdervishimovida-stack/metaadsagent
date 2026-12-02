
/* ================= content ================= */
const DATA=JSON.parse(document.getElementById('kwd-data').textContent);
const CAPS=DATA.caps;
const PROJ=[];
const GC={protect:0xe0344c,build:0xe8bd62,automate:0x3fae7a};
// prices arrive from Shopify in the smallest unit (cents)
const PRODUCTS=DATA.products.map(p=>({n:p.title,c:p.sku||'',o:Math.round((p.compare&&p.compare>p.price?p.compare:p.price)/100),p:Math.round(p.price/100),id:p.variant,url:p.url,img:p.image,avail:p.available,t:p.type}));
const COLS_={WH:"#f2f2f4",GY:"#8d9098",RD:"#d0273e",BK:"#2b2b30",SI:"#c9ccd3",GR:"#6f9a6a"};
const lek=n=>(DATA.currency||'Lek')+' '+n.toLocaleString('en-US');
const pct=p=>p.o>p.p?Math.round((1-p.p/p.o)*100):0;
function guessType(p){const s=(p.t+' '+p.n).toLowerCase();
  return /chef|robot|kvl|kvc|kzm/.test(s)?'mixer':/shtryd|juic|jmp/.test(s)?'juicer':/multipro|fdp|procesor/.test(s)?'processor':/sup|soup|cbl/.test(s)?'soup':/rrah|hmp|hand mixer/.test(s)?'handmixer':/ngroh|kettle|sjm/.test(s)?'kettle':/grir|chop|chp/.test(s)?'chopper':'stick'}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const art=p=>p.img?`<img src="${esc(p.img)}" alt="${esc(p.n)}" loading="lazy" width="600" height="600">`:appSVG(p);
function appSVG(p){
  p={...p,t:guessType(p)};
  const c=COLS_[p.col]||'#c9ccd3',d='#2b2b30',g='rgba(220,235,255,.55)';
  switch(p.t){
    case 'mixer':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="20" y="150" width="160" height="18" rx="9" fill="${c}"/><rect x="128" y="48" width="38" height="110" rx="14" fill="${c}"/><rect x="34" y="30" width="140" height="42" rx="21" fill="${c}"/><rect x="40" y="62" width="6" height="8" fill="#d0273e"/><line x1="82" y1="70" x2="82" y2="104" stroke="${d}" stroke-width="5"/><path d="M38 96 h92 l-10 52 h-72z" fill="#e6e8ec" stroke="#aeb2ba" stroke-width="2"/><ellipse cx="84" cy="96" rx="46" ry="7" fill="#d4d7dd"/></svg>`;
    case 'juicer':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="62" y="20" width="76" height="70" rx="14" fill="${g}" stroke="#aeb2ba"/><rect x="54" y="86" width="92" height="76" rx="16" fill="${c}"/><rect x="88" y="8" width="24" height="20" rx="4" fill="${d}"/><path d="M146 112 h22 v10 h-22z" fill="${d}"/><rect x="150" y="128" width="30" height="34" rx="6" fill="${g}" stroke="#aeb2ba"/></svg>`;
    case 'processor':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="52" y="112" width="96" height="50" rx="14" fill="${c}"/><rect x="62" y="40" width="76" height="76" rx="10" fill="${g}" stroke="#aeb2ba"/><rect x="58" y="32" width="84" height="14" rx="7" fill="${d}"/><circle cx="100" cy="138" r="8" fill="#d0273e"/></svg>`;
    case 'soup':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="58" y="38" width="84" height="100" rx="12" fill="${g}" stroke="#aeb2ba"/><path d="M62 92 h76 v42 h-76z" fill="#e8a040" opacity=".85"/><rect x="52" y="132" width="96" height="32" rx="12" fill="${c}"/><rect x="62" y="22" width="76" height="20" rx="8" fill="${d}"/><path d="M142 60 q24 10 0 46" fill="none" stroke="${d}" stroke-width="8"/></svg>`;
    case 'stick':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="84" y="8" width="32" height="84" rx="16" fill="${c}"/><rect x="92" y="28" width="16" height="10" rx="3" fill="#d0273e"/><rect x="94" y="90" width="12" height="54" fill="#c9ccd3"/><path d="M80 142 h40 l-6 22 h-28z" fill="#c9ccd3"/><rect x="134" y="100" width="40" height="64" rx="8" fill="${g}" stroke="#aeb2ba"/></svg>`;
    case 'kettle':return `<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M62 52 h76 l8 104 h-92z" fill="${c}"/><rect x="50" y="154" width="100" height="12" rx="6" fill="${d}"/><path d="M138 66 q34 18 4 70" fill="none" stroke="${d}" stroke-width="10"/><path d="M62 70 l-22 -10 l4 16z" fill="${c}"/><rect x="70" y="40" width="60" height="16" rx="8" fill="${d}"/><rect x="92" y="80" width="16" height="50" rx="8" fill="${g}"/></svg>`;
    case 'chopper':return `<svg viewBox="0 0 200 180" aria-hidden="true"><rect x="64" y="18" width="72" height="44" rx="18" fill="${c}"/><rect x="92" y="28" width="16" height="8" rx="3" fill="#d0273e"/><path d="M58 64 h84 l-8 92 h-68z" fill="${g}" stroke="#aeb2ba" stroke-width="2"/><rect x="96" y="70" width="8" height="64" fill="#c9ccd3"/><path d="M78 118 l44 -8" stroke="#c9ccd3" stroke-width="5"/></svg>`;
    case 'handmixer':return `<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M36 64 q0 -40 60 -40 h40 q30 0 30 28 v14 q0 18 -24 18 h-82 q-24 0 -24 -20z" fill="${c}"/><path d="M118 40 q30 -6 34 20" fill="none" stroke="${d}" stroke-width="10"/><line x1="72" y1="84" x2="72" y2="150" stroke="#c9ccd3" stroke-width="5"/><line x1="104" y1="84" x2="104" y2="150" stroke="#c9ccd3" stroke-width="5"/><ellipse cx="72" cy="150" rx="10" ry="16" fill="none" stroke="#c9ccd3" stroke-width="4"/><ellipse cx="104" cy="150" rx="10" ry="16" fill="none" stroke="#c9ccd3" stroke-width="4"/></svg>`;
  }
}
const prodEl=document.getElementById('products');
function renderProducts(mode){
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
// savings bars
const top5=PRODUCTS.filter(p=>p.o>p.p).sort((a,b)=>(b.o-b.p)-(a.o-a.p)).slice(0,6),maxS=top5.length?top5[0].o-top5[0].p:1;
document.getElementById('bars').innerHTML=top5.map(p=>`<div class="bar rv"><span class="name"><a href="${esc(p.url)}">${esc(p.n)}</a> <span class="mono" style="color:var(--dim);font-size:.75rem">${esc(p.c)}</span></span><span class="val">−${lek(p.o-p.p)}</span><span class="track"><i style="width:${(p.o-p.p)/maxS*100}%"></i></span></div>`).join('');
// gift guide by budget
const B1=DATA.tiers.low,B2=DATA.tiers.high,n_=n=>n.toLocaleString("en-US");
const tiers=[[DATA.t.under+" "+n_(B1)+" "+(DATA.currency||"Lek"),DATA.t.tier1,p=>p.p<B1],[n_(B1)+" – "+n_(B2)+" "+(DATA.currency||"Lek"),DATA.t.tier2,p=>p.p>=B1&&p.p<=B2],[DATA.t.over+" "+n_(B2)+" "+(DATA.currency||"Lek"),DATA.t.tier3,p=>p.p>B2]];
document.getElementById('guide').innerHTML=tiers.map(([h,sub,f])=>`<div class="glass tier rv"><h3>${h}</h3><div class="sub">${sub}</div><ul>${PRODUCTS.filter(f).sort((a,b)=>a.p-b.p).map(p=>`<li><span><a href="${esc(p.url)}">${esc(p.n)}</a> <span class="mono" style="color:var(--dim);font-size:.72rem">${esc(p.c)}</span></span><b>${lek(p.p)}</b></li>`).join('')}</ul></div>`).join('');
// countdown to 31 December, 23:59:59 local time
const END=new Date(DATA.end);
function tickCount(){const now=new Date(),end=isNaN(END)?new Date(now.getFullYear(),11,31,23,59,59):END;let d=Math.max(0,end-now);if(!d){document.querySelectorAll('[data-count],.count-label').forEach(e=>e.style.display='none');return}const D=Math.floor(d/864e5);d-=D*864e5;const H=Math.floor(d/36e5);d-=H*36e5;const M=Math.floor(d/6e4);d-=M*6e4;const S=Math.floor(d/1e3);
  document.querySelectorAll('[data-count]').forEach(c=>{c.querySelector('[data-d]').textContent=String(D).padStart(2,'0');c.querySelector('[data-h]').textContent=String(H).padStart(2,'0');c.querySelector('[data-m]').textContent=String(M).padStart(2,'0');c.querySelector('[data-s]').textContent=String(S).padStart(2,'0')})}
tickCount();setInterval(tickCount,1000);
function wire3D(r){if(window.wire3D)window.wire3D(r)}

const capList=document.getElementById('capList');
CAPS.forEach((c,i)=>{
  const el=document.createElement('article');
  el.className='cap glass rv';el.dataset.group=c.group;el.dataset.i=i;
  el.innerHTML=`<span class="idx mono">0${i+1}</span><div class="tag">${esc(c.tag)}</div><h3>${c.url?`<a href="${esc(c.url)}">${esc(c.title)}</a>`:esc(c.title)}</h3><p>${esc(c.desc)}</p><ul>${c.items.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  capList.appendChild(el);
});
const rail=document.getElementById('projRail')||document.createElement('div');
PROJ.forEach((p,i)=>{
  rail.insertAdjacentHTML('beforeend',`<article class="glass proj rv" style="--c:var(--${p.g})"><div class="k mono"><span>P-0${i+1}</span><span>${p.k}</span></div><div><h3>${p.t}</h3><p>${p.d}</p><div class="bar"></div></div></article>`);
});
const capLabel=document.createElement('div');capLabel.className='cap-label';capLabel.innerHTML='<div class="big"></div><div class="small mono"></div>';document.body.appendChild(capLabel);

/* ================= UI behaviour ================= */
document.getElementById('yr').textContent=new Date().getFullYear();
const header=document.getElementById('top');
const nav=document.getElementById('nav'),menuBtn=document.getElementById('menuBtn');
menuBtn.onclick=()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o)};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});

const sections=[...document.querySelectorAll('main section')];
const rp=document.getElementById('railProgress');
sections.forEach(s=>rp.insertAdjacentHTML('beforeend',`<a href="#${s.id}" aria-label="${s.id}"></a>`));
const dots=[...rp.children];

// tilt on project cards
document.querySelectorAll('.proj').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg)`});
  c.addEventListener('pointerleave',()=>c.style.transform='');
});

// binary ticker


/* ================= state from scroll ================= */
const state={assemble:0,cap:-1,mode:'hero',mx:0,my:0,f:0,burst:0};
const bar=document.getElementById('scrollBar');
const capEls=[...document.querySelectorAll('.cap')];
function onScroll(){
  const y=scrollY,vh=innerHeight;
  header.classList.toggle('scrolled',y>40);
  // assemble progress: 0 at top, 1 by the end of the about section
  const about=document.getElementById('dhurata-vitit');
  state.assemble=Math.min(1,Math.max(0,y/(about.offsetTop+about.offsetHeight*.4)));
  // current section
  let cur=0;sections.forEach((s,i)=>{if(s.offsetTop-vh*.5<=y)cur=i});
  state.mode=sections[cur].dataset.scene;
  // continuous progress: 0 = hero centred, 1 = about centred, ...
  const mid=y+vh/2,hold=sections.map(s=>{const h=Math.min(s.offsetHeight,vh)/2;return[s.offsetTop+h,s.offsetTop+s.offsetHeight-h]});
  let f=0;for(let i=0;i<hold.length;i++){if(mid>=hold[i][0])f=i;if(i<hold.length-1&&mid>hold[i][1])f=i+Math.min(1,(mid-hold[i][1])/Math.max(1,hold[i+1][0]-hold[i][1]))}
  state.f=f;
  bar.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-vh)})`;
  dots.forEach((d,i)=>d.classList.toggle('on',i===cur));
  // active capability = card closest to viewport centre
  state.cap=-1;let best=1e9;
  if(state.mode==='caps'){capEls.forEach((c,i)=>{const r=c.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-vh/2);if(d<best&&d<vh*.45){best=d;state.cap=i}})}
  capEls.forEach((c,i)=>c.classList.toggle('active',i===state.cap));
  capLabel.classList.toggle('show',state.cap>=0);
  if(state.cap>=0){capLabel.querySelector('.big').textContent=CAPS[state.cap].tag;capLabel.querySelector('.small').textContent=`0${state.cap+1} / 0${CAPS.length}`}
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
addEventListener('pointermove',e=>{state.mx=e.clientX/innerWidth*2-1;state.my=e.clientY/innerHeight*2-1;state.hover=e.pointerType==='mouse'});
document.addEventListener('pointerleave',()=>state.hover=false);
capEls.forEach((c,i)=>c.addEventListener('click',()=>c.scrollIntoView({behavior:'smooth',block:'center'})));
onScroll();


/* ================= 3D buttons ================= */
(function(){
  const reduceBtn=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLS=['#ff5468','#e8bd62','#3fae7a','#f6f3fb','#7a63ad'];
  window.wire3D=function(root){(root||document).querySelectorAll('.btn,.menu-btn').forEach(b=>{if(b.dataset.w3)return;b.dataset.w3=1;
    b.addEventListener('pointermove',e=>{
      const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      b.style.setProperty('--px',x*100+'%');b.style.setProperty('--py',y*100+'%');
      if(!reduceBtn){b.style.setProperty('--ry',(x-.5)*18+'deg');b.style.setProperty('--rx',(.5-y)*22+'deg')}
    });
    b.addEventListener('pointerleave',()=>{b.style.setProperty('--rx','0deg');b.style.setProperty('--ry','0deg');b.classList.remove('pressed')});
    b.addEventListener('pointerdown',e=>{
      b.classList.add('pressed');
      const r=b.getBoundingClientRect();
      const rp=document.createElement('span');rp.className='ripple';rp.style.left=(e.clientX-r.left)+'px';rp.style.top=(e.clientY-r.top)+'px';
      b.appendChild(rp);setTimeout(()=>rp.remove(),700);
    });
    const release=()=>b.classList.remove('pressed');
    b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);
    b.addEventListener('click',e=>{
      if(typeof state!=='undefined')state.burst=1;
      if(reduceBtn)return;
      const r=b.getBoundingClientRect(),cx=e.clientX||r.left+r.width/2,cy=e.clientY||r.top+r.height/2;
      for(let i=0;i<14;i++){
        const s=document.createElement('span');s.className='shard';
        const a=Math.random()*Math.PI*2,d=40+Math.random()*70;
        s.style.cssText=`left:${cx}px;top:${cy}px;background:${COLS[i%COLS.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-20}px;--dz:${(Math.random()*160-40)}px;--ax:${Math.random()};--ay:${Math.random()};--rot:${200+Math.random()*400}deg;animation-delay:${Math.random()*40}ms`;
        document.body.appendChild(s);setTimeout(()=>s.remove(),1000);
      }
    });
    b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){b.classList.add('pressed');setTimeout(()=>b.classList.remove('pressed'),140)}});
  })};
  window.wire3D();renderProducts('save');wireShop(document);

})();

/* ================= 6DoF content + device tilt ================= */
(function(){
  const reduceUI=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // phones: tilt the device to steer
  function onOri(e){if(e.gamma==null)return;state.mx=Math.max(-1,Math.min(1,e.gamma/30));state.my=Math.max(-1,Math.min(1,(e.beta-45)/30))}
  addEventListener('deviceorientation',onOri);
  addEventListener('pointerdown',function ask(){
    if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function')DeviceOrientationEvent.requestPermission().catch(()=>{});
    removeEventListener('pointerdown',ask);
  });
  if(reduceUI)return;
  // every section's content swings in 3D as it enters and leaves the screen
  const wraps=[...document.querySelectorAll('main section > .wrap')];
  let sm=0,sy=0;
  function loop(){
    const vh=innerHeight;sm+=(state.mx-sm)*.06;sy+=(state.my-sy)*.06;
    wraps.forEach(w=>{
      const r=w.getBoundingClientRect();let p=0;
      if(r.top>vh*.5)p=(r.top-vh*.5)/vh;else if(r.bottom<vh*.5)p=(r.bottom-vh*.5)/vh;
      p=Math.max(-1.2,Math.min(1.2,p));
      w.style.transform=`rotateX(${-p*16+sy*-2}deg) rotateY(${sm*3}deg) rotateZ(${p*1.6}deg) translate3d(${sm*-8}px,0,${-Math.abs(p)*240}px)`;
    });
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
/* ================= Three.js scene ================= */
(function(){
  const canvas=document.getElementById('stage');
  let renderer;
  try{ if(!window.THREE) throw 0; renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true}); }
  catch(e){ canvas.remove(); document.body.insertAdjacentHTML('afterbegin','<div class="stage-fallback"></div>'); return; }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=THREE.sRGBEncoding;
  const scene=new THREE.Scene();
  const BG=new THREE.Color(0x110d1c).convertSRGBToLinear();scene.fog=new THREE.FogExp2(BG,.034);scene.background=BG;
  const rig=new THREE.Group();scene.add(rig);
  const cam=new THREE.PerspectiveCamera(42,1,.1,260);
  cam.position.set(0,0,14);rig.add(cam);

  scene.add(new THREE.AmbientLight(0xb8b0d8,.6));
  const key=new THREE.DirectionalLight(0xffffff,1.15);key.position.set(5,8,6);rig.add(key);rig.add(key.target);
  const rim=new THREE.PointLight(0x9fd0ff,2.4,40);rim.position.set(-6,-3,5);rig.add(rim);
  const rim2=new THREE.PointLight(0x2f9a6b,1.4,40);rim2.position.set(6,-4,-3);rig.add(rim2);
  const rim3=new THREE.PointLight(0xe8bd62,1.2,40);rim3.position.set(0,6,2);rig.add(rim3);

  const root=new THREE.Group();rig.add(root);

  /* ---------- rnd helpers ---------- */
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const C={gold:new THREE.Color(0xe8bd62),snow:new THREE.Color(0xf6f3fb),ice:new THREE.Color(0x9fd0ff),red:new THREE.Color(0xe0344c),pine:new THREE.Color(0x2f9a6b),trunk:new THREE.Color(0x8a5a2b),silver:new THREE.Color(0xd5d8de),steel:new THREE.Color(0xa9aeb8),protect:new THREE.Color(0xe0344c),build:new THREE.Color(0xe8bd62),automate:new THREE.Color(0x2f9a6b),accent:new THREE.Color(0x9fd0ff),dim:new THREE.Color(0x2c2442),white:new THREE.Color(0xf6f3fb)};
  const GROUPS=['protect','build','automate','protect','build','automate'];

  /* ---------- formations: one per section ---------- */
  const N=729;
  const F=[]; // each: {pos:[V], col:(i,ctx)=>Color, scale:number}
  // helper: any list of {p,c} points → exactly N pieces
  function fit(list){const pos=[],col=[];for(let i=0;i<N;i++){const k=Math.floor(i*list.length/N);let p=list[k].p.clone();if(N>list.length&&i>0&&Math.floor((i-1)*list.length/N)===k)p.add(V((rnd()-.5)*.08,(rnd()-.5)*.08,(rnd()-.5)*.08));pos.push(p);col.push(list[k].c)}return{pos,colA:col}}
  const circ=(n,r,z,c,y0=0,x0=0)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return{p:V(x0+Math.cos(a)*r,y0+Math.sin(a)*r,z),c}});
  // 0 HERO — a snowflake
  const S0=[];
  for(let arm=0;arm<6;arm++){const a=arm/6*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
    for(let k=0;k<34;k++){const r=.2+k*.075;for(const z of[-.07,.07])S0.push({p:V(ca*r,sa*r,z),c:'snow'})}
    [[.9,.55],[1.5,.7],[2.1,.5]].forEach(([r0,len])=>{for(const sd of[1,-1]){const b2=a+sd*Math.PI/3;for(let k=1;k<=9;k++){const t=k/9*len;for(const z of[-.07,.07])S0.push({p:V(ca*r0+Math.cos(b2)*t,sa*r0+Math.sin(b2)*t,z),c:k>7?'gold':'ice'})}}})}
  S0.push(...circ(30,.35,0,'gold'),...circ(18,.18,.05,'snow'));
  F.push(fit(S0));F[0].scale=.78;
  // 1 GIFT OF THE YEAR — a stand mixer, side view, extruded
  const M1=[];const box=(x0,x1,y0,y1,c,zs=[-.45,0,.45])=>{for(let x=x0;x<=x1+1e-6;x+=.17)for(let y=y0;y<=y1+1e-6;y+=.17)for(const z of zs){const edge=x-x0<.17||x1-x<.17||y-y0<.17||y1-y<.17||Math.abs(z)>.3;if(edge)M1.push({p:V(x,y,z),c})}};
  box(-1.8,1.8,-2.1,-1.75,'silver');box(.95,1.65,-1.75,1.1,'silver');box(-1.45,1.75,.85,1.55,'silver');
  for(let k=0;k<6;k++)M1.push({p:V(-1.42,1.0+k*.1,.48),c:'red'});
  for(let r=0;r<9;r++){const t=r/8,y=-1.65+t*1.35,rad=.45+Math.sin(t*Math.PI/2)*.75;M1.push(...circ(Math.round(12+rad*18),rad,0,r===8?'gold':'steel').map(o=>({p:V(-.3+o.p.x,y,o.p.y),c:o.c})))}
  for(let k=0;k<10;k++)M1.push({p:V(-.3,.8-k*.15,0),c:'steel'});
  F.push(fit(M1));F[1].scale=.8;
  // 2 CATEGORIES — six modules (one per category)
  F.push({pos:Array.from({length:N},(_,i)=>{const c=i%6,j=Math.floor(i/6);return V(((c%3)-1)*1.55+(j%5-2)*.2,(c<3?.8:-.8)+(Math.floor(j/5)%5-2)*.2,(Math.floor(j/25)-2)*.2)}),
    col:(i,ctx)=>{const c=i%6;const base=C[GROUPS[c]];if(ctx.cap<0)return base;return c===ctx.cap?C.white.clone().lerp(base,.35):base.clone().lerp(C.dim,.7)},scale:.85});
  // 3 OFFERS — a gift box with a bow
  const B3=[];const hb=1.1;
  for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const u=i/6*hb,w=j/6*hb;
    [[u,w,hb],[u,w,-hb],[u,hb,w],[u,-hb,w],[hb,u,w],[-hb,u,w]].forEach(([x,y,z])=>{const rib=Math.abs(x)<.2||Math.abs(z)<.2;B3.push({p:V(x,y-.3,z),c:rib?'gold':'red'})})}
  for(const sd of[1,-1])for(let k=0;k<40;k++){const a=k/40*Math.PI*2;B3.push({p:V(sd*(.45+Math.cos(a)*.42),hb-.3+.35+Math.sin(a)*.3,sd*.05),c:'gold'})}
  F.push(fit(B3));F[3].scale=.8;
  // 4 SAVINGS — "-42%" in pieces
  const GL={'-':['00000','00000','00000','11111','00000','00000','00000'],'4':['00010','00110','01010','10010','11111','00010','00010'],'2':['01110','10001','00001','00010','00100','01000','11111'],'%':['11001','11010','00010','00100','01000','01011','10011']};
  const T4=[];['-','4','2','%'].forEach((ch,ci)=>GL[ch].forEach((row,r)=>[...row].forEach((v,c)=>{if(v==='1')for(let a2=0;a2<3;a2++)for(let b2=0;b2<3;b2++)for(const z of[-.08,.08])T4.push({p:V((ci*6+c-11.5)*.36+(a2-1)*.11,(3-r)*.36+(b2-1)*.11,z),c:ch==='%'?'gold':'red'})})));
  F.push(fit(T4));F[4].scale=.62;
  // 5 GIFT GUIDE — a Christmas tree with a star
  const T5=[];for(let k=0;k<26;k++){const t=k/25,y=-2+t*3.9,tier=(t*4)%1,rad=(1-t)*1.9*(.72+.28*(1-tier))+.06;const n=Math.max(6,Math.round(rad*26));
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2+k*.3;T5.push({p:V(Math.cos(a)*rad,y,Math.sin(a)*rad),c:(i+k)%9===0?((i+k)%2?'red':'gold'):'pine'})}}
  for(let k=0;k<5;k++)T5.push(...circ(8,.18,0,'gold',0).map(o=>({p:V(o.p.x,-2.15-k*.08,o.p.y),c:'trunk'})));
  for(let k=0;k<10;k++){const a=Math.PI/2+k/10*Math.PI*2,r=k%2?.14:.32;T5.push({p:V(Math.cos(a)*r,2.15+Math.sin(a)*r,0),c:'gold'})}
  F.push(fit(T5));F[5].scale=.8;
  // 6 DELIVERY — a Christmas bauble
  const O6=[];for(let i=0;i<620;i++){const y=1-2*(i+.5)/620,r=Math.sqrt(1-y*y),a=i*2.39996;O6.push({p:V(Math.cos(a)*r*1.6,y*1.6,Math.sin(a)*r*1.6),c:Math.abs(y)<.14?'gold':(Math.abs(y-.45)<.05||Math.abs(y+.45)<.05)?'snow':'red'})}
  for(let k=0;k<4;k++)O6.push(...circ(14,.28,0,'gold').map(o=>({p:V(o.p.x,1.62+k*.09,o.p.y),c:'gold'})));
  O6.push(...circ(16,.18,0,'gold',2.05));
  F.push(fit(O6));F[6].scale=.8;
  // 7 NEWSLETTER — a star
  const ST=[];for(let k=0;k<10;k++){const a=Math.PI/2+k/10*Math.PI*2,r=k%2?.95:2.2;ST.push([Math.cos(a)*r,Math.sin(a)*r])}
  const inStar=(x,y)=>{let c=false;for(let i=0,j=ST.length-1;i<ST.length;j=i++){const[xi,yi]=ST[i],[xj,yj]=ST[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c};
  const S7=[];for(let x=-2.3;x<=2.3;x+=.15)for(let y=-2.1;y<=2.3;y+=.15)if(inStar(x,y))for(const z of[-.08,.08])S7.push({p:V(x,y,z),c:'gold'});
  for(let k=0;k<10;k++){const[a1,b1]=ST[k],[a2,b2]=ST[(k+1)%10];for(let t=0;t<1;t+=.08)S7.push({p:V(a1+(a2-a1)*t,b1+(b2-b1)*t,.16),c:'snow'})}
  F.push(fit(S7));F[7].scale=.8;
  // colour functions for the fitted shapes
  F.forEach(f=>{if(!f.col){const cs=f.cols||f.colA;f.col=i=>C[cs[i]]||C.build}});

  // per-section placement of the whole formation (desktop / mobile)
  const mobile=()=>innerWidth<980;
  const L=[
    ()=>mobile()?{x:0,y:-3.6,z:-3,s:.6,ry:0,rx:0}:{x:3.9,y:-.1,z:-1,s:1,ry:0,rx:0},
    ()=>mobile()?{x:0,y:3.2,z:-6,s:.55,ry:-.4,rx:.1}:{x:.15,y:.1,z:-8,s:.72,ry:-.5,rx:.1},
    ()=>mobile()?{x:0,y:3.4,z:-5,s:.5,ry:-.2,rx:.12}:{x:3.4,y:.3,z:0,s:.95,ry:-.32,rx:.12},
    ()=>mobile()?{x:0,y:3.4,z:-8,s:.55,ry:.5,rx:.25}:{x:0,y:3,z:-9,s:.85,ry:.6,rx:.3},
    ()=>mobile()?{x:0,y:3.2,z:-7,s:.5,ry:0,rx:0}:{x:4.6,y:.1,z:-5,s:.8,ry:-.35,rx:0},
    ()=>mobile()?{x:0,y:3.2,z:-7,s:.55,ry:0,rx:.1}:{x:3.6,y:2.4,z:-9,s:.8,ry:0,rx:.1},
    ()=>mobile()?{x:0,y:3.4,z:-7,s:.55,ry:0,rx:.1}:{x:4,y:1.8,z:-8,s:.8,ry:0,rx:.15},
    ()=>mobile()?{x:0,y:3.6,z:-8,s:.55,ry:0,rx:0}:{x:.2,y:2.9,z:-10,s:.7,ry:.2,rx:0},
  ];

  /* ---------- the pieces (instanced) ---------- */
  const pieceG=new THREE.BoxGeometry(.2,.2,.2);
  const pieceM=new THREE.MeshStandardMaterial({roughness:.35,metalness:.45,emissive:0x100a1c,emissiveIntensity:1});
  const pieces=new THREE.InstancedMesh(pieceG,pieceM,N);
  pieces.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  root.add(pieces);
  // a few large frames that outline the pieces' current shape
  const P=Array.from({length:N},()=>({d:rnd(),arc:V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(1+rnd()*2.2),rot:V(rnd()*6,rnd()*6,rnd()*6),spin:V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(4),sz:.6+rnd()*.8}));
  const dummy=new THREE.Object3D(),pa=new THREE.Vector3(),colA=new THREE.Color(),colB=new THREE.Color();
  for(let i=0;i<N;i++)pieces.setColorAt(i,F[0].col(i,state));

  /* ---------- the world: a tunnel the camera flies through ---------- */
  const D=16, SECTIONS=8, LEN=D*(SECTIONS-1)+40;           // world units per section
  const world=new THREE.Group();scene.add(world);
  const PAL=[0xe0344c,0xe8bd62,0x2f9a6b,0x9fd0ff];
  const big=innerWidth<700?.75:1;
  // tunnel frames: hexagons and squares you pass through
  const frames=[];
  for(let z=10,i=0;z>-LEN;z-=7,i++){
    const hex=i%2===0;
    const g=new THREE.TorusGeometry(hex?10.5:12,hex?.03:.02,4,hex?6:4);
    const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:PAL[i%4],transparent:true,opacity:.35,fog:true}));
    m.position.z=z;m.rotation.z=hex?0:Math.PI/4;m.userData={base:m.rotation.z,dir:i%2?1:-1};world.add(m);frames.push(m);
  }
  // floating shapes all through the tunnel
  const GEOS=[()=>new THREE.IcosahedronGeometry(1.2*big,0),()=>new THREE.TorusKnotGeometry(.8*big,.24*big,100,12),()=>new THREE.OctahedronGeometry(1.1*big,0),
    ()=>new THREE.DodecahedronGeometry(1.1*big,0),()=>new THREE.TorusGeometry(1*big,.16*big,12,48),()=>new THREE.TetrahedronGeometry(1.2*big,0),
    ()=>new THREE.ConeGeometry(.85*big,1.7*big,6),()=>new THREE.CylinderGeometry(.75*big,.75*big,1.5*big,6),()=>new THREE.BoxGeometry(1.4*big,1.4*big,1.4*big)];
  const shapes=[];
  const nShapes=innerWidth<700?26:44;
  for(let i=0;i<nShapes;i++){
    const geo=GEOS[i%GEOS.length](),c=PAL[i%4];
    const g=new THREE.Group();
    g.add(new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:0x1d1630,metalness:.3,roughness:.15,clearcoat:1,transparent:true,opacity:.35,emissive:c,emissiveIntensity:.1})));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,20),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.6})));
    const a=rnd()*Math.PI*2,r=5.5+rnd()*5;
    g.position.set(Math.cos(a)*r*1.25,Math.sin(a)*r*.75,8-rnd()*LEN);
    const sc=.6+rnd()*1.1;g.scale.setScalar(sc);
    g.userData={spin:V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(1.2),bob:rnd()*6,y:g.position.y};
    world.add(g);shapes.push(g);
  }
  // data streams: light streaks running along the tunnel
  const nStreak=innerWidth<700?70:140,sp=new Float32Array(nStreak*6),streakData=[];
  for(let i=0;i<nStreak;i++){const a=rnd()*Math.PI*2,r=4+rnd()*8;streakData.push({x:Math.cos(a)*r*1.3,y:Math.sin(a)*r*.8,z:10-rnd()*LEN,l:1.5+rnd()*4,v:6+rnd()*14})}
  const streakGeo=new THREE.BufferGeometry();streakGeo.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const streaks=new THREE.LineSegments(streakGeo,new THREE.LineBasicMaterial({color:0xf6f3fb,transparent:true,opacity:.45,blending:THREE.AdditiveBlending}));
  world.add(streaks);
  // binary particle field filling the tunnel
  function glyph(ch){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.font='600 44px Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,32,34);return new THREE.CanvasTexture(c)}
  const fields=[];
  ['❄','•'].forEach((ch,k)=>{
    const n=innerWidth<700?700:1500,pos=new Float32Array(n*3);
    for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=3+rnd()*15;pos[i*3]=Math.cos(a)*r*1.3;pos[i*3+1]=Math.sin(a)*r*.8;pos[i*3+2]=14-rnd()*(LEN+20)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const p=new THREE.Points(g,new THREE.PointsMaterial({size:.3,map:glyph(ch),transparent:true,opacity:.5,depthWrite:false,color:k?0xf6f3fb:0xc3bdd3,blending:THREE.AdditiveBlending}));
    p.userData.pos=pos;p.userData.sp=k?1.6:.9;world.add(p);fields.push(p);
  });
  // floor and ceiling lattices running the full length
  const grids=[-8.2,7].map((y,i)=>{const g=new THREE.GridHelper(LEN+60,Math.round((LEN+60)/2),0x2c2348,0x1a1430);g.scale.x=.5;g.position.set(0,y,-LEN/2+10);g.material.transparent=true;g.material.opacity=i?.12:.28;world.add(g);return g});

  /* ---------- baubles hanging along the tunnel ---------- */
  const tesseracts=[];const tmpV=new THREE.Vector3();
  const BC=[0xe0344c,0xe8bd62,0x7a63ad,0x2f9a6b];
  for(let k=0;k<SECTIONS*2;k++){
    const g=new THREE.Group(),c=BC[k%4];
    const ball=new THREE.Mesh(new THREE.SphereGeometry(.9,32,24),new THREE.MeshStandardMaterial({color:c,metalness:.85,roughness:.18,emissive:c,emissiveIntensity:.18}));
    const band=new THREE.Mesh(new THREE.TorusGeometry(.92,.05,8,48),new THREE.MeshStandardMaterial({color:0xe8bd62,metalness:.9,roughness:.2,emissive:0xe8bd62,emissiveIntensity:.3}));band.rotation.x=Math.PI/2;
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.25,16),new THREE.MeshStandardMaterial({color:0xe8bd62,metalness:.9,roughness:.25}));cap.position.y=.98;
    const string=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,6,4),new THREE.MeshBasicMaterial({color:0xc3bdd3,transparent:true,opacity:.35}));string.position.y=4;
    g.add(ball,band,cap,string);
    const side=k%2?1:-1;g.position.set(side*(innerWidth<700?4.6:(7+(k%3)*.8)),2.5+(k%3)*.8,-k*D/2-6);g.scale.setScalar((.8+(k%3)*.2)*big);
    g.userData={rings:[band],gem:ball,ph:k*1.1,y:g.position.y};world.add(g);tesseracts.push(g);
  }
  /* ---------- data city: towers on the tunnel floor ---------- */
  const COLS=innerWidth<700?15:29,ROWSTEP=1.7,ROWS=Math.floor((LEN+20)/ROWSTEP);
  const city=new THREE.InstancedMesh(new THREE.BoxGeometry(.6,1,.6),new THREE.MeshStandardMaterial({roughness:.5,metalness:.6,emissive:0x05030a}),COLS*ROWS);
  city.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const cityXZ=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    const x=(c-(COLS-1)/2)*1,z=14-r*ROWSTEP;cityXZ.push([x,z,rnd()]);
    const col=new THREE.Color([0xe0344c,0xe8bd62,0x2f9a6b,0x7a63ad][(c+r)%4]).lerp(new THREE.Color(0x110d1c),.62+rnd()*.25);city.setColorAt(cityXZ.length-1,col);
  }
  {const d=new THREE.Object3D();cityXZ.forEach(([x,z,r],i)=>{const h=.2+r*.8;d.position.set(x,-8.2+h/2,z);d.scale.set(1,h,1);d.updateMatrix();city.setMatrixAt(i,d.matrix)})}
  world.add(city);

  /* ---------- plexus network around the camera ---------- */
  const NN=innerWidth<700?70:140,net=[];
  for(let i=0;i<NN;i++)net.push({p:V((rnd()-.5)*26,(rnd()-.5)*15,-10+rnd()*14),v:V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.35)});
  const MAXSEG=NN*8,netPos=new Float32Array(MAXSEG*6),netCol=new Float32Array(MAXSEG*6);
  const netGeo=new THREE.BufferGeometry();netGeo.setAttribute('position',new THREE.BufferAttribute(netPos,3));netGeo.setAttribute('color',new THREE.BufferAttribute(netCol,3));
  const netLines=new THREE.LineSegments(netGeo,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));
  const netPtsPos=new Float32Array(NN*3),netPtsGeo=new THREE.BufferGeometry();netPtsGeo.setAttribute('position',new THREE.BufferAttribute(netPtsPos,3));
  const netPts=new THREE.Points(netPtsGeo,new THREE.PointsMaterial({color:0x2f9a6b,size:.09,transparent:true,opacity:.9}));
  const netGroup=new THREE.Group();netGroup.add(netLines,netPts);rig.add(netGroup);
  const netC=new THREE.Color(0x9fd0ff);

  /* ---------- satellites: shards orbiting the formation ---------- */
  const NS=180,sats=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.07,0),new THREE.MeshStandardMaterial({color:0xf6f3fb,emissive:0x9fd0ff,emissiveIntensity:.8,metalness:.6,roughness:.3}),NS);
  sats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);root.add(sats);
  const satData=Array.from({length:NS},(_,i)=>({o:i%3,a:rnd()*6.283,r:4.6+(i%3)*.8+rnd()*.3,s:.25+rnd()*.25}));
  const orbitTilt=[new THREE.Euler(1.2,0,.2),new THREE.Euler(.3,.9,0),new THREE.Euler(-.8,.4,1.1)].map(e=>new THREE.Matrix4().makeRotationFromEuler(e));

  // orbit rings
  const ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,.008,6,200),new THREE.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.3}));
  ring.rotation.x=Math.PI/2.3;root.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(5.4,.005,6,200),new THREE.MeshBasicMaterial({color:0xe8bd62,transparent:true,opacity:.18}));
  ring2.rotation.set(Math.PI/1.8,.4,0);root.add(ring2);

  let composer=null,bloom=null;
  if(THREE.EffectComposer&&THREE.UnrealBloomPass&&!reduce){
    composer=new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene,cam));
    bloom=new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),innerWidth<700?.45:.55,.4,.82);
    composer.addPass(bloom);
    if(THREE.GammaCorrectionShader)composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));
  }
  function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
    if(composer){composer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5));composer.setSize(w,h)}}
  addEventListener('resize',resize);resize();

  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const lerp=(a,b,t)=>a+(b-a)*t;
  let t0=performance.now(),sf=state.f,prevSf=state.f,vel=0,glow=new Float32Array(6);
  const ray=new THREE.Raycaster(),mouseNDC=new THREE.Vector2(),inv=new THREE.Matrix4(),lr=new THREE.Ray(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3();
  const hudSec=document.getElementById('hudSec'),hudPos=document.getElementById('hudPos'),hudRot=document.getElementById('hudRot'),hudVel=document.getElementById('hudVel');
  const NAMES=[...document.querySelectorAll('main section')].map(s=>s.id.toUpperCase());let hudT=0;
  const sgn=(n,d=2)=>(n>=0?'+':'')+n.toFixed(d);

  function frame(now){
    const dt=Math.min(.05,(now-t0)/1000);t0=now;const t=now/1000;
    // smoothed scroll position in "section units" — everything below is driven by it
    sf=lerp(sf,state.f,1-Math.pow(.004,dt));
    const k0=clamp(Math.floor(sf),0,F.length-1),k1=clamp(k0+1,0,F.length-1),fr=clamp(sf-k0);
    const A=F[k0],B=F[k1];
    // whole-group placement, plus a twist that only exists mid-transition
    const la=L[k0](),lb=L[k1](),ef=ease(fr),tw=Math.sin(fr*Math.PI);
    root.position.set(lerp(la.x,lb.x,ef),lerp(la.y,lb.y,ef),lerp(la.z,lb.z,ef));
    root.scale.setScalar(lerp(la.s,lb.s,ef)*(1+tw*.08));
    const idle=([3,5,6].includes(k0)&&fr<.3)?t*.22:0;
    root.rotation.y=lerp(la.ry,lb.ry,ef)+tw*.9+state.mx*.3+(reduce?0:idle);
    root.rotation.x=lerp(la.rx,lb.rx,ef)+tw*.25+state.my*.15;
    // per-capability glow
    for(let c=0;c<6;c++)glow[c]=lerp(glow[c],state.cap===c?1:0,1-Math.pow(.01,dt));

    state.burst*=Math.pow(.03,dt);const kick=reduce?0:state.burst*Math.sin(state.burst*Math.PI);
    // where the cursor hits the formation's plane, in the formation's own coordinates
    let mp=null;
    if(state.hover&&!reduce){
      ray.setFromCamera(mouseNDC.set(state.mx,-state.my),cam);
      inv.copy(root.matrixWorld).invert();
      lr.copy(ray.ray).applyMatrix4(inv);
      if(lr.intersectPlane(plane,hit))mp=hit;
    }
    for(let i=0;i<N;i++){
      const p=P[i];
      // each piece leaves at its own moment → pieces stream between shapes
      const ti=ease(clamp((fr-p.d*.4)/.6));
      const fly=Math.sin(ti*Math.PI);
      pa.copy(A.pos[i]).lerp(B.pos[i],ti).addScaledVector(p.arc,fly*1.6);
      // gentle breathing at rest
      if(!reduce){pa.y+=Math.sin(t*1.3+i*.37)*.025;}
      // capability module pop-out
      if(k0===2||k1===2){const w=k0===2?1-ti:ti;const c=i%6;if(glow[c]>.01)pa.z+=glow[c]*.8*w}
      if(kick>.001)pa.addScaledVector(p.arc,kick*.9);
      if(mp){const dx=pa.x-mp.x,dy=pa.y-mp.y,d=Math.hypot(dx,dy);if(d<1.4&&d>1e-4){const f=(1.4-d)/1.4;pa.x+=dx/d*f*.9;pa.y+=dy/d*f*.9;pa.z+=f*.8}}
      dummy.position.copy(pa);
      const loose=fly;
      dummy.rotation.set(p.rot.x*loose+(reduce?0:t*p.spin.x*.15*loose),p.rot.y*loose+(reduce?0:t*p.spin.y*.15*loose),p.rot.z*loose);
      const sa=A.scale,sb=B.scale;
      dummy.scale.setScalar(lerp(sa,sb,ti)*(1-fly*.35));
      dummy.updateMatrix();pieces.setMatrixAt(i,dummy.matrix);
      colA.copy(A.col(i,state));colB.copy(B.col(i,state));colA.lerp(colB,ti);
      pieces.setColorAt(i,colA);
    }
    pieces.instanceMatrix.needsUpdate=true;pieces.instanceColor.needsUpdate=true;

    // ---- 6 degrees of freedom: rig moves on x/y/z and turns on pitch/yaw/roll ----
    vel=lerp(vel,(sf-prevSf)/Math.max(dt,.001),.08);prevSf=sf;
    const v=clamp(vel,-3,3);
    const mx=state.mx,my=state.my;
    const sway=reduce?0:1;
    // translation
    rig.position.x=lerp(rig.position.x,Math.sin(sf*1.1)*1.4*sway+mx*.9,.08);
    rig.position.y=lerp(rig.position.y,Math.cos(sf*.8)*.7*sway-my*.6,.08);
    rig.position.z=-sf*D;
    // rotation
    rig.rotation.y=lerp(rig.rotation.y,-mx*.2+Math.sin(sf*.9)*.12*sway,.08);     // yaw
    rig.rotation.x=lerp(rig.rotation.x,my*.12-v*.03*sway,.08);                     // pitch
    rig.rotation.z=lerp(rig.rotation.z,(Math.sin(sf*1.3)*.08-v*.06)*sway+mx*.05,.08); // roll
    const sy=sf;
    frames.forEach((m,i)=>{m.rotation.z=m.userData.base+sy*.35*m.userData.dir+t*.03*m.userData.dir;
      const dz=m.position.z-rig.position.z;m.material.opacity=clamp(.45-Math.abs(dz-4)/60,0,.45)+(Math.abs(dz-8)<4?.25*state.burst:0)});
    shapes.forEach(g=>{const u=g.userData;g.rotation.x+=u.spin.x*dt*(1+Math.abs(v));g.rotation.y+=u.spin.y*dt*(1+Math.abs(v));g.rotation.z+=u.spin.z*dt*.5;
      g.position.y=u.y+(reduce?0:Math.sin(t*.5+u.bob)*.35)});
    streakData.forEach((d,i)=>{if(!reduce)d.z+=d.v*dt*(1+Math.abs(v)*2);if(d.z>rig.position.z+16)d.z-=LEN;sp.set([d.x,d.y,d.z,d.x,d.y,d.z+d.l*(1+Math.abs(v))],i*6)});
    streakGeo.attributes.position.needsUpdate=true;
    ring.rotation.z=sy*.8+t*.05;ring2.rotation.z=-sy*.6-t*.04;
    ring.material.opacity=.12+tw*.25;
    fields.forEach(f=>{if(reduce)return;const a2=f.userData.pos,sp=f.userData.sp*(1+Math.abs(v)*.6);for(let i=1;i<a2.length;i+=3){a2[i]-=dt*sp;a2[i-1]+=Math.sin(t*.8+i)*dt*.12;if(a2[i]<-12)a2[i]+=24}f.geometry.attributes.position.needsUpdate=true});
    // tesseracts rotate through 4D; faster when you scroll
    tesseracts.forEach(g=>{const u=g.userData;u.ph+=dt*(.5+Math.abs(v));g.rotation.z=Math.sin(u.ph)*.12*(1+Math.abs(v));g.rotation.y+=dt*.4;g.position.y=u.y+Math.sin(u.ph*.7)*.15})
    // data city: wave of heights rolling along the tunnel, surging with speed
    const near=rig.position.z;
    for(let i=0;i<cityXZ.length;i++){
      const [x,z,r]=cityXZ[i];
      if(z>near+30||z<near-120){continue}
      const h=.1+r*.4+Math.max(0,Math.sin(x*.55+t*1.2)+Math.cos(z*.35-t*1.6+sf*2))*(.55+Math.abs(v)*.6)+(Math.abs(x)>6?(Math.abs(x)-6)*.35*r:0);
      dummy.position.set(x,-8.2+h/2,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,h,1);dummy.updateMatrix();city.setMatrixAt(i,dummy.matrix);
    }
    city.instanceMatrix.needsUpdate=true;
    // plexus: drift nodes, connect neighbours
    let seg=0;
    for(let i=0;i<NN;i++){const n=net[i];if(!reduce)n.p.addScaledVector(n.v,dt*(1+Math.abs(v)));
      if(n.p.x<-13||n.p.x>13)n.v.x*=-1;if(n.p.y<-7.5||n.p.y>7.5)n.v.y*=-1;if(n.p.z<-10||n.p.z>4)n.v.z*=-1;netPtsPos.set([n.p.x,n.p.y,n.p.z],i*3)}
    for(let i=0;i<NN&&seg<MAXSEG;i++)for(let j=i+1;j<NN&&seg<MAXSEG;j++){
      const a=net[i].p,b=net[j].p,d=a.distanceTo(b);
      if(d<3.4){const f=(1-d/3.4)*(.6+state.burst);netPos.set([a.x,a.y,a.z,b.x,b.y,b.z],seg*6);
        netCol.set([netC.r*f,netC.g*f,netC.b*f,netC.r*f,netC.g*f,netC.b*f],seg*6);seg++}}
    netGeo.setDrawRange(0,seg*2);netGeo.attributes.position.needsUpdate=true;netGeo.attributes.color.needsUpdate=true;netPtsGeo.attributes.position.needsUpdate=true;
    // satellites
    satData.forEach((d,i)=>{d.a+=dt*d.s*(1+Math.abs(v)*1.5);tmpV.set(Math.cos(d.a)*d.r,0,Math.sin(d.a)*d.r).applyMatrix4(orbitTilt[d.o]);
      dummy.position.copy(tmpV);dummy.rotation.set(t*2+i,t*1.5,0);dummy.scale.setScalar(1);dummy.updateMatrix();sats.setMatrixAt(i,dummy.matrix)});
    sats.instanceMatrix.needsUpdate=true;
    if(bloom)bloom.strength=(innerWidth<700?.45:.55)+state.burst*.7+Math.abs(v)*.1;
    // HUD readout (10×/s)
    if((hudT+=dt)>.1&&hudSec){hudT=0;const k=Math.round(sf);
      hudSec.textContent=String(k).padStart(2,'0')+' · '+(NAMES[k]||'');
      hudPos.textContent=`${sgn(rig.position.x)} ${sgn(rig.position.y)} ${sgn(rig.position.z,1)}`;
      const dg=r=>sgn(r*57.2958,1)+'°';hudRot.textContent=`${dg(rig.rotation.x)} ${dg(rig.rotation.y)} ${dg(rig.rotation.z)}`;
      hudVel.style.width=Math.min(100,Math.abs(v)*45)+'%'}
    cam.position.x=lerp(cam.position.x,mx*.4,.05);
    cam.position.y=lerp(cam.position.y,-my*.3,.05);
    cam.fov=lerp(cam.fov,42+Math.abs(v)*4,.08);cam.updateProjectionMatrix();
    if(composer)composer.render();else renderer.render(scene,cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
