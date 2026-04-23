// ============================================
// LUXE — State Management (Store)
// ============================================

const Store = {
  _listeners: [],
  _state: {
    cart: [],
    wishlist: [],
    user: null
  },

  init() {
    const saved = localStorage.getItem('luxe_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this._state.cart = parsed.cart || [];
        this._state.wishlist = parsed.wishlist || [];
        this._state.user = parsed.user || null;
      } catch (e) { /* ignore */ }
    }
  },

  _save() {
    localStorage.setItem('luxe_state', JSON.stringify(this._state));
    this._notify();
  },

  _notify() {
    this._listeners.forEach(fn => fn(this._state));
  },

  subscribe(fn) {
    this._listeners.push(fn);
    return () => { this._listeners = this._listeners.filter(l => l !== fn); };
  },

  // ---- Cart ----
  getCart() { return this._state.cart; },

  getCartCount() {
    return this._state.cart.reduce((sum, item) => sum + item.qty, 0);
  },

  getCartTotal() {
    return this._state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  addToCart(product, qty = 1, size = null, color = null) {
    const key = `${product.id}_${size || ''}_${color || ''}`;
    const existing = this._state.cart.find(item => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      this._state.cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty,
        size,
        color
      });
    }
    this._save();
    showToast(`${product.name} added to cart`);
  },

  removeFromCart(key) {
    this._state.cart = this._state.cart.filter(item => item.key !== key);
    this._save();
  },

  updateCartQty(key, qty) {
    const item = this._state.cart.find(i => i.key === key);
    if (item) {
      if (qty <= 0) {
        this.removeFromCart(key);
      } else {
        item.qty = qty;
        this._save();
      }
    }
  },

  clearCart() {
    this._state.cart = [];
    this._save();
  },

  // ---- Wishlist ----
  getWishlist() { return this._state.wishlist; },

  isInWishlist(productId) {
    return this._state.wishlist.includes(productId);
  },

  toggleWishlist(product) {
    const idx = this._state.wishlist.indexOf(product.id);
    if (idx > -1) {
      this._state.wishlist.splice(idx, 1);
      showToast(`${product.name} removed from wishlist`, 'info');
    } else {
      this._state.wishlist.push(product.id);
      showToast(`${product.name} added to wishlist`);
    }
    this._save();
  },

  // ---- User ----
  getUser() { return this._state.user; },

  login(email, name) {
    this._state.user = { email, name };
    this._save();
    showToast(`Welcome back, ${name}!`);
  },

  register(email, name) {
    this._state.user = { email, name };
    this._save();
    showToast(`Welcome to LUXE, ${name}!`);
  },

  logout() {
    this._state.user = null;
    this._save();
    showToast('You have been logged out', 'info');
  }
};
