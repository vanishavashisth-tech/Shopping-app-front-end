'use strict';

const PAGE_SIZE = 8;

// hardcoded products — prices in INR, images from picsum.photos (always works, no API needed)
const FAKE_PRODUCTS = [
  {
    id: 1,
    title: "Men's Slim Fit Cotton Shirt",
    category: "men's clothing",
    price: 899,
    rating: { rate: 4.2, count: 120 },
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop",
    description: "Premium slim fit cotton shirt for everyday wear. Breathable fabric, available in multiple colours."
  },
  {
    id: 2,
    title: "Men's Casual Denim Jacket",
    category: "men's clothing",
    price: 1799,
    rating: { rate: 4.5, count: 89 },
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&h=400&fit=crop",
    description: "Classic denim jacket with a relaxed fit. Perfect for casual outings and everyday style."
  },
  {
    id: 3,
    title: "Nike Sports Shoes for Men's",
    category: "men's clothing",
    price: 2499,
    rating: { rate: 4.3, count: 210 },
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Lightweight and breathable running shoes with cushioned sole for maximum comfort."
  },
  {
    id: 4,
    title: "Saree for Women's",
    category: "women's clothing",
    price: 1199,
    rating: { rate: 4.6, count: 340 },
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop",
    description: "Beautiful floral printed kurta set with matching dupatta. Perfect for festivals and gatherings."
  },
  {
    id: 5,
    title: "Women's Summer One piece Dress",
    category: "women's clothing",
    price: 1599,
    rating: { rate: 4.4, count: 178 },
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop",
    description: "Light and flowy summer dress in vibrant colours. Comfortable for all-day wear."
  },
  {
    id: 6,
    title: "Women's Embroidered Sharara Set",
    category: "women's clothing",
    price: 2299,
    rating: { rate: 4.7, count: 95 },
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=400&fit=crop",
    description: "Elegant embroidered anarkali dress, perfect for weddings and celebrations."
  },
  {
    id: 7,
    title: "Gold Plated Pendent",
    category: "jewelery",
    price: 3499,
    rating: { rate: 4.8, count: 64 },
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
    description: "Traditional gold plated mangalsutra with black beads. Nickel-free and hypoallergenic."
  },
  {
    id: 8,
    title: "Diamond 18 Carat Bangle",
    category: "jewelery",
    price: 5000,
    rating: { rate: 4.1, count: 220 },
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
    description: "Set of 4 pure silver toe rings. Adjustable size and comfortable fit for all-day wear."
  },
  {
    id: 9,
    title: "Earring Set",
    category: "jewelery",
    price: 1899,
    rating: { rate: 4.5, count: 112 },
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
    description: "Stunning kundan necklace set with matching earrings. Perfect for bridal wear."
  },
  {
    id: 10,
    title: "Diamond Look Bangles (Set of 6)",
    category: "jewelery",
    price: 799,
    rating: { rate: 4.3, count: 189 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN1xU-Ox0aLDy7M1LIYzTy3nSZLbi2PYOKX9_E6Mu5Fw&s",
    description: "Beautiful diamond-look bangles set. Lightweight, durable and scratch resistant."
  },
  {
    id: 11,
    title: "Bluetooth Earbuds — 42H Battery",
    category: "electronics",
    price: 1299,
    rating: { rate: 4.4, count: 5600 },
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
    description: "True wireless earbuds with 42H total playback, IPX4 water resistance and low-latency gaming mode."
  },
  {
    id: 12,
    title: "Mi Boost Pro Power Bank",
    category: "electronics",
    price: 3299,
    rating: { rate: 4.2, count: 3200 },
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
    description: "65W turbo charging adapter compatible with all USB-C phones, tablets and laptops."
  },
  {
    id: 13,
    title: "32\" Full HD Smart LED TV",
    category: "electronics",
    price: 15999,
    rating: { rate: 4.3, count: 1800 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk2VOPi8lXOWAUI9aX8nZD9tlkgueLE20R3g0vT3rbTQ&s=10",
    description: "Full HD 1080p smart LED TV with built-in Wi-Fi, Netflix, YouTube and slim bezel design."
  },
  {
    id: 14,
    title: "Pro Smartwatch with Calling",
    category: "electronics",
    price: 2499,
    rating: { rate: 4.1, count: 4200 },
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
    description: "1.72\" HD display smartwatch with Bluetooth calling, SpO2, heart rate and 7-day battery life."
  },
  {
    id: 15,
    title: "Portable Bluetooth Speaker 10W",
    category: "electronics",
    price: 1499,
    rating: { rate: 4.0, count: 870 },
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description: "Portable wireless speaker with 10W output, 8 hours playtime, IPX5 waterproof and built-in mic."
  },
  {
    id: 16,
    title: "Men's Formal Slim Trousers",
    category: "men's clothing",
    price: 1099,
    rating: { rate: 4.0, count: 145 },
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop",
    description: "Slim fit formal trousers made from premium poly-viscose fabric. Wrinkle and stain resistant."
  },
  {
    id: 17,
    title: "Women's Printed Bra",
    category: "women's clothing",
    price: 899,
    rating: { rate: 4.5, count: 267 },
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop",
    description: "Comfortable and trendy palazzo set with vibrant print. Perfect for casual and semi-formal occasions."
  },
  {
    id: 18,
    title: "Pearl Drop Earrings",
    category: "jewelery",
    price: 599,
    rating: { rate: 4.6, count: 430 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5jEbNKvXUHHp_3jdA4S1dZZc9NoZYcjmomaMBY46JMg&s=10",
    description: "Classic pearl drop earrings with gold-plated base. Elegant and suitable for all occasions."
  },
  {
    id: 19,
    title: "Hair Dryer 1200W with Cool Shot",
    category: "electronics",
    price: 1799,
    rating: { rate: 4.2, count: 920 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8CrLh3HLAZff-QVOAw1BRnlsPX9ZA-Y8XXqhnFye6JA&s=10",
    description: "1200W professional hair dryer with 2 speed settings, cool shot button and concentrator nozzle."
  },
  {
    id: 20,
    title: "Men's Ethnic Kurta Pyjama Set",
    category: "men's clothing",
    price: 1399,
    rating: { rate: 4.4, count: 312 },
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZsaGr8pq_-E8T9vTIkUskWlN1L0VYupPtOYFpRKWyjA&s",
    description: "Premium cotton kurta pyjama set for festivals and celebrations. Easy machine wash care."
  },
];

const state = {
  products:  [],
  filtered:  [],
  cart:      {},
  saved:     new Set(),
  page:      1,
  query:     '',
  category:  'all',
  sort:      'default',
  maxPrice:  0,
  savedOnly: false,
};

const g = id => document.getElementById(id);

const el = {
  navbar:      g('navbar'),
  loader:      g('loader'),
  error:       g('errorState'),
  empty:       g('emptyState'),
  grid:        g('productGrid'),
  count:       g('productCount'),
  pages:       g('pagination'),
  search:      g('searchInput'),
  clear:       g('searchClear'),
  chips:       g('chipRow'),
  sort:        g('sortSelect'),
  slider:      g('maxPrice'),
  sliderVal:   g('priceDisplay'),
  favCheck:    g('showFavOnly'),
  favBtn:      g('favBtn'),
  favBadge:    g('favCount'),
  cartBtn:     g('cartBtn'),
  cartBadge:   g('cartCount'),
  darkBtn:     g('themeToggle'),
  catIcons:    g('catIconsRow'),
  modalWrap:   g('modalBackdrop'),
  modalBody:   g('modalBody'),
  modalClose:  g('modalClose'),
  cartWrap:    g('cartBackdrop'),
  cartDrawer:  g('cartDrawer'),
  cartClose:   g('cartClose'),
  cartList:    g('cartItems'),
  cartEmpty:   g('cartEmpty'),
  cartFoot:    g('cartFooter'),
  cartTotal:   g('cartTotal'),
  cartQty:     g('cartItemCount'),
  retryBtn:    g('retryBtn'),
  toasts:      g('toastWrap'),
  heroStat:    g('totalProductsStat'),
};


document.addEventListener('DOMContentLoaded', () => {
  restoreTheme();
  loadStorage();
  bindEvents();
  fetchProducts();
});


// fetch ---

async function fetchProducts() {
  toggleLoader(true);
  hideError();

  // small delay so the loader animation is visible
  await new Promise(r => setTimeout(r, 500));

  try {
    state.products = FAKE_PRODUCTS;
    if (el.heroStat) el.heroStat.textContent = FAKE_PRODUCTS.length;

    const top = Math.max(...FAKE_PRODUCTS.map(p => p.price));
    state.maxPrice = top;
    el.slider.max   = top;
    el.slider.value = top;
    el.sliderVal.textContent = top;

    buildChips(FAKE_PRODUCTS);
    applyFilters();

  } catch (err) {
    showError();
    console.error('load failed:', err);
  } finally {
    toggleLoader(false);
  }
}


// category chips ---

function buildChips(products) {
  const cats = [...new Set(products.map(p => p.category))];
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'chip';
    btn.dataset.cat = cat;
    btn.textContent = cat;
    btn.addEventListener('click', () => pickCategory(cat));
    el.chips.appendChild(btn);
  });
}

function pickCategory(cat) {
  state.category = cat;
  el.chips.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('chip--active', c.dataset.cat === cat);
  });
  // sync category icon row highlight
  if (el.catIcons) {
    el.catIcons.querySelectorAll('.cat-icon-item').forEach(item => {
      item.classList.toggle('active', item.dataset.cat === cat);
    });
  }
  applyFilters();
}


