/* ==========================================================================
   ARINA BEAUTY — Interactive Logic, Hero Parallax & Animations
   ========================================================================== */

const DIKIDI_URL = 'https://dikidi.ru/2042573';

// ---------- 0. Typographic Non-Breaking Spaces (No Hanging Prepositions) ----------
const ORPHAN_RE = /(^|[\s«(])(и|а|в|к|о|с|у|я|на|по|до|за|от|из|не|но|ни|же|бы|ли|ко|со|во|обо|для|при|без|под|над|про|или|как|что|где|все|уже|ещё|еще|ты|мы)\s+/gi;

function fixOrphansText(str) {
  if (!str) return str;
  return str
    .replace(ORPHAN_RE, '$1$2\u00A0')
    .replace(ORPHAN_RE, '$1$2\u00A0')
    .replace(/\s+—/g, '\u00A0—');
}

function applyTypographicOrphans(root = document.body) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE') return NodeFilter.FILTER_REJECT;
      return node.nodeValue && node.nodeValue.trim().length > 1
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });
  let node;
  while ((node = walker.nextNode())) {
    const fixed = fixOrphansText(node.nodeValue);
    if (fixed !== node.nodeValue) node.nodeValue = fixed;
  }
}

// ---------- 1. Header Scroll Shadow & Mobile Burger ----------
const header = document.querySelector('.header');
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');

window.addEventListener('scroll', () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
}, { passive: true });

function setMobileMenuOpen(open) {
  mobileMenu?.classList.toggle('is-open', open);
  mobileMenuBackdrop?.classList.toggle('is-open', open);
  burgerBtn?.classList.toggle('is-open', open);
  burgerBtn?.setAttribute('aria-expanded', String(open));
  burgerBtn?.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  mobileMenu?.setAttribute('aria-hidden', String(!open));
  mobileMenuBackdrop?.setAttribute('aria-hidden', String(!open));
}

burgerBtn?.addEventListener('click', () => {
  const open = !mobileMenu?.classList.contains('is-open');
  setMobileMenuOpen(open);
});

mobileMenuBackdrop?.addEventListener('click', () => setMobileMenuOpen(false));

mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMobileMenuOpen(false));
});

// ---------- 2. Hero Portrait Stays Static After Entrance Animation ----------
// Mouse parallax disabled per design — floating vector ornaments animate independently via CSS.

// ---------- 3. Scroll Reveal Animations ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- 4. Services & Pricing Interactive Split ----------
const SERVICES_DATA = {
  lashes: {
    title: 'Ресницы',
    note: 'Держится 1,5–2 месяца',
    img: 'assets/figma/dir_lashes_v2.png',
    items: [
      { name: 'Ламинирование ресниц', desc: 'Изгиб, окрашивание, питательный комплекс', price: '3 000 ₽' },
      { name: 'Лифтинг ресниц', desc: 'Изгиб, окрашивание, питательный комплекс и питание для объёма', price: '4 000 ₽' },
      { name: 'Лакшери-уход для ресниц', desc: 'Изгиб, окрашивание, питательный комплекс и максимальный объём', price: '5 000 ₽' },
      { name: 'Окрашивание ресниц', desc: 'Насыщенный стойкий оттенок без туши', price: '700 ₽' },
      { name: 'Ламинирование нижних ресниц', desc: 'Аккуратный открытый взгляд', price: '1 200 ₽' },
    ],
  },
  brows: {
    title: 'Брови',
    note: 'Естественная форма под твой цветотип',
    img: 'assets/figma/dir_brows_v2.png',
    items: [
      { name: 'Окрашивание бровей', desc: 'Подбор натурального оттенка под цвет волос и кожи', price: '1 200 ₽' },
      { name: 'Коррекция бровей', desc: 'Аккуратная форма без перещипа', price: '1 000 ₽' },
      { name: 'Архитектура бровей', desc: 'Построение формы, коррекция и окрашивание', price: '2 000 ₽' },
      { name: 'Долговременная укладка бровей', desc: 'Послушные, объёмные брови до 1,5 месяцев', price: '3 000 ₽' },
    ],
  },
  cosmo: {
    title: 'Эстетическая косметология',
    note: 'В каждый пилинг входит УЗ-чистка',
    img: 'assets/figma/dir_cosmo_v2.png',
    items: [
      { name: 'Увлажняющая маска для лица', desc: 'Глубокое увлажнение и мягкость кожи', price: '1 500 ₽' },
      { name: 'Поросуживающая маска', desc: 'Выравнивание тона и свежесть', price: '1 500 ₽' },
      { name: 'Лифтинг-маска', desc: 'Тонус и отдохнувший вид лица', price: '1 500 ₽' },
      { name: 'Пилинг Peach Peel', desc: 'Сияние, увлажнение и мягкое обновление + УЗ-чистка', price: '4 000 ₽' },
      { name: 'Пилинг Peach Peel (расширенный)', desc: 'Интенсивный протокол + УЗ-чистка', price: '5 000 ₽' },
      { name: 'Пилинг BioRePeel', desc: 'Биоревитализация без уколов + УЗ-чистка', price: '4 500 ₽' },
      { name: 'Азелаиновый пилинг', desc: 'С миндальной и салициловой кислотой + УЗ-чистка', price: '3 000 ₽' },
      { name: 'Гликолевый антивозрастной лифтинг-пилинг', desc: 'С DMAE для упругости и ровного рельефа + УЗ-чистка', price: '3 700 ₽' },
      { name: 'Ультразвуковая чистка', desc: 'Деликатное очищение пор без травматизации', price: '2 000 ₽' },
      { name: 'Комбинированная чистка лица', desc: 'С пилингом, подобранным под твой тип кожи', price: '7 500 ₽' },
      { name: 'Фракционная мезотерапия с пилингом', desc: 'Для лица — обновление и сияние', price: 'от 6 000 ₽' },
      { name: 'Парафинотерапия для рук', desc: 'Нежная бархатная кожа рук', price: '1 500 ₽' },
    ],
  },
};

