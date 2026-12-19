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

/* pickle-juice hero intro: the word pours full, five electrolyte drops land in it, the tally adds up */
(()=>{
const H=document.documentElement,hero=document.querySelector('.jh');if(!hero)return;window.__jhRan=true;
if(!H.classList.contains('jh-anim'))return;
const $=s=>hero.querySelector(s),$$=s=>[...hero.querySelectorAll(s)];
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},sp=x=>{x=cl(x);return 1-Math.exp(-6.5*x)*Math.cos(9*x)};
const copy=$('.jh-in'),words=$$('.jh-w'),jw=words[1],zap=$('.jh-zap'),sub=$('.jh-sub'),chips=$$('.jh-chips li'),lede=$('.jh-lede'),cta=$('.jh-cta'),pick=$('.jh-pick'),shadow=$('.jh-shadow'),badge=$('.jh-badge'),num=$('.jh-n'),band=hero.querySelector('.jh-band span')||document.createElement('span');
const MG=[660,200,50,1300,20],SYM=['Na','K','Mg','Cl','Ca'];
let fx,drops=[],rings=[],sparks=[],geo;
function measure(){
  const keep=words.map(w=>w.style.transform);words.forEach(w=>w.style.transform='none');chips.forEach(c=>c.style.transform='none');
  const cr=copy.getBoundingClientRect(),fs=parseFloat(getComputedStyle($('.jh-h')).fontSize);
  const letters=$$('.jh-juice .ch').map(c=>{const r=c.getBoundingClientRect();return {x:r.left+r.width/2-cr.left,top:r.top-cr.top}});
  const lineTop=$('.jh-juice').getBoundingClientRect().top-cr.top;
  const impact=lineTop+fs*.42;
  const targets=chips.map(c=>{const r=c.getBoundingClientRect();return {x:r.left+r.width/2-cr.left,y:r.top+r.height/2-cr.top}});
  words.forEach((w,i)=>w.style.transform=keep[i]);
  geo={fs,letters,impact,targets,startY:impact-fs*1.25};
}
function build(){
  fx=document.createElement('div');fx.className='jh-fx';fx.setAttribute('aria-hidden','true');
  fx.style.setProperty('--ds',Math.round(Math.max(44,Math.min(76,geo.fs*.38)))+'px');
  SYM.forEach((s,i)=>{const d=document.createElement('div');d.className='jh-drop';d.textContent=s;fx.appendChild(d);drops.push(d);
    const r=document.createElement('div');r.className='jh-ring';fx.appendChild(r);rings.push(r);
    for(let n=0;n<4;n++){const k=document.createElement('div');k.className='jh-spark';fx.appendChild(k);sparks.push(k)}});
  copy.appendChild(fx);
  words.forEach(w=>{w.style.color='transparent';w.style.webkitTextStroke=Math.max(3,geo.fs*.028).toFixed(1)+'px var(--ink)';w.style.backgroundImage='linear-gradient(to top,var(--ink) 50%,transparent 50%)';w.style.backgroundSize='100% 200%';w.style.backgroundPosition='0 0';w.style.webkitBackgroundClip='text';w.style.backgroundClip='text';w.style.paddingBottom='.3em';w.style.marginBottom='-.3em';w.style.paddingLeft=w.style.paddingRight='.25em';w.style.marginLeft=w.style.marginRight='-.25em'});zap.style.paddingLeft='.25em';
}
function frame(t){
  [[0,.15],[1,.32]].forEach(([i,s])=>{const w=words[i],k=eo((t-s)/.6),f=eio((t-(s+.75))/1);w.style.transform=`translateY(${((1-k)*115).toFixed(2)}%)`;w.style.backgroundPosition=`0 ${(f*100).toFixed(2)}%`;w.style.color=`rgba(21,35,12,${cl((f-.85)/.15).toFixed(3)})`});
  const pin=sp((t-.7)/1.1),amp=Math.max(0,1-(t-1.4)/4.4),bob=t>1.4?Math.sin((t-1.4)*Math.PI*2*1.1)*amp:0;
  pick.style.opacity=cl((t-.7)/.2);pick.style.transform=`translate3d(0,${((1-pin)*110-bob*1.4).toFixed(2)}%,0) rotate(${((1-pin)*10+bob*1.5).toFixed(2)}deg)`;
  shadow.style.opacity=(.16*cl((t-1)/.4)).toFixed(3);shadow.style.transform=`scaleX(${(1-bob*.05).toFixed(3)})`;
  let squash=0,tally=0,L=0,R=0,op=0;
  geo.letters.forEach((lt,i)=>{const s=2+i*.42,land=s+.4,k=cl((t-s)/.4),x=lt.x;
    drops[i].style.opacity=(t>=s&&t<land+.02)?cl((t-s)/.08):0;
    drops[i].style.transform=`translate3d(${x}px,${(geo.startY+k*k*(geo.impact-geo.startY)).toFixed(1)}px,0) scale(${(1-.12*k).toFixed(3)},${(1+.18*k).toFixed(3)})`;
    const r=cl((t-land)/.55);rings[i].style.opacity=(r>0&&r<1)?(1-r).toFixed(3):0;rings[i].style.transform=`translate3d(${x}px,${geo.impact-6}px,0) scale(${(.2+r*1.1).toFixed(3)})`;
    for(let n=0;n<4;n++){const a=(-150+n*40)*Math.PI/180,v=cl((t-land)/.5),d=geo.fs*.42;sparks[i*4+n].style.opacity=(v>0&&v<1)?(1-v).toFixed(3):0;sparks[i*4+n].style.transform=`translate3d(${(x+Math.cos(a)*d*v).toFixed(1)}px,${(geo.impact-12+Math.sin(a)*d*v+geo.fs*.7*v*v).toFixed(1)}px,0) scale(${(1-v*.6).toFixed(3)})`}
    if(t>=land){squash+=Math.exp(-(t-land)*7)*Math.sin((t-land)*22);tally+=MG[i]*eo((t-land)/.35)}
    const rz=cl((t-land)/.6);if(t>=land&&rz<1){const w=geo.fs*(.2+1.6*eo(rz)),c=x-(jw.getBoundingClientRect().left-copy.getBoundingClientRect().left);L=c-w;R=c+w;op=1-rz}
    const c=chips[i],ck=sp((t-land-.04)/.75),g=geo.targets[i],m=1-eo((t-land)/.5);
    c.style.opacity=cl((t-land)/.12);c.style.transform=`translate3d(${(m*(x-g.x)).toFixed(1)}px,${(m*(geo.impact-g.y)).toFixed(1)}px,0) scale(${(.4+.6*ck).toFixed(3)})`;
  });
  const sw=cl((t-4.35)/.7);if(sw>0&&sw<1){const c=-geo.fs*.4+sw*geo.fs*3.4;L=c-geo.fs*.4;R=c+geo.fs*.4;op=1}
  jw.style.transform+=` translateY(${(squash*geo.fs*.035).toFixed(2)}px) scale(${(1+squash*.03).toFixed(3)},${(1-squash*.05).toFixed(3)})`;
  zap.style.opacity=op.toFixed(3);zap.style.clipPath=`inset(-.4em calc(100% - ${R.toFixed(1)}px) -.5em ${L.toFixed(1)}px)`;
  const bk=sp((t-2.3)/.9);badge.style.transform=`scale(${bk.toFixed(3)}) rotate(${((1-bk)*-30+8).toFixed(2)}deg)`;num.textContent=Math.round(tally).toLocaleString('en-US');
  const sb=sp((t-4.35)/.8);sub.style.opacity=cl((t-4.35)/.15);sub.style.transform=`scale(${(1.3-.3*sb).toFixed(3)})`;
  band.style.opacity=cl((t-.6)/.4);
  [lede,cta].forEach((el,i)=>{const k=eo((t-(4.7+i*.12))/.6);el.style.opacity=k;el.style.transform=`translateY(${((1-k)*16).toFixed(1)}px)`});
}
function finish(){
  [...words,zap,sub,lede,cta,pick,shadow,badge,...chips].forEach(el=>el.removeAttribute('style'));band.style.opacity='';
  num.textContent='2,230';fx&&fx.remove();H.classList.remove('jh-anim');
}
function start(){
  measure();build();const t0=performance.now();
  (function loop(now){const t=(now-t0)/1000;if(t>6.2){finish();return}frame(t);requestAnimationFrame(loop)})(t0);
}
let go=false;const kick=()=>{if(!go){go=true;start()}};
(document.fonts?document.fonts.ready:Promise.resolve()).then(kick);setTimeout(kick,900);
})();

