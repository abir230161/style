/* ============================================
   StyleVibe — Order Module
   File: js/order.js
   Handles: COD / Prepaid order placement
   ============================================ */

let currentPayment = 'cod';
let orderingProduct = null; // null = checkout from cart

/* ============================================
   OPEN ORDER MODAL
   product = single product object, or null for cart checkout
   ============================================ */
function openOrderModal(product) {
  orderingProduct = product;

  // Set subtitle
  if (product) {
    document.getElementById('orderProductName').textContent =
      `Ordering: ${product.name} — ৳${product.price.toLocaleString()}`;
  } else {
    const total = getCartTotal();
    document.getElementById('orderProductName').textContent =
      `Checkout: ${cart.length} item(s) — ৳${total.toLocaleString()}`;
  }

  // Reset form state
  document.getElementById('orderForm').style.display    = 'block';
  document.getElementById('orderSuccess').style.display = 'none';
  selectPayment('cod');

  // Clear previous inputs
  ['custName','custPhone','custAddress','custNote','transactionId'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  document.getElementById('orderModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ============================================
   CLOSE ORDER MODAL
   ============================================ */
function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================
   PAYMENT TAB SELECTION
   ============================================ */
function selectPayment(type) {
  currentPayment = type;
  document.getElementById('codTab').classList.toggle('active',     type === 'cod');
  document.getElementById('prepaidTab').classList.toggle('active', type === 'prepaid');
  document.getElementById('prepaidInfo').style.display = type === 'prepaid' ? 'block' : 'none';
}

/* ============================================
   PLACE ORDER
   ============================================ */
function placeOrder() {
  // Collect inputs
  const name    = document.getElementById('custName').value.trim();
  const phone   = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const city    = document.getElementById('custCity').value;
  const note    = document.getElementById('custNote').value.trim();
  const txid    = document.getElementById('transactionId')?.value.trim();

  // Validation
  if (!name)    { showToast('⚠️ Please enter your full name!');      return; }
  if (!phone)   { showToast('⚠️ Please enter your phone number!');   return; }
  if (!address) { showToast('⚠️ Please enter your delivery address!'); return; }
  if (currentPayment === 'prepaid' && !txid) {
    showToast('⚠️ Please enter the Transaction ID!');
    return;
  }

  // Build order summary
  const orderId   = 'SV' + Date.now().toString().slice(-6);
  const items     = orderingProduct
    ? orderingProduct.name
    : cart.map(c => `${c.name} (x${c.qty})`).join(', ');
  const totalAmt  = orderingProduct
    ? `৳${orderingProduct.price.toLocaleString()}`
    : `৳${getCartTotal().toLocaleString()}`;
  const payMethod = currentPayment === 'cod' ? 'Cash on Delivery' : `Prepaid (TrxID: ${txid})`;

  // Show success
  document.getElementById('orderConfirmDetails').innerHTML = `
    📦 <strong>Order ID:</strong> #${orderId}<br>
    🛍️ <strong>Product(s):</strong> ${items}<br>
    💰 <strong>Total:</strong> ${totalAmt}<br>
    💳 <strong>Payment:</strong> ${payMethod}<br>
    📍 <strong>Deliver to:</strong> ${address}, ${city}<br>
    📞 <strong>Contact:</strong> ${phone}
    ${note ? `<br>📝 <strong>Note:</strong> ${note}` : ''}
  `;

  document.getElementById('orderForm').style.display    = 'none';
  document.getElementById('orderSuccess').style.display = 'block';

  // Send order to backend API
  submitOrderToBackend({
    orderId, name, phone, address, city, note,
    items, totalAmt, payMethod,
    txid: currentPayment === 'prepaid' ? txid : null
  });

  // Clear cart if this was a checkout
  if (!orderingProduct) clearCart();
}

/* ============================================
   SEND ORDER TO BACKEND
   Replace the fetch URL with your actual API endpoint.
   ============================================ */
async function submitOrderToBackend(orderData) {
  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (response.ok) {
      console.log('✅ Order saved to backend successfully');
    } else {
      console.warn('⚠️ Backend returned error:', response.status);
    }
  } catch (err) {
    // Backend not connected — order still shown to user on screen
    console.warn('ℹ️ Backend not connected. Order data:', orderData);
  }
}
