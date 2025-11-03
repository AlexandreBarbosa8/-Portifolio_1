console.log('scripts.js OK');

/* Menu mobile */
document.getElementById('burger')?.addEventListener('click', ()=>{
  document.getElementById('menu').classList.toggle('open');
});

/* Parallax leve (decor) */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce) return;
  const b1 = document.querySelector('.b1'), b2 = document.querySelector('.b2');
  addEventListener('scroll', ()=>{
    const y = scrollY;
    if(b1) b1.style.transform = `translateY(${(y*0.05).toFixed(1)}px)`;
    if(b2) b2.style.transform = `translateY(${(-y*0.04).toFixed(1)}px)`;
  }, { passive:true });
})();

/* Tilt 3D */
function addTilt(el){
  const MAX = 8; let raf;
  el.addEventListener('pointermove', (e)=>{
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width - .5;
    const py = (e.clientY - r.top )/r.height - .5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(()=> el.style.transform = `rotateX(${(-py*MAX).toFixed(2)}deg) rotateY(${(px*MAX).toFixed(2)}deg)` );
  });
  el.addEventListener('pointerleave', ()=> el.style.transform = '' );
}
document.querySelectorAll('.tilt').forEach(addTilt);

/* Ripple */
document.querySelectorAll('.ripple').forEach(el=>{
  el.addEventListener('click', function(e){
    const c = document.createElement('span');
    const d = Math.max(this.clientWidth, this.clientHeight);
    c.style.width = c.style.height = `${d}px`;
    const rect = this.getBoundingClientRect();
    c.style.left = `${e.clientX - rect.left - d/2}px`;
    c.style.top  = `${e.clientY - rect.top  - d/2}px`;
    c.className = 'r'; this.appendChild(c);
    setTimeout(()=>c.remove(), 550);
  }, { passive:true });
});

/* Year */
addEventListener('load', ()=>{
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
});