/* email sign-up modal: opens once after a delay or a scroll depth, remembers a dismissal */
(()=>{
const dlg=document.getElementById('signup');if(!dlg||typeof dlg.showModal!=='function')return;
const ds=dlg.dataset,DELAY=(+ds.delay||12)*1e3,DEPTH=(+ds.scroll||45)/100,DAYS=+ds.days||7;
const KEY='pickie-signup',get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}},set=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}};
const form=dlg.querySelector('form'),done=dlg.querySelector('[data-step=done]'),email=dlg.querySelector('#su-email'),err=dlg.querySelector('#su-err');
const native=!!dlg.querySelector('[name="contact[email]"]'),OK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
let opener=null;
function open(by){if(dlg.open)return;opener=by||document.activeElement;dlg.showModal();setTimeout(()=>{(done.hidden?email:done).focus()},60)}
function close(){if(dlg.open)dlg.close()}
function success(){set({joined:Date.now()});form.hidden=true;done.hidden=false}
dlg.addEventListener('close',()=>{const s=get()||{};if(!s.joined)set({...s,dismissed:Date.now()});if(opener&&opener.focus)opener.focus()});
dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
dlg.querySelectorAll('[data-close-signup]').forEach(b=>b.addEventListener('click',close));
document.querySelectorAll('[data-open-signup]').forEach(b=>b.addEventListener('click',()=>open(b)));
form.addEventListener('submit',e=>{
  const ok=OK(email.value);email.setAttribute('aria-invalid',!ok);err.hidden=ok;
  if(!ok){e.preventDefault();email.focus();return}
  if(native){set({joined:Date.now()});return} // Shopify posts the customer form and reloads
  e.preventDefault();success();done.focus();
});
email.addEventListener('input',()=>{if(!err.hidden&&OK(email.value)){err.hidden=true;email.setAttribute('aria-invalid','false')}});
if(dlg.querySelector('[data-joined]')){success();open();return}       // back from a successful Shopify post
if(email.getAttribute('aria-invalid')==='true'){open();return}          // back from a Shopify error
if(ds.enabled==='false')return;
const s=get();if(s&&(s.joined||(s.dismissed&&Date.now()-s.dismissed<DAYS*864e5)))return;
let fired=false;const auto=()=>{if(fired||document.documentElement.classList.contains('menu-open')||document.querySelector('dialog[open]'))return;fired=true;removeEventListener('scroll',onS);open()};
const onS=()=>{const h=document.documentElement;if(scrollY/(h.scrollHeight-innerHeight||1)>DEPTH)auto()};
setTimeout(auto,DELAY);addEventListener('scroll',onS,{passive:true});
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