// filters + sort ---

function applyFilters() {
  let list = state.products;

  if (state.category !== 'all') {
    list = list.filter(p => p.category === state.category);
  }

  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  list = list.filter(p => p.price <= state.maxPrice);

  if (state.savedOnly) {
    list = list.filter(p => state.saved.has(p.id));
  }

  list = list.slice().sort((a, b) => {
    switch (state.sort) {
      case 'price-asc':   return a.price - b.price;
      case 'price-desc':  return b.price - a.price;
      case 'rating-desc': return (b.rating?.rate || 0) - (a.rating?.rate || 0);
      case 'title-asc':   return a.title.localeCompare(b.title);
      default:            return 0;
    }
  });

  state.filtered = list;
  state.page = 1;
  drawGrid();
}


// render ---

function drawGrid() {
  const total = state.filtered.length;
  const pages = Math.ceil(total / PAGE_SIZE);

  el.count.textContent = total === 0
    ? ''
    : `${total} product${total !== 1 ? 's' : ''}${state.query ? ` matching "${state.query}"` : ''}`;

  if (total === 0) {
    el.empty.style.display = 'flex';
    el.grid.style.display  = 'none';
    el.pages.innerHTML     = '';
    return;
  }

  el.empty.style.display = 'none';
  el.grid.style.display  = 'grid';

  const start = (state.page - 1) * PAGE_SIZE;
  const items = state.filtered.slice(start, start + PAGE_SIZE);

  el.grid.innerHTML = items.map(buildCard).join('');
  wireCards();
  buildPager(pages);
}


