(function(){
  const $ = (sel, el=document) => el.querySelector(sel);
  const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));

  // Mobile menu
  const mobileToggle = $('.mobile-toggle');
  const mobileNav = $('.mobile-nav');
  if(mobileToggle && mobileNav){
    mobileToggle.addEventListener('click', ()=>{
      const open = mobileNav.classList.toggle('show');
      mobileToggle.setAttribute('aria-expanded', open ? 'true':'false');
    });
  }

  // Active link highlighting
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  $$('a[data-nav]').forEach(a=>{
    const href = (a.getAttribute('href') || '').toLowerCase();
    if(href === path) a.classList.add('active');
  });

  // Carousel
  const slides = $$('.carousel [data-slide]');
  const dots = $$('.carousel .dot');
  let i = 0;
  function show(idx){
    slides.forEach((s, j)=>{ s.style.display = (j===idx?'block':'none'); });
    dots.forEach((d, j)=>{ d.classList.toggle('active', j===idx); });
    i = idx;
  }
  if(slides.length){
    show(0);
    setInterval(()=>{
      show((i+1) % slides.length);
    }, 3500);
  }

  // Fake form submit (demo)
  const form = $('#contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const out = $('#formResult');
      out.textContent = "Merci. Ceci est une maquette statique : l’envoi du formulaire sera branché lors de l’intégration finale.";
      out.style.display = 'block';
      form.reset();
    });
  }

  // Non-functional language buttons (visual only)
  $$('.lang-toggle button').forEach(b=>{
    b.addEventListener('click', (e)=>{
      e.preventDefault();
      // intentionally no action
    });
  });
})();
