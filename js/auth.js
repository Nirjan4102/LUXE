// LUXE — Auth Modal
function openAuthModal() {
  document.getElementById('auth-modal').classList.add('open');
  document.body.classList.add('no-scroll');
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
  document.body.classList.remove('no-scroll');
}

function initAuth() {
  document.getElementById('auth-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'auth-modal') closeAuthModal();
  });

  document.getElementById('auth-close-btn')?.addEventListener('click', closeAuthModal);

  // Tab switching
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const mode = tab.dataset.mode;
      renderAuthForm(mode);
    });
  });

  renderAuthForm('login');
}

function renderAuthForm(mode) {
  const container = document.getElementById('auth-form-container');
  if (!container) return;

  if (mode === 'login') {
    container.innerHTML = `
      <form class="auth-form" onsubmit="event.preventDefault();handleLogin()">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" type="email" id="auth-email" placeholder="you@example.com" required>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input class="form-input" type="password" id="auth-pass" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary btn-lg">Sign In</button>
      </form>
    `;
  } else {
    container.innerHTML = `
      <form class="auth-form" onsubmit="event.preventDefault();handleRegister()">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input class="form-input" type="text" id="auth-name" placeholder="John Doe" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" type="email" id="auth-email" placeholder="you@example.com" required>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input class="form-input" type="password" id="auth-pass" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary btn-lg">Create Account</button>
      </form>
    `;
  }
}

function handleLogin() {
  const email = document.getElementById('auth-email').value.trim();
  const pass = document.getElementById('auth-pass').value.trim();
  if (!email || !pass) { showToast('Please fill in all fields', 'error'); return; }
  const name = email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  Store.login(email, name);
  closeAuthModal();
}

function handleRegister() {
  const name = document.getElementById('auth-name').value.trim();
  const email = document.getElementById('auth-email').value.trim();
  const pass = document.getElementById('auth-pass').value.trim();
  if (!name || !email || !pass) { showToast('Please fill in all fields', 'error'); return; }
  Store.register(email, name);
  closeAuthModal();
}