// card template ---

function buildCard(p) {
  const liked   = state.saved.has(p.id);
  const rate    = p.rating?.rate  ?? 0;
  const reviews = p.rating?.count ?? 0;
  const pct     = (rate / 5 * 100).toFixed(1);

  let badge = '';
  if (p.id <= 3)       badge = '<span class="card-badge card-badge--feat">FEATURED</span>';
  else if (p.price > 500) badge = '<span class="card-badge card-badge--sale">SALE</span>';
  else if (p.id <= 8)  badge = '<span class="card-badge card-badge--new">NEW</span>';

  return `
    <article class="card" data-id="${p.id}">
      ${badge}

      <button class="card-save fav-btn ${liked ? 'saved' : ''}"
              data-id="${p.id}"
              aria-label="${liked ? 'Remove from saved' : 'Save'}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      <div class="card-img-wrap">
        <img class="card-img"
             src="${p.image}"
             alt="${safe(p.title)}"
             loading="lazy"
             onerror="this.src='https://picsum.photos/seed/noimgcard/300/300'" />
        <div class="card-quick-view view-btn" data-id="${p.id}">Quick View</div>
      </div>

      <div class="card-body">
        <p class="card-category">${p.category}</p>
        <h2 class="card-title">${safe(p.title)}</h2>
        <div class="card-rating">
          <div class="stars-track" aria-label="${rate} out of 5">
            <span class="stars-empty">★★★★★</span>
            <span class="stars-filled" style="width:${pct}%">★★★★★</span>
          </div>
          <span class="rating-meta">${rate.toFixed(1)} (${reviews})</span>
        </div>
      </div>

      <div class="card-footer">
        <span class="card-price">₹${(p.price).toFixed(2)}</span>
        <button class="card-add-btn add-to-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    </article>
  `;
}

