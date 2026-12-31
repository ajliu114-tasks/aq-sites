/* ========================================================
   AQUASTAR-H2O (水恆星) — Shared JavaScript
   ======================================================== */

// 1. Tailwind Theme Config
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: '#6C5CE7',
          secondary: '#A29BFE',
          accent: '#00CEC9',
          brandBlue: '#0092BC',
          lavenderBg: '#F8F9FE',
          dark: '#2D3436',
        },
        fontFamily: {
          sans: ['Inter', 'Noto Sans TC', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        },
        borderRadius: {
          '2xl': '1rem',
          '3xl': '1.5rem',
          '4xl': '2rem',
        },
      }
    }
  };
}

// 2. Language Toggle with localStorage persistence
function getSavedLanguage() {
  return localStorage.getItem('aquastar_lang_v2') || 'en';
}

function setLanguage(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('aquastar_lang_v2', lang);
  updateLanguageUI(lang);
}

function toggleLanguage() {
  const current = document.documentElement.getAttribute('data-lang') || 'zh';
  setLanguage(current === 'zh' ? 'en' : 'zh');
}

function updateLanguageUI(lang) {
  const btnZh = document.getElementById('lang-btn-zh');
  const btnEn = document.getElementById('lang-btn-en');
  const mobileLabel = document.getElementById('mobile-lang-label');

  if (lang === 'zh') {
    if (btnZh) btnZh.className = 'px-3 py-1.5 rounded-full bg-primary text-white shadow-sm font-bold transition-all';
    if (btnEn) btnEn.className = 'px-3 py-1.5 rounded-full text-dark hover:text-primary transition-all font-semibold';
    if (mobileLabel) mobileLabel.textContent = 'EN';
    const zhTitle = document.body.getAttribute('data-title-zh');
    if (zhTitle) document.title = zhTitle;
  } else {
    if (btnZh) btnZh.className = 'px-3 py-1.5 rounded-full text-dark hover:text-primary transition-all font-semibold';
    if (btnEn) btnEn.className = 'px-3 py-1.5 rounded-full bg-primary text-white shadow-sm font-bold transition-all';
    if (mobileLabel) mobileLabel.textContent = '中';
    const enTitle = document.body.getAttribute('data-title-en');
    if (enTitle) document.title = enTitle;
  }
}

// 3. Mobile Menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!menu || !icon) return;

  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-xmark');
  } else {
    menu.classList.add('hidden');
    icon.classList.remove('fa-xmark');
    icon.classList.add('fa-bars');
  }
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (menu && !menu.classList.contains('hidden')) {
    menu.classList.add('hidden');
    if (icon) {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  }
}

// 4. Homepage Interactive Flagship Spotlight Switcher
const SPOTLIGHT_DATA = {
  tankless: {
    img: 'assets/images/product-ro-tankless.jpg',
    model: 'SYSRONT-x400',
    badgeZh: '無桶直出 400 GPD',
    badgeEn: '400 GPD Tankless RO',
    titleZh: '400 GPD 無桶式逆滲透純水機',
    titleEn: '400 GPD Tankless Reverse Osmosis System',
    descZh: '每小時 63 公升鮮活直出、免儲水桶節省櫥下空間，Auto Flux 自動沖洗結合五道精密濾淨。',
    descEn: '63 LPH continuous pure flow without a tank. 5-stage filtration removes >97% contaminants.',
    specs: ['Model: SYSRONT-x400', '400 GPD (63 LPH)', '5-Stage RO', '40~80 PSI'],
    link: 'products.html?cat=ro'
  },
  quickchange: {
    img: 'assets/images/product-ro-quickchange.jpg',
    model: 'SYSROQC-x400',
    badgeZh: '快拆無桶 400 GPD',
    badgeEn: 'Quick-Change Tankless',
    titleZh: '400 GPD 快拆式無桶 RO 純水系統',
    titleEn: '400 GPD Quick-Change & Tankless RO',
    descZh: '輕輕一轉即可自行替換濾芯，無需儲水桶與複雜工具，輕鬆維持極致生飲水質。',
    descEn: 'Simple twist-and-lock cartridges paired with 400 GPD tankless continuous output.',
    specs: ['Model: SYSROQC-x400', 'Twist-Lock QC', '400 GPD (63 LPH)', 'Auto Flux RO'],
    link: 'products.html?cat=ro'
  },
  wholehouse: {
    img: 'assets/images/whole-house.jpg',
    model: 'SYSWH3G2',
    badgeZh: '全戶淨水 15 GPM',
    badgeEn: 'Whole-House POE',
    titleEn: '3-Stage Whole House Filtration (Gen 2)',
    titleZh: '第二代 3 道全戶式淨水系統',
    descZh: '1 吋大口徑進水每分鐘 56.78 公升大流量，不鏽鋼防鏽支架整合除泥沙、除氯與軟水樹脂。',
    descEn: '1" NPT high-flow POE system with stainless bracket—reducing sediment, chlorine, and scale.',
    specs: ['Model: SYSWH3G2', '15 GPM (56.78 LPM)', '304 Stainless Frame', '1" NPT'],
    link: 'products.html?cat=wholehouse'
  },
  commercial: {
    img: 'assets/images/commercial-ro.jpg',
    model: 'MF / UF / NF / RO',
    badgeZh: '商工客製架構',
    badgeEn: 'Commercial & Industrial',
    titleZh: '商用大流量與工業膜過濾規劃',
    titleEn: 'Commercial & Industrial Membrane Systems',
    descZh: '依據連鎖餐飲與工廠製程需求，量身設計微濾 MF、超濾 UF、納濾 NF 與高壓 RO 系統。',
    descEn: 'Engineered MF, UF, NF, and RO membrane skids built around exact plant specifications.',
    specs: ['MF / UF / NF / RO', 'Custom Flow Rate', 'Food & Process Grade', 'Engineering Support'],
    link: 'products.html?cat=commercial'
  }
};

