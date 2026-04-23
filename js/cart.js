// LUXE — Cart Drawer
function initCart() {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  const closeBtn = document.getElementById('cart-close');

  document.getElementById('cart-btn')?.addEventListener('click', openCart);
  closeBtn?.addEventListener('click', closeCart);
  overlay?.addEventListener('click', closeCart);

  Store.subscribe(renderCartDrawer);
  renderCartDrawer();
}

function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
  document.body.classList.add('no-scroll');
  renderCartDrawer();
}

function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
  document.body.classList.remove('no-scroll');
}

function renderCartDrawer() {
  const items = Store.getCart();
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding:3rem 0">
        <div class="empty-state-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet</p>
        <button class="btn btn-outline btn-sm" onclick="closeCart();Router.navigate('/shop')">Start Shopping</button>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">${item.size ? 'Size: ' + item.size : ''} ${item.color ? '• Color' : ''}</div>
        <div class="cart-item-bottom">
          <div class="cart-item-qty">
            <button onclick="Store.updateCartQty('${item.key}', ${item.qty - 1})">−</button>
            <span>${item.qty}</span>
            <button onclick="Store.updateCartQty('${item.key}', ${item.qty + 1})">+</button>
          </div>
          <span class="cart-item-price">${formatCurrency(item.price * item.qty)}</span>
        </div>
        <span class="cart-item-remove" onclick="Store.removeFromCart('${item.key}')">Remove</span>
      </div>
    </div>
  `).join('');

  const subtotal = Store.getCartTotal();
  const shipping = subtotal > 200 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  footer.innerHTML = `
    <div class="cart-summary-row"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
    <div class="cart-summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span></div>
    <div class="cart-summary-row"><span>Tax</span><span>${formatCurrency(tax)}</span></div>
    <div class="cart-summary-row total"><span>Total</span><span>${formatCurrency(total)}</span></div>
    <button class="btn btn-primary btn-lg" onclick="closeCart();Router.navigate('/checkout')">Proceed to Checkout</button>
  `;
}
