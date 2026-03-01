/* ============================================
   StyleVibe — UI Utilities
   File: js/ui.js
   Handles: Toast, Newsletter, Contact Form, Mobile Menu
   ============================================ */

/* ============================================
   TOAST NOTIFICATION
   ============================================ */
let toastTimer = null;

function showToast(message) {
  const toast   = document.getElementById('toast');
  const msgEl   = document.getElementById('toastMsg');
  msgEl.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ============================================
   MOBILE MENU
   ============================================ */
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ============================================
   NEWSLETTER SUBSCRIBE
   ============================================ */
async function subscribeNewsletter() {
  const emailEl = document.getElementById('newsletterEmail');
  const email   = emailEl?.value.trim();

  if (!email || !email.includes('@')) {
    showToast('⚠️ Please enter a valid email address!');
    return;
  }

  // Send to backend
  try {
    await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
  } catch (err) {
    console.warn('Newsletter backend not connected. Email:', email);
  }

  emailEl.value = '';
  showToast('🎉 Subscribed! Welcome to the StyleVibe family!');
}

/* ============================================
   CONTACT FORM
   ============================================ */
async function sendMessage() {
  const name    = document.getElementById('contactName')?.value.trim();
  const phone   = document.getElementById('contactPhone')?.value.trim();
  const email   = document.getElementById('contactEmail')?.value.trim();
  const subject = document.getElementById('contactSubject')?.value;
  const message = document.getElementById('contactMessage')?.value.trim();

  if (!name || !message) {
    showToast('⚠️ Please fill in your name and message!');
    return;
  }

  // Send to backend
  try {
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email, subject, message })
    });
  } catch (err) {
    console.warn('Contact backend not connected. Data:', { name, email, subject });
  }

  // Clear form
  ['contactName','contactPhone','contactEmail','contactMessage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  showToast('✉️ Message sent! We\'ll reply within 24 hours.');
}

/* ============================================
   CLOSE MODALS ON OVERLAY CLICK
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('productModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  document.getElementById('orderModal').addEventListener('click', function(e) {
    if (e.target === this) closeOrderModal();
  });

  // Close mobile menu on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('mobileMenu').classList.remove('open');
      closeModal();
      closeOrderModal();
    }
  });
});
