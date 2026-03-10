// ====== MENU DATA (a partir do cardapio oficial) ======
// Cada card agora usa uma imagem real do produto (arquivos PNG na raiz do projeto).
const flavors = [
  {
    name: "Sabores Tradicionais",
    desc: "Monte seu rolinho com 1, 2 ou 3 sabores tradicionais: Ovomaltine, Ninho, Ouro Branco, Oreo, Nutella, Sonho de Valsa, Doce de Leite, Paçoca, Cappuccino, 50% Cacau, Morango, Amora, Abacaxi, Maracujá, Banana, Coco, Uva, Manga, Limão Siciliano, Milho Verde.",
    price: "A partir de R$ 20",
    tag: "Tradicionais", tagClass: "teal",
    img: "sabores tradicionais.png"
  },
  {
    name: "Sabores Especiais",
    desc: "KitKat Creamy, Passas ao Rum, Maçã Verde, Caramelo Salgado, Menta.",
    price: "R$ 25 (sabor único)",
    tag: "Premium", tagClass: "gold",
    img: "sabores premiun.png"
  },
  {
    name: "Sabores Alcoólicos/Premium",
    desc: "Vinho com Morango, Vinho com Abacaxi, Caipirinha, Caipifruta de Morango, Caipifruta de Maracujá, Pistache, Cereja Amarena, Banoffee, Torta de Limão, Amarula com Sonho de Valsa, Piña Colada.",
    price: "R$ 27 (sabor único)",
    tag: "Alcoólicos", tagClass: "purple",
    img: "sabores alcolicos.png"
  },
  {
    name: "Bebidas & Adicionais",
    desc: "Água mineral sem gás R$ 4,00 · com gás R$ 5,00.\n\nAdicionais: Amendoim (grátis), Granulado (grátis), Ovomaltine R$ 3, Ninho R$ 3, Confete R$ 3.\n\nPromoção do dia: R$ 18,00 – consulte o sabor.",
    price: "A partir de R$ 3",
    tag: "Extras", tagClass: "dark",
    img: "adicionais e bebidas.png"
  }
];

function makeCupSVG(f) {
  const r1 = f.rolls[0], r2 = f.rolls[1], r3 = f.rolls[2];
  const sc = f.sauce;
  const sp = f.sprinkles;
  return `<svg viewBox="0 0 200 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="180" fill="${f.bg}" rx="0"/>
    <path d="M68 92 L79 160 Q81 168 100 168 Q119 168 121 160 L132 92Z" fill="#e63946"/>
    <g opacity="0.22" fill="none" stroke="white" stroke-width="1.2">
      <path d="M72 110 Q100 103 128 110"/>
      <path d="M74 126 Q100 119 126 126"/>
      <path d="M77 142 Q100 136 123 142"/>
      <path d="M80 157 Q100 151 120 157"/>
    </g>
    <path d="M74 100 Q79 94 90 96 L88 159 Q82 158 80 150Z" fill="white" opacity="0.13"/>
    <ellipse cx="100" cy="92" rx="32" ry="8" fill="#c62828"/>
    <ellipse cx="100" cy="92" rx="30" ry="6.5" fill="#e53935"/>
    <text x="100" y="122" text-anchor="middle" font-family="Pacifico,cursive" font-size="9.5" fill="white" opacity="0.9">GELATO</text>
    <text x="100" y="136" text-anchor="middle" font-family="Pacifico,cursive" font-size="9.5" fill="white" opacity="0.9">DOLCE</text>
    <text x="100" y="150" text-anchor="middle" font-family="Pacifico,cursive" font-size="9" fill="white" opacity="0.9">ROLE</text>
    <ellipse cx="100" cy="163" rx="22" ry="5.5" fill="#b71c1c"/>
    <ellipse cx="88" cy="83" rx="20" ry="9" fill="${r2}"/>
    <ellipse cx="112" cy="80" rx="21" ry="9" fill="${r3}"/>
    <ellipse cx="100" cy="75" rx="19" ry="8" fill="${r1}"/>
    <ellipse cx="100" cy="88" rx="33" ry="8" fill="${sc}" opacity="0.9"/>
    <ellipse cx="100" cy="85" rx="31" ry="7" fill="${sc === '#212121' ? '#333' : sc}" opacity="0.7"/>
    <path d="M78 82 L76 96" stroke="${sc}" stroke-width="4" stroke-linecap="round"/>
    <path d="M122 81 L124 96" stroke="${sc}" stroke-width="3.5" stroke-linecap="round"/>
    ${sp.map((c,i) => {
      const angles = [-30,20,-10,35,-45,15,-25,10];
      const xs = [80,108,94,122,72,134,88,110];
      const ys = [60,57,54,64,65,74,52,50];
      return `<rect x="${xs[i]||80}" y="${ys[i]||60}" width="8" height="3" rx="1.5" fill="${c}" transform="rotate(${angles[i]||0} ${xs[i]||80} ${ys[i]||60})"/>`;
    }).join('')}
  </svg>`;
}

function buildMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  flavors.forEach((f, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('data-reveal','');
    card.setAttribute('data-delay', String(i % 3 * 100));
    card.innerHTML = `
      <div class="menu-img-wrap">
        <div class="menu-art menu-art-photo">
          <img src="${f.img}" alt="${f.name}" class="menu-photo" loading="lazy" />
        </div>
      </div>
      <div class="menu-info">
        <h3>${f.name}</h3>
        <p>${f.desc}</p>
        <div class="menu-footer">
          <span class="price">${f.price}</span>
          <div class="tags"><span class="tag ${f.tagClass}">${f.tag}</span></div>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

// ====== NAV SCROLL ======
function initNav() {
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  toggle?.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  links?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ====== HERO PARALLAX ======
function initParallax() {
  const svg = document.querySelector('.hero-bg-svg');
  if (!svg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    svg.style.transform = `translateY(${y * 0.25}px)`;
  }, { passive: true });
}

// ====== CUP ANIMATION ======
let animPlayed = false;
function initCupAnimation() {
  const cup = document.getElementById('heroCup');
  if (!cup) return;

  const rolls = document.getElementById('animRolls');
  const choco = document.getElementById('animChoco');
  const sprinkles = document.getElementById('animSprinkles');
  if (!rolls || !choco || !sprinkles) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !animPlayed) {
        animPlayed = true;
        // Step 1: rolls fall in
        setTimeout(() => { rolls.classList.add('show'); }, 300);
        // Step 2: chocolate drips
        setTimeout(() => { choco.classList.add('show'); }, 1800);
        // Step 3: sprinkles rain
        setTimeout(() => { sprinkles.classList.add('show'); }, 3000);
        // Step 4: glow
        setTimeout(() => { cup.classList.add('anim-done'); }, 4200);
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  obs.observe(cup);
}

// ====== SCROLL REVEAL ======
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

// ====== SMOOTH ANCHOR ======
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ====== ADD REVEAL TO SECTIONS ======
function addRevealAttrs() {
  document.querySelectorAll('.about-text, .about-visual, .section-header, .loc-card, .footer-brand, .footer-links-col').forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.setAttribute('data-delay', String((i % 4) * 100));
  });
}

// ====== INIT ======
document.addEventListener('DOMContentLoaded', () => {
  buildMenu();
  addRevealAttrs();
  initNav();
  initParallax();
  initCupAnimation();
  initReveal();
  initSmoothLinks();
});

