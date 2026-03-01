/* ============================================
   StyleVibe — Products Module
   File: js/products.js
   Handles: render products, filter, sort, modal
   ============================================ */

let currentProduct  = null;
let currentQty      = 1;
let activeCategory  = 'all';
let currentSort     = 'featured';

/* ============================================
   RENDER PRODUCTS GRID
   ============================================ */
function renderProducts(filter = 'all', sort = 'featured') {
  const grid = document.getElementById('productsGrid');

  // Filter
  let list = filter === 'all'
    ? [...PRODUCTS]
    : PRODUCTS.filter(p => p.category === filter);

  // Sort
  if (sort === 'price-low')  list.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating);
  if (sort === 'new')        list.sort((a, b) => (a.badge === 'new' ? -1 : 1));

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-img ${p.bg}">
        <span class="badge-tag badge-${p.badge}">
          ${p.badge === 'new' ? 'NEW' : p.badge === 'sale' ? 'SALE' : '🔥 HOT'}
        </span>
        <button class="wishlist-btn" onclick="showToast('Added to wishlist! ❤️')">🤍</button>
        <span style="font-size:72px;cursor:pointer" onclick="openProduct(${p.id})">${p.icon}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name" style="cursor:pointer" onclick="openProduct(${p.id})">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">★★★★★</span> ${p.rating} (${p.reviews})
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${p.oldPrice ? `<span class="old">৳${p.oldPrice.toLocaleString()}</span>` : ''}
            ৳${p.price.toLocaleString()}
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})">+ Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ============================================
   RENDER REVIEWS
   ============================================ */
function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-top">
        <div class="reviewer-avatar" style="background:${r.color};font-size:24px">${r.avatar}</div>
        <div>
          <div class="reviewer-name">${r.name}</div>
          <div class="reviewer-date">${r.date}</div>
        </div>
      </div>
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <p class="review-text">${r.text}</p>
      <span class="review-badge">✅ ${r.badge}</span>
    </div>
  `).join('');
}

/* ============================================
   PRODUCT MODAL
   ============================================ */
function openProduct(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  if (!currentProduct) return;
  currentQty = 1;

  document.getElementById('modalImg').className = `modal-img ${currentProduct.bg}`;
  document.getElementById('modalImg').innerHTML = `<span style="font-size:90px">${currentProduct.icon}</span>`;
  document.getElementById('modalCategory').textContent = currentProduct.category;
  document.getElementById('modalName').textContent     = currentProduct.name;
  document.getElementById('modalPrice').textContent    = `৳${currentProduct.price.toLocaleString()}`;
  document.getElementById('modalDesc').textContent     = currentProduct.desc;
  document.getElementById('qtyNum').textContent        = 1;

  // Reset sizes
  document.querySelectorAll('.size-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === 1); // default M
  });

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Size selection ---------- */
function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* ---------- Quantity controls ---------- */
function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qtyNum').textContent = currentQty;
}

/* ---------- Add to cart from modal ---------- */
function addToCartFromModal() {
  if (!currentProduct) return;
  const size = document.querySelector('.size-btn.active')?.textContent || 'M';
  addItemToCart(currentProduct, currentQty, size);
  closeModal();
}

/* ---------- Open order form from modal ---------- */
function openOrderFromModal() {
  closeModal();
  if (currentProduct) openOrderModal(currentProduct);
}

/* ============================================
   FILTER & SORT CONTROLS
   ============================================ */
function filterProducts(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderProducts(cat, currentSort);
}

function sortProducts(sort, el) {
  currentSort = sort;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderProducts(activeCategory, sort);
}
