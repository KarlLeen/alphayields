/* ALPHAYIELDS — navigation.js : shared nav + footer + nav behaviors */
/* AlphaYields — shared chrome (nav + footer), injected per page */
function chrome(active){
  const links=[
    ['directory.html','Directory'],
    ['methodology.html','Methodology'],
    ['research.html','Research'],
    ['developers.html','Developers'],
    ['institutional.html','Institutional']
  ];
  document.write(`
<nav class="nav" id="nav"><div class="nav-in">
  <a href="index.html" class="nav-brand"><img src="assets/logo.png" alt="AlphaYields"><span>AlphaYields</span></a>
  <div class="nav-links">${links.map(([h,l])=>`<a href="${h}"${l===active?' class="active"':''}>${l}</a>`).join('')}</div>
  <div class="nav-cta">
    <a href="methodology.html" class="btn btn-ghost btn-sm">Methodology</a>
    <a href="directory.html" class="btn btn-primary btn-sm">Launch App</a>
    <button class="nav-burger" id="burger" aria-label="Menu"><span></span><span></span></button>
  </div>
</div></nav>
<div class="mmenu" id="mmenu">
  ${links.map(([h,l])=>`<a href="${h}">${l}</a>`).join('')}
  <a href="security.html">Security</a><a href="about.html">About</a>
</div>`);
}
function footer(){
  document.write(`
<footer><div class="wrap">
  <div class="foot-top">
    <div>
      <div class="foot-brand"><img src="assets/logo.png" alt=""><span>AlphaYields</span></div>
      <p>The intelligence layer for onchain yield. Verified, scored, monitored.</p>
    </div>
    <div class="foot-col"><h4>Platform</h4>
      <a href="directory.html">Yield Directory</a><a href="directory.html">Trust Scores</a>
      <a href="institutional.html">Institutional</a><a href="developers.html">Developers</a></div>
    <div class="foot-col"><h4>Standard</h4>
      <a href="methodology.html">Methodology</a><a href="methodology.html#versions">Version History</a>
      <a href="methodology.html#disputes">Dispute Process</a><a href="governance.html">Governance</a></div>
    <div class="foot-col"><h4>Resources</h4>
      <a href="research.html">Research</a><a href="documentation.html">Documentation</a>
      <a href="api.html">API Reference</a><a href="security.html">Security</a></div>
    <div class="foot-col"><h4>Company</h4>
      <a href="about.html">About</a><a href="institutional.html">Partnerships</a>
      <a href="contact.html">Contact</a></div>
  </div>
  <div class="foot-bot">
    <span>© 2026 ALPHAYIELDS. ALL RIGHTS RESERVED.</span>
    <span>THE STANDARD FOR VERIFIED ONCHAIN YIELD</span>
  </div>
</div></footer>`);
}

/* nav behaviors */
(function(){
  const nav=document.getElementById('nav');
  if(nav){const set=()=>nav.classList.toggle('scrolled',scrollY>24);
    addEventListener('scroll',set,{passive:true});set();}
  const burger=document.getElementById('burger'),mmenu=document.getElementById('mmenu');
  if(burger&&mmenu){burger.onclick=()=>mmenu.classList.toggle('open');
    mmenu.querySelectorAll('a').forEach(a=>a.onclick=()=>mmenu.classList.remove('open'));}
  /* doc sidebar scrollspy */
  const docLinks=[...document.querySelectorAll('.doc-side a[href^="#"]')];
  if(docLinks.length){
    const secs=docLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){
      docLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));}});},
      {rootMargin:'-20% 0px -70% 0px'});
    secs.forEach(s=>spy.observe(s));
  }
})();
