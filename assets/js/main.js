// @ts-nocheck
/* ===========================
   MOBILE MENU TOGGLE
=========================== */
const navMenu   = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose  = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Close menu when a nav link is clicked
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

/* ===========================
   HEADER SCROLL EFFECT
=========================== */
const header = document.getElementById('header');

function onScroll() {
  if (window.scrollY >= 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', onScroll);

/* ===========================
   ACTIVE LINK ON SCROLL
=========================== */
const sections = document.querySelectorAll('section[id]');

function activeLink() {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop    = section.offsetTop - 100;
    const sectionId     = section.getAttribute('id');
    const link          = document.querySelector(`.nav__link[href="#${sectionId}"]`);

    if (link) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        link.classList.add('active-link');
      } else {
        link.classList.remove('active-link');
      }
    }
  });
}

window.addEventListener('scroll', activeLink);

/* ===========================
   SERVICES SLIDER
=========================== */
(function () {
  const slider     = document.getElementById('services-slider');
  const wrap       = slider && slider.parentElement;
  const btnPrev    = document.getElementById('services-prev');
  const btnNext    = document.getElementById('services-next');

  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const card = slider.querySelector('.services__card');
    if (!card) return 0;
    const style = getComputedStyle(slider);
    const gap   = parseFloat(style.gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxIndex() {
    const card      = slider.querySelector('.services__card');
    const cards     = slider.querySelectorAll('.services__card');
    if (!card) return 0;
    const style     = getComputedStyle(slider);
    const gap       = parseFloat(style.gap) || 20;
    const visible   = Math.floor((wrap.offsetWidth + gap) / (card.offsetWidth + gap));
    return Math.max(0, cards.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;

    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));

  // Initial state
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* --- Drag / Touch scroll --- */
  let isDragging = false;
  let startX     = 0;
  let startScroll = 0;

  function dragStart(e) {
    isDragging  = true;
    startX      = (e.touches ? e.touches[0].pageX : e.pageX);
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x     = (e.touches ? e.touches[0].pageX : e.pageX);
    const delta = startX - x;
    slider.style.transition = 'none';
    slider.style.transform  = `translateX(-${startScroll + delta}px)`;
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    const x     = (e.changedTouches ? e.changedTouches[0].pageX : e.pageX);
    const delta = startX - x;
    const w     = getCardWidth();
    slider.style.transition = '';

    if (Math.abs(delta) > w * 0.2) {
      slideTo(delta > 0 ? currentIndex + 1 : currentIndex - 1);
    } else {
      slideTo(currentIndex);
    }
  }

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);

  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();

/* ===========================
   TRAINERS SLIDER
=========================== */
(function () {
  const slider  = document.getElementById('trainers-slider');
  const wrap    = document.getElementById('trainers-wrap');
  const btnPrev = document.getElementById('trainers-prev');
  const btnNext = document.getElementById('trainers-next');

  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const card = slider.querySelector('.trainers__card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(slider).gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxIndex() {
    const card    = slider.querySelector('.trainers__card');
    const cards   = slider.querySelectorAll('.trainers__card');
    if (!card) return 0;
    const gap     = parseFloat(getComputedStyle(slider).gap) || 20;
    const visible = Math.floor((wrap.offsetWidth + gap) / (card.offsetWidth + gap));
    return Math.max(0, cards.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* Drag / Touch */
  let isDragging = false, startX = 0, startScroll = 0;

  function dragStart(e) {
    isDragging  = true;
    startX      = e.touches ? e.touches[0].pageX : e.pageX;
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x     = e.touches ? e.touches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = 'none';
    slider.style.transform  = `translateX(-${startScroll + delta}px)`;
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    const x     = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = '';
    slideTo(Math.abs(delta) > getCardWidth() * 0.2
      ? (delta > 0 ? currentIndex + 1 : currentIndex - 1)
      : currentIndex);
  }

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);
  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();

/* ===========================
   GALLERY SLIDER
=========================== */
(function () {
  const slider  = document.getElementById('gallery-slider');
  const wrap    = document.getElementById('gallery-wrap');
  const btnPrev = document.getElementById('gallery-prev');
  const btnNext = document.getElementById('gallery-next');

  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const item = slider.querySelector('.gallery__item');
    if (!item) return 0;
    const gap = parseFloat(getComputedStyle(slider).gap) || 16;
    return item.offsetWidth + gap;
  }

  function getMaxIndex() {
    const item    = slider.querySelector('.gallery__item');
    const items   = slider.querySelectorAll('.gallery__item');
    if (!item) return 0;
    const gap     = parseFloat(getComputedStyle(slider).gap) || 16;
    const visible = Math.floor((wrap.offsetWidth + gap) / (item.offsetWidth + gap));
    return Math.max(0, items.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* Drag / Touch */
  let isDragging = false, startX = 0, startScroll = 0;

  function dragStart(e) {
    isDragging  = true;
    startX      = e.touches ? e.touches[0].pageX : e.pageX;
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x     = e.touches ? e.touches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = 'none';
    slider.style.transform  = `translateX(-${startScroll + delta}px)`;
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    const x     = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = '';
    slideTo(Math.abs(delta) > getCardWidth() * 0.2
      ? (delta > 0 ? currentIndex + 1 : currentIndex - 1)
      : currentIndex);
  }

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);
  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();
/* ===========================
   TESTIMONIALS SLIDER
=========================== */
(function () {
  const slider  = document.getElementById('testimonials-slider');
  const wrap    = document.getElementById('testimonials-wrap');
  const btnPrev = document.getElementById('testimonials-prev');
  const btnNext = document.getElementById('testimonials-next');

  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const card = slider.querySelector('.testimonials__card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(slider).gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxIndex() {
    const card    = slider.querySelector('.testimonials__card');
    const cards   = slider.querySelectorAll('.testimonials__card');
    if (!card) return 0;
    const gap     = parseFloat(getComputedStyle(slider).gap) || 20;
    const visible = Math.floor((wrap.offsetWidth + gap) / (card.offsetWidth + gap));
    return Math.max(0, cards.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* Drag / Touch */
  let isDragging = false, startX = 0, startScroll = 0;

  function dragStart(e) {
    isDragging  = true;
    startX      = e.touches ? e.touches[0].pageX : e.pageX;
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x     = e.touches ? e.touches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = 'none';
    slider.style.transform  = `translateX(-${startScroll + delta}px)`;
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    const x     = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = '';
    slideTo(Math.abs(delta) > getCardWidth() * 0.2
      ? (delta > 0 ? currentIndex + 1 : currentIndex - 1)
      : currentIndex);
  }

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);
  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();
/* ===========================
   MERCHANDISE SLIDER
=========================== */
(function () {
  const slider  = document.getElementById('merch-slider');
  const wrap    = document.getElementById('merch-wrap');
  const btnPrev = document.getElementById('merch-prev');
  const btnNext = document.getElementById('merch-next');

  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const card = slider.querySelector('.merch__card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(slider).gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxIndex() {
    const card    = slider.querySelector('.merch__card');
    const cards   = slider.querySelectorAll('.merch__card');
    if (!card) return 0;
    const gap     = parseFloat(getComputedStyle(slider).gap) || 20;
    const visible = Math.floor((wrap.offsetWidth + gap) / (card.offsetWidth + gap));
    return Math.max(0, cards.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* Drag / Touch */
  let isDragging = false, startX = 0, startScroll = 0, hasMoved = false;

  function dragStart(e) {
    isDragging  = true;
    hasMoved    = false;
    startX      = e.touches ? e.touches[0].pageX : e.pageX;
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    const x     = e.touches ? e.touches[0].pageX : e.pageX;
    const delta = startX - x;
    if (Math.abs(delta) > 6) {
      hasMoved = true;
      e.preventDefault();
      slider.style.transition = 'none';
      slider.style.transform  = `translateX(-${startScroll + delta}px)`;
    }
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    if (!hasMoved) return; // pure click — don't interfere with links
    const x     = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = '';
    slideTo(Math.abs(delta) > getCardWidth() * 0.2
      ? (delta > 0 ? currentIndex + 1 : currentIndex - 1)
      : currentIndex);
  }

  // Block link navigation only when user actually dragged
  wrap.addEventListener('click', (e) => { if (hasMoved) e.preventDefault(); }, true);

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);
  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();
/* ===========================
   PRICING SLIDER
=========================== */
(function () {
  const slider  = document.getElementById('pricing-slider');
  const wrap    = document.getElementById('pricing-wrap');
  const btnPrev = document.getElementById('pricing-prev');
  const btnNext = document.getElementById('pricing-next');


  if (!slider) return;

  let currentIndex = 0;

  function getCardWidth() {
    const card = slider.querySelector('.pricing__card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(slider).gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxIndex() {
    const card    = slider.querySelector('.pricing__card');
    const cards   = slider.querySelectorAll('.pricing__card');
    if (!card) return 0;
    const gap     = parseFloat(getComputedStyle(slider).gap) || 20;
    const visible = Math.floor((wrap.offsetWidth + gap) / (card.offsetWidth + gap));
    return Math.max(0, cards.length - visible);
  }

  function slideTo(index) {
    const max = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, max));
    slider.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    btnPrev.style.opacity = currentIndex === 0   ? '0.35' : '1';
    btnNext.style.opacity = currentIndex === max  ? '0.35' : '1';
  }

  btnNext.addEventListener('click', () => slideTo(currentIndex + 1));
  btnPrev.addEventListener('click', () => slideTo(currentIndex - 1));
  slideTo(0);
  window.addEventListener('resize', () => slideTo(currentIndex));

  /* Drag / Touch */
  let isDragging = false, startX = 0, startScroll = 0;

  function dragStart(e) {
    isDragging  = true;
    startX      = e.touches ? e.touches[0].pageX : e.pageX;
    startScroll = currentIndex * getCardWidth();
    wrap.classList.add('dragging');
  }

  function dragMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x     = e.touches ? e.touches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = 'none';
    slider.style.transform  = `translateX(-${startScroll + delta}px)`;
  }

  function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    wrap.classList.remove('dragging');
    const x     = e.changedTouches ? e.changedTouches[0].pageX : e.pageX;
    const delta = startX - x;
    slider.style.transition = '';
    slideTo(Math.abs(delta) > getCardWidth() * 0.2
      ? (delta > 0 ? currentIndex + 1 : currentIndex - 1)
      : currentIndex);
  }

  wrap.addEventListener('mousedown',  dragStart);
  wrap.addEventListener('mousemove',  dragMove);
  wrap.addEventListener('mouseup',    dragEnd);
  wrap.addEventListener('mouseleave', dragEnd);
  wrap.addEventListener('touchstart', dragStart, { passive: true });
  wrap.addEventListener('touchmove',  dragMove,  { passive: false });
  wrap.addEventListener('touchend',   dragEnd);
})();
