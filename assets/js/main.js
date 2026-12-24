/* ============================================
   main.js — Academic Portfolio
   Author: Tanay K.
   ============================================
   TABLE OF CONTENTS:
   1. Navbar — scroll effect + mobile toggle
   2. Smooth scroll + active nav link
   3. Scroll animations (fade-in on scroll)
   4. Publication filter buttons
   5. Dark/Light theme toggle
   6. Contact form validation + EmailJS
   7. Legacy guards (old code kept but protected)
   ============================================ */


/* ============================================
   1. NAVBAR — SCROLL EFFECT + MOBILE TOGGLE
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  const navbar    = document.querySelector('.navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu   = document.getElementById('nav-menu');

  // Add 'scrolled' class to navbar on scroll (triggers shadow + border)
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu: the hamburger opens and closes the dropdown.
  // Tapping a link, tapping outside the navbar, or Escape closes it.
  if (navToggle && navMenu) {
    const setMenu = open => {
      navMenu.classList.toggle('open', open);
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
    };
    navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target) || e.target.closest('.nav-link')) setMenu(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

});


/* ============================================
   2. SMOOTH SCROLL + ACTIVE NAV LINK
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 80;   // offset for fixed navbar
      const sectionHeight = section.offsetHeight;
      const sectionId     = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink);
  setActiveLink(); // run once on load

});


/* ============================================
   3. SCROLL ANIMATIONS
   Watches elements with [data-animate] attribute
   and adds 'animated' class when they enter view
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  const animatedElements = document.querySelectorAll('[data-animate]');

  if (!animatedElements.length) return; // nothing to animate

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target); // animate once only
      }
    });
  }, {
    threshold: 0.15,   // trigger when 15% of element is visible
    rootMargin: '0px'
  });

  animatedElements.forEach(el => observer.observe(el));

});


/* ============================================
   4. PUBLICATION FILTER BUTTONS
   Reads data-filter on buttons
   Reads data-type on pub-cards
   Adds/removes .hidden class
   ============================================ */
/* ============================================
   4. PUBLICATION FILTER + BIBTEX TOGGLE
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  // --- Filter buttons ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubCards   = document.querySelectorAll('.pub-card');

  if (filterBtns.length && pubCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter cards
        const filter = btn.getAttribute('data-filter');
        pubCards.forEach(card => {
          const type = card.getAttribute('data-type');
          if (filter === 'all' || type === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // --- Plain English and BibTeX toggles (one box open at a time) ---
  const toggleBtns = document.querySelectorAll('.plain-toggle-btn, .bibtex-toggle-btn');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const box    = document.getElementById(btn.getAttribute('data-target'));
      const isOpen = box.classList.contains('open');

      document.querySelectorAll('.plain-box.open, .bibtex-box.open').forEach(b => b.classList.remove('open'));
      toggleBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-expanded', 'false');
      });

      // If it was closed, open it now (toggle behaviour)
      if (!isOpen) {
        box.classList.add('open');
        btn.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

});

/* ============================================
   COPY BIBTEX TO CLIPBOARD
   ============================================ */
function copyBibtex(id) {
  const pre  = document.querySelector(`#${id} pre`);
  const text = pre.innerText;

  navigator.clipboard.writeText(text).then(() => {
    const copyBtn = document.querySelector(`#${id} .bibtex-copy-btn`);
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
    }, 2000);
  });
}


/* ============================================
   6. CONTACT FORM VALIDATION + EMAILJS
   ============================================ */

// Only run validation if form elements exist
const nameError    = document.getElementById('name-error');
const emailError   = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

