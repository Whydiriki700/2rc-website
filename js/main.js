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

  // Bilah lengket mobile: muncul sesudah Layanan mulai terlewati, hilang saat pita CTA atau form terlihat
  var bar = document.querySelector('.sticky-bar');
  var firstCards = document.querySelector('#layanan .cards');
  var cta = document.getElementById('pesan');
  var formCard = document.getElementById('form-wa');
  if (bar && firstCards && cta && 'IntersectionObserver' in window) {
    var pastLayanan = false, ctaVisible = false, formVisible = false;
    function apply(){ bar.classList.toggle('show', pastLayanan && !ctaVisible && !formVisible); }
    new IntersectionObserver(function(es){
      es.forEach(function(e){ pastLayanan = !e.isIntersecting && e.boundingClientRect.bottom < 0; apply(); });
    }, {threshold:0}).observe(firstCards);
    new IntersectionObserver(function(es){
      es.forEach(function(e){ ctaVisible = e.isIntersecting; apply(); });
    }, {threshold:.05}).observe(cta);
    if (formCard) new IntersectionObserver(function(es){
      es.forEach(function(e){ formVisible = e.isIntersecting; apply(); });
    }, {threshold:.05}).observe(formCard);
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

  // FAQ: satu terbuka dalam satu waktu
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function(d){
    d.addEventListener('toggle', function(){
      if (d.open) faqs.forEach(function(o){ if(o!==d) o.open=false; });
    });
  });

  // Harga: akordeon kartu paket, satu terbuka dalam satu kelompok
  document.querySelectorAll('.paket-group').forEach(function(group){
    var heads = group.querySelectorAll('.paket-head');
    heads.forEach(function(head){
      head.addEventListener('click', function(){
        var card = head.closest('.paket');
        var wasOpen = card.classList.contains('open');
        group.querySelectorAll('.paket.open').forEach(function(c){
          c.classList.remove('open');
          c.querySelector('.paket-head').setAttribute('aria-expanded','false');
        });
        if (!wasOpen) {
          card.classList.add('open');
          head.setAttribute('aria-expanded','true');
        }
      });
    });
  });

  // Testimoni: panel semua ulasan, buka dan tutup
  var ulasanToggle = document.querySelector('.ulasan-toggle');
  if (ulasanToggle) {
    var ulasanWrap = ulasanToggle.closest('.ulasan-wrap');
    ulasanToggle.addEventListener('click', function(){
      var open = ulasanWrap.classList.toggle('open');
      ulasanToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      ulasanToggle.firstChild.textContent = open ? 'Sembunyikan ulasan ' : 'Lihat semua ulasan ';
    });
  }

  // Form mini: susun pesan WhatsApp dari isian, tanpa menyimpan data
  var fNama=document.getElementById('f-nama'), fLay=document.getElementById('f-layanan'),
      fButuh=document.getElementById('f-butuh'), fKirim=document.getElementById('f-kirim'),
      fSalin=document.getElementById('f-salin'), fNote=document.getElementById('f-note');
  function susunPesan(){
    var nama=(fNama.value||'').trim(), lay=fLay.value, butuh=(fButuh.value||'').trim();
    if(!nama && !lay && !butuh) return 'Halo 2RC, saya ingin bertanya tentang layanan 2RC Digital Creative.';
    var parts=['Halo 2RC.'];
    if(nama) parts.push('Saya '+nama+'.');
    if(lay) parts.push('Saya ingin memesan '+lay+'.');
    if(butuh) parts.push('Kebutuhan saya: '+butuh);
    return parts.join(' ');
  }
  if (fKirim) fKirim.addEventListener('click', function(){
    window.open('https://wa.me/6281554034879?text='+encodeURIComponent(susunPesan()), '_blank', 'noopener');
  });
  if (fSalin) fSalin.addEventListener('click', function(){
    var teks = susunPesan();
    function done(){ if(fNote) fNote.textContent='Pesan tersalin. Tempelkan di WhatsApp 0815-5403-4879.'; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(done, function(){ if(fNote) fNote.textContent='Salin manual pesan ini: '+teks; });
    } else if (fNote) { fNote.textContent='Salin manual pesan ini: '+teks; }
  });
})();
