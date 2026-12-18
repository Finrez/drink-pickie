(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches,H=document.documentElement;
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

/* menu: slides open under the header, links stagger in, burger morphs to X */
const mb=document.querySelector('.menu-btn'),dr=document.getElementById('drawer'),hd=document.querySelector('header.top');
if(mb&&dr){
  const focusables=()=>[mb,...dr.querySelectorAll('a')];
  function setTop(){H.style.setProperty('--hh',Math.max(0,Math.round(hd.getBoundingClientRect().bottom))+'px')}
  function openM(o,restore=true){
    if(o)setTop();
    dr.classList.toggle('open',o);H.classList.toggle('menu-open',o);
    mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');
    if(o)setTimeout(()=>dr.querySelector('a').focus({preventScroll:true}),R?0:180);else if(restore)mb.focus();
  }
  mb.addEventListener('click',()=>openM(!dr.classList.contains('open')));
  dr.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>openM(false,false)));
  document.addEventListener('keydown',e=>{
    if(!dr.classList.contains('open'))return;
    if(e.key==='Escape'){openM(false);return}
    if(e.key==='Tab'){const f=focusables(),i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}
      else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}
  });
  matchMedia('(min-width:1121px)').addEventListener('change',m=>{if(m.matches&&dr.classList.contains('open'))openM(false,false)});
}

/* counters */
function count(el){const to=+el.dataset.to;if(R){el.textContent=to.toLocaleString();return}const t0=performance.now(),d=1400;el.textContent='0';(function f(t){const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString();if(p<1)requestAnimationFrame(f)})(t0)}

/* reveal + tab bar scroll spy, one rAF handler */
const items=[...document.querySelectorAll('.rv,.pop,.ruler,.ledger-wrap')];H.classList.add('motion');
const tb=document.querySelector('.tabbar'),tl=tb?[...tb.querySelectorAll('a.t')]:[],secs=tl.map(a=>a.dataset.sec?document.getElementById(a.dataset.sec):null);
let tick=false;function onScroll(){tick=false;const vh=innerHeight;
  for(const el of items){if(el.classList.contains('in'))continue;const r=el.getBoundingClientRect();if(r.top<vh*.88){el.classList.add('in');el.querySelectorAll('.count').forEach(c=>{if(!c.dataset.done){c.dataset.done=1;count(c)}})}}
  if(!secs.some(Boolean))return;
  const line=vh*.4;let cur=null;secs.forEach((s,i)=>{if(!s)return;const r=s.getBoundingClientRect();if(r.top<=line&&r.bottom>line)cur=i});
  tl.forEach((a,i)=>{const on=i===cur&&!(i===0&&scrollY<40);a.classList.toggle('on',on);on?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')})}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();

/* load sequence */
let done=false;function go(){if(done)return;done=true;H.classList.add('ready');if(tb)setTimeout(()=>tb.classList.add('in'),R?0:650)}
if(R||document.readyState==='complete'){(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,R?0:250))}
else addEventListener('load',()=>(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(go,250)));
setTimeout(go,4000);
})();

/* ===== PiCKiE Shopify theme modules ===== */
(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* flavor index hero: data lives on each tab */
$$('.hero .index').forEach(list=>{
  const hero=list.closest('.hero'),tabs=$$('[role=tab]',list),panel=$('[role=tabpanel]',hero);if(!panel)return;
  function pick(t,focus){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});if(focus)t.focus();
    const d=t.dataset;hero.style.setProperty('--flavor',d.bg);panel.setAttribute('aria-labelledby',t.id);
    $('[data-k=who]',panel).textContent=d.who;$('[data-k=taste]',panel).textContent=d.taste;$('[data-k=facts]',panel).textContent=d.facts;
    $('[data-k=from]',panel).textContent=d.from;$('[data-k=cta]',panel).textContent='Shop '+d.name;$('[data-k=href]',panel).href=d.href;
    $$('.bottle',hero).forEach(b=>b.dataset.on=b.dataset.b===d.f)}
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)pick(t)});
    t.addEventListener('keydown',e=>{const n=tabs.length;let j=null;if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%n;if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i-1+n)%n;if(e.key==='Home')j=0;if(e.key==='End')j=n-1;if(j!==null){e.preventDefault();pick(tabs[j],true)}})});
  function reserve(){const keep=tabs.find(t=>t.getAttribute('aria-selected')==='true');panel.style.minHeight='';let h=0;tabs.forEach(t=>{pick(t);h=Math.max(h,Math.ceil(panel.getBoundingClientRect().height))});panel.style.minHeight=h+'px';pick(keep)}
  reserve();addEventListener('load',reserve);document.fonts&&document.fonts.ready.then(reserve);
});