function validateName() {
  if (!nameError) return true;
  const name = document.getElementById('fullName').value;

  if (name.length === 0) {
    nameError.innerHTML = 'Full name is required!';
    return false;
  }
  if (!name.match(/[a-zA-Z]{2,}\s[a-zA-Z]{1,}'?-?[a-zA-Z]{2,}\s?([a-zA-Z]{1,})?/)) {
    nameError.innerHTML = 'Enter your full name!';
    return false;
  }
  nameError.innerHTML = '<i class="uil uil-check-circle"></i>';
  return true;
}

function validateEmail() {
  if (!emailError) return true;
  const email = document.getElementById('email_id').value;

  if (email.length === 0) {
    emailError.innerHTML = 'A valid email address is required!';
    return false;
  }
  if (!email.match(/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/)) {
    emailError.innerHTML = 'Invalid email address!';
    return false;
  }
  emailError.innerHTML = '<i class="uil uil-check-circle"></i>';
  return true;
}

function validateMessage() {
  if (!messageError) return true;
  const message  = document.getElementById('message').value;
  const required = 30;
  const left     = required - message.length;

  if (left > 0) {
    messageError.innerHTML = `${left} more characters required!`;
    return false;
  }
  messageError.innerHTML = '<i class="uil uil-check-circle"></i>';
  return true;
}

function SendMail() {
  if (!validateName() || !validateEmail() || !validateMessage()) {
    swal("Sorry!", "Please fix the errors before sending.", "warning");
    return false;
  }

  const params = {
    from_name : document.getElementById("fullName").value,
    email_id  : document.getElementById("email_id").value,
    subject   : document.getElementById("subject").value,
    message   : document.getElementById("message").value
  };

  emailjs.send("service_4ajtfo5", "template_ryff15a", params)
    .then(() => {
      swal("Success!", "Your message has been sent!", "success");
    });
}


/* ============================================
   7. LEGACY GUARDS
   Old code from previous website version.
   Kept in case elements reappear but wrapped
   in null checks so they don't crash the page.
   ============================================ */

// --- Swiper: Paper carousel ---
if (document.querySelector('.paper__container')) {
  new Swiper('.paper__container', {
    cssMode: true,
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });
}

// --- Swiper: Testimonial carousel ---
if (document.querySelector('.testimonial__container')) {
  new Swiper('.testimonial__container', {
    loop: true,
    grabCursor: true,
    spaceBetween: 48,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      568: { slidesPerView: 2 }
    }
  });
}

// --- Load More button (old paper filter) ---
const loadMoreBtn = document.querySelector('.load-more-btn');
const paperCards  = document.querySelectorAll('.paper__card');
const filterBtnsLegacy = document.querySelectorAll('.filter__btn');
let visibleCards  = 6;

if (loadMoreBtn) {

  function updateLoadMoreVisibility(filteredCards) {
    const hasHidden = filteredCards.some(card => card.classList.contains('hidden'));
    loadMoreBtn.style.display = hasHidden ? 'block' : 'none';
  }

  function filterPapers(filter) {
    const filteredCards = [];

    paperCards.forEach(card => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      if (match) {
        filteredCards.push(card);
      } else {
        card.classList.add('hidden');
      }
    });

    filteredCards.forEach((card, index) => {
      card.classList.toggle('hidden', index >= visibleCards);
    });

    updateLoadMoreVisibility(filteredCards);
  }

  filterBtnsLegacy.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtnsLegacy.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterPapers(btn.getAttribute('data-filter'));
    });
  });

  loadMoreBtn.addEventListener('click', () => {
    const activeFilter = document.querySelector('.filter__btn.active')?.getAttribute('data-filter') || 'all';
    const hidden = [...paperCards].filter(card =>
      card.classList.contains('hidden') &&
      (activeFilter === 'all' || card.getAttribute('data-category') === activeFilter)
    );
    hidden.slice(0, 3).forEach(card => card.classList.remove('hidden'));
    updateLoadMoreVisibility([...paperCards].filter(card =>
      activeFilter === 'all' || card.getAttribute('data-category') === activeFilter
    ));
  });

  // Initialize on load
  filterPapers('all');
}
// --- Project modals (pop-up opened by clicking a project card) ---
document.addEventListener('DOMContentLoaded', () => {
  let lastFocused = null;

  function openModal(modal) {
    // Load the GIF only when the pop-up opens, and restart it from frame 1
    modal.querySelectorAll('img[data-src]').forEach(img => { img.src = img.dataset.src; });
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modal.querySelector('.project-modal-close')?.focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    modal.querySelectorAll('img[data-src]').forEach(img => img.removeAttribute('src'));
    lastFocused?.focus();
  }

  document.querySelectorAll('[data-modal-target]').forEach(card => {
    const modal = document.getElementById(card.dataset.modalTarget);
    if (!modal) return;
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return; // let the card's own links work normally
      openModal(modal);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(modal); }
    });
  });

  document.querySelectorAll('.project-modal').forEach(modal => {
    modal.querySelectorAll('[data-modal-close]').forEach(el =>
      el.addEventListener('click', () => closeModal(modal)));
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector('.project-modal:not([hidden])');
    if (open) closeModal(open);
  });
});

