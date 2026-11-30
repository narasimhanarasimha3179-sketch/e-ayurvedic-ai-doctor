// Auth Modal Component for Sign In & Role Registrations
window.AuthModal = {
  currentTab: 'login',

  open(tab = 'login') {
    this.currentTab = tab;
    let container = document.getElementById('auth-modal-root');
    if (!container) {
      container = document.createElement('div');
      container.id = 'auth-modal-root';
      document.body.appendChild(container);
    }

    container.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) AuthModal.close()">
        <div class="modal-content" style="max-width: 520px;">
          <!-- Tabs -->
          <div class="flex border-b mb-6" style="border-color: #e5e7eb;">
            <button class="nav-link ${this.currentTab === 'login' ? 'active' : ''}" onclick="AuthModal.switchTab('login')">
              Sign In
            </button>
            <button class="nav-link ${this.currentTab === 'register-patient' ? 'active' : ''}" onclick="AuthModal.switchTab('register-patient')">
              Register as Patient
            </button>
            <button class="nav-link ${this.currentTab === 'register-doctor' ? 'active' : ''}" onclick="AuthModal.switchTab('register-doctor')">
              Doctor Registration
            </button>
          </div>

          <!-- Tab Content Area -->
          <div id="auth-tab-body">
            ${this.renderTabBody()}
          </div>
        </div>
      </div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    const body = document.getElementById('auth-tab-body');
    if (body) body.innerHTML = this.renderTabBody();

    document.querySelectorAll('.modal-content .nav-link').forEach((b) => b.classList.remove('active'));
    event.target.classList.add('active');
  },

  close() {
    const root = document.getElementById('auth-modal-root');
    if (root) root.innerHTML = '';
  },

  renderTabBody() {
    if (this.currentTab === 'login') {
      return `
        <form onsubmit="AuthModal.handleLogin(event)">
          <div class="flex flex-col gap-4">
            <div>
              <label style="font-size: 13px; font-weight: 600;">Email Address</label>
              <input type="email" id="login-email" class="input" placeholder="user@e-ayurveda.health" required />
            </div>
            <div>
              <label style="font-size: 13px; font-weight: 600;">Password</label>
              <input type="password" id="login-password" class="input" placeholder="••••••••" required />
            </div>

            <!-- Demo Credentials Quick Fill -->
            <div style="background: #f8fafc; padding: 10px; border-radius: 6px; font-size: 11px; color: #475569;" class="flex flex-col gap-1">
              <strong>Quick Test Credentials:</strong>
              <div class="flex gap-2 flex-wrap">
                <span class="badge badge-info cursor-pointer" onclick="AuthModal.fill('patient@e-ayurveda.health', 'PatientSecure123!')">Demo Patient</span>
                <span class="badge badge-success cursor-pointer" onclick="AuthModal.fill('dr.aarav@e-ayurveda.health', 'DoctorSecure123!')">Verified Doctor</span>
                <span class="badge badge-warning cursor-pointer" onclick="AuthModal.fill('pharma@e-ayurveda.org', 'Pharma123!')">AyurPharmacist</span>
                <span class="badge badge-danger cursor-pointer" onclick="AuthModal.fill('admin@e-ayurveda.health', 'AdminStrongSecurePassword2026!')">Administrator</span>
              </div>
            </div>

            <button type="submit" class="btn btn-primary w-full mt-2" id="login-submit-btn">
              Sign In to Platform &rarr;
            </button>
          </div>
        </form>
      `;
    }

    if (this.currentTab === 'register-patient') {
      return `
        <form onsubmit="AuthModal.handleRegisterPatient(event)">
          <div class="flex flex-col gap-3">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label style="font-size: 12px; font-weight: 600;">First Name</label>
                <input type="text" id="reg-pat-first" class="input" placeholder="Arjun" required />
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">Last Name</label>
                <input type="text" id="reg-pat-last" class="input" placeholder="Sharma" required />
              </div>
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600;">Email Address</label>
              <input type="email" id="reg-pat-email" class="input" placeholder="arjun@example.com" required />
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600;">Mobile Phone</label>
              <input type="tel" id="reg-pat-phone" class="input" placeholder="+91 98765 43210" required />
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600;">Password (Min 8 chars, 1 uppercase, 1 number)</label>
              <input type="password" id="reg-pat-pass" class="input" placeholder="Password123!" required />
            </div>
            <button type="submit" class="btn btn-primary w-full mt-3">
              Create Patient Account &rarr;
            </button>
          </div>
        </form>
      `;
    }

    if (this.currentTab === 'register-doctor') {
      return `
        <form onsubmit="AuthModal.handleRegisterDoctor(event)">
          <div class="flex flex-col gap-3">
            <div class="badge badge-warning" style="font-size: 11px;">
              Doctor accounts require administrative verification before consultations can be taken.
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label style="font-size: 12px; font-weight: 600;">First Name</label>
                <input type="text" id="reg-doc-first" class="input" placeholder="Dr. Rajesh" required />
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">Last Name</label>
                <input type="text" id="reg-doc-last" class="input" placeholder="Hegde" required />
              </div>
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600;">Professional Email</label>
              <input type="email" id="reg-doc-email" class="input" placeholder="dr.rajesh@clinic.com" required />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label style="font-size: 12px; font-weight: 600;">Medical Registration Number</label>
                <input type="text" id="reg-doc-regno" class="input" placeholder="AYUSH-KA-2019-1234" required />
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">State Medical Council</label>
                <input type="text" id="reg-doc-council" class="input" placeholder="Karnataka Board" required />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label style="font-size: 12px; font-weight: 600;">Primary Specialization</label>
                <select id="reg-doc-spec" class="select">
                  <option value="Kayachikitsa (Internal Medicine)">Kayachikitsa</option>
                  <option value="Panchakarma (Detoxification)">Panchakarma</option>
                  <option value="Dravyaguna (Herbal Pharmacology)">Dravyaguna</option>
                  <option value="Shalya Tantra (Surgical)">Shalya Tantra</option>
                </select>
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">Consultation Fee (₹)</label>
                <input type="number" id="reg-doc-fee" class="input" value="400" required />
              </div>
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600;">Password</label>
              <input type="password" id="reg-doc-pass" class="input" placeholder="DoctorPass123!" required />
            </div>
            <button type="submit" class="btn btn-primary w-full mt-2">
              Submit Doctor Application &rarr;
            </button>
          </div>
        </form>
      `;
    }
  },

  fill(email, pass) {
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = pass;
  },

  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
      const response = await window.ApiClient.login({ email, password });
      const { user, accessToken, refreshToken } = response.data;

      window.ApiClient.setTokens(accessToken, refreshToken);
      window.ApiClient.setUser(user);

      this.close();
      window.Navbar.updateUserDisplay();

      // Navigate to respective dashboard
      if (user.role === 'admin') Router.navigate('admin-dashboard');
      else if (user.role === 'doctor') Router.navigate('doctor-dashboard');
      else if (user.role === 'pharmacist') Router.navigate('medicines');
      else Router.navigate('patient-dashboard');
    } catch (err) {
      alert(`Login failed: ${err.message}`);
    }
  },

  async handleRegisterPatient(e) {
    e.preventDefault();
    const firstName = document.getElementById('reg-pat-first').value;
    const lastName = document.getElementById('reg-pat-last').value;
    const email = document.getElementById('reg-pat-email').value;
    const phoneNumber = document.getElementById('reg-pat-phone').value;
    const password = document.getElementById('reg-pat-pass').value;

    try {
      const response = await window.ApiClient.registerPatient({
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
      });

      const { user, accessToken, refreshToken } = response.data;
      window.ApiClient.setTokens(accessToken, refreshToken);
      window.ApiClient.setUser(user);

      alert('Patient account registered successfully!');
      this.close();
      window.Navbar.updateUserDisplay();
      Router.navigate('patient-dashboard');
    } catch (err) {
      alert(`Registration failed: ${err.message}`);
    }
  },

  async handleRegisterDoctor(e) {
    e.preventDefault();
    const firstName = document.getElementById('reg-doc-first').value;
    const lastName = document.getElementById('reg-doc-last').value;
    const email = document.getElementById('reg-doc-email').value;
    const medicalRegistrationNumber = document.getElementById('reg-doc-regno').value;
    const stateMedicalCouncil = document.getElementById('reg-doc-council').value;
    const specializations = [document.getElementById('reg-doc-spec').value];
    const consultationFee = parseInt(document.getElementById('reg-doc-fee').value, 10);
    const password = document.getElementById('reg-doc-pass').value;

    try {
      await window.ApiClient.registerDoctor({
        firstName,
        lastName,
        email,
        phoneNumber: '+91 99000 11223',
        medicalRegistrationNumber,
        stateMedicalCouncil,
        yearOfRegistration: 2018,
        specializations,
        experienceYears: 6,
        bio: 'Certified Ayurvedic consultant specializing in classical treatments and patient-centric therapies.',
        consultationFee,
        languagesSpoken: ['English', 'Hindi'],
        password,
      });

      alert('Doctor application submitted! Your credentials are now pending verification by an administrator.');
      this.close();
      this.open('login');
    } catch (err) {
      alert(`Doctor registration failed: ${err.message}`);
    }
  },
};