const priceListEl = document.getElementById('priceList');
const servicesCatTitle = document.getElementById('servicesCatTitle');
const servicesCatNote = document.getElementById('servicesCatNote');
const servicesCatImg = document.getElementById('servicesCatImg');
const uzBanner = document.getElementById('uzBanner');
const catTabs = document.querySelectorAll('.cat-tab');

function renderServices(catKey) {
  const data = SERVICES_DATA[catKey];
  if (!data || !priceListEl) return;

  catTabs.forEach(tab => {
    const active = tab.dataset.cat === catKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  servicesCatTitle.textContent = data.title;
  servicesCatNote.textContent = data.note;
  if (uzBanner) uzBanner.hidden = catKey !== 'cosmo';

  if (servicesCatImg && !servicesCatImg.getAttribute('src')?.endsWith(data.img)) {
    servicesCatImg.classList.add('is-swapping');
    setTimeout(() => {
      servicesCatImg.src = data.img;
      servicesCatImg.alt = data.title;
      servicesCatImg.classList.remove('is-swapping');
    }, 180);
  }

  priceListEl.innerHTML = data.items.map((item, idx) => `
    <div class="price-row" style="animation-delay: ${idx * 35}ms">
      <div class="price-row__info">
        <strong>${item.name}</strong>
        <span>${item.desc}</span>
      </div>
      <div class="price-row__right">
        <span class="price-row__val">${item.price}</span>
        <a href="${DIKIDI_URL}" target="_blank" rel="noopener noreferrer" class="price-row__go" aria-label="Записаться на ${item.name}">
          <img src="assets/figma/ic_price_arrow_2.svg" alt="" width="27" height="27" aria-hidden="true">
        </a>
      </div>
    </div>
  `).join('');

  if (typeof applyTypographicOrphans === 'function') {
    applyTypographicOrphans(priceListEl);
  }
}

catTabs.forEach(tab => {
  tab.addEventListener('click', () => renderServices(tab.dataset.cat));
});

document.querySelectorAll('.js-open-category').forEach(link => {
  link.addEventListener('click', () => {
    renderServices(link.dataset.cat);
  });
});

renderServices('lashes');

// ---------- 5. Portfolio Before & After Filmstrip Slider ----------
const WORKS_DATA = [
  {
    before: 'assets/img/before_after/work3_before.jpg',
    after: 'assets/img/before_after/work3_after.jpg',
    title: 'Ламинирование ресниц',
    desc: 'Мягкий естественный завиток и стойкое окрашивание. Подчёркивает цвет глаз и отлично переносит умывание, море и спорт',
  },
  {
    before: 'assets/img/before_after/work2_before.jpg',
    after: 'assets/img/before_after/work2_after.jpg',
    title: 'Лифтинг ресниц',
    desc: 'Поднимаем ресницы от самого корня, окрашиваем и насыщаем питательным составом. Взгляд сразу становится открытым, а тушь по утрам больше не нужна',
  },
  {
    before: 'assets/img/before_after/work1_before.jpg',
    after: 'assets/img/before_after/work1_after.jpg',
    title: 'Ламинирование ресниц и укладка бровей',
    desc: 'Комплекс за один визит: выразительный изгиб ресниц, окрашивание и послушная форма бровей, которая легко укладывается за пару секунд',
  },
  {
    before: 'assets/img/before_after/work5_before.jpg',
    after: 'assets/img/before_after/work5_after.jpg',
    title: 'Лакшери-уход для ресниц',
    desc: 'Максимальный объём и глубокое питание волосков — ресницы выглядят плотными, яркими и при этом остаются абсолютно лёгкими',
  },
  {
    before: 'assets/img/before_after/work4_before.jpg',
    after: 'assets/img/before_after/work4_after.jpg',
    title: 'Изгиб и питание ресниц',
    desc: 'Чистое разделение и ровная линия завитка от корня — взгляд выглядит свежим и отдохнувшим даже без капли косметики',
  },
  {
    before: 'assets/img/before_after/work6_before.jpg',
    after: 'assets/img/before_after/work6_after.jpg',
    title: 'Ламинирование ресниц и бровей',
    desc: 'Мягкий завиток, насыщенный оттенок ресниц и аккуратная форма бровей — выразительный взгляд без ежедневного макияжа',
  },
];

let currentWork = 0;
const workTitleEl = document.getElementById('workTitle');
const workDescEl = document.getElementById('workDesc');
const workThumbsEl = document.getElementById('workThumbs');
const baImgBefore = document.getElementById('baImgBefore');
const baImgAfter = document.getElementById('baImgAfter');

function renderThumbs() {
  if (!workThumbsEl) return;
  workThumbsEl.innerHTML = WORKS_DATA.map((w, i) => `
    <button class="film-thumb ${i === currentWork ? 'is-active' : ''}" type="button" data-idx="${i}" aria-label="Работа ${i + 1}: ${w.title}">
      <img src="${w.after}" alt="${w.title}" loading="lazy">
    </button>
  `).join('');

  workThumbsEl.querySelectorAll('.film-thumb').forEach(btn => {
    btn.addEventListener('click', () => setWork(Number(btn.dataset.idx)));
  });
}

// Preload all Before & After images so both halves swap simultaneously with zero delay
WORKS_DATA.forEach(w => {
  const preB = new Image(); preB.src = w.before;
  const preA = new Image(); preA.src = w.after;
});

function loadImgReady(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
    if (img.complete) resolve();
  });
}

