/* ============================================================
   Royal Event Staffing — script.js
   ============================================================ */

'use strict';

/* ---- NAV: Scroll Effect ---- */
const navHeader = document.getElementById('nav-header');
const handleNavScroll = () => {
  if (window.scrollY > 60) {
    navHeader.classList.add('scrolled');
  } else {
    navHeader.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ---- HAMBURGER MENU ---- */
const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks     = document.getElementById('nav-links');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
});

// Close on nav link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ---- SCROLL REVEAL ---- */
const revealElements = () => {
  const observers = [
    { selector: '.value-card',       className: 'reveal',       delay: 120 },
    { selector: '.service-card',     className: 'reveal',       delay: 0 },
    { selector: '.process-step',     className: 'reveal',       delay: 100 },
    { selector: '.testimonial-card', className: 'reveal',       delay: 100 },
    { selector: '.section-header',   className: 'reveal',       delay: 0 },
    { selector: '.team-image-col',   className: 'reveal-left',  delay: 0 },
    { selector: '.team-content-col', className: 'reveal-right', delay: 0 },
    { selector: '.join-content',     className: 'reveal-left',  delay: 0 },
    { selector: '.join-quote-col',   className: 'reveal-right', delay: 0 },
    { selector: '.contact-info',     className: 'reveal-left',  delay: 0 },
    { selector: '.contact-form',     className: 'reveal-right', delay: 0 },
    { selector: '.trust-item',       className: 'reveal',       delay: 80 },
    { selector: '.highlight-item',   className: 'reveal',       delay: 100 },
  ];

  observers.forEach(({ selector, className, delay }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add(className);
      el.style.transitionDelay = `${i * delay}ms`;
    });
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
};

/* ---- TESTIMONIALS SLIDER ---- */
const initSlider = () => {
  const track      = document.getElementById('testimonials-track');
  const dotsWrap   = document.getElementById('slider-dots');
  const prevBtn    = document.getElementById('slider-prev');
  const nextBtn    = document.getElementById('slider-next');

  if (!track) return;

  const cards      = Array.from(track.querySelectorAll('.testimonial-card'));
  let current      = 0;
  let perView      = getPerView();
  let total        = Math.ceil(cards.length / perView);
  let autoTimer;

  function getPerView() {
    return window.innerWidth < 900 ? 1 : 3;
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('id', `slider-dot-${i}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goTo(index) {
    current = (index + total) % total;
    const cardWidth  = cards[0].offsetWidth + 28; // gap = 28px
    const offset     = current * perView * cardWidth;
    track.style.transform = `translateX(-${offset}px)`;
    dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  window.addEventListener('resize', () => {
    const newPerView = getPerView();
    if (newPerView !== perView) {
      perView = newPerView;
      total   = Math.ceil(cards.length / perView);
      current = 0;
      buildDots();
      goTo(0);
    }
  });

  buildDots();
  resetAuto();
};

/* ---- CONTACT FORM ---- */
const initContactForm = () => {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('contact-submit-btn');

    // Simple validation
    const requiredFields = form.querySelectorAll('[required]');
    let valid = true;
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#EF4444';
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });

    if (!valid) return;

    // Simulate submission
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('visible');
    }, 1200);
  });
};

/* ---- SMOOTH ANCHOR OFFSET (fixed nav compensation) ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const target   = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

/* ---- ACTIVE NAV LINK HIGHLIGHTING ---- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const highlightNav = () => {
  let scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === `#${sec.id}`) {
          a.style.color = 'var(--gold-light)';
        }
      });
    }
  });
};
window.addEventListener('scroll', highlightNav, { passive: true });

/* ---- PARALLAX HERO ---- */
const heroImg = document.querySelector('.hero-img');
const heroParallax = () => {
  if (!heroImg) return;
  const scrolled = window.scrollY;
  heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
};
window.addEventListener('scroll', heroParallax, { passive: true });

/* ---- GOLD NUMBER COUNTER ---- */
const animateCounters = () => {
  const counters = document.querySelectorAll('.stat-number');
  const data = [
    { el: counters[0], end: 500, suffix: '+', prefix: '' },
    { el: counters[1], end: 5,   suffix: '★', prefix: '' },
    { el: counters[2], end: 100, suffix: '%', prefix: '' },
  ];

  const counterIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counterIo.unobserve(entry.target);

      const item = data.find(d => d.el === entry.target);
      if (!item) return;

      let start   = 0;
      const steps = 60;
      const inc   = item.end / steps;
      const timer = setInterval(() => {
        start += inc;
        if (start >= item.end) {
          entry.target.textContent = `${item.prefix}${item.end}${item.suffix}`;
          clearInterval(timer);
        } else {
          entry.target.textContent = `${item.prefix}${Math.floor(start)}${item.suffix}`;
        }
      }, 20);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterIo.observe(c));
};

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();
  revealElements();
  initSlider();
  initContactForm();
  animateCounters();
});
