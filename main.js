/* ============================================
   StyleVibe — Main Entry Point
   File: js/main.js
   Initializes the app on page load
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Render product grid
  renderProducts('all', 'featured');

  // 2. Render customer reviews
  renderReviews();

  // 3. Initialize empty cart UI
  updateCartUI();

  console.log('✅ StyleVibe loaded successfully!');
});
