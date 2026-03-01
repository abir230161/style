/* ============================================
   StyleVibe — Cart Module
   File: js/cart.js
   Handles: add, remove, update, render cart
   ============================================ */

let cart = [];

/* ---------- Add item to cart ---------- */
function addItemToCart(product, qty, size) {
  const existing = cart.find(c => c.id === product.id && c.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty, size });
  }
  updateCartUI();
  showToast(`${product.name} added to cart! 🛒`);
}

/* ---------- Quick-add from product card ---------- */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  addItemToCart(product, 1, 'M');
}

/* ---------- Remove item by index ---------- */
function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

/* ---------- Calculate grand total ---------- */
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/* ---------- Get total item count ---------- */
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ---------- Clear entire cart ---------- */
function clearCart() {
  cart = [];
  updateCartUI();
}

/* ---------- Render cart UI ---------- */
function updateCartUI() {
  const countEl  = document.getElementById('cartCount');
  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl  = document.getElementById('cartTotal');

  // Update badge
  countEl.textContent = getCartCount();

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="icon">🛒</div>
        <p>Your cart is empty</p>
      </div>`;
    footerEl.style.display = 'none';
    return;
  }

  // Render items
  itemsEl.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-img ${item.bg}">${item.icon}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p class="size-info">Size: ${item.size} &nbsp;|&nbsp; Qty: ${item.qty}</p>
      </div>
      <div>
        <div class="cart-item-price">৳${(item.price * item.qty).toLocaleString()}</div>
        <button class="cart-item-remove" onclick="removeCartItem(${i})">🗑</button>
      </div>
    </div>
  `).join('');

  totalEl.textContent = `৳${getCartTotal().toLocaleString()}`;
  footerEl.style.display = 'block';
}

/* ---------- Toggle cart sidebar ---------- */
function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

/* ---------- Proceed to checkout from cart ---------- */
function proceedCheckout() {
  toggleCart();
  openOrderModal(null); // null = checkout from cart
}