let swapToken = 0;

function setWork(index) {
  currentWork = (index + WORKS_DATA.length) % WORKS_DATA.length;
  const w = WORKS_DATA[currentWork];
  const token = ++swapToken;

  baImgBefore.classList.add('is-swapping');
  baImgAfter.classList.add('is-swapping');

  workTitleEl.textContent = fixOrphansText(w.title);
  workDescEl.textContent = fixOrphansText(w.desc);

  workThumbsEl.querySelectorAll('.film-thumb').forEach((btn, i) => {
    btn.classList.toggle('is-active', i === currentWork);
  });

  Promise.all([
    loadImgReady(w.before),
    loadImgReady(w.after),
    new Promise(r => setTimeout(r, 160)),
  ]).then(() => {
    if (token !== swapToken) return;
    baImgBefore.src = w.before;
    baImgAfter.src = w.after;
    requestAnimationFrame(() => {
      baImgBefore.classList.remove('is-swapping');
      baImgAfter.classList.remove('is-swapping');
    });
  });
}

renderThumbs();
document.getElementById('baNextFloat')?.addEventListener('click', () => setWork(currentWork + 1));

// Touch swipe on Before/After stage
const baStage = document.getElementById('baStage');
let touchStartX = 0;
baStage?.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
baStage?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) setWork(dx < 0 ? currentWork + 1 : currentWork - 1);
}, { passive: true });

