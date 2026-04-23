// ============================================
// LUXE — Hash-Based SPA Router
// ============================================

const Router = {
  routes: {},
  currentPage: null,

  register(path, handler) {
    this.routes[path] = handler;
  },

  init() {
    window.addEventListener('hashchange', () => this._resolve());
    this._resolve();
  },

  navigate(path) {
    window.location.hash = path;
  },

  _resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const app = document.getElementById('app');

    // Match routes
    let handler = null;
    let params = {};

    for (const [pattern, h] of Object.entries(this.routes)) {
      const regex = new RegExp('^' + pattern.replace(/:\w+/g, '([\\w-]+)') + '$');
      const match = hash.match(regex);
      if (match) {
        handler = h;
        const paramNames = (pattern.match(/:(\w+)/g) || []).map(p => p.slice(1));
        paramNames.forEach((name, i) => { params[name] = match[i + 1]; });
        break;
      }
    }

    if (!handler) {
      handler = this.routes['/'] || (() => { app.innerHTML = '<div class="container section"><h1>Page Not Found</h1></div>'; });
    }

    // Page transition
    app.classList.remove('page-enter');
    app.style.opacity = '0';

    setTimeout(() => {
      scrollToTop();
      handler(params);
      app.style.opacity = '';
      app.classList.add('page-enter');
      this.currentPage = hash;
    }, 150);
  }
};
