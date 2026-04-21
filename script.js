/* ============================================================
   RAFIHING RENOVATIONS SDN.BHD — Website Script
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== NAVBAR: Scroll shadow + active link ===== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNavLink();
    revealOnScroll();
    triggerCounters();
  });

  function highlightNavLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ===== MOBILE HAMBURGER ===== */
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link, .btn-nav').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinksContainer.classList.remove('open');
      });
    });
  }

  /* ===== HERO SLIDESHOW ===== */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let slideInterval;

  if (heroSlides.length > 0 && dots.length > 0) {
    function goToSlide(idx) {
      heroSlides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = idx;
      heroSlides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % heroSlides.length);
    }

    slideInterval = setInterval(nextSlide, 6000);

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        goToSlide(parseInt(dot.dataset.idx, 10));
        slideInterval = setInterval(nextSlide, 6000);
      });
    });
  }

  /* ===== ANIMATED COUNTERS ===== */
  let countersTriggered = false;

  const statItems = document.querySelectorAll('.stat-item');
  const statNums = [
    { el: document.getElementById('stat-years'),    target: 12  },
    { el: document.getElementById('stat-projects'), target: 500 },
    { el: document.getElementById('stat-clients'),  target: 300 },
    { el: document.getElementById('stat-team'),     target: 50  },
  ];

  function animateCounter(el, target, duration = 2000) {
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  function triggerCounters() {
    if (countersTriggered) return;
    const banner = document.querySelector('.stats-banner');
    if (!banner) return;
    const rect = banner.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      countersTriggered = true;
      statNums.forEach(({ el, target }) => {
        if (el) animateCounter(el, target);
      });
    }
  }

  /* ===== SCROLL REVEAL ===== */
  function addRevealClasses() {
    const revealTargets = [
      '.service-card',
      '.step-card',
      '.project-card',
      '.why-item',
      '.testimonial-card',
      '.about-grid',
      '.contact-grid',
      '.stat-item',
    ];
    revealTargets.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => {
        el.classList.add('reveal');
      });
    });
  }

  function revealOnScroll() {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.classList.add('visible');
      }
    });
  }

  addRevealClasses();
  revealOnScroll(); // run on load too

  /* ===== PROJECT FILTER ===== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.cat === filter) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  /* ===== WHY US IMAGE CAROUSEL ===== */
  const whySlides = document.querySelectorAll('.why-us-slide');
  const whyDots = document.querySelectorAll('.why-us-dot');

  if (whySlides.length > 0 && whyDots.length === whySlides.length) {
    let whyIdx = 0;
    let whyTimer;

    function setWhyAria(idx) {
      whySlides.forEach((el, i) => el.setAttribute('aria-hidden', i === idx ? 'false' : 'true'));
      whyDots.forEach((el, i) => {
        el.classList.toggle('active', i === idx);
        el.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
    }

    function whyGoTo(idx) {
      const n = whySlides.length;
      const i = ((idx % n) + n) % n;
      whySlides[whyIdx].classList.remove('active');
      whyIdx = i;
      whySlides[whyIdx].classList.add('active');
      setWhyAria(whyIdx);
    }

    function whyNext() {
      whyGoTo(whyIdx + 1);
    }

    function whyStartTimer() {
      clearInterval(whyTimer);
      whyTimer = setInterval(whyNext, 4800);
    }

    whyDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        whyGoTo(i);
        whyStartTimer();
      });
    });

    setWhyAria(0);
    whyStartTimer();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInterval(whyTimer);
      else whyStartTimer();
    });
  }

  /* ===== TESTIMONIALS SLIDER ===== */
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const cards = track ? track.querySelectorAll('.testimonial-card') : [];
  let currentTestimonial = 0;

  function getVisibleCount() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function updateSlider() {
    const visible = getVisibleCount();
    const maxIdx = Math.max(0, cards.length - visible);
    currentTestimonial = Math.min(currentTestimonial, maxIdx);
    const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0;
    if (track) track.style.transform = `translateX(-${currentTestimonial * cardWidth}px)`;
  }

  if (track && cards.length > 0) {
    if (prevBtn) prevBtn.addEventListener('click', () => { if (currentTestimonial > 0) { currentTestimonial--; updateSlider(); } });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      if (currentTestimonial < cards.length - visible) { currentTestimonial++; updateSlider(); }
    });

    window.addEventListener('resize', updateSlider);

    setInterval(() => {
      const visible = getVisibleCount();
      if (currentTestimonial < cards.length - visible) {
        currentTestimonial++;
      } else {
        currentTestimonial = 0;
      }
      updateSlider();
    }, 5000);
  }

  /* ===== CONTACT FORM → Web3Forms (recommended) or FormSubmit fallback ===== */
  const CONTACT_FORM_EMAIL = 'imarultester@gmail.com';
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  function formSubmitSucceeded(data) {
    if (!data || typeof data !== 'object') return false;
    const s = data.success;
    return s === true || s === 'true';
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending...';
      submitBtn.disabled = true;
      if (formError) {
        formError.classList.remove('show');
        formError.textContent = '';
      }
      if (formSuccess) formSuccess.classList.remove('show');

      const fd = new FormData(contactForm);
      const name = fd.get('name');
      const phone = fd.get('phone');
      const email = fd.get('email');
      const service = fd.get('service') || '(not specified)';
      const message = fd.get('message');

      try {
        if (window.location.protocol === 'file:') {
          throw new Error(
            'This page was opened as a file on your computer. Upload the site to your server and use https:// — the contact form only works on a live website.'
          );
        }

        const web3Key =
          typeof window.WEB3FORMS_ACCESS_KEY === 'string' ? window.WEB3FORMS_ACCESS_KEY.trim() : '';

        if (web3Key) {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              access_key: web3Key,
              name,
              phone,
              email,
              service,
              message,
              subject: 'New quote request — Rafihing website',
              from_name: 'Rafihing Website Contact',
              replyto: email
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!formSubmitSucceeded(data)) {
            throw new Error(
              data.message ||
                (res.ok
                  ? 'Could not send message. Check your Web3Forms access key in site-config.js.'
                  : 'Could not send message. Please try again.')
            );
          }
        } else {
          const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_FORM_EMAIL)}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              name,
              phone,
              email,
              service,
              message,
              _subject: 'New quote request — Rafihing website',
              _template: 'table',
              _replyto: email,
              _captcha: false
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!formSubmitSucceeded(data)) {
            const hint =
              typeof data.message === 'string' && data.message.includes('Activation')
                ? ' Open the activation email from FormSubmit (check spam) and click “Activate Form”.'
                : '';
            throw new Error(
              (data.message || data.error || 'Could not send message. Please try again.') + hint
            );
          }
        }

        contactForm.reset();
        if (formSuccess) {
          formSuccess.classList.add('show');
          setTimeout(() => formSuccess.classList.remove('show'), 5000);
        }
      } catch (err) {
        if (formError) {
          formError.textContent = err.message || 'Something went wrong. Please try again or contact us by phone.';
          formError.classList.add('show');
        }
      } finally {
        submitBtn.innerHTML = originalBtnHtml;
        submitBtn.disabled = false;
      }
    });
  }

  /* ===== SMOOTH SCROLL for anchor links ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===== PARTNERS TICKER: duplicate for seamless loop ===== */
  const ticker = document.getElementById('partners-ticker');
  if (ticker) {
    const clone = ticker.innerHTML;
    ticker.innerHTML = clone + clone; // double the cards so the loop is seamless
  }

  /* ===== INITIAL CALL ===== */
  triggerCounters();

});