/* filmstrip arrows */
$$('.strip-sec').forEach(s=>{const film=$('.film',s),pv=$('.prev',s),nx=$('.next',s);if(!film||!pv)return;
  const fs=()=>{pv.disabled=film.scrollLeft<4;nx.disabled=film.scrollLeft+film.clientWidth>=film.scrollWidth-4};
  pv.addEventListener('click',()=>film.scrollBy({left:-film.clientWidth*.7,behavior:R?'auto':'smooth'}));nx.addEventListener('click',()=>film.scrollBy({left:film.clientWidth*.7,behavior:R?'auto':'smooth'}));
  film.addEventListener('scroll',fs,{passive:true});fs()});

/* homepage pack builder: flavor x size -> variant id */
const bf=$('#builder');
if(bf){const idIn=$('[data-builder-id]',bf);
  function upd(){const fl=$('input[name=fl]:checked',bf);if(!fl)return;const vs=JSON.parse(fl.dataset.variants),pk=+(($('input[name=pk]:checked',bf)||{}).value||0),v=vs[Math.min(pk,vs.length-1)];
    idIn.value=v.id;$('#price',bf).textContent=v.p;$('#meta',bf).textContent=v.t+' · '+fl.dataset.title;const b=$('#go',bf);b.disabled=!v.a}
  bf.addEventListener('change',upd);upd()}

/* product form: price + summary */
const pf=$('#buyform');
if(pf){function upd(){const v=$('input[name=id]:checked',pf)||$('input[name=id]',pf),sp=$('input[name=selling_plan]:checked',pf);
  if(v&&v.dataset.price){$('#price',pf).textContent=v.dataset.price;$('#meta',pf).textContent=v.dataset.title+(sp&&sp.value?' · '+sp.nextElementSibling.firstChild.textContent.trim():' · one-time purchase')}}
  pf.addEventListener('change',upd);upd()}

/* gallery thumbs */
const main=$('.gal .main img'),tb=$$('.thumbs button');
if(main&&tb.length){tb.forEach(x=>x.addEventListener('click',()=>{tb.forEach(y=>y.setAttribute('aria-current',y===x));main.src=x.dataset.src;main.srcset=x.dataset.srcset;main.alt=x.dataset.alt}));
  $('.thumbs').addEventListener('keydown',e=>{const i=tb.indexOf(document.activeElement);if(i<0)return;let j=null;if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%tb.length;if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i-1+tb.length)%tb.length;if(j!==null){e.preventDefault();tb[j].focus();tb[j].click()}})}

/* AJAX add to cart (falls back to the normal form post) */
const toast=$('#toast');let tt;
function say(html){if(!toast)return;toast.innerHTML=html;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),3200)}
$$('form[data-ajax-cart]').forEach(f=>f.addEventListener('submit',async e=>{
  if(!window.fetch)return;e.preventDefault();const btn=$('button[type=submit]',f);btn&&(btn.disabled=true);
  try{const r=await fetch((window.Shopify&&Shopify.routes?Shopify.routes.root:'/')+'cart/add.js',{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});
    if(!r.ok){const j=await r.json().catch(()=>({}));say(j.description||'Couldn’t add that to the cart.');return}
    const c=await (await fetch((window.Shopify&&Shopify.routes?Shopify.routes.root:'/')+'cart.js')).json();
    $$('[data-cart-count]').forEach(el=>{el.textContent=c.item_count;el.hidden=c.item_count===0});
    const cl=$('#cart-link');if(cl){cl.setAttribute('aria-label','Cart, '+c.item_count+(c.item_count===1?' item':' items'));if(!R){cl.classList.remove('bump');void cl.offsetWidth;cl.classList.add('bump')}}
    say('Added to cart · <a href="'+((window.Shopify&&Shopify.routes?Shopify.routes.root:'/')+'cart')+'">View cart</a>');
  }catch(err){f.submit()}finally{btn&&(btn.disabled=false)}
}));
})();