function switchSpotlight(key) {
  const data = SPOTLIGHT_DATA[key];
  if (!data) return;

  document.querySelectorAll('.spotlight-tab').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-spotlight') === key);
  });

  const imgEl = document.getElementById('spotlight-img');
  if (imgEl) imgEl.src = data.img;
  const modelEl = document.getElementById('spotlight-model');
  if (modelEl) modelEl.textContent = data.model;
  const bZh = document.getElementById('spotlight-badge-zh');
  if (bZh) bZh.textContent = data.badgeZh;
  const bEn = document.getElementById('spotlight-badge-en');
  if (bEn) bEn.textContent = data.badgeEn;
  const tZh = document.getElementById('spotlight-title-zh');
  if (tZh) tZh.textContent = data.titleZh;
  const tEn = document.getElementById('spotlight-title-en');
  if (tEn) tEn.textContent = data.titleEn;
  const dZh = document.getElementById('spotlight-desc-zh');
  if (dZh) dZh.textContent = data.descZh;
  const dEn = document.getElementById('spotlight-desc-en');
  if (dEn) dEn.textContent = data.descEn;

  const specsWrap = document.getElementById('spotlight-specs');
  if (specsWrap) {
    specsWrap.innerHTML = data.specs
      .map(s => `<span class="text-xs px-3 py-1.5 rounded-xl bg-primary/10 text-primary font-semibold">${s}</span>`)
      .join('');
  }
  const linkEl = document.getElementById('spotlight-link');
  if (linkEl) linkEl.href = data.link;
}

// 5. Product Category Filtering (for products.html)
function filterProducts(category) {
  const cards = document.querySelectorAll('.product-item');
  const tabs = document.querySelectorAll('.filter-tab');
  if (!cards.length) return;

  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-filter') === category);
  });

  const residentialGroups = ['ro', 'countertop', 'wholehouse', 'cartridges'];

  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    const match =
      category === 'all' ||
      cardCat === category ||
      (category === 'residential' && residentialGroups.includes(cardCat));

    if (match) {
      card.classList.remove('hidden');
      card.classList.add('is-visible');
    } else {
      card.classList.add('hidden');
    }
  });
}

// 6. Product Specs Modal (for products.html)
function openProductModal(cardEl) {
  const modal = document.getElementById('product-modal');
  if (!modal || !cardEl) return;

  document.getElementById('modal-img').src = cardEl.getAttribute('data-img') || '';
  document.getElementById('modal-model').textContent = cardEl.getAttribute('data-model') || '';
  document.getElementById('modal-cat-zh').textContent = cardEl.getAttribute('data-cat-zh') || '';
  document.getElementById('modal-cat-en').textContent = cardEl.getAttribute('data-cat-en') || '';
  document.getElementById('modal-title-zh').textContent = cardEl.getAttribute('data-title-zh') || '';
  document.getElementById('modal-title-en').textContent = cardEl.getAttribute('data-title-en') || '';
  document.getElementById('modal-desc-zh').textContent = cardEl.getAttribute('data-desc-zh') || '';
  document.getElementById('modal-desc-en').textContent = cardEl.getAttribute('data-desc-en') || '';
  document.getElementById('modal-spec1').textContent = cardEl.getAttribute('data-spec1') || '';
  document.getElementById('modal-spec2').textContent = cardEl.getAttribute('data-spec2') || '';
  document.getElementById('modal-spec3').textContent = cardEl.getAttribute('data-spec3') || '';
  document.getElementById('modal-spec4').textContent = cardEl.getAttribute('data-spec4') || '';

  const catKey = cardEl.getAttribute('data-inquiry-cat') || 'residential';
  const prodModel = cardEl.getAttribute('data-model') || '';
  const prodName = cardEl.getAttribute('data-title-zh') || '';
  const inquireBtn = document.getElementById('modal-inquire-btn');
  if (inquireBtn) {
    inquireBtn.href = `contact.html?category=${encodeURIComponent(catKey)}&product=${encodeURIComponent(prodModel + ' ' + prodName)}`;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// 7. Contact Form Handling
function handleFormSubmit(e) {
  e.preventDefault();
  const successOverlay = document.getElementById('form-success');
  if (successOverlay) successOverlay.classList.remove('hidden');
}

function resetContactForm() {
  const form = document.getElementById('contact-form');
  const successOverlay = document.getElementById('form-success');
  if (form) form.reset();
  if (successOverlay) successOverlay.classList.add('hidden');
}

// 8. DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(getSavedLanguage());

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navbar = document.getElementById('main-nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -45px 0px', threshold: 0.08 });

  document.querySelectorAll('.fade-up-element').forEach(el => {
    scrollObserver.observe(el);
  });

  const params = new URLSearchParams(window.location.search);
  const catFilter = params.get('cat');
  if (catFilter && document.querySelectorAll('.product-item').length) {
    filterProducts(catFilter);
  }

  const inquiryCat = params.get('category');
  const selectEl = document.getElementById('form-category');
  if (inquiryCat && selectEl) {
    selectEl.value = inquiryCat;
  }

  const inquiryProd = params.get('product');
  const msgEl = document.getElementById('form-message');
  if (inquiryProd && msgEl && !msgEl.value) {
    msgEl.value = `Product Inquiry: ${inquiryProd}\n`;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
  });
});
