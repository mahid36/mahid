/* ============================================================
   JIHAD AL MAHID — PORTFOLIO SCRIPT
   Features: Navbar, Theme Toggle, Scroll Animations,
             Intersection Observer, Skill Bars, Contact Form
   ============================================================ */

'use strict';

// ── 1. DOM REFERENCES ──────────────────────────────────────────
const navbar      = document.getElementById('navbar');
const navLinks    = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const hamburger   = document.getElementById('hamburger');
const navMobile   = document.getElementById('navMobile');
const scrollTop   = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const revealEls   = document.querySelectorAll('.reveal');
const skillFills  = document.querySelectorAll('.skill-fill');
const sections    = document.querySelectorAll('section[id]');

// ── 2. THEME TOGGLE ─────────────────────────────────────────────
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ── 3. NAVBAR — Sticky + Scroll Shadow ──────────────────────────
window.addEventListener('scroll', onScroll, { passive: true });

function onScroll() {
  const y = window.scrollY;

  // sticky style
  navbar.classList.toggle('scrolled', y > 60);

  // active nav link
  let current = '';
  sections.forEach(sec => {
    if (y >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });

  // scroll-to-top button
  scrollTop.classList.toggle('visible', y > 400);
}

// ── 4. HAMBURGER MENU ───────────────────────────────────────────
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMobile.classList.toggle('open');
});

// Close mobile menu on link click
navMobile.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMobile.classList.remove('open');
  });
});

