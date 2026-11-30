(function(){
  var header=document.querySelector('.site-header');
  function onScroll(){ if(header) header.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  } else {
    var ro = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, {threshold:.08});
    revealEls.forEach(function(el){ ro.observe(el); });
  }

  // Bilah lengket mobile: muncul sesudah Layanan mulai terlewati, hilang saat pita CTA terlihat
  var bar = document.querySelector('.sticky-bar');
  var firstCards = document.querySelector('#layanan .cards');
  var cta = document.getElementById('pesan');
  if (bar && firstCards && cta && 'IntersectionObserver' in window) {
    var pastLayanan = false, ctaVisible = false;
    function apply(){ bar.classList.toggle('show', pastLayanan && !ctaVisible); }
    new IntersectionObserver(function(es){
      es.forEach(function(e){ pastLayanan = !e.isIntersecting && e.boundingClientRect.bottom < 0; apply(); });
    }, {threshold:0}).observe(firstCards);
    new IntersectionObserver(function(es){
      es.forEach(function(e){ ctaVisible = e.isIntersecting; apply(); });
    }, {threshold:.05}).observe(cta);
  }

  // Portofolio: poster dulu, video dibuat saat diklik (satu aktif, dilepas saat diganti/ditutup)
  var activeBox = null;
  function teardown(box){
    if(!box) return;
    var v = box.querySelector('video'); if(v){ v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
    var st = box.querySelector('.vstate'); if(st) st.remove();
    var pl = box.querySelector('.play'); if(pl) pl.style.display='flex';
    var im = box.querySelector('img'); if(im) im.style.display='block';
    if(activeBox===box) activeBox=null;
  }
  document.querySelectorAll('.poster-box').forEach(function(box){
    box.addEventListener('keydown', function(ev){
      if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); box.click(); }
    });
    box.addEventListener('click', function(){
      if (box.querySelector('video')) { teardown(box); return; }
      if (activeBox && activeBox!==box) teardown(activeBox);
      var src = box.getAttribute('data-video'); if(!src) return;
      var pl = box.querySelector('.play'); if(pl) pl.style.display='none';
      var state = document.createElement('div'); state.className='vstate'; state.textContent='Memuat video...';
      box.appendChild(state);
      var video = document.createElement('video');
      video.setAttribute('controls',''); video.setAttribute('playsinline','');
      video.preload='auto'; video.src=src;
      var settled=false, stallTimer=null;
      function fail(){
        if(settled) return; settled=true;
        video.remove();
        state.textContent='Video belum dapat dimuat. Periksa koneksi Anda, lalu ketuk poster untuk mencoba lagi.';
        if(pl) pl.style.display='flex';
        activeBox=null;
      }
      stallTimer=setTimeout(function(){ if(!settled && video.readyState<3) fail(); }, 12000);
      video.addEventListener('error', fail);
      video.addEventListener('canplay', function(){
        if(settled) return; settled=true; clearTimeout(stallTimer);
        state.remove();
        var im = box.querySelector('img'); if(im) im.style.display='none';
        box.appendChild(video); activeBox=box;
        video.play().catch(function(){});
      });
    });
  });
})();
