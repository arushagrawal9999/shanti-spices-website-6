(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const body = document.body;
  const loader = document.querySelector('.page-loader');
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const year = document.querySelector('#current-year');

  const phone = '919630258055';

  // Preserve a visitor's place if iOS/Android discards and reloads this tab in the background.
  // Normal in-page scrolling is untouched; restoration only runs after a reload/back-forward visit.
  const scrollMemoryKey = `shanti-scroll:${location.pathname}`;
  const navigationEntry = performance.getEntriesByType?.('navigation')?.[0];
  const savedScrollState = (() => {
    try { return JSON.parse(sessionStorage.getItem(scrollMemoryKey) || 'null'); }
    catch (_) { return null; }
  })();
  const shouldRestoreScroll = !location.hash &&
    savedScrollState &&
    Number.isFinite(savedScrollState.y) &&
    Date.now() - (savedScrollState.savedAt || 0) < 4 * 60 * 60 * 1000 &&
    (navigationEntry?.type === 'reload' || navigationEntry?.type === 'back_forward');

  const saveScrollPosition = () => {
    try {
      sessionStorage.setItem(scrollMemoryKey, JSON.stringify({
        y: Math.max(0, window.scrollY || window.pageYOffset || 0),
        savedAt: Date.now()
      }));
    } catch (_) { /* Private browsing may restrict storage; the page remains usable. */ }
  };
  window.addEventListener('pagehide', saveScrollPosition, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveScrollPosition();
  }, { passive: true });

  if (shouldRestoreScroll) {
    history.scrollRestoration = 'manual';
    const restoreScrollPosition = () => {
      const targetY = Math.max(0, savedScrollState.y);
      let attempts = 0;
      const restore = () => {
        window.scrollTo(0, targetY);
        attempts += 1;
        if (attempts < 4) requestAnimationFrame(restore);
      };
      requestAnimationFrame(restore);
      window.setTimeout(() => window.scrollTo(0, targetY), 180);
      window.setTimeout(() => window.scrollTo(0, targetY), 520);
    };
    window.addEventListener('load', restoreScrollPosition, { once: true });
    window.addEventListener('pageshow', event => {
      if (!event.persisted) restoreScrollPosition();
    }, { once: true });
  }

  body.classList.add('js-ready');
  if (year) year.textContent = new Date().getFullYear();

  // A short, restrained logo reveal; the page remains usable if scripts fail.
  const hideLoader = () => {
    if (!loader || loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 900);
  };
  if (document.readyState === 'complete') window.setTimeout(hideLoader, reducedMotion ? 0 : 500);
  else window.addEventListener('load', () => window.setTimeout(hideLoader, reducedMotion ? 0 : 500), { once: true });
  window.setTimeout(hideLoader, 2600);

  // Mobile navigation.
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    body.classList.remove('menu-open');
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); }, { passive: true });

  // Product selector: one real pack photo represents all selected weights as requested.
  const variants = [...document.querySelectorAll('.variant')];
  const selectedSize = document.querySelector('#selected-size');
  const selectedPrice = document.querySelector('#selected-price');
  const productWhatsApp = document.querySelector('#product-whatsapp');
  const selectVariant = button => {
    const { size, price } = button.dataset;
    variants.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (selectedSize) selectedSize.textContent = size;
    if (selectedPrice) selectedPrice.textContent = `₹${price}`;
    if (productWhatsApp) {
      const message = `Hello Shanti Spices, I am interested in the ${size} Achaar Masala pack (MRP ₹${price}).`;
      productWhatsApp.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
  };
  variants.forEach(button => button.addEventListener('click', () => selectVariant(button)));

  // Ingredient explorer: descriptions explain culinary role and flavour contribution, not health claims.
  const ingredientBenefits = {
    'Mustard': 'Adds the sharp, pungent bite that gives many Indian pickles their familiar savoury character.',
    'Fenugreek': 'Brings an earthy, gently bitter note that balances the sharper spices in the blend.',
    'Fennel seeds': 'Contribute a mild sweetness and anise-like aroma that softens the heat of the masala.',
    'Red chillies': 'Bring warmth, colour and a lingering chilli note to the pickle.',
    'Rock salt': 'Adds rounded savoury seasoning and helps establish the salt balance of the pickle mixture.',
    'Asafoetida': 'A small amount gives the blend a distinctive savoury aroma and adds depth to the overall flavour.',
    'Salt': 'Seasoning brings the fruit or vegetables and spices together; salt also plays a traditional role in pickle preservation.',
    'Edible vegetable oil': 'Coats the fruit or vegetables and helps carry the aroma of the spices through the pickle mixture.',
    'Cumin': 'Adds warm, earthy depth and a rounded, lightly toasted flavour.',
    'Turmeric': 'Contributes a gentle earthiness and the familiar golden colour of many Indian spice blends.',
    'Black pepper': 'Adds a clean, peppery warmth and a sharper finish.'
  };
  const ingredientButtons = [...document.querySelectorAll('.ingredient-chip')];
  const ingredientName = document.querySelector('#ingredient-name');
  const ingredientIndex = document.querySelector('#ingredient-index');
  const ingredientDescription = document.querySelector('#ingredient-description');
  const selectIngredient = (button, index) => {
    ingredientButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (ingredientName) ingredientName.textContent = button.dataset.ingredient;
    if (ingredientIndex) ingredientIndex.textContent = `${String(index + 1).padStart(2, '0')} / ${String(ingredientButtons.length).padStart(2, '0')}`;
    if (ingredientDescription) {
      ingredientDescription.style.opacity = '0';
      ingredientDescription.style.transform = 'translateY(5px)';
      window.setTimeout(() => {
        ingredientDescription.textContent = ingredientBenefits[button.dataset.ingredient] || 'Contributes to the flavour profile of the Shanti Achaar Masala blend.';
        ingredientDescription.style.opacity = '1';
        ingredientDescription.style.transform = 'translateY(0)';
      }, 130);
    }
  };
  ingredientButtons.forEach((button, index) => button.addEventListener('click', () => selectIngredient(button, index)));

  // Recipe chapters and steps update automatically as the visitor scrolls.
  // This is a text-only preparation experience with no jar, particle or decorative food visuals.
  const recipeSection = document.querySelector('#preparation');
  const recipeChapters = [...document.querySelectorAll('.recipe-chapter')];
  const recipeSteps = [...document.querySelectorAll('.recipe-step')];
  const activeRecipeNumber = document.querySelector('#recipe-active-number');
  const activeRecipeName = document.querySelector('#recipe-active-name');
  let recipeFrame = 0;
  let currentRecipe = '';

  const setActiveRecipe = chapter => {
    if (!chapter) return;
    const type = chapter.dataset.recipe || '';
    if (!type || type === currentRecipe) return;
    currentRecipe = type;
    recipeChapters.forEach((item, index) => {
      const active = item === chapter;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-current', active ? 'step' : 'false');
      if (activeRecipeNumber) activeRecipeNumber.textContent = String(index + 1).padStart(2, '0');
    });
    if (activeRecipeName) activeRecipeName.textContent = chapter.dataset.recipeName || chapter.querySelector('.recipe-chapter-heading h3')?.textContent || '';
    recipeSection?.setAttribute('data-active-recipe', type);
  };

  const setActiveStep = step => {
    if (!step) return;
    const chapter = step.closest('.recipe-chapter');
    if (chapter) setActiveRecipe(chapter);
    recipeSteps.forEach(item => item.classList.toggle('is-current', item === step));
  };

  const updateRecipeFromViewport = () => {
    recipeFrame = 0;
    const readLine = window.innerHeight * .54;
    const visibleChapters = recipeChapters.map(chapter => {
      const rect = chapter.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * .82 && rect.bottom > window.innerHeight * .18;
      return { chapter, visible, distance: Math.abs((rect.top + Math.min(rect.height, 180) / 2) - readLine) };
    }).filter(item => item.visible).sort((a, b) => a.distance - b.distance);
    if (visibleChapters[0]) setActiveRecipe(visibleChapters[0].chapter);

    const activeChapter = recipeChapters.find(chapter => chapter.dataset.recipe === currentRecipe) || recipeChapters[0];
    const visibleSteps = [...(activeChapter?.querySelectorAll('.recipe-step') || [])].map(step => {
      const rect = step.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * .82 && rect.bottom > window.innerHeight * .18;
      return { step, visible, distance: Math.abs((rect.top + rect.height / 2) - readLine) };
    }).filter(item => item.visible).sort((a, b) => a.distance - b.distance);
    if (visibleSteps[0]) setActiveStep(visibleSteps[0].step);
  };

  const queueRecipeUpdate = () => {
    if (!recipeFrame) recipeFrame = requestAnimationFrame(updateRecipeFromViewport);
  };

  if (recipeChapters.length) {
    if ('IntersectionObserver' in window) {
      const chapterObserver = new IntersectionObserver(queueRecipeUpdate, {
        rootMargin: '-22% 0px -22% 0px', threshold: [0, .12, .25, .4, .6]
      });
      const stepObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveStep(entry.target);
        });
      }, { rootMargin: '-38% 0px -42% 0px', threshold: [0, .2, .45, .7] });
      recipeChapters.forEach(chapter => chapterObserver.observe(chapter));
      recipeSteps.forEach(step => stepObserver.observe(step));
      window.addEventListener('scroll', queueRecipeUpdate, { passive: true });
      window.addEventListener('resize', queueRecipeUpdate, { passive: true });
    }
    setActiveRecipe(recipeChapters[0]);
    if (recipeChapters[0].querySelector('.recipe-step')) setActiveStep(recipeChapters[0].querySelector('.recipe-step'));
  }

  // The original packet cutout responds subtly to pointer movement and opens product details on click.
  const heroProductButton = document.querySelector('#hero-product-button');
  if (heroProductButton && hasFinePointer && !reducedMotion) {
    heroProductButton.addEventListener('pointermove', event => {
      const rect = heroProductButton.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      heroProductButton.style.transform = `perspective(1100px) rotateX(${(-dy * 2.8).toFixed(2)}deg) rotateY(${(dx * 3.6).toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
    heroProductButton.addEventListener('pointerleave', () => { heroProductButton.style.transform = ''; });
  }
  heroProductButton?.addEventListener('click', () => document.querySelector('#product')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }));

  // Wholesale enquiry opens WhatsApp with entered details; no data is stored on the site.
  const wholesaleForm = document.querySelector('#wholesale-form');
  wholesaleForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!wholesaleForm.reportValidity()) return;
    const form = new FormData(wholesaleForm);
    const message = [
      'Hello Shanti Spices, I would like to make a business enquiry.',
      `Name: ${form.get('name')}`,
      `Business: ${form.get('business')}`,
      `City: ${form.get('city')}`,
      `Phone: ${form.get('phone')}`,
      `Enquiry type: ${form.get('type')}`,
      form.get('message') ? `Additional details: ${form.get('message')}` : ''
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Active navigation state and compact header.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const observedSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    observedSections.forEach(section => sectionObserver.observe(section));
  }

  // Magnetic buttons and a soft cursor aura are enabled only for fine pointers.
  const cursorAura = document.querySelector('.cursor-aura');
  if (hasFinePointer && !reducedMotion) {
    let pointerX = -300, pointerY = -300, cursorFrame = 0;
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      body.classList.add('pointer-active');
      if (!cursorFrame) cursorFrame = requestAnimationFrame(() => {
        if (cursorAura) cursorAura.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursorFrame = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => body.classList.remove('pointer-active'));
    document.querySelectorAll('[data-magnetic]').forEach(element => {
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate3d(${dx * .08}px, ${dy * .10}px, 0)`;
      });
      element.addEventListener('pointerleave', () => { element.style.transform = ''; });
    });
  }

  // Motion system. GSAP enhances the page; a native fallback below keeps content visible.
  const useGsap = !reducedMotion && window.gsap && window.ScrollTrigger;
  if (useGsap) {
    gsap.registerPlugin(ScrollTrigger);
    // Mobile browser address-bar show/hide changes the visual viewport height.
    // Ignore those small resizes so ScrollTrigger does not recalculate the page mid-scroll.
    ScrollTrigger.config({ ignoreMobileResize: true });
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .to('.page-loader', { duration: .78, opacity: 0, onComplete: hideLoader }, 0)
      .fromTo('.site-header', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .75 }, .12)
      .fromTo('.hero-eyebrow', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .65 }, .28)
      .fromTo('.hero-title span, .hero-title em', { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .95, stagger: .13 }, .38)
      .fromTo('.hero-lead, .hero-actions, .hero-note', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .12 }, .78)
      .fromTo('.hero-visual', { y: 34, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: 1.15 }, .48)
      .fromTo('.hero-scroll-cue', { opacity: 0 }, { opacity: 1, duration: .5 }, 1.15);

    gsap.utils.toArray('.reveal').forEach(element => {
      gsap.fromTo(element, { y: 32, opacity: 0 }, {
        y: 0, opacity: 1, duration: .9, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', end: 'top 58%', toggleActions: 'play none none reverse' }
      });
    });
    // One continuous ambient colour journey; the same brand palette deepens gradually with scroll.
    const ambientJourney = gsap.timeline({ scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.65 } });
    ambientJourney
      .to('.ambient-sage', { opacity: .82, duration: 1, ease: 'none' }, 0.12)
      .to('.ambient-earth', { opacity: .78, duration: 1, ease: 'none' }, 0.38)
      .to('.ambient-deep', { opacity: .72, duration: 1, ease: 'none' }, 0.66)
      .to('.ambient-sage', { opacity: .42, duration: .8, ease: 'none' }, 0.88);
    gsap.to('.hero-visual', { y: -48, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .9 } });
    gsap.to('.product-photo', { y: -24, ease: 'none', scrollTrigger: { trigger: '#product', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.to('.story-year', { rotate: 8, ease: 'none', scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.utils.toArray('.recipe-chapter').forEach(chapter => {
      gsap.fromTo(chapter.querySelectorAll('.recipe-step'), { y: 20, opacity: .42 }, {
        y: 0, opacity: 1, stagger: .08, duration: .65, ease: 'power2.out',
        scrollTrigger: { trigger: chapter, start: 'top 78%', end: 'top 35%', scrub: .65 }
      });
    });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (progressBar) progressBar.style.width = `${self.progress * 100}%`;
        header?.classList.toggle('is-compact', self.scroll() > 30);
      }
    });
    ScrollTrigger.refresh();
  } else {
    hideLoader();
    document.querySelectorAll('.hero-copy > *, .hero-visual, [data-reveal]').forEach(element => {
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
    const updateScroll = () => {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.width = `${(window.scrollY / max) * 100}%`;
      header?.classList.toggle('is-compact', window.scrollY > 30);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'none'; revealObserver.unobserve(entry.target); }
      }), { threshold: .12 });
      document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    } else {
      document.querySelectorAll('.reveal').forEach(element => { element.style.opacity = '1'; element.style.transform = 'none'; });
    }
  }
})();
