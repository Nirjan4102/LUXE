// LUXE — Checkout
function renderCheckout() {
  const cart = Store.getCart();
  if (cart.length === 0) {
    document.getElementById('app').innerHTML = `<div class="container section empty-state"><div class="empty-state-icon">🛒</div><h3>Your cart is empty</h3><p>Add some items before checking out</p><a href="#/shop" class="btn btn-primary">Shop Now</a></div>`;
    return;
  }

  let step = 1;
  const subtotal = Store.getCartTotal();
  const shipping = subtotal > 200 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  function render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="checkout-page container">
        <div class="checkout-layout">
          <div class="checkout-main">
            <h1>Checkout</h1>
            <div class="checkout-progress">
              ${['Shipping','Payment','Review'].map((s,i) => `
                <div class="progress-step ${i+1 <= step ? (i+1 < step ? 'completed' : 'active') : ''}">
                  <span class="step-num">${i+1 < step ? '✓' : i+1}</span>
                  <span class="step-label">${s}</span>
                </div>
              `).join('')}
            </div>
            <div id="checkout-step-content"></div>
          </div>
          <div>
            <div class="order-summary-card">
              <h3>Order Summary</h3>
              ${cart.map(item => `
                <div class="summary-item">
                  <div class="summary-item-img"><img src="${item.image}" alt="${item.name}"></div>
                  <div class="summary-item-info"><h4>${item.name}</h4><p>Qty: ${item.qty}</p></div>
                  <span class="summary-item-price">${formatCurrency(item.price * item.qty)}</span>
                </div>
              `).join('')}
              <div class="summary-totals">
                <div class="summary-row"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
                <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span></div>
                <div class="summary-row"><span>Tax</span><span>${formatCurrency(tax)}</span></div>
                <div class="summary-row total"><span>Total</span><span>${formatCurrency(total)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    renderStep();
  }

  function renderStep() {
    const content = document.getElementById('checkout-step-content');
    if (step === 1) {
      content.innerHTML = `
        <div class="checkout-form-section"><h3>Shipping Information</h3>
          <div class="form-row"><div class="form-group"><label class="form-label">First Name</label><input class="form-input" id="ship-fn" placeholder="John" required></div><div class="form-group"><label class="form-label">Last Name</label><input class="form-input" id="ship-ln" placeholder="Doe" required></div></div>
          <div class="form-row full"><div class="form-group"><label class="form-label">Email</label><input class="form-input" id="ship-email" type="email" placeholder="john@example.com" required></div></div>
          <div class="form-row full"><div class="form-group"><label class="form-label">Address</label><input class="form-input" id="ship-addr" placeholder="123 Main Street" required></div></div>
          <div class="form-row"><div class="form-group"><label class="form-label">City</label><input class="form-input" id="ship-city" placeholder="New York" required></div><div class="form-group"><label class="form-label">ZIP Code</label><input class="form-input" id="ship-zip" placeholder="10001" required></div></div>
        </div>
        <div class="checkout-nav"><a href="#/shop" class="btn btn-ghost">← Continue Shopping</a><button class="btn btn-primary" id="next-step">Continue to Payment →</button></div>
      `;
      document.getElementById('next-step').addEventListener('click', () => { const fields = ['ship-fn','ship-ln','ship-email','ship-addr','ship-city','ship-zip']; let valid = true; fields.forEach(id => { const el = document.getElementById(id); if (!el.value.trim()) { el.classList.add('error'); valid = false; } else { el.classList.remove('error'); } }); if (valid) { step = 2; render(); } else { showToast('Please fill in all fields', 'error'); } });
    } else if (step === 2) {
      content.innerHTML = `
        <div class="checkout-form-section"><h3>Payment Method</h3>
          <div class="form-row full"><div class="form-group"><label class="form-label">Card Number</label><input class="form-input" id="pay-card" placeholder="4242 4242 4242 4242" maxlength="19"></div></div>
          <div class="form-row"><div class="form-group"><label class="form-label">Expiry Date</label><input class="form-input" id="pay-exp" placeholder="MM/YY" maxlength="5"></div><div class="form-group"><label class="form-label">CVC</label><input class="form-input" id="pay-cvc" placeholder="123" maxlength="4"></div></div>
          <div class="form-row full"><div class="form-group"><label class="form-label">Name on Card</label><input class="form-input" id="pay-name" placeholder="JOHN DOE"></div></div>
        </div>
        <div class="checkout-nav"><button class="btn btn-ghost" id="prev-step">← Back</button><button class="btn btn-primary" id="next-step">Review Order →</button></div>
      `;
      document.getElementById('prev-step').addEventListener('click', () => { step = 1; render(); });
      document.getElementById('next-step').addEventListener('click', () => { const fields = ['pay-card','pay-exp','pay-cvc','pay-name']; let valid = true; fields.forEach(id => { const el = document.getElementById(id); if (!el.value.trim()) { el.classList.add('error'); valid = false; } else { el.classList.remove('error'); } }); if (valid) { step = 3; render(); } else { showToast('Please fill in all payment details', 'error'); } });
    } else if (step === 3) {
      content.innerHTML = `
        <div class="checkout-form-section"><h3>Review Your Order</h3>
          <p style="color:var(--clr-text-secondary);margin-bottom:1.5rem">Please review your order details before placing it.</p>
          <div style="background:var(--clr-bg-card);border:1px solid var(--clr-border);border-radius:var(--radius-md);padding:var(--sp-5);margin-bottom:var(--sp-4)">
            <div style="font-size:0.875rem;color:var(--clr-text-secondary);margin-bottom:0.25rem">Items: ${cart.length}</div>
            <div style="font-size:1.25rem;font-weight:700">Total: ${formatCurrency(total)}</div>
          </div>
          <p style="font-size:0.75rem;color:var(--clr-text-tertiary)">By placing your order, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
        <div class="checkout-nav"><button class="btn btn-ghost" id="prev-step">← Back</button><button class="btn btn-primary btn-lg" id="place-order">Place Order — ${formatCurrency(total)}</button></div>
      `;
      document.getElementById('prev-step').addEventListener('click', () => { step = 2; render(); });
      document.getElementById('place-order').addEventListener('click', () => {
        const btn = document.getElementById('place-order');
        btn.innerHTML = '<span class="spinner" style="width:20px;height:20px;border-width:2px"></span> Processing...';
        btn.disabled = true;
        setTimeout(() => {
          Store.clearCart();
          const orderNum = 'LX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
          document.getElementById('app').innerHTML = `
            <div class="container">
              <div class="order-success">
                <div class="success-icon">✨</div>
                <h2>Order Confirmed!</h2>
                <p>Thank you for your purchase. Your order has been placed successfully.</p>
                <div class="order-number">${orderNum}</div>
                <p style="margin-top:1rem;font-size:0.875rem;color:var(--clr-text-tertiary)">A confirmation email will be sent shortly.</p>
                <a href="#/" class="btn btn-primary" style="margin-top:2rem">Continue Shopping</a>
              </div>
            </div>`;
        }, 2000);
      });
    }
  }

  render();
}
