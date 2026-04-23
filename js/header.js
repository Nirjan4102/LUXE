// LUXE — Header Logic
function initHeader() {
  const header = document.querySelector('.site-header');
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.main-nav');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    document.querySelector('.scroll-top-btn')?.classList.toggle('visible', window.scrollY > 400);
  });

  // Mobile menu
  mobileBtn?.addEventListener('click', () => {
    mobileBtn.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });

  // Close mobile nav on link click
  nav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileBtn?.classList.remove('active');
      nav.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });

  // Search overlay
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  searchBtn?.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    document.body.classList.add('no-scroll');
    setTimeout(() => searchInput?.focus(), 200);
  });

  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }
  });

  searchInput?.addEventListener('input', debounce((e) => {
    const q = e.target.value.toLowerCase().trim();
    if (q.length < 2) { searchResults.innerHTML = ''; searchResults.style.display = 'none'; return; }
    const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q));
    if (results.length === 0) {
      searchResults.innerHTML = '<div style="padding:1rem;color:var(--clr-text-tertiary);font-size:0.875rem;">No products found</div>';
    } else {
      searchResults.innerHTML = results.slice(0, 6).map(p => `
        <div class="search-result-item" onclick="searchOverlay.classList.remove('open');document.body.classList.remove('no-scroll');Router.navigate('/product/${p.id}')">
          <img src="${p.image}" alt="${p.name}">
          <div class="sr-info"><h4>${p.name}</h4><span>${formatCurrency(p.price)}</span></div>
        </div>
      `).join('');
    }
    searchResults.style.display = 'block';
  }, 200));

  // User dropdown
  const userBtn = document.getElementById('user-btn');
  const userDropdown = document.getElementById('user-dropdown');
  userBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!Store.getUser()) { openAuthModal(); return; }
    userDropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => userDropdown?.classList.remove('open'));

  // Scroll to top
  document.querySelector('.scroll-top-btn')?.addEventListener('click', scrollToTop);

  updateHeaderUI();
  Store.subscribe(updateHeaderUI);
}

function updateHeaderUI() {
  const count = Store.getCartCount();
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);
  }
  const user = Store.getUser();
  const userBtn = document.getElementById('user-btn');
  const dropdown = document.getElementById('user-dropdown');
  if (userBtn) {
    userBtn.innerHTML = user ? user.name.charAt(0).toUpperCase() : '👤';
    userBtn.style.fontSize = user ? 'var(--fs-sm)' : '';
    userBtn.style.fontWeight = user ? 'var(--fw-bold)' : '';
    if (user) {
      userBtn.style.background = 'var(--clr-gold-glow)';
      userBtn.style.color = 'var(--clr-gold)';
    } else {
      userBtn.style.background = '';
      userBtn.style.color = '';
    }
  }
  if (dropdown) {
    dropdown.innerHTML = user ? `
      <div style="padding:0.5rem 0.75rem;font-size:0.75rem;color:var(--clr-text-tertiary);text-transform:uppercase;letter-spacing:0.1em;">Signed in as</div>
      <div style="padding:0.25rem 0.75rem 0.5rem;font-weight:600;font-size:0.875rem;border-bottom:1px solid var(--clr-border);margin-bottom:0.25rem;">${user.name}</div>
      <button onclick="Router.navigate('/wishlist');document.getElementById('user-dropdown').classList.remove('open')">♡ Wishlist</button>
      <button onclick="Store.logout();document.getElementById('user-dropdown').classList.remove('open')">Sign Out</button>
    ` : '';
  }

  // Update active nav link
  const hash = window.location.hash.slice(1) || '/';
  document.querySelectorAll('.main-nav a').forEach(a => {
    const href = a.getAttribute('href')?.replace('#', '') || '/';
    a.classList.toggle('active', hash === href || (href !== '/' && hash.startsWith(href)));
  });
}