/* ============================================
   7. POKEABLE QUADROTOR (home page hero)
   A planar quadrotor held at its hover point by a
   cascaded controller: position error sets a tilt and
   a thrust, and a faster inner loop tracks the tilt.
   Visitors are the disturbance.
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  const quad = document.getElementById('quad');
  const note = document.getElementById('quad-note');
  if (!quad || !note) return;

  const blades  = quad.querySelectorAll('.quad-blade');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const G = 900;                       // gravity, px/s^2
  const KP = 16, KD = 5.6;             // position loop
  const WN = 15, ZETA = 0.45;          // attitude loop (slightly underdamped, so it wobbles)
  const MAX_TILT = 0.65;               // rad
  const MAX_SPEED = 650;               // px/s
  const DT = 1 / 240;

  const replies = [
    'Disturbance rejected.',
    'Was that a gust?',
    'Still within the stability margin.',
    'Bounded input, bounded output.',
    'Reviewer 2 pokes harder.',
    'It works in simulation. This is one.'
  ];

  const s = { x: 0, y: 0, vx: 0, vy: 0, a: 0, w: 0 };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  let drag = null, frame = 0, last = 0, clock = 0, spare = 0, visible = true, pokes = 0;

  function step(dt) {
    // Outer loop: hold height first, then use what tilt allows for sideways motion
    const lift   = clamp(G + KP * s.y + KD * s.vy, 0.3 * G, 2 * G);
    const reach  = lift * Math.tan(MAX_TILT);
    const ax     = clamp(-KP * s.x - KD * s.vx, -reach, reach);
    const thrust = Math.hypot(ax, lift);
    const tilt   = Math.atan2(ax, lift);
    // Inner loop: track the tilt
    s.w += (WN * WN * (tilt - s.a) - 2 * ZETA * WN * s.w) * dt;
    s.a += s.w * dt;
    // Dynamics (y points down)
    s.vx += thrust * Math.sin(s.a) * dt;
    s.vy += (G - thrust * Math.cos(s.a)) * dt;
    s.x  += s.vx * dt;
    s.y  += s.vy * dt;
  }

  function draw() {
    const bob = reduced.matches || drag ? 0 : Math.sin(clock * 2.1) * 3;
    quad.style.transform = `translate(${s.x.toFixed(2)}px, ${(s.y + bob).toFixed(2)}px) rotate(${s.a.toFixed(4)}rad)`;
    const spin = reduced.matches ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(clock * 34));
    blades.forEach(b => b.setAttribute('rx', (16 * spin).toFixed(1)));
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    clock += dt;
    if (drag) {
      // Held in the hand: follow the pointer and lean into the motion
      const lean = clamp(drag.vx / 900, -MAX_TILT, MAX_TILT);
      s.a += (lean - s.a) * Math.min(1, dt * 12);
      drag.vx *= Math.exp(-dt * 8);
      drag.vy *= Math.exp(-dt * 8);
    } else {
      spare += dt;
      while (spare >= DT) { step(DT); spare -= DT; }
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Only run while the hero is on screen
  function update() {
    const run = visible && !document.hidden && !reduced.matches;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    if (reduced.matches) {
      Object.keys(s).forEach(k => { s[k] = 0; });
      draw();
    }
  }

  function reply() {
    note.textContent = replies[pokes % replies.length];
    pokes += 1;
  }

  function poke(dir) {
    s.vx += dir * 340;
    s.vy -= 140;
    s.w  += dir * 9;
    reply();
  }

  quad.addEventListener('pointerdown', e => {
    if (e.button !== 0 || reduced.matches) return;
    quad.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, px: e.clientX, py: e.clientY, x0: s.x, y0: s.y,
             t: e.timeStamp, lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, moved: false };
  });

  quad.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    quad.classList.add('is-held');
    const dt = Math.max((e.timeStamp - drag.t) / 1000, 0.004);
    drag.vx = 0.6 * drag.vx + 0.4 * (e.clientX - drag.lx) / dt;
    drag.vy = 0.6 * drag.vy + 0.4 * (e.clientY - drag.ly) / dt;
    drag.t = e.timeStamp; drag.lx = e.clientX; drag.ly = e.clientY;
    s.x = drag.x0 + dx;
    s.y = drag.y0 + dy;
  });

  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    quad.classList.remove('is-held');
    if (!d.moved) return;              // a plain click is handled below
    s.vx = clamp(d.vx, -MAX_SPEED, MAX_SPEED);
    s.vy = clamp(d.vy, -200, 200);      // keep hard throws on screen
    quad.dataset.dragged = '1';        // swallow the click that follows a drag
    setTimeout(() => { delete quad.dataset.dragged; }, 0);
    reply();
  }
  quad.addEventListener('pointerup', release);
  quad.addEventListener('pointercancel', release);

  // Mouse, touch, and keyboard (Enter or Space) all arrive here
  quad.addEventListener('click', e => {
    if (quad.dataset.dragged) return;
    if (reduced.matches) { reply(); return; }
    const box = quad.getBoundingClientRect();
    const fromPointer = e.detail > 0;
    const dir = fromPointer ? (e.clientX < box.left + box.width / 2 ? 1 : -1)
                            : (pokes % 2 ? -1 : 1);
    poke(dir);
  });

  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    update();
  }).observe(quad.closest('.hero'));
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  update();
});
