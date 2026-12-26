// Movimento da página. Sem este arquivo, tudo continua legível.
(()=>{const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.documentElement;
const regua=document.querySelector('.regua');
if(regua){const f=()=>raiz.style.setProperty('--lido',Math.min(1,scrollY/Math.max(1,raiz.scrollHeight-innerHeight)));addEventListener('scroll',f,{passive:true});f()}
if(calmo||!('IntersectionObserver'in window))return;
raiz.classList.add('mo');
const o=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target;if(e.isIntersecting){s.classList.add('on');s.unpauseAnimations()}else s.pauseAnimations()}),{threshold:.15});
document.querySelectorAll('.dr').forEach(d=>{[...d.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,40)));o.observe(d)});
document.querySelectorAll('.post,.rows article').forEach(p=>p.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;const d=p.querySelector('.dr');d.classList.remove('on');requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')))}));
const h=document.querySelector('.hero');
if(h&&matchMedia('(hover:hover) and (pointer:fine)').matches){h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;h.classList.add('on');const s=h.style;s.setProperty('--mx',x+'px');s.setProperty('--my',y+'px');s.setProperty('--px',(x/r.width-.5)*2);s.setProperty('--py',(y/r.height-.5)*2)});h.addEventListener('pointerleave',()=>{h.classList.remove('on');h.style.setProperty('--px',0);h.style.setProperty('--py',0)})}
})();
