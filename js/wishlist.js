// LUXE — Wishlist Page
function renderWishlist() {
  const app = document.getElementById('app');
  const wishlistIds = Store.getWishlist();
  const items = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  app.innerHTML = `
    <div class="wishlist-page container">
      <h1>Wishlist <span style="color:var(--clr-text-tertiary);font-weight:400;font-size:var(--fs-lg)">(${items.length})</span></h1>
      ${items.length === 0 ? `
        <div class="empty-state">
          <div class="empty-state-icon">♡</div>
          <h3>Your wishlist is empty</h3>
          <p>Save items you love for later</p>
          <a href="#/shop" class="btn btn-primary">Browse Products</a>
        </div>
      ` : `
        <div class="wishlist-grid stagger">
          ${items.map(p => renderProductCard(p)).join('')}
        </div>
      `}
    </div>
  `;
}
