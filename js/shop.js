// LUXE — Shop Page
function renderShop(params) {
  const app = document.getElementById('app');
  // Parse query params from hash
  const hashParts = window.location.hash.split('?');
  const urlParams = new URLSearchParams(hashParts[1] || '');
  const initialCat = urlParams.get('cat') || '';

  app.innerHTML = `
    <div class="shop-page container">
      <div class="shop-header">
        <div>
          <h1>Shop</h1>
          <span class="result-count" id="result-count"></span>
        </div>
        <div class="shop-controls">
          <button class="btn btn-outline btn-sm mobile-filter-btn" id="mobile-filter-toggle">☰ Filters</button>
          <div class="shop-search">
            <span class="search-icon">🔍</span>
            <input type="text" id="shop-search-input" placeholder="Search products...">
          </div>
          <select class="sort-select" id="shop-sort">
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>
      <div id="active-filters-bar"></div>
      <div class="shop-layout">
        <aside class="shop-sidebar" id="shop-sidebar">
          <div class="filter-section">
            <div class="filter-title">Category</div>
            <div class="filter-options" id="cat-filters">
              <div class="filter-option ${!initialCat ? 'active' : ''}" data-cat="">
                <span class="filter-checkbox">${!initialCat ? '✓' : ''}</span> All
                <span class="filter-count">${PRODUCTS.length}</span>
              </div>
              ${CATEGORIES.map(c => {
                const count = PRODUCTS.filter(p => p.category === c.id).length;
                return `<div class="filter-option ${initialCat === c.id ? 'active' : ''}" data-cat="${c.id}">
                  <span class="filter-checkbox">${initialCat === c.id ? '✓' : ''}</span> ${c.name}
                  <span class="filter-count">${count}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="filter-section">
            <div class="filter-title">Price Range</div>
            <div class="price-range-display"><span id="price-min-label">$0</span><span id="price-max-label">$1,300</span></div>
            <input type="range" class="price-slider" id="price-slider" min="0" max="1300" value="1300" step="10">
          </div>
          <div class="filter-section">
            <div class="filter-title">Rating</div>
            <div class="filter-options" id="rating-filters">
              ${[4,3,2,1].map(r => `
                <div class="filter-option" data-rating="${r}">
                  <span class="filter-checkbox"></span>
                  <span class="stars">${'★'.repeat(r)}${'☆'.repeat(5-r)}</span>
                  <span style="font-size:0.75rem;color:var(--clr-text-tertiary)">& up</span>
                </div>
              `).join('')}
            </div>
          </div>
          <button class="btn btn-ghost btn-sm" style="margin-top:var(--sp-4);width:100%" onclick="resetShopFilters()">Clear All Filters</button>
        </aside>
        <div>
          <div class="products-grid" id="products-grid"></div>
          <div class="empty-state" id="no-results" style="display:none">
            <div class="empty-state-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button class="btn btn-outline" onclick="resetShopFilters()">Clear Filters</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // State
  let filters = { category: initialCat, maxPrice: 1300, minRating: 0, search: '' };

  function applyFilters() {
    let filtered = PRODUCTS.filter(p => {
      if (filters.category && p.category !== filters.category) return false;
      if (p.price > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });

    // Sort
    const sort = document.getElementById('shop-sort').value;
    if (sort === 'price-low') filtered.sort((a,b) => a.price - b.price);
    else if (sort === 'price-high') filtered.sort((a,b) => b.price - a.price);
    else if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
    else if (sort === 'newest') filtered.sort((a,b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));

    const grid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    document.getElementById('result-count').textContent = `${filtered.length} products`;

    if (filtered.length === 0) {
      grid.style.display = 'none';
      noResults.style.display = '';
    } else {
      grid.style.display = '';
      noResults.style.display = 'none';
      grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
    }

    // Active filters bar
    const bar = document.getElementById('active-filters-bar');
    const tags = [];
    if (filters.category) {
      const cat = CATEGORIES.find(c => c.id === filters.category);
      tags.push(`<span class="active-filter-tag">${cat?.name}<button onclick="document.querySelector('[data-cat=\\'\\']').click()">✕</button></span>`);
    }
    if (filters.maxPrice < 1300) tags.push(`<span class="active-filter-tag">Under ${formatCurrency(filters.maxPrice)}<button onclick="document.getElementById('price-slider').value=1300;document.getElementById('price-slider').dispatchEvent(new Event('input'))">✕</button></span>`);
    if (filters.minRating > 0) tags.push(`<span class="active-filter-tag">${filters.minRating}★ & up<button onclick="document.querySelectorAll('#rating-filters .filter-option').forEach(o=>o.classList.remove('active'));filters.minRating=0;applyFilters();">✕</button></span>`);
    bar.innerHTML = tags.length ? `<div class="active-filters">${tags.join('')}<span class="clear-filters" onclick="resetShopFilters()">Clear all</span></div>` : '';
  }

  window.resetShopFilters = function() {
    filters = { category: '', maxPrice: 1300, minRating: 0, search: '' };
    document.getElementById('shop-search-input').value = '';
    document.getElementById('price-slider').value = 1300;
    document.getElementById('price-max-label').textContent = '$1,300';
    document.querySelectorAll('#cat-filters .filter-option').forEach((o,i) => {
      o.classList.toggle('active', i === 0);
      o.querySelector('.filter-checkbox').textContent = i === 0 ? '✓' : '';
    });
    document.querySelectorAll('#rating-filters .filter-option').forEach(o => { o.classList.remove('active'); o.querySelector('.filter-checkbox').textContent = ''; });
    applyFilters();
  };

  // Event listeners
  document.querySelectorAll('#cat-filters .filter-option').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('#cat-filters .filter-option').forEach(o => { o.classList.remove('active'); o.querySelector('.filter-checkbox').textContent = ''; });
      el.classList.add('active');
      el.querySelector('.filter-checkbox').textContent = '✓';
      filters.category = el.dataset.cat;
      applyFilters();
    });
  });

  document.getElementById('price-slider').addEventListener('input', (e) => {
    filters.maxPrice = parseInt(e.target.value);
    document.getElementById('price-max-label').textContent = formatCurrency(filters.maxPrice);
    applyFilters();
  });

  document.querySelectorAll('#rating-filters .filter-option').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('#rating-filters .filter-option').forEach(o => { o.classList.remove('active'); o.querySelector('.filter-checkbox').textContent = ''; });
      el.classList.add('active');
      el.querySelector('.filter-checkbox').textContent = '✓';
      filters.minRating = parseInt(el.dataset.rating);
      applyFilters();
    });
  });

  document.getElementById('shop-search-input').addEventListener('input', debounce((e) => {
    filters.search = e.target.value;
    applyFilters();
  }, 200));

  document.getElementById('shop-sort').addEventListener('change', () => applyFilters());

  document.getElementById('mobile-filter-toggle')?.addEventListener('click', () => {
    document.getElementById('shop-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay')?.classList.toggle('active');
  });

  applyFilters();
}
