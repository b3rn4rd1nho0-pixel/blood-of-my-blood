// Ativa os estilos de animação só se o JS carregar
document.documentElement.classList.add('js');

// ================= REVELAÇÃO AO ROLAR =================
const revealEls = document.querySelectorAll('.reveal, .img-reveal');

function showNow(el) {
  const delay = parseInt(el.dataset.delay || 0, 10);
  setTimeout(() => el.classList.add('visible'), delay);
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showNow(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  revealEls.forEach((el) => io.observe(el));
} else {
  // Fallback para navegador antigo
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Garante que o que já está na tela apareça mesmo se o observer demorar
window.addEventListener('load', () => {
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    }
  });
});

// ================= NAVBAR DINÂMICA =================
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });
}

// ================= BRASAS =================
const canvas = document.getElementById('embers');
if (canvas) {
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

      if (p.y < -20) Object.assign(p, createParticle());

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

      if (p.hue === 'lilac') {
        ctx.fillStyle = `rgba(199,125,255,${p.alpha})`;
        ctx.shadowColor = 'rgba(199,125,255,.9)';
      } else {
        ctx.fillStyle = `rgba(255,226,160,${p.alpha})`;
        ctx.shadowColor = 'rgba(230,184,92,.9)';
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

  if (!reduceMotion) {
    resize();
    initParticles();
    requestAnimationFrame(draw);
  }
}
