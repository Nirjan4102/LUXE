// LUXE — Homepage
function renderHome() {
  const app = document.getElementById('app');
  const featured = PRODUCTS.filter(p => p.badge || p.new).slice(0, 8);
  const catImages = {
    fashion: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop',
    electronics: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=500&fit=crop',
    accessories: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=500&fit=crop',
    home: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&h=500&fit=crop'
  };

  app.innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop" alt="LUXE Hero">
      </div>
      <div class="hero-glow"></div>
      <div class="container hero-content">
        <div class="hero-tag tag"><span class="dot"></span> New Collection 2026</div>
        <h1>Discover <span>Luxury</span><br>Redefined</h1>
        <p class="hero-desc">Curated premium essentials for the discerning individual. Timeless quality meets contemporary elegance.</p>
        <div class="hero-buttons">
          <a href="#/shop" class="btn btn-primary btn-lg">Shop Collection</a>
          <a href="#/shop" class="btn btn-outline btn-lg">Explore</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><h3>2K+</h3><p>Happy Clients</p></div>
          <div class="hero-stat"><h3>500+</h3><p>Premium Items</p></div>
          <div class="hero-stat"><h3>99%</h3><p>Satisfaction</p></div>
        </div>
      </div>
    </section>

    <!-- Marquee -->
    <div class="marquee-section">
      <div class="marquee-track">
        ${['Free Shipping Worldwide','Premium Quality','Handcrafted Excellence','Sustainable Luxury','Exclusive Collections','Free Shipping Worldwide','Premium Quality','Handcrafted Excellence','Sustainable Luxury','Exclusive Collections'].map(t => `<span class="marquee-item"><span class="dot"></span>${t}</span>`).join('')}
      </div>
    </div>

    <!-- Categories -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag tag">Browse</span>
          <h2>Shop by Category</h2>
          <p>Explore our carefully curated collections</p>
        </div>
        <div class="categories-grid stagger">
          ${CATEGORIES.map(c => `
            <div class="category-card animate-fade-in-up" onclick="Router.navigate('/shop?cat=${c.id}')">
              <img src="${catImages[c.id]}" alt="${c.name}" loading="lazy">
              <div class="category-card-overlay">
                <span class="category-card-icon">${c.icon}</span>
                <h3>${c.name}</h3>
                <p>${c.description}</p>
                <span class="explore-link">Explore →</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" style="background:var(--clr-bg-secondary)">
      <div class="container">
        <div class="section-header">
          <span class="section-tag tag">Curated</span>
          <h2>Featured Products</h2>
          <p>Our editors' picks of the season's finest</p>
        </div>
        <div class="featured-grid stagger">
          ${featured.map(p => renderProductCard(p)).join('')}
        </div>
        <div style="text-align:center;margin-top:var(--sp-10)">
          <a href="#/shop" class="btn btn-outline">View All Products</a>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag tag">Reviews</span>
          <h2>What Our Clients Say</h2>
          <p>Trusted by thousands of discerning customers</p>
        </div>
        <div class="testimonials-grid stagger">
          ${TESTIMONIALS.map(t => `
            <div class="testimonial-card glass-card animate-fade-in-up">
              <div class="stars" style="justify-content:center;margin-bottom:1rem;font-size:1.125rem;">${'★'.repeat(t.rating)}</div>
              <blockquote>"${t.text}"</blockquote>
              <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar">
              <div class="t-name">${t.name}</div>
              <div class="t-role">${t.role}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section-sm">
      <div class="container">
        <div class="newsletter-section">
          <h2>Join the <span class="text-gold">LUXE</span> Circle</h2>
          <p>Subscribe for exclusive access to new arrivals, private sales, and styling tips.</p>
          <form class="newsletter-form" onsubmit="event.preventDefault();showToast('Welcome to the LUXE Circle!');this.reset();">
            <input type="email" placeholder="Enter your email" required class="form-input">
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderProductCard(product) {
  const inWishlist = Store.isInWishlist(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.price);
  const cat = CATEGORIES.find(c => c.id === product.category);

  return `
    <div class="product-card animate-fade-in-up">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-card-badge tag">${product.badge}</span>` : ''}
        <div class="product-card-actions">
          <button onclick="event.stopPropagation();Store.toggleWishlist(PRODUCTS.find(p=>p.id===${product.id}))" class="${inWishlist ? 'wishlisted' : ''}" title="Wishlist">${inWishlist ? '♥' : '♡'}</button>
          <button onclick="event.stopPropagation();Router.navigate('/product/${product.id}')" title="View">👁</button>
        </div>
        <div class="quick-add-btn">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();Store.addToCart(PRODUCTS.find(p=>p.id===${product.id}))">Add to Cart</button>
        </div>
      </div>
      <div class="product-card-info" onclick="Router.navigate('/product/${product.id}')" style="cursor:pointer">
        <div class="product-card-category">${cat ? cat.name : product.category}</div>
        <div class="product-card-name">${product.name}</div>
        ${generateStarsSimple(product.rating)}
        <div class="product-card-bottom">
          <div class="product-card-price">
            <span class="current">${formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}
            ${discount ? `<span class="discount">-${discount}%</span>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}