// ── 5. SCROLL TO TOP ────────────────────────────────────────────
scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 6. INTERSECTION OBSERVER — Reveal Animations ────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ── 7. SKILL BAR ANIMATION ──────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.getAttribute('data-width');
      // small delay for visual delight
      setTimeout(() => { fill.style.width = `${width}%`; }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ── 8. SMOOTH ANCHOR NAVIGATION ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId  = anchor.getAttribute('href');
    const targetEl  = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top    = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── 9. CONTACT FORM ─────────────────────────────────────────────
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = contactForm.name.value.trim();
  const email   = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  // Basic validation
  if (!name || !email || !message) {
    shakeForm();
    return;
  }
  if (!isValidEmail(email)) {
    contactForm.email.style.borderColor = '#e85555';
    setTimeout(() => contactForm.email.style.borderColor = '', 2000);
    return;
  }

  // Simulate sending
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';
  submitBtn.querySelector('.btn-text').hidden = true;
  submitBtn.querySelector('.btn-sent').hidden = false;

  // Reset after 3s
  setTimeout(() => {
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';
    submitBtn.querySelector('.btn-text').hidden = false;
    submitBtn.querySelector('.btn-sent').hidden = true;
  }, 3000);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  contactForm.style.animation = 'none';
  contactForm.offsetHeight; // reflow
  contactForm.style.animation = 'shake 0.4s ease';
  setTimeout(() => { contactForm.style.animation = ''; }, 400);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%,60%  { transform: translateX(-6px); }
    40%,80%  { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

// ── 10. HERO TEXT — Typewriter Effect on Title ──────────────────
(function typewriter() {
  const el   = document.querySelector('.hero-title');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  let i = 0;
  const tick = () => {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(tick, 38);
    }
  };
  // Delay to sync with reveal animation
  setTimeout(tick, 900);
})();

// ── 12. PHOTO UPLOAD ────────────────────────────────────────────
const photoUpload = document.getElementById('photoUpload');
const profileImg  = document.getElementById('profileImg');

if (photoUpload && profileImg) {
  photoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      profileImg.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ── 13. INIT ────────────────────────────────────────────────────
onScroll(); // run once on load

// ── 14. 3D UPGRADE ──────────────────────────────────────────────
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 700;

  // scroll progress bar
  const bar = document.getElementById('scrollProgress');
  function progress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.transform = `scaleX(${window.scrollY / max})`;
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();

  // card tilt with glare (replaces old tilt)
  document.querySelectorAll('.skill-card, .skill-cat, .exp-card').forEach(card => {
    const glare = document.createElement('div');
    glare.className = 'card-glare';
    card.appendChild(glare);
    if (reduce || isMobile) return;
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 14}deg) translateZ(14px)`;
      glare.style.setProperty('--gx', x * 100 + '%');
      glare.style.setProperty('--gy', y * 100 + '%');
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // hero photo parallax
  const photoWrap = document.querySelector('.hero-photo-wrap');
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX / window.innerWidth - 0.5;
    mouse.y = e.clientY / window.innerHeight - 0.5;
    if (photoWrap && !reduce && !isMobile)
      photoWrap.style.transform = `rotateY(${mouse.x * 16}deg) rotateX(${-mouse.y * 16}deg)`;
  });

  // Three.js background
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined' || reduce) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
  catch (err) { canvas.style.display = 'none'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 8;

  const accent = 0xe8a045;
  const group = new THREE.Group();
  scene.add(group);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const light = new THREE.PointLight(accent, 1.6, 40);
  light.position.set(4, 4, 6);
  scene.add(light);

  const geos = [new THREE.IcosahedronGeometry(0.7, 0), new THREE.OctahedronGeometry(0.6, 0), new THREE.TorusGeometry(0.5, 0.18, 12, 28), new THREE.BoxGeometry(0.8, 0.8, 0.8)];
  const shapes = [];
  const count = isMobile ? 10 : 22;
  for (let i = 0; i < count; i++) {
    const wire = i % 2 === 0;
    const mat = wire
      ? new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.28 })
      : new THREE.MeshStandardMaterial({ color: 0x2a2a30, metalness: 0.8, roughness: 0.3 });
    const m = new THREE.Mesh(geos[i % geos.length], mat);
    m.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 22, (Math.random() - 0.5) * 10 - 2);
    m.rotation.set(Math.random() * 6, Math.random() * 6, 0);
    m.userData = { s: 0.2 + Math.random() * 0.5, sc: 0.5 + Math.random() * 0.9, y0: m.position.y };
    m.scale.setScalar(m.userData.sc);
    group.add(m);
    shapes.push(m);
  }

  function applyTheme() {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    shapes.forEach((m, i) => { if (i % 2) m.material.color.setHex(light ? 0xf3e6d0 : 0x2a2a30); });
  }
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  let t = 0, camX = 0, camY = 0;
  function loop() {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    t += 0.01;
    const sy = window.scrollY;
    shapes.forEach(m => {
      m.rotation.x += 0.003 * m.userData.s;
      m.rotation.y += 0.005 * m.userData.s;
      m.position.y = m.userData.y0 + Math.sin(t * m.userData.s * 2) * 0.4;
    });
    group.position.y = sy * 0.004;           // scroll parallax
    group.rotation.y = sy * 0.0006;
    camX += (mouse.x * 2 - camX) * 0.05;
    camY += (-mouse.y * 1.5 - camY) * 0.05;
    camera.position.x = camX;
    camera.position.y = camY;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  loop();
})();

// ── 15. SIDE RAIL PARALLAX ──────────────────────────────────────
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rails = document.querySelectorAll('.side-rail');
  window.addEventListener('scroll', () => {
    rails.forEach((r, i) => { r.style.transform = `translateY(${window.scrollY * (i ? -0.06 : 0.06) % 120}px)`; });
  }, { passive: true });
})();

// ── 16. PROJECT SLIDER ──────────────────────────────────────────
(function () {
  const track = document.getElementById('projTrack');
  const prev = document.getElementById('projPrev');
  const next = document.getElementById('projNext');
  if (!track) return;
  const step = () => (track.querySelector('.project-card')?.offsetWidth || 360) + 20;
  const update = () => {
    prev.disabled = track.scrollLeft < 5;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') next.click();
    if (e.key === 'ArrowLeft') prev.click();
  });
  window.addEventListener('resize', update);
  update();
})();