function wireCards() {
  el.grid.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleSaved(Number(btn.dataset.id), btn);
    });
  });

  el.grid.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal(Number(btn.dataset.id));
    });
  });

  el.grid.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id), btn);
    });
  });
}


// saved ---

function toggleSaved(id, triggerEl) {
  if (state.saved.has(id)) {
    state.saved.delete(id);
    notify('Removed from wishlist', 'info');
  } else {
    state.saved.add(id);
    notify('❤ Added to wishlist!', 'success');
  }

  if (triggerEl) {
    triggerEl.classList.add('pop');
    triggerEl.addEventListener('animationend', () => triggerEl.classList.remove('pop'), { once: true });
  }

  saveStorage();
  updateSavedBadge();

  if (state.savedOnly) {
    applyFilters();
  } else {
    el.grid.querySelectorAll(`.fav-btn[data-id="${id}"]`).forEach(b => {
      b.classList.toggle('saved', state.saved.has(id));
    });
  }
}

function updateSavedBadge() {
  el.favBadge.textContent = state.saved.size;
}


// cart ---

function addToCart(id, btn) {
  const product = state.products.find(p => p.id === id);
  if (!product) return;

  if (state.cart[id]) {
    state.cart[id].qty++;
  } else {
    state.cart[id] = { product, qty: 1 };
  }

  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('added'); }, 1400);
  }

  saveStorage();
  refreshCartBadge();
  drawCartItems();
  notify(`${product.title.slice(0, 26)}… added`, 'success');
}

function removeFromCart(id) {
  delete state.cart[id];
  saveStorage();
  refreshCartBadge();
  drawCartItems();
}

function changeQty(id, delta) {
  if (!state.cart[id]) return;
  state.cart[id].qty += delta;
  if (state.cart[id].qty <= 0) { removeFromCart(id); return; }
  saveStorage();
  refreshCartBadge();
  drawCartItems();
}

function refreshCartBadge() {
  const n = Object.values(state.cart).reduce((s, i) => s + i.qty, 0);
  el.cartBadge.textContent = n;
  el.cartQty.textContent   = n;
}

