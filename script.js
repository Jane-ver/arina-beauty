/* ==========================================================================
   ARINA BEAUTY — Interactive Logic & Animations
   ========================================================================== */

const DIKIDI_URL = 'https://dikidi.ru/2042573';

// ---------- 1. Header Scroll Shadow & Mobile Burger ----------
const header = document.querySelector('.header');
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}, { passive: true });

burgerBtn?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('is-open');
  burgerBtn.classList.toggle('is-open', open);
  burgerBtn.setAttribute('aria-expanded', String(open));
  burgerBtn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  mobileMenu.setAttribute('aria-hidden', String(!open));
});

mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burgerBtn.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Открыть меню');
  });
});

// ---------- 2. Scroll Reveal Animations ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- 3. Services & Pricing Interactive Split ----------
const SERVICES_DATA = {
  lashes: {
    title: 'Ресницы',
    note: 'Держится 1,5–2 месяца',
    img: 'assets/img/dir_lashes.jpg',
    items: [
      { name: 'Ламинирование ресниц', desc: 'Изгиб, окрашивание, питательный комплекс', time: '60 мин', price: '3 000 ₽' },
      { name: 'Лифтинг ресниц', desc: 'Изгиб, окрашивание, питательный комплекс и питание для добавления объёма', time: '65 мин', price: '4 000 ₽' },
      { name: 'Лакшери', desc: 'Изгиб, окрашивание, питательный комплекс и питание для максимального объёма', time: '75 мин', price: '5 000 ₽' },
      { name: 'Окрашивание ресниц', desc: 'Насыщенный стойкий оттенок без туши', time: '25 мин', price: '700 ₽' },
      { name: 'Ламинирование нижних ресниц', desc: 'Аккуратный открытый взгляд', time: '35 мин', price: '1 200 ₽' },
    ],
  },
  brows: {
    title: 'Брови',
    note: 'Естественная форма под твой цветотип',
    img: 'assets/img/dir_brows.jpg',
    items: [
      { name: 'Окрашивание бровей', desc: 'Подбор натурального оттенка под цвет волос и кожи', time: '30 мин', price: '1 200 ₽' },
      { name: 'Коррекция бровей', desc: 'Аккуратная форма без перещипа', time: '25 мин', price: '1 000 ₽' },
      { name: 'Архитектура бровей', desc: 'Построение формы, коррекция и окрашивание', time: '45 мин', price: '2 000 ₽' },
      { name: 'Долговременная укладка бровей', desc: 'Послушные, объёмные брови до 1,5 месяцев', time: '60 мин', price: '3 000 ₽' },
    ],
  },
  cosmo: {
    title: 'Эстетическая косметология',
    note: 'В каждый пилинг входит УЗ-чистка',
    img: 'assets/img/dir_cosmo.jpg',
    items: [
      { name: 'Увлажняющая маска для лица', desc: 'Глубокое увлажнение и мягкость кожи', time: '30 мин', price: '1 500 ₽' },
      { name: 'Поросуживающая маска', desc: 'Выравнивание тона и свежесть', time: '30 мин', price: '1 500 ₽' },
      { name: 'Лифтинг-маска', desc: 'Тонус и отдохнувший вид лица', time: '30 мин', price: '1 500 ₽' },
      { name: 'Пилинг Peach Peel', desc: 'Сияние, увлажнение и мягкое обновление + УЗ-чистка', time: '50 мин', price: '4 000 ₽' },
      { name: 'Пилинг Peach Peel (расширенный)', desc: 'Интенсивный протокол + УЗ-чистка', time: '60 мин', price: '5 000 ₽' },
      { name: 'Пилинг BioRePeel', desc: 'Биоревитализация без уколов + УЗ-чистка', time: '50 мин', price: '4 500 ₽' },
      { name: 'Азелаиновый пилинг', desc: 'С миндальной и салициловой кислотой + УЗ-чистка', time: '50 мин', price: '3 000 ₽' },
      { name: 'Гликолевый антивозрастной лифтинг-пилинг', desc: 'С DMAE для упругости и ровного рельефа + УЗ-чистка', time: '50 мин', price: '3 700 ₽' },
      { name: 'Ультразвуковая чистка', desc: 'Деликатное очищение пор без травматизации', time: '40 мин', price: '2 000 ₽' },
      { name: 'Комбинированная чистка лица', desc: 'С пилингом, подобранным под твой тип кожи', time: '90 мин', price: '7 500 ₽' },
      { name: 'Фракционная мезотерапия с пилингом', desc: 'Для лица — обновление и сияние', time: '60 мин', price: 'от 6 000 ₽' },
      { name: 'Парафинотерапия для рук', desc: 'Нежная бархатная кожа рук', time: '25 мин', price: '1 500 ₽' },
    ],
  },
};

