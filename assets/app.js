/* ALPHAYIELDS — app.js : reveal system, counters, rings, copy buttons */
(function(){
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('loaded')));
  function countUp(el){
    const target=parseFloat(el.dataset.count),dec=parseInt(el.dataset.dec||0);
    const dur=1400,t0=performance.now();
    function step(t){const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
      el.textContent=(target*e).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});
      if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    if(e.target.matches('[data-count]'))countUp(e.target);
    e.target.querySelectorAll('.ring .p').forEach(c=>setTimeout(()=>c.style.strokeDashoffset=c.dataset.off,300));
    io.unobserve(e.target);
  }),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  /* copy buttons — auto-attached to every .code block */
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.code').forEach(block=>{
      const bar=block.querySelector('.code-bar');
      if(!bar||bar.querySelector('.copy-btn'))return;
      const btn=document.createElement('button');
      btn.className='copy-btn';btn.textContent='COPY';
      btn.onclick=()=>{const pre=block.querySelector('pre');
        navigator.clipboard.writeText(pre.innerText).then(()=>{
          btn.textContent='COPIED ✓';btn.classList.add('ok');
          setTimeout(()=>{btn.textContent='COPY';btn.classList.remove('ok')},1600);});};
      bar.appendChild(btn);
    });
  });
})();