// ---------- 6. Freest Expanding Photo Accordion ----------
const perkSlides = document.querySelectorAll('.perk-slide');
const perkDots = document.querySelectorAll('#perksDots button');

function activatePerk(idx) {
  perkSlides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
  perkDots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
}

perkSlides.forEach((slide, idx) => {
  slide.addEventListener('mouseenter', () => {
    if (window.innerWidth > 768) activatePerk(idx);
  });
  slide.addEventListener('click', () => activatePerk(idx));
  slide.addEventListener('focus', () => activatePerk(idx));
});

perkDots.forEach((dot, idx) => {
  dot.addEventListener('click', () => activatePerk(idx));
});

// ---------- 7. Reviews: Marquee on Desktop (Pause on Hover) + Slider on Mobile ----------
const REVIEWS_COUNT = 14;
const reviewsTrack = document.getElementById('reviewsTrack');
const reviewsViewport = document.getElementById('reviewsViewport');
const revCounter = document.getElementById('revCounter');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function buildReviewCards(isClone = false) {
  return Array.from({ length: REVIEWS_COUNT }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return `
      <div class="review-card ${isClone ? 'is-clone' : ''}" data-src="assets/img/reviews/rev_${num}.jpg" role="button" tabindex="${isClone ? -1 : 0}" aria-label="Открыть отзыв ${i + 1} крупнее">
        <img src="assets/img/reviews/rev_${num}.jpg" alt="Отзыв клиента #${i + 1}" loading="lazy">
      </div>
    `;
  }).join('');
}

if (reviewsTrack) {
  // Primary set + seamless duplicate set (hidden on mobile slider via CSS .is-clone)
  reviewsTrack.innerHTML = buildReviewCards(false) + buildReviewCards(true);

  reviewsTrack.querySelectorAll('.review-card').forEach(card => {
    const open = () => {
      lightboxImg.src = card.dataset.src;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

// Mobile slider navigation & counter
function updateMobileRevCounter() {
  if (!reviewsViewport || !revCounter) return;
  const maxScroll = reviewsViewport.scrollWidth - reviewsViewport.clientWidth;
  if (maxScroll <= 0) return;
  const ratio = Math.min(1, Math.max(0, reviewsViewport.scrollLeft / maxScroll));
  const current = Math.min(REVIEWS_COUNT, Math.max(1, Math.round(ratio * (REVIEWS_COUNT - 1)) + 1));
  revCounter.textContent = `${String(current).padStart(2, '0')} / ${REVIEWS_COUNT}`;
}

function scrollMobileReviews(dir) {
  if (!reviewsViewport || !reviewsTrack) return;
  const card = reviewsTrack.querySelector('.review-card');
  const step = card ? card.offsetWidth + 14 : 320;
  reviewsViewport.scrollBy({ left: dir * step, behavior: 'smooth' });
}

document.getElementById('revPrev')?.addEventListener('click', () => scrollMobileReviews(-1));
document.getElementById('revNext')?.addEventListener('click', () => scrollMobileReviews(1));
reviewsViewport?.addEventListener('scroll', updateMobileRevCounter, { passive: true });

function closeLightbox() {
  lightbox?.classList.remove('is-open');
  lightbox?.setAttribute('aria-hidden', 'true');
}

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

// ---------- 8. FAQ Accordion ----------
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const btn = item.querySelector('.faq-item__q');
  btn?.addEventListener('click', () => {
    const wasOpen = item.classList.contains('is-open');
    faqItems.forEach(other => {
      other.classList.remove('is-open');
      other.querySelector('.faq-item__q')?.setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---------- 9. Privacy Policy Modal ----------
const policyModal = document.getElementById('policyModal');
const policyOpen = document.getElementById('policyOpen');
const policyClose = document.getElementById('policyClose');

policyOpen?.addEventListener('click', () => {
  policyModal?.classList.add('is-open');
  policyModal?.setAttribute('aria-hidden', 'false');
});

function closePolicy() {
  policyModal?.classList.remove('is-open');
  policyModal?.setAttribute('aria-hidden', 'true');
}

policyClose?.addEventListener('click', closePolicy);
policyModal?.addEventListener('click', e => { if (e.target === policyModal) closePolicy(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closePolicy();
  }
});

applyTypographicOrphans();
