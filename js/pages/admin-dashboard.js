// Administrator Control Dashboard
window.AdminDashboardPage = {
  metrics: null,
  pendingDoctors: [],
  usersList: [],
  auditLogs: [],

  async render() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'admin') {
      return `
        <div class="container" style="padding: 60px 20px; text-align: center;">
          <div class="card max-w-md mx-auto" style="max-width: 480px; margin: 0 auto; border-top: 4px solid #b91c1c;">
            <h2 style="font-size: 20px; font-weight: 700; color: #b91c1c;">Administrator Privileges Required</h2>
            <p style="color: #6b7280; font-size: 14px; margin: 12px 0;">Sign in with your system administrator credentials to access the central management console.</p>
            <button class="btn btn-primary" onclick="AuthModal.open('login')">Admin Sign In &rarr;</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="container" style="padding: 40px 20px;">
        <!-- Header Banner -->
        <div class="card mb-6 flex justify-between items-center flex-wrap gap-4" style="border-left: 5px solid #dc2626;">
          <div>
            <div class="badge badge-danger mb-1">System Administration</div>
            <h1 style="font-size: 26px; font-weight: 800; color: #991b1b;">
              Platform Control Center
            </h1>
            <p style="color: #4b5563; font-size: 14px; margin-top: 2px;">
              Live telemetry calculated directly from database records: Doctor verification gate, user accounts, and security audit logs.
            </p>
          </div>

          <button class="btn btn-outline" onclick="AdminDashboardPage.afterRender()">
            🔄 Refresh Metrics
          </button>
        </div>

        <!-- Metric KPI Cards -->
        <div class="grid grid-cols-4 gap-6 mb-8" id="admin-kpi-grid">
          <div class="card text-center"><em>Loading telemetry...</em></div>
        </div>

        <!-- Section 1: Pending Doctor Verification Gate -->
        <div class="card mb-8" style="border-top: 4px solid #ea580c;">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h3 style="font-size: 18px; font-weight: 700; color: #c2410c;">Doctor Credential Verification Gate</h3>
              <p style="font-size: 13px; color: #6b7280;">Doctors must be verified by admin before they can conduct telemedicine consultations.</p>
            </div>
            <span class="badge badge-warning" id="pending-doc-count">0 Pending</span>
          </div>

          <div id="pending-doctors-list">
            <em>Checking pending applications...</em>
          </div>
        </div>

        <!-- Section 2: Platform Users Management -->
        <div class="card mb-8">
          <div class="flex justify-between items-center mb-4">
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">User Account Management</h3>
            <span class="badge badge-info" id="users-count-badge">Users List</span>
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;" id="admin-users-table">
              <thead>
                <tr style="border-bottom: 2px solid #e5e7eb; color: #475569;">
                  <th style="padding: 10px;">Name</th>
                  <th style="padding: 10px;">Email</th>
                  <th style="padding: 10px;">Role</th>
                  <th style="padding: 10px;">Status</th>
                  <th style="padding: 10px; text-align: right;">Action</th>
                </tr>
              </thead>
              <tbody id="admin-users-tbody">
                <tr><td colspan="5" style="padding: 20px; text-align: center;">Loading users...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 3: Security & Telemedicine Audit Logs -->
        <div class="card">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h3 style="font-size: 18px; font-weight: 700; color: #334155;">Security & Audit Logs</h3>
              <p style="font-size: 12px; color: #64748b;">Compliant immutable security log tracking telemedicine access, logins, and approvals.</p>
            </div>
            <span class="badge badge-success">Live Auditing</span>
          </div>

          <div style="overflow-x: auto; max-height: 340px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; text-align: left;">
              <thead>
                <tr style="border-bottom: 2px solid #e5e7eb; color: #475569;">
                  <th style="padding: 8px;">Timestamp</th>
                  <th style="padding: 8px;">Action</th>
                  <th style="padding: 8px;">Actor Role</th>
                  <th style="padding: 8px;">Resource</th>
                  <th style="padding: 8px;">IP Address</th>
                </tr>
              </thead>
              <tbody id="admin-audit-tbody">
                <tr><td colspan="5" style="padding: 20px; text-align: center;">Loading audit logs...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  async afterRender() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'admin') return;

    try {
      const [metricsRes, pendingRes, usersRes, logsRes] = await Promise.all([
        window.ApiClient.getAdminDashboard(),
        window.ApiClient.getPendingDoctors(),
        window.ApiClient.getUsers(),
        window.ApiClient.getAuditLogs(),
      ]);

      this.metrics = metricsRes.data;
      this.pendingDoctors = pendingRes.data || [];
      this.usersList = usersRes.data || [];
      this.auditLogs = logsRes.data || [];

      this.renderKPIs();
      this.renderPendingDoctors();
      this.renderUsers();
      this.renderAuditLogs();
    } catch (err) {
      console.error('Error loading admin dashboard:', err);
    }
  },

  renderKPIs() {
    const container = document.getElementById('admin-kpi-grid');
    if (!container || !this.metrics) return;

    const u = this.metrics.users;
    const a = this.metrics.appointments;
    const k = this.metrics.knowledgeBase;

    container.innerHTML = `
      <div class="card" style="border-left: 4px solid #16a34a;">
        <div style="font-size: 11px; color: #6b7280; font-weight: 700; text-transform: uppercase;">Patients</div>
        <div style="font-size: 26px; font-weight: 800; color: #15803d; margin-top: 4px;">${u.totalPatients}</div>
        <div style="font-size: 12px; color: #4b5563; margin-top: 2px;">Registered Users</div>
      </div>

      <div class="card" style="border-left: 4px solid #0284c7;">
        <div style="font-size: 11px; color: #6b7280; font-weight: 700; text-transform: uppercase;">Verified Doctors</div>
        <div style="font-size: 26px; font-weight: 800; color: #0369a1; margin-top: 4px;">${u.verifiedDoctors}</div>
        <div style="font-size: 12px; color: #ea580c; font-weight: 600; margin-top: 2px;">${u.pendingDoctors} Pending Approval</div>
      </div>

      <div class="card" style="border-left: 4px solid #d97706;">
        <div style="font-size: 11px; color: #6b7280; font-weight: 700; text-transform: uppercase;">Consultations</div>
        <div style="font-size: 26px; font-weight: 800; color: #b45309; margin-top: 4px;">${a.totalAppointments}</div>
        <div style="font-size: 12px; color: #4b5563; margin-top: 2px;">${a.confirmedAppointments} Confirmed &bull; ${a.completedAppointments} Completed</div>
      </div>

      <div class="card" style="border-left: 4px solid #8b5cf6;">
        <div style="font-size: 11px; color: #6b7280; font-weight: 700; text-transform: uppercase;">Knowledge Catalog</div>
        <div style="font-size: 26px; font-weight: 800; color: #7c3aed; margin-top: 4px;">${k.totalMedicines + k.totalPlants}</div>
        <div style="font-size: 12px; color: #4b5563; margin-top: 2px;">${k.totalMedicines} Medicines &bull; ${k.totalPlants} Plants</div>
      </div>
    `;
  },

  renderPendingDoctors() {
    const container = document.getElementById('pending-doctors-list');
    const badge = document.getElementById('pending-doc-count');
    if (!container) return;

    badge.innerText = `${this.pendingDoctors.length} Pending Approval`;

    if (this.pendingDoctors.length === 0) {
      container.innerHTML = `
        <div style="padding: 20px; background: #f0fdf4; border-radius: 6px; color: #166534; font-size: 14px;">
          ✓ All registered physicians are verified and up to date.
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="flex flex-col gap-3">
        ${this.pendingDoctors
          .map(
            (doc) => `
          <div class="flex justify-between items-center p-3 rounded-lg border flex-wrap gap-3" style="background: #ffffff; border-color: #fdba74;">
            <div>
              <strong style="font-size: 16px; color: #1f2937;">Dr. ${doc.firstName} ${doc.lastName}</strong>
              <div style="font-size: 13px; color: #4b5563; margin-top: 2px;">
                Registration No: <strong>${doc.medicalRegistrationNumber}</strong> &bull; Council: ${doc.stateMedicalCouncil} (${doc.yearOfRegistration})
              </div>
              <div style="font-size: 12px; color: #0284c7; margin-top: 2px;">
                Specialization: ${doc.specializations?.join(', ')} &bull; Experience: ${doc.experienceYears} Years
              </div>
            </div>

            <div class="flex gap-2">
              <button class="btn btn-sm btn-primary" onclick="AdminDashboardPage.verify('${doc._id}', 'approved')">
                ✓ Approve Credentials
              </button>
              <button class="btn btn-sm btn-outline" style="color: #dc2626;" onclick="AdminDashboardPage.verify('${doc._id}', 'rejected')">
                ✕ Reject
              </button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  },

  renderUsers() {
    const tbody = document.getElementById('admin-users-tbody');
    const badge = document.getElementById('users-count-badge');
    if (!tbody) return;

    badge.innerText = `${this.usersList.length} Total Accounts`;

    tbody.innerHTML = this.usersList
      .map(
        (u) => `
      <tr style="border-bottom: 1px solid #f1f5f9;">
        <td style="padding: 10px; font-weight: 600; color: #1e293b;">${u.firstName} ${u.lastName}</td>
        <td style="padding: 10px; color: #475569;">${u.email}</td>
        <td style="padding: 10px;">
          <span class="badge ${u.role === 'admin' ? 'badge-danger' : u.role === 'doctor' ? 'badge-info' : 'badge-success'}">
            ${u.role.toUpperCase()}
          </span>
        </td>
        <td style="padding: 10px;">
          <span class="badge ${u.isActive ? 'badge-success' : 'badge-warning'}">
            ${u.isActive ? 'Active' : 'Suspended'}
          </span>
        </td>
        <td style="padding: 10px; text-align: right;">
          ${u.role !== 'admin'
            ? `<button class="btn btn-sm btn-outline" style="font-size: 11px;" onclick="AdminDashboardPage.toggleUserStatus('${u._id}', ${!u.isActive})">
                ${u.isActive ? 'Suspend' : 'Activate'}
              </button>`
            : '<span style="font-size: 11px; color: #94a3b8;">Protected</span>'}
        </td>
      </tr>
    `
      )
      .join('');
  },

  renderAuditLogs() {
    const tbody = document.getElementById('admin-audit-tbody');
    if (!tbody) return;

    tbody.innerHTML = this.auditLogs
      .slice(0, 15)
      .map(
        (log) => `
      <tr style="border-bottom: 1px solid #f1f5f9;">
        <td style="padding: 8px; color: #64748b; font-family: monospace;">${new Date(log.timestamp).toLocaleTimeString()}</td>
        <td style="padding: 8px; font-weight: 600; color: #1e293b;">${log.action}</td>
        <td style="padding: 8px; color: #475569;">${log.actorRole}</td>
        <td style="padding: 8px; color: #64748b;">${log.resourceType || '-'}</td>
        <td style="padding: 8px; color: #94a3b8; font-family: monospace;">${log.ipAddress || '127.0.0.1'}</td>
      </tr>
    `
      )
      .join('');
  },

  async verify(id, status) {
    const notes = prompt(`Enter notes for ${status}:`, status === 'approved' ? 'Credentials verified with State Council.' : 'Incomplete documentation.');
    if (notes !== null) {
      await window.ApiClient.verifyDoctor(id, status, notes);
      alert(`Doctor credentials marked as ${status}.`);
      this.afterRender();
    }
  },

  async toggleUserStatus(id, newStatus) {
    if (confirm(`Change user account status to ${newStatus ? 'Active' : 'Suspended'}?`)) {
      await window.ApiClient.updateUserStatus(id, newStatus);
      this.afterRender();
    }
  },
};
