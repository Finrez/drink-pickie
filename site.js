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
