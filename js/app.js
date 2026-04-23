// LUXE — App Entry Point
document.addEventListener('DOMContentLoaded', () => {
  // Init state
  Store.init();

  // Register routes
  Router.register('/', renderHome);
  Router.register('/shop', renderShop);
  Router.register('/product/:id', renderProduct);
  Router.register('/checkout', renderCheckout);
  Router.register('/wishlist', renderWishlist);

  // Init components
  initHeader();
  initCart();
  initAuth();

  // Start router
  Router.init();

  // Listen for hash changes to update nav
  window.addEventListener('hashchange', updateHeaderUI);
});
