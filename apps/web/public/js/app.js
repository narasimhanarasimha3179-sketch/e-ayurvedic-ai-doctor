// Single-Page Application Router & Master Bootstrapper
window.Router = {
  currentPage: 'home',
  routes: {
    'home': window.HomePage,
    'ai-doctor': window.AiDoctorPage,
    'prakriti': window.PrakritiPage,
    'symptoms': window.SymptomsPage,
    'doctors': window.DoctorsPage,
    'solutions': window.SolutionsPage,
    'medicines': window.MedicinesPage,
    'plants': window.PlantsPage,
    'articles': window.ArticlesPage,
    'video-room': window.VideoRoomPage,
    'patient-dashboard': window.PatientDashboardPage,
    'doctor-dashboard': window.DoctorDashboardPage,
    'admin-dashboard': window.AdminDashboardPage,
  },

  init() {
    window.addEventListener('hashchange', () => this.handleHashChange());
    window.addEventListener('auth:expired', () => {
      alert('Your session has expired. Please sign in again.');
      window.Navbar.updateUserDisplay();
      window.AuthModal.open('login');
    });

    this.handleHashChange();
  },

  handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'home';
    this.navigate(hash, false);
  },

  async navigate(pageName, updateHash = true) {
    if (!this.routes[pageName]) pageName = 'home';
    this.currentPage = pageName;

    if (updateHash) {
      window.location.hash = pageName;
    }

    // Update active nav link
    document.querySelectorAll('.app-header .nav-link').forEach((link) => {
      link.classList.remove('active');
    });

    const activeLink = document.querySelector(`.app-header a[onclick*="'${pageName}'"]`);
    if (activeLink) activeLink.classList.add('active');

    // Render Page
    const pageObj = this.routes[pageName];
    const appMain = document.getElementById('app-main');

    if (pageObj && appMain) {
      window.scrollTo(0, 0);
      appMain.innerHTML = await pageObj.render();
      if (pageObj.afterRender) {
        await pageObj.afterRender();
      }
    }
  },

  refresh() {
    // Re-render header and current page
    document.getElementById('header-root').innerHTML = window.Navbar.render();
    document.getElementById('footer-root').innerHTML = window.Footer.render();
    this.navigate(this.currentPage, false);
  },
};

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('header-root').innerHTML = window.Navbar.render();
  document.getElementById('footer-root').innerHTML = window.Footer.render();
  window.Router.init();
});
