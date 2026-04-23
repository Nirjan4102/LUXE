// LUXE — Product Detail Page
function renderProduct(params) {
  const product = PRODUCTS.find(p => p.id === parseInt(params.id));
  if (!product) { document.getElementById('app').innerHTML = '<div class="container section"><h1>Product Not Found</h1><a href="#/" class="btn btn-outline" style="margin-top:1rem">Go Home</a></div>'; return; }

  const cat = CATEGORIES.find(c => c.id === product.category);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = getDiscountPercent(product.originalPrice, product.price);
  const inWishlist = Store.isInWishlist(product.id);

  document.getElementById('app').innerHTML = `
    <div class="product-page container">
      <div class="product-breadcrumb">
        <a href="#/">Home</a> <span>/</span>
        <a href="#/shop?cat=${product.category}">${cat?.name || product.category}</a> <span>/</span>
        <span style="color:var(--clr-text-primary)">${product.name}</span>
      </div>

      <div class="product-layout">
        <div class="product-gallery">
          <div class="product-main-image" id="main-image-wrap">
            <img src="${product.image}" alt="${product.name}" id="main-product-image">
          </div>
          ${product.images.length > 1 ? `
            <div class="product-thumbnails">
              ${product.images.map((img, i) => `
                <div class="product-thumbnail ${i === 0 ? 'active' : ''}" onclick="document.getElementById('main-product-image').src='${img}';document.querySelectorAll('.product-thumbnail').forEach(t=>t.classList.remove('active'));this.classList.add('active')">
                  <img src="${img}" alt="Thumbnail ${i+1}">
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="product-info">
          ${product.badge ? `<span class="tag" style="margin-bottom:var(--sp-4)">${product.badge}</span>` : ''}
          <h1>${product.name}</h1>

          <div class="product-rating-row">
            ${generateStarsSimple(product.rating)}
            <span class="review-count">${product.rating} (${product.reviews} reviews)</span>
          </div>

          <div class="product-price-row">
            <span class="current">${formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}
            ${discount ? `<span class="discount-tag">Save ${discount}%</span>` : ''}
          </div>

          <p class="product-desc">${product.description}</p>

          ${product.sizes.length ? `
            <div class="product-option-group">
              <label>Size</label>
              <div class="size-options">
                ${product.sizes.map((s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" onclick="this.parentElement.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');window._selectedSize='${s}'">${s}</button>`).join('')}
              </div>
            </div>
          ` : ''}

          ${product.colors.length ? `
            <div class="product-option-group">
              <label>Color</label>
              <div class="color-options">
                ${product.colors.map((c, i) => `<div class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${c}" onclick="this.parentElement.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));this.classList.add('active');window._selectedColor='${c}'" title="${c}"></div>`).join('')}
              </div>
            </div>
          ` : ''}

          <div class="qty-add-row">
            <div class="qty-selector">
              <button onclick="let v=document.getElementById('pd-qty');v.textContent=Math.max(1,parseInt(v.textContent)-1)">−</button>
              <span class="qty-value" id="pd-qty">1</span>
              <button onclick="let v=document.getElementById('pd-qty');v.textContent=Math.min(10,parseInt(v.textContent)+1)">+</button>
            </div>
            <button class="btn btn-primary btn-lg" style="flex:1" onclick="Store.addToCart(PRODUCTS.find(p=>p.id===${product.id}), parseInt(document.getElementById('pd-qty').textContent), window._selectedSize||null, window._selectedColor||null)">Add to Cart</button>
            <button class="btn btn-outline btn-icon" style="width:48px;height:48px;font-size:1.25rem;flex-shrink:0" onclick="Store.toggleWishlist(PRODUCTS.find(p=>p.id===${product.id}));renderProduct({id:'${product.id}'})">${inWishlist ? '♥' : '♡'}</button>
          </div>

          <div class="product-tabs">
            <div class="tab-headers">
              <button class="tab-header active" onclick="switchTab(this,0)">Description</button>
              <button class="tab-header" onclick="switchTab(this,1)">Specifications</button>
              <button class="tab-header" onclick="switchTab(this,2)">Reviews</button>
            </div>
            <div class="tab-content">
              <div class="tab-panel active">
                <p style="color:var(--clr-text-secondary);line-height:1.8">${product.description} Crafted with meticulous attention to detail, this piece represents the pinnacle of quality and design. Each item undergoes rigorous quality control to ensure it meets our exacting standards.</p>
              </div>
              <div class="tab-panel">
                <table class="specs-table">
                  ${Object.entries(product.specs).map(([k,v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
                </table>
              </div>
              <div class="tab-panel">
                <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
                  <span style="font-size:2rem;font-weight:700">${product.rating}</span>
                  ${generateStarsSimple(product.rating)}
                  <span style="color:var(--clr-text-secondary);font-size:0.875rem">${product.reviews} reviews</span>
                </div>
                <div style="color:var(--clr-text-secondary);font-size:0.875rem;font-style:italic">Customer reviews will appear here.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      ${related.length ? `
        <div class="related-section">
          <div class="section-header">
            <h2>You May Also Like</h2>
          </div>
          <div class="related-grid stagger">
            ${related.map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  window._selectedSize = product.sizes[0] || null;
  window._selectedColor = product.colors[0] || null;
}

function switchTab(el, idx) {
  el.parentElement.querySelectorAll('.tab-header').forEach(h => h.classList.remove('active'));
  el.classList.add('active');
  const panels = el.closest('.product-tabs').querySelectorAll('.tab-panel');
  panels.forEach((p, i) => p.classList.toggle('active', i === idx));
}
