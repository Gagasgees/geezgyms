/* ============================================================
   SHOP PAGE — shop.js
   Product selection, qty stepper, order summary, WA confirm
   ============================================================ */

'use strict';

const WA_NUMBER = '62895424688302'; // ← ganti dengan nomor WA aktif

const PRODUCTS = {
  'training-tee': {
    name: 'Training Tee',
    price: 34.99,
    img: 'assets/img/marchin1.png',
    desc: 'Premium moisture-wicking training tee designed for peak performance during intense workouts.',
    hasSizes: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'performance-shorts': {
    name: 'Performance Shorts',
    price: 29.99,
    img: 'assets/img/marchin2.png',
    desc: 'Lightweight, breathable shorts built for freedom of movement in every rep.',
    hasSizes: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'gym-hoodie': {
    name: 'Gym Hoodie',
    price: 54.99,
    img: 'assets/img/marchin3.png',
    desc: 'Cozy heavyweight hoodie — perfect for warming up, cooling down, or casual wear.',
    hasSizes: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'water-bottle': {
    name: 'Water Bottle',
    price: 19.99,
    img: 'assets/img/marchin4.png',
    desc: 'Double-walled insulated stainless steel bottle. Keeps drinks cold for 24h, hot for 12h.',
    hasSizes: false,
    sizes: [],
  },
  'resistance-bands': {
    name: 'Resistance Bands',
    price: 14.99,
    img: 'assets/img/marchin5.png',
    desc: 'Set of 3 latex resistance bands for strength training, rehab, and mobility work.',
    hasSizes: true,
    sizes: ['Light', 'Medium', 'Heavy'],
  },
  'gym-bag': {
    name: 'Gym Bag',
    price: 44.99,
    img: 'assets/img/marchin6.png',
    desc: 'Spacious, durable gym bag with dedicated compartments for shoes, bottle, and gear.',
    hasSizes: false,
    sizes: [],
  },
};

// ─── DOM refs ────────────────────────────────────────────────
const panelImg   = document.getElementById('panel-img');
const panelName  = document.getElementById('panel-name');
const panelPrice = document.getElementById('panel-price');
const panelDesc  = document.getElementById('panel-desc');
const panelThumbs = document.getElementById('panel-thumbs');

const selectedProductInput = document.getElementById('selectedProduct');
const sizeGroup  = document.getElementById('size-group');
const sizePicker = document.getElementById('size-picker');
const productSizeInput = document.getElementById('productSize');

const qtyInput  = document.getElementById('qty');
const qtyMinus  = document.getElementById('qty-minus');
const qtyPlus   = document.getElementById('qty-plus');

const summaryProductName  = document.getElementById('summary-product-name');
const summaryProductPrice = document.getElementById('summary-product-price');
const summarySizeRow = document.getElementById('summary-size-row');
const summarySize    = document.getElementById('summary-size');
const summaryQty     = document.getElementById('summary-qty');
const summaryTotal   = document.getElementById('summary-total');

let currentProductKey = null;

// ─── Build thumbnails ────────────────────────────────────────
function buildThumbs() {
  panelThumbs.innerHTML = '';
  Object.keys(PRODUCTS).forEach((key) => {
    const p   = PRODUCTS[key];
    const btn = document.createElement('button');
    btn.type      = 'button';
    btn.className = 'shop-thumb';
    btn.dataset.key = key;
    btn.title     = p.name;
    btn.innerHTML = `<img src="${p.img}" alt="${p.name}" class="shop-thumb__img" loading="lazy">`;
    btn.addEventListener('click', () => selectProduct(key));
    panelThumbs.appendChild(btn);
  });
}

// ─── Select product ──────────────────────────────────────────
function selectProduct(key) {
  const prod = PRODUCTS[key];
  if (!prod) return;

  currentProductKey = key;
  selectedProductInput.value = key;

  // Update panel
  panelImg.src = prod.img;
  panelImg.alt = prod.name;
  panelName.textContent  = prod.name;
  panelPrice.textContent = `$${prod.price.toFixed(2)}`;
  panelDesc.textContent  = prod.desc;

  // Highlight active thumb
  document.querySelectorAll('.shop-thumb').forEach((b) => {
    b.classList.toggle('shop-thumb--active', b.dataset.key === key);
  });

  // Size picker
  if (prod.hasSizes) {
    sizeGroup.style.display = '';
    sizePicker.innerHTML    = '';
    productSizeInput.value  = '';

    prod.sizes.forEach((size) => {
      const btn = document.createElement('button');
      btn.type      = 'button';
      btn.className = 'shop-size-btn';
      btn.textContent = size;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.shop-size-btn').forEach((b) => b.classList.remove('shop-size-btn--active'));
        btn.classList.add('shop-size-btn--active');
        productSizeInput.value = size;
        document.getElementById('error-size').textContent = '';
        updateSummary();
      });
      sizePicker.appendChild(btn);
    });
  } else {
    sizeGroup.style.display = 'none';
    productSizeInput.value  = 'N/A';
  }

  // Reset qty
  qtyInput.value = 1;

  // Update summary
  updateSummary();

  // Scroll to form on mobile
  if (window.innerWidth < 1024) {
    document.getElementById('shop-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ─── Update order summary ─────────────────────────────────────
function updateSummary() {
  if (!currentProductKey) return;

  const prod  = PRODUCTS[currentProductKey];
  const qty   = parseInt(qtyInput.value) || 1;
  const total = (prod.price * qty).toFixed(2);
  const size  = productSizeInput.value;

  summaryProductName.textContent  = prod.name;
  summaryProductPrice.textContent = `$${prod.price.toFixed(2)} each`;
  summaryQty.textContent          = `× ${qty}`;
  summaryTotal.textContent        = `$${total}`;

  if (prod.hasSizes && size && size !== 'N/A') {
    summarySizeRow.style.display = '';
    summarySize.textContent      = size;
  } else {
    summarySizeRow.style.display = 'none';
  }
}

// ─── Qty stepper ──────────────────────────────────────────────
qtyMinus.addEventListener('click', () => {
  const v = parseInt(qtyInput.value) || 1;
  if (v > 1) { qtyInput.value = v - 1; updateSummary(); }
});

qtyPlus.addEventListener('click', () => {
  const v = parseInt(qtyInput.value) || 1;
  if (v < 10) { qtyInput.value = v + 1; updateSummary(); }
});

// ─── Validation ───────────────────────────────────────────────
function setError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErrors() {
  ['error-size', 'error-shopFirstName', 'error-shopLastName',
   'error-shopEmail', 'error-shopPhone', 'error-shopAddress',
   'error-shopCity', 'error-shopPostal', 'error-shopTerms'].forEach((id) => setError(id, ''));
}

function validateForm() {
  clearErrors();
  let ok = true;

  const fail = (id, msg) => { setError(id, msg); ok = false; };

  // Size required for sized products
  const prod = currentProductKey ? PRODUCTS[currentProductKey] : null;
  if (prod && prod.hasSizes && !productSizeInput.value) {
    fail('error-size', 'Please select a size.');
  }

  // Customer fields
  const fn = document.getElementById('shopFirstName').value.trim();
  const ln = document.getElementById('shopLastName').value.trim();
  const em = document.getElementById('shopEmail').value.trim();
  const ph = document.getElementById('shopPhone').value.trim();
  const ad = document.getElementById('shopAddress').value.trim();
  const ci = document.getElementById('shopCity').value.trim();
  const po = document.getElementById('shopPostal').value.trim();

  if (!fn) fail('error-shopFirstName', 'First name is required.');
  if (!ln) fail('error-shopLastName',  'Last name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) fail('error-shopEmail', 'Valid email required.');
  if (!ph) fail('error-shopPhone',     'Phone number is required.');
  if (!ad) fail('error-shopAddress',   'Delivery address is required.');
  if (!ci) fail('error-shopCity',      'City is required.');
  if (!po) fail('error-shopPostal',    'Postal code is required.');

  // Terms
  if (!document.getElementById('shopTerms').checked) {
    fail('error-shopTerms', 'You must agree to the terms.');
  }

  return ok;
}

// ─── Open WhatsApp ────────────────────────────────────────────
function openWhatsApp() {
  const prod  = PRODUCTS[currentProductKey];
  const qty   = parseInt(qtyInput.value) || 1;
  const size  = productSizeInput.value;
  const total = (prod.price * qty).toFixed(2);

  const fn = document.getElementById('shopFirstName').value.trim();
  const ln = document.getElementById('shopLastName').value.trim();
  const em = document.getElementById('shopEmail').value.trim();
  const ph = document.getElementById('shopPhone').value.trim();
  const ad = document.getElementById('shopAddress').value.trim();
  const ci = document.getElementById('shopCity').value.trim();
  const po = document.getElementById('shopPostal').value.trim();
  const no = document.getElementById('shopNotes').value.trim();

  const msg = [
    `Halo GeezGym's Center! 👋`,
    `Saya ingin memesan merchandise:`,
    ``,
    `*🛍️ Detail Pesanan*`,
    `• Produk: ${prod.name}`,
    size && size !== 'N/A' ? `• Ukuran: ${size}` : '',
    `• Qty: ${qty}`,
    `• Harga: $${prod.price.toFixed(2)} × ${qty} = *$${total}*`,
    ``,
    `*📋 Data Pengiriman*`,
    `• Nama: ${fn} ${ln}`,
    `• Email: ${em}`,
    `• No. HP: ${ph}`,
    `• Alamat: ${ad}`,
    `• Kota: ${ci}, ${po}`,
    no ? `\n*📝 Catatan*\n• ${no}` : '',
    ``,
    `Mohon konfirmasi ketersediaan & ongkir. Terima kasih! 🙏`,
  ].filter(Boolean).join('\n');

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// ─── Form submit ──────────────────────────────────────────────
document.getElementById('shop-form').addEventListener('submit', (e) => {
  e.preventDefault();

  if (!currentProductKey) {
    alert('Please select a product first by clicking a thumbnail on the left.');
    return;
  }

  if (validateForm()) {
    openWhatsApp();
  }
});

// ─── Init ─────────────────────────────────────────────────────
buildThumbs();

// Pre-select product from URL ?item= param
const params    = new URLSearchParams(window.location.search);
const itemParam = params.get('item');

if (itemParam && PRODUCTS[itemParam]) {
  selectProduct(itemParam);
} else {
  selectProduct(Object.keys(PRODUCTS)[0]); // default: Training Tee
}
