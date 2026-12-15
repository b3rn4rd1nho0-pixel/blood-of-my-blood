// ================= REVELAÇÃO AO ROLAR (efeito suave) =================
const revealEls = document.querySelectorAll('.reveal, .img-reveal');

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0, 10);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      io.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.16,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach((el) => io.observe(el));

// ================= NAVBAR DINÂMICA AO ROLAR =================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}, { passive: true });

// ================= BRASAS / CINZAS FLUTUANDO (canvas) =================
const canvas = document.getElementById('embers');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * W,
    y: H + Math.random() * 120,
    r: Math.random() * 2.2 + 0.6,
    speedY: Math.random() * 0.7 + 0.25,
    drift: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.55 + 0.2,
    hue: Math.random() > 0.55 ? 'lilac' : 'gold',
    phase: Math.random() * Math.PI * 2
  };
}

function initParticles() {
  particles = [];
  const count = Math.min(48, Math.floor(W / 26));
  for (let i = 0; i < count; i++) {
    const p = createParticle();
    p.y = Math.random() * H;
    particles.push(p);
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  particles.forEach((p) => {
    p.y -= p.speedY;
    p.x += Math.sin(p.phase) * 0.35 + p.drift;
    p.phase += 0.015;

    if (p.y < -20) {
      Object.assign(p, createParticle());
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    if (p.hue === 'lilac') {
      ctx.fillStyle = `rgba(199, 125, 255, ${p.alpha})`;
      ctx.shadowColor = 'rgba(199, 125, 255, 0.9)';
    } else {
      ctx.fillStyle = `rgba(255, 226, 160, ${p.alpha})`;
      ctx.shadowColor = 'rgba(230, 184, 92, 0.9)';
    }
    ctx.shadowBlur = 12;
    ctx.fill();
  });

  ctx.shadowBlur = 0;
  if (!reduceMotion) requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
  resize();
  initParticles();
});

if (canvas && !reduceMotion) {
  resize();
  initParticles();
  requestAnimationFrame(draw);
}