function drawCartItems() {
  const items = Object.values(state.cart);

  if (!items.length) {
    el.cartEmpty.style.display = 'flex';
    el.cartFoot.style.display  = 'none';
    el.cartList.querySelectorAll('.cart-item').forEach(r => r.remove());
    return;
  }

  el.cartEmpty.style.display = 'none';
  el.cartFoot.style.display  = 'block';

  const total = items.reduce((s, { product, qty }) => s + product.price * qty, 0);
  el.cartTotal.textContent = `₹${total.toFixed(2)}`;

  el.cartList.querySelectorAll('.cart-item').forEach(r => r.remove());

  items.forEach(({ product: p, qty }) => {
    const row = document.createElement('div');
    row.className  = 'cart-item';
    row.dataset.id = p.id;
    row.innerHTML  = `
      <div class="cart-item-img">
        <img src="${p.image}" alt="${safe(p.title)}"
             onerror="this.src='https://picsum.photos/seed/noimgcart/58/58'" />
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${safe(p.title)}</p>
        <p class="cart-item-price">₹${(p.price * qty).toFixed(2)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${p.id}" data-d="-1">−</button>
          <span class="qty-value">${qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-d="1">+</button>
          <button class="cart-item-remove" data-id="${p.id}">Remove</button>
        </div>
      </div>
    `;
    el.cartList.insertBefore(row, el.cartEmpty);
  });

  el.cartList.querySelectorAll('.qty-btn').forEach(b => {
    b.addEventListener('click', () => changeQty(Number(b.dataset.id), Number(b.dataset.d)));
  });

  el.cartList.querySelectorAll('.cart-item-remove').forEach(b => {
    b.addEventListener('click', () => removeFromCart(Number(b.dataset.id)));
  });
}

function openCart() {
  drawCartItems();
  el.cartWrap.style.display    = 'block';
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  el.cartWrap.style.display    = 'none';
  document.body.style.overflow = '';
}


// modal ---

function openModal(id) {
  const p = state.products.find(prod => prod.id === id);
  if (!p) return;

  const liked   = state.saved.has(id);
  const rate    = p.rating?.rate  ?? 0;
  const reviews = p.rating?.count ?? 0;
  const pct     = (rate / 5 * 100).toFixed(1);

  el.modalBody.innerHTML = `
    <div class="m-img-wrap">
      <img src="${p.image}" alt="${safe(p.title)}"
           onerror="this.src='https://picsum.photos/seed/noimgmodal/400/300'" />
    </div>
    <div class="m-meta">
      <span class="m-cat">${p.category}</span>
      <span class="m-id">#${p.id}</span>
    </div>
    <h2 class="m-title">${safe(p.title)}</h2>
    <div class="m-rating-row">
      <div class="stars-track" aria-label="${rate} out of 5">
        <span class="stars-empty">★★★★★</span>
        <span class="stars-filled" style="width:${pct}%">★★★★★</span>
      </div>
      <span class="m-rating-score">${rate.toFixed(1)}</span>
      <span class="m-rating-count">${reviews} reviews</span>
    </div>
    <div class="m-price-row">
      <span class="m-price">₹${(p.price).toFixed(2)}</span>
      <span class="m-price-note">✓ In Stock & Ready to Ship</span>
    </div>
    <hr class="m-divider" />
    <p class="m-desc-label">Description</p>
    <p class="m-desc">${safe(p.description ?? 'No description available.')}</p>
    <div class="m-actions">
      <button class="btn-primary m-cart-btn modal-add-cart" data-id="${p.id}">Add to Cart</button>
      <button class="m-save-btn modal-save-btn ${liked ? 'saved' : ''}" data-id="${p.id}" aria-label="Wishlist">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>
  `;

  el.modalBody.querySelector('.modal-add-cart').addEventListener('click', function () {
    addToCart(id, this);
  });

  const saveBtn = el.modalBody.querySelector('.modal-save-btn');
  saveBtn.addEventListener('click', function () {
    toggleSaved(id, this);
    this.classList.toggle('saved', state.saved.has(id));
    this.querySelector('svg').setAttribute('fill', state.saved.has(id) ? 'currentColor' : 'none');
  });

  el.modalWrap.style.display   = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  el.modalWrap.style.display   = 'none';
  document.body.style.overflow = '';
}


// pagination ---

function buildPager(totalPages) {
  if (totalPages <= 1) { el.pages.innerHTML = ''; return; }

  const cur   = state.page;
  const range = getRange(cur, totalPages);

  const btns = range.map(n =>
    n === '…'
      ? `<span class="page-ellipsis">…</span>`
      : `<button class="page-btn ${n === cur ? 'active' : ''}" data-page="${n}">${n}</button>`
  ).join('');

  el.pages.innerHTML =
    `<button class="page-btn" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>← Prev</button>` +
    btns +
    `<button class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? 'disabled' : ''}>Next →</button>`;

  el.pages.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.page);
      if (n >= 1 && n <= totalPages) {
        state.page = n;
        drawGrid();
        el.grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function getRange(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const r = [1];
  if (cur > 3) r.push('…');
  for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) r.push(i);
  if (cur < total - 2) r.push('…');
  r.push(total);
  return r;
}