const priceListEl = document.getElementById('priceList');
const servicesCatTitle = document.getElementById('servicesCatTitle');
const servicesCatNote = document.getElementById('servicesCatNote');
const servicesCatImg = document.getElementById('servicesCatImg');
const catTabs = document.querySelectorAll('.cat-tab');

function renderServices(catKey) {
  const data = SERVICES_DATA[catKey];
  if (!data) return;

  catTabs.forEach(tab => {
    const active = tab.dataset.cat === catKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  servicesCatTitle.textContent = data.title;
  servicesCatNote.textContent = data.note;

  if (servicesCatImg && !servicesCatImg.src.endsWith(data.img)) {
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
        ${item.desc ? `<span>${item.desc}</span>` : ''}
      </div>
      <div class="price-row__right">
        <span class="price-row__time">${item.time}</span>
        <span class="price-row__val">${item.price}</span>
        <a href="${DIKIDI_URL}" target="_blank" rel="noopener noreferrer" class="price-row__go" aria-label="Записаться на ${item.name}">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3.33 8h9.34M9.33 4.67L12.67 8l-3.34 3.33" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>
    </div>
  `).join('');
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

// ---------- 4. Portfolio Before & After Filmstrip Slider ----------
const WORKS_DATA = [
  {
    before: 'assets/img/before_after/work2_before.jpg',
    after: 'assets/img/before_after/work2_after.jpg',
    title: 'Лифтинг ресниц',
    desc: 'Поднимаем ресницы от самого корня, окрашиваем и насыщаем питательным составом. Взгляд сразу становится открытым, а тушь по утрам больше не нужна',
    tags: ['65 минут', 'Держится до 2 мес', '4 000 ₽'],
  },
  {
    before: 'assets/img/before_after/work1_before.jpg',
    after: 'assets/img/before_after/work1_after.jpg',
    title: 'Ламинирование ресниц и укладка бровей',
    desc: 'Комплекс за один визит: выразительный изгиб ресниц, окрашивание и послушная форма бровей, которая легко укладывается за пару секунд',
    tags: ['90 минут', 'Эффект 1,5–2 мес', 'Комбо'],
  },
  {
    before: 'assets/img/before_after/work5_before.jpg',
    after: 'assets/img/before_after/work5_after.jpg',
    title: 'Лакшери-уход для ресниц',
    desc: 'Максимальный объём и глубокое питание волосков — ресницы выглядят плотными, яркими и при этом остаются абсолютно лёгкими',
    tags: ['75 минут', 'Максимальный объём', '5 000 ₽'],
  },
  {
    before: 'assets/img/before_after/work3_before.jpg',
    after: 'assets/img/before_after/work3_after.jpg',
    title: 'Ламинирование ресниц',
    desc: 'Мягкий естественный завиток и стойкое окрашивание. Подчёркивает цвет глаз и отлично переносит умывание, море и спорт',
    tags: ['60 минут', 'Держится 1,5 мес', '3 000 ₽'],
  },
  {
    before: 'assets/img/before_after/work4_before.jpg',
    after: 'assets/img/before_after/work4_after.jpg',
    title: 'Изгиб и питание ресниц',
    desc: 'Чистое разделение и ровная линия завитка от корня — взгляд выглядит свежим и отдохнувшим даже без капли косметики',
    tags: ['60 минут', 'Без тяжести', '3 000 ₽'],
  },
];

let currentWork = 0;
const workTitleEl = document.getElementById('workTitle');
const workDescEl = document.getElementById('workDesc');
const workTagsEl = document.getElementById('workTags');
const workCounterEl = document.getElementById('workCounter');
const workThumbsEl = document.getElementById('workThumbs');
const baImgBefore = document.getElementById('baImgBefore');
const baImgAfter = document.getElementById('baImgAfter');

function renderThumbs() {
  workThumbsEl.innerHTML = WORKS_DATA.map((w, i) => `
    <button class="film-thumb ${i === currentWork ? 'is-active' : ''}" type="button" data-idx="${i}" aria-label="Работа ${i + 1}: ${w.title}">
      <img src="${w.after}" alt="${w.title}" loading="lazy">
    </button>
  `).join('');

  workThumbsEl.querySelectorAll('.film-thumb').forEach(btn => {
    btn.addEventListener('click', () => setWork(Number(btn.dataset.idx)));
  });
}

function setWork(index) {
  currentWork = (index + WORKS_DATA.length) % WORKS_DATA.length;
  const w = WORKS_DATA[currentWork];

  baImgBefore.classList.add('is-swapping');
  baImgAfter.classList.add('is-swapping');

  setTimeout(() => {
    baImgBefore.src = w.before;
    baImgAfter.src = w.after;
    baImgBefore.classList.remove('is-swapping');
    baImgAfter.classList.remove('is-swapping');
  }, 160);

  workTitleEl.textContent = w.title;
  workDescEl.textContent = w.desc;
  workTagsEl.innerHTML = w.tags.map(t => `<span>${t}</span>`).join('');
  workCounterEl.textContent = `Выбери работу (0${currentWork + 1} / 0${WORKS_DATA.length})`;

  workThumbsEl.querySelectorAll('.film-thumb').forEach((btn, i) => {
    btn.classList.toggle('is-active', i === currentWork);
  });
}

renderThumbs();
document.getElementById('baPrev')?.addEventListener('click', () => setWork(currentWork - 1));
document.getElementById('baNextTop')?.addEventListener('click', () => setWork(currentWork + 1));
document.getElementById('baNextFloat')?.addEventListener('click', () => setWork(currentWork + 1));

// Touch swipe on Before/After stage
const baStage = document.getElementById('baStage');
let touchStartX = 0;
baStage?.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
baStage?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) setWork(dx < 0 ? currentWork + 1 : currentWork - 1);
}, { passive: true });

// ---------- 5. Freest Expanding Photo Accordion ----------
const perkSlides = document.querySelectorAll('.perk-slide');
const perkDots = document.querySelectorAll('#perksDots span');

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

// ---------- 6. Reviews Slider (14 Real Screenshots + Lightbox) ----------
const REVIEWS_COUNT = 14;
const reviewsTrack = document.getElementById('reviewsTrack');
const reviewsViewport = document.querySelector('.reviews-viewport');
const revCounter = document.getElementById('revCounter');
const revProgFill = document.getElementById('revProgFill');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

reviewsTrack.innerHTML = Array.from({ length: REVIEWS_COUNT }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `
    <div class="review-card" data-src="assets/img/reviews/rev_${num}.jpg" role="button" tabindex="0" aria-label="Открыть отзыв ${i + 1} крупнее">
      <img src="assets/img/reviews/rev_${num}.jpg" alt="Отзыв клиента #${i + 1}" loading="lazy">
    </div>
  `;
}).join('');

function updateRevProgress() {
  const maxScroll = reviewsViewport.scrollWidth - reviewsViewport.clientWidth;
  if (maxScroll <= 0) return;
  const ratio = Math.min(1, Math.max(0, reviewsViewport.scrollLeft / maxScroll));
  const current = Math.min(REVIEWS_COUNT, Math.max(1, Math.round(ratio * (REVIEWS_COUNT - 1)) + 1));
  revCounter.textContent = `${String(current).padStart(2, '0')} / ${REVIEWS_COUNT}`;
  revProgFill.style.width = `${Math.max(12, ratio * 100)}%`;
}

function scrollReviews(dir) {
  const card = reviewsTrack.querySelector('.review-card');
  const step = card ? card.offsetWidth + 20 : 380;
  reviewsViewport.scrollBy({ left: dir * step, behavior: 'smooth' });
}

document.getElementById('revPrev')?.addEventListener('click', () => scrollReviews(-1));
document.getElementById('revNext')?.addEventListener('click', () => scrollReviews(1));
reviewsViewport?.addEventListener('scroll', updateRevProgress, { passive: true });
updateRevProgress();

// Lightbox open/close
reviewsTrack.querySelectorAll('.review-card').forEach(card => {
  const open = () => {
    lightboxImg.src = card.dataset.src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  };
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
});

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ---------- 7. FAQ Accordion ----------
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
