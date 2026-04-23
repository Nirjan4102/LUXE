// ============================================
// LUXE — Utility Functions
// ============================================

function formatCurrency(amount) {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function generateStars(rating) {
  let html = '<div class="stars">';
  for (let i = 1; i <= 5; i++) {
    html += i <= Math.floor(rating) ? '★' : (i - 0.5 <= rating ? '<span style="position:relative">★<span style="position:absolute;left:0;overflow:hidden;width:50%">★</span></span>' : '<span class="empty">★</span>');
  }
  html += '</div>';
  return html;
}

function generateStarsSimple(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= Math.round(rating) ? '★' : '☆';
  }
  return `<div class="stars">${stars}</div>`;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function getDiscountPercent(original, current) {
  if (!original) return 0;
  return Math.round(((original - current) / original) * 100);
}

function truncateText(text, maxLen = 80) {
  return text.length > maxLen ? text.substring(0, maxLen) + '...' : text;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