// theme ---

function restoreTheme() {
  if (localStorage.getItem('luxe_theme') === 'dark') document.body.classList.add('dark');
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('luxe_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}


// toasts ---

function notify(msg, type = 'info') {
  const t = document.createElement('div');
  t.className = `toast toast--${type}`;
  t.innerHTML = `<span class="toast-dot"></span><span>${msg}</span>`;
  el.toasts.appendChild(t);
  setTimeout(() => {
    t.classList.add('leaving');
    t.addEventListener('animationend', () => t.remove(), { once: true });
  }, 3000);
}


// storage ---

function saveStorage() {
  localStorage.setItem('luxe_saved', JSON.stringify([...state.saved]));
  localStorage.setItem('luxe_cart',  JSON.stringify(state.cart));
}

function loadStorage() {
  try {
    const s = localStorage.getItem('luxe_saved');
    if (s) JSON.parse(s).forEach(id => state.saved.add(id));
    const c = localStorage.getItem('luxe_cart');
    if (c) state.cart = JSON.parse(c);
  } catch (e) {
    console.warn('storage load failed:', e);
  }
  updateSavedBadge();
  refreshCartBadge();
}


// helpers ---

function debounce(fn, ms = 320) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

function safe(str) {
  const d = document.createElement('div');
  d.textContent = String(str);
  return d.innerHTML;
}

function toggleLoader(on) { el.loader.style.display = on ? 'flex' : 'none'; }
function showError()      { el.error.style.display = 'flex'; }
function hideError()      { el.error.style.display = 'none'; }


// events ---

function bindEvents() {

  window.addEventListener('scroll', () => {
    el.navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  el.search.addEventListener('input', debounce(e => {
    state.query = e.target.value.trim();
    el.clear.classList.toggle('visible', state.query.length > 0);
    applyFilters();
  }));

  el.clear.addEventListener('click', () => {
    el.search.value = '';
    state.query     = '';
    el.clear.classList.remove('visible');
    applyFilters();
  });

  el.slider.addEventListener('input', e => {
    state.maxPrice = Number(e.target.value);
    el.sliderVal.textContent = state.maxPrice;
    applyFilters();
  });

  el.sort.addEventListener('change', e => {
    state.sort = e.target.value;
    applyFilters();
  });

  el.favCheck.addEventListener('change', e => {
    state.savedOnly = e.target.checked;
    applyFilters();
  });

  el.favBtn.addEventListener('click', () => {
    state.savedOnly   = !state.savedOnly;
    el.favCheck.checked = state.savedOnly;
    applyFilters();
    if (state.savedOnly) notify(`Showing ${state.saved.size} saved item(s)`, 'info');
  });

  // category icon clicks
  if (el.catIcons) {
    el.catIcons.querySelectorAll('.cat-icon-item').forEach(item => {
      item.addEventListener('click', () => pickCategory(item.dataset.cat));
    });
  }

  el.cartBtn.addEventListener('click', openCart);
  el.cartClose.addEventListener('click', closeCart);
  el.cartWrap.addEventListener('click', e => {
    if (!el.cartDrawer.contains(e.target)) closeCart();
  });

  el.darkBtn.addEventListener('click', toggleTheme);

  el.modalClose.addEventListener('click', closeModal);
  el.modalWrap.addEventListener('click', e => {
    if (e.target === el.modalWrap) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (el.modalWrap.style.display === 'flex') closeModal();
    if (el.cartWrap.style.display  !== 'none') closeCart();
  });

  el.retryBtn.addEventListener('click', () => {
    hideError();
    fetchProducts();
  });
}
