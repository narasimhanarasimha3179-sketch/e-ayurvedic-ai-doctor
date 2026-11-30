// Header Navbar Component with Dynamic Role Support, Cart Trigger & Multilingual Switcher
window.Navbar = {
  render() {
    const t = (k) => window.I18n.t(k);
    const lang = window.I18n.getLanguage();
    const user = window.ApiClient.getUser();
    const cartCount = window.Cart ? window.Cart.getCount() : 0;

    return `
      <header class="app-header" style="box-shadow: 0 2px 10px rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 1000; background: #ffffff;">
        <div class="container flex justify-between items-center" style="height: 70px;">
          <!-- Logo & Brand -->
          <div class="flex items-center gap-3 cursor-pointer" onclick="Router.navigate('home')">
            <img src="assets/logo.svg" alt="E-Ayurveda Logo" style="width: 42px; height: 42px; border-radius: 10px; box-shadow: 0 2px 8px rgba(27,94,32,0.18);" />
            <div>
              <span style="font-size: 19px; font-weight: 800; color: #1b5e20; letter-spacing: -0.5px;">E-AYURVEDA</span>
              <span style="font-size: 11px; display: block; color: #526356; font-weight: 600; text-transform: uppercase;">AI Telemedicine & Hospital System</span>
            </div>
          </div>

          <!-- Navigation Links (Desktop) -->
          <nav class="flex items-center gap-1">
            <a class="nav-link" onclick="Router.navigate('home')">${t('nav.home')}</a>
            <a class="nav-link" onclick="Router.navigate('ai-doctor')">🤖 ${t('nav.aiDoctor')}</a>
            <a class="nav-link" onclick="Router.navigate('solutions')">🌿 ${t('nav.solutions')}</a>
            <a class="nav-link" onclick="Router.navigate('prakriti')">⚖️ ${t('nav.prakriti')}</a>
            <a class="nav-link" onclick="Router.navigate('symptoms')">🩺 ${t('nav.symptoms')}</a>
            <a class="nav-link" onclick="Router.navigate('doctors')">👨‍⚕️ ${t('nav.doctors')}</a>
            <a class="nav-link" onclick="Router.navigate('medicines')">🏺 ${t('nav.medicines')}</a>
            <a class="nav-link" onclick="Router.navigate('plants')">🌱 ${t('nav.plants')}</a>
            <a class="nav-link" onclick="Router.navigate('articles')">📰 ${t('nav.articles')}</a>
          </nav>

          <!-- Right Controls: Cart, Language Switcher & User Account -->
          <div class="flex items-center gap-3">
            <!-- Shopping Cart Button -->
            <button class="btn btn-sm btn-outline flex items-center gap-1" onclick="Cart.openDrawer()" style="padding: 6px 12px; font-weight: 700; border-color: #2e7d32; color: #1b5e20;">
              <span>🛒</span>
              <span class="cart-count-badge" style="background: #1b5e20; color: #fff; padding: 1px 6px; border-radius: 10px; font-size: 11px; font-weight: 800;">
                ${cartCount}
              </span>
            </button>

            <!-- Language Selector -->
            <select class="select" style="padding: 6px 10px; font-size: 13px; width: 110px;" onchange="Navbar.changeLanguage(this.value)">
              <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
              <option value="hi" ${lang === 'hi' ? 'selected' : ''}>हिन्दी</option>
              <option value="kn" ${lang === 'kn' ? 'selected' : ''}>ಕನ್ನಡ</option>
            </select>

            <!-- User Auth Controls -->
            <div id="nav-user-controls" class="flex items-center gap-2">
              ${this.renderUserControls(user)}
            </div>
          </div>
        </div>
      </header>
    `;
  },

  renderUserControls(user) {
    if (!user) {
      return `
        <button class="btn btn-sm btn-outline" onclick="AuthModal.open('login')">
          Sign In
        </button>
        <button class="btn btn-sm btn-primary" onclick="AuthModal.open('register-patient')">
          Register
        </button>
      `;
    }

    let dashboardPage = 'patient-dashboard';
    let roleLabel = 'Patient';
    let roleClass = 'badge-success';

    if (user.role === 'doctor') {
      dashboardPage = 'doctor-dashboard';
      roleLabel = 'Doctor';
      roleClass = 'badge-info';
    } else if (user.role === 'pharmacist') {
      dashboardPage = 'medicines';
      roleLabel = 'Pharmacist';
      roleClass = 'badge-warning';
    } else if (user.role === 'admin') {
      dashboardPage = 'admin-dashboard';
      roleLabel = 'Admin';
      roleClass = 'badge-danger';
    }

    return `
      <div class="flex items-center gap-2">
        <button class="btn btn-sm btn-secondary" onclick="Router.navigate('${dashboardPage}')">
          <span class="badge ${roleClass}" style="font-size: 11px;">${roleLabel}</span>
          ${user.firstName} &rarr;
        </button>
        <button class="btn btn-sm btn-outline" title="Sign Out" onclick="Navbar.logout()">
          Logout
        </button>
      </div>
    `;
  },

  updateUserDisplay() {
    const user = window.ApiClient.getUser();
    const container = document.getElementById('nav-user-controls');
    if (container) {
      container.innerHTML = this.renderUserControls(user);
    }
  },

  changeLanguage(lang) {
    window.I18n.setLanguage(lang);
    Router.refresh();
  },

  logout() {
    try {
      if (window.ApiClient) {
        if (typeof window.ApiClient.clearAuth === 'function') window.ApiClient.clearAuth();
        if (typeof window.ApiClient.clearTokens === 'function') window.ApiClient.clearTokens();
      }
    } catch (e) {
      console.warn('Logout cleanup notice:', e);
    }
    localStorage.removeItem('ayur_access_token');
    localStorage.removeItem('ayur_refresh_token');
    localStorage.removeItem('ayur_user');
    this.updateUserDisplay();
    Router.navigate('home');
  },
};
