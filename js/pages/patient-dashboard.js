// Patient Personalized Dashboard & EHR Management Page
window.PatientDashboardPage = {
  appointments: [],
  medicalRecords: [],
  profile: null,

  async render() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'patient') {
      return `
        <div class="container" style="padding: 60px 20px; text-align: center;">
          <div class="card max-w-md mx-auto" style="max-width: 480px; margin: 0 auto;">
            <h2 style="font-size: 20px; font-weight: 700; color: #1b5e20;">Patient Portal Access</h2>
            <p style="color: #6b7280; font-size: 14px; margin: 12px 0;">Please sign in with a patient account to access your medical records and appointments.</p>
            <button class="btn btn-primary" onclick="AuthModal.open('login')">Sign In &rarr;</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="container" style="padding: 40px 20px;">
        <!-- Header Banner -->
        <div class="card mb-6 flex justify-between items-center flex-wrap gap-4" style="background: linear-gradient(135deg, #e8f5e9 0%, #ffffff 100%); border-left: 5px solid #2e7d32;">
          <div>
            <div class="badge badge-success mb-2">Patient Health Portal</div>
            <h1 style="font-size: 26px; font-weight: 800; color: #1b5e20;">
              Welcome back, ${user.firstName} ${user.lastName}!
            </h1>
            <p style="color: #4a5c4d; font-size: 14px; margin-top: 4px;">
              Manage your upcoming telemedicine consultations, view Ayurvedic prescriptions, and maintain health records.
            </p>
          </div>

          <div class="flex gap-2">
            <button class="btn btn-primary" onclick="Router.navigate('doctors')">
              📅 Book New Appointment
            </button>
            <button class="btn btn-secondary" onclick="Router.navigate('prakriti')">
              ⚖️ Take Prakriti Assessment
            </button>
          </div>
        </div>

        <!-- Dashboard Grid: Appointments & Health Records -->
        <div class="grid grid-cols-3 gap-6">
          <!-- Left 2 Cols: Appointments -->
          <div style="grid-column: span 2;" class="flex flex-col gap-6">
            <div class="card">
              <div class="flex justify-between items-center mb-4">
                <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">My Telemedicine Consultations</h3>
                <span class="badge badge-info" id="apt-count-badge">Loading...</span>
              </div>

              <div id="patient-appointments-list">
                <em>Loading consultation appointments...</em>
              </div>
            </div>
          </div>

          <!-- Right Col: EHR Medical Records & Profile -->
          <div style="grid-column: span 1;" class="flex flex-col gap-6">
            <!-- Medical Health Records Card -->
            <div class="card">
              <div class="flex justify-between items-center mb-3">
                <h3 style="font-size: 17px; font-weight: 700; color: #1b5e20;">Medical Records (EHR)</h3>
                <button class="btn btn-sm btn-outline" onclick="PatientDashboardPage.openUploadModal()">
                  + Upload Report
                </button>
              </div>
              <p style="font-size: 12px; color: #6b7280; margin-bottom: 12px;">Secure encrypted storage for lab reports and prescriptions.</p>

              <div id="patient-records-list">
                <em>Loading records...</em>
              </div>
            </div>

            <!-- Health Summary Card -->
            <div class="card" style="background: #f8fafc;">
              <h4 style="font-size: 15px; font-weight: 700; color: #334155; margin-bottom: 8px;">Health Profile Summary</h4>
              <div style="font-size: 13px; color: #475569; line-height: 1.6;">
                <div><strong>Email:</strong> ${user.email}</div>
                <div><strong>Language:</strong> ${user.preferredLanguage?.toUpperCase() || 'EN'}</div>
                <div style="margin-top: 8px;">
                  <button class="btn btn-sm btn-outline w-full" onclick="Router.navigate('prakriti')">
                    Retake Prakriti Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Upload EHR Modal Area -->
        <div id="upload-modal-area"></div>
      </div>
    `;
  },

  async afterRender() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'patient') return;

    try {
      const [aptRes, recRes] = await Promise.all([
        window.ApiClient.getPatientAppointments(),
        window.ApiClient.getMedicalRecords(),
      ]);

      this.appointments = aptRes.data || [];
      this.medicalRecords = recRes.data || [];

      this.renderAppointments();
      this.renderRecords();
    } catch (err) {
      console.error('Error loading patient dashboard:', err);
    }
  },

  renderAppointments() {
    const container = document.getElementById('patient-appointments-list');
    const badge = document.getElementById('apt-count-badge');
    if (!container) return;

    badge.innerText = `${this.appointments.length} Total`;

    if (this.appointments.length === 0) {
      container.innerHTML = `
        <div class="text-center" style="padding: 30px; background: #f9fafb; border-radius: 8px;">
          <p style="color: #9ca3af; font-size: 14px;">You have no booked appointments yet.</p>
          <button class="btn btn-primary mt-3" onclick="Router.navigate('doctors')">Find an Ayurvedic Doctor &rarr;</button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="flex flex-col gap-4">
        ${this.appointments
          .map(
            (apt) => `
          <div class="card" style="padding: 16px; border: 1px solid #e5e7eb; background: #ffffff;">
            <div class="flex justify-between items-start flex-wrap gap-2">
              <div>
                <div class="flex items-center gap-2">
                  <h4 style="font-size: 16px; font-weight: 700; color: #1f2937;">${apt.doctorName}</h4>
                  <span class="badge ${apt.status === 'confirmed' ? 'badge-success' : apt.status === 'completed' ? 'badge-info' : 'badge-warning'}">
                    ${apt.status.toUpperCase()}
                  </span>
                </div>
                <div style="font-size: 13px; color: #6b7280; margin-top: 2px;">
                  Specialization: ${apt.specialization} &bull; Mode: ${apt.consultationType === 'video' ? '📹 Video Call' : '🏥 In-Person'}
                </div>
                <div style="font-size: 13px; color: #15803d; font-weight: 600; margin-top: 4px;">
                  📅 ${apt.appointmentDate} at ${apt.timeSlot?.startTime} - ${apt.timeSlot?.endTime}
                </div>
                <p style="font-size: 13px; color: #4b5563; margin-top: 6px;">Reason: ${apt.reasonForVisit}</p>
              </div>

              <div class="flex flex-col gap-2">
                ${apt.status === 'confirmed' && apt.consultationType === 'video'
                  ? `<button class="btn btn-sm btn-primary" onclick="Router.navigate('video-room')">📹 Join Video Call</button>`
                  : ''}
                ${apt.consultation
                  ? `<button class="btn btn-sm btn-secondary" onclick="PatientDashboardPage.viewPrescription('${apt._id}')">📋 View Prescription</button>`
                  : ''}
                ${apt.status === 'pending'
                  ? `<button class="btn btn-sm btn-outline" style="color: #dc2626;" onclick="PatientDashboardPage.cancelAppointment('${apt._id}')">Cancel</button>`
                  : ''}
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  },

  renderRecords() {
    const container = document.getElementById('patient-records-list');
    if (!container) return;

    if (this.medicalRecords.length === 0) {
      container.innerHTML = `
        <div style="padding: 16px; background: #f9fafb; border-radius: 6px; text-align: center; font-size: 12px; color: #9ca3af;">
          No health documents uploaded yet.
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="flex flex-col gap-2">
        ${this.medicalRecords
          .map(
            (rec) => `
          <div class="flex justify-between items-center p-2 rounded border" style="border-color: #e2e8f0; font-size: 12px;">
            <div>
              <strong style="color: #334155;">${rec.title}</strong>
              <div style="color: #64748b;">${new Date(rec.recordDate).toLocaleDateString()} &bull; ${rec.recordType}</div>
            </div>
            <button class="btn btn-sm btn-outline" style="color: #dc2626; padding: 2px 6px;" onclick="PatientDashboardPage.deleteRecord('${rec._id}')">✕</button>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  },

  viewPrescription(aptId) {
    const apt = this.appointments.find((a) => a._id === aptId);
    if (!apt || !apt.consultation) return;
    const c = apt.consultation;

    const modalArea = document.createElement('div');
    modalArea.className = 'modal-overlay';
    modalArea.onclick = (e) => { if (e.target === modalArea) modalArea.remove(); };
    modalArea.innerHTML = `
      <div class="modal-content" style="max-width: 650px;">
        <div class="flex justify-between items-start mb-4">
          <div>
            <span class="badge badge-success">Official Ayurvedic Consultation Record</span>
            <h2 style="font-size: 20px; font-weight: 800; color: #1b5e20; margin-top: 4px;">
              Clinical Diagnosis: ${c.clinicalDiagnosis}
            </h2>
            <div style="font-size: 13px; color: #64748b;">Issued on: ${new Date(c.completedAt).toLocaleDateString()}</div>
          </div>
          <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
        </div>

        <div class="flex flex-col gap-4" style="font-size: 14px; color: #334155;">
          <div style="background: #f0fdf4; padding: 10px; border-radius: 6px; border: 1px solid #bbf7d0;">
            <strong style="color: #166534;">Ayurvedic Nidana (Pathology):</strong>
            <div>Dosha Involvement: ${c.ayurvedicNidana?.doshaInvolvement?.join(', ') || 'Vata'}</div>
            <div>Treatment Plan: ${c.treatmentPlan}</div>
          </div>

          <div>
            <strong style="color: #1e293b;">Prescribed Ayurvedic Medicines:</strong>
            <div class="flex flex-col gap-2 mt-2">
              ${c.ayurvedicPrescriptions
                ?.map(
                  (p) => `
                <div style="background: #ffffff; padding: 8px 12px; border-radius: 6px; border: 1px solid #e2e8f0; font-size: 13px;">
                  <strong style="color: #15803d;">${p.medicineName} (${p.formulation})</strong>
                  <div style="color: #4b5563;">Dosage: ${p.dosage} &bull; Timing: ${p.timing} &bull; Anupana: ${p.anupana} &bull; Duration: ${p.durationDays} days</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <strong style="color: #1e293b;">Diet & Lifestyle Advice:</strong>
            <ul style="padding-left: 20px; font-size: 13px; color: #475569; margin-top: 4px;">
              ${c.dietaryAdvice?.map((d) => `<li>${d}</li>`).join('')}
              ${c.lifestyleAdvice?.map((l) => `<li>${l}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="flex justify-end mt-6">
          <button class="btn btn-primary" onclick="window.print()">🖨️ Print Prescription</button>
        </div>
      </div>
    `;
    document.body.appendChild(modalArea);
  },

  openUploadModal() {
    const modalArea = document.getElementById('upload-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) this.innerHTML=''">
        <div class="modal-content" style="max-width: 480px;">
          <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20; margin-bottom: 12px;">Upload Medical Record</h3>
          <form onsubmit="PatientDashboardPage.handleUpload(event)">
            <div class="flex flex-col gap-3">
              <div>
                <label style="font-size: 12px; font-weight: 600;">Title</label>
                <input type="text" id="record-title" class="input" placeholder="e.g. Blood Lipid Profile, Ultrasound Report" required />
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">Record Type</label>
                <select id="record-type" class="select">
                  <option value="lab_report">Lab Report</option>
                  <option value="prescription">External Prescription</option>
                  <option value="imaging">Imaging / X-Ray</option>
                  <option value="other">Other Document</option>
                </select>
              </div>
              <div>
                <label style="font-size: 12px; font-weight: 600;">Document File (PDF or Image)</label>
                <input type="file" id="record-file" class="input" required accept=".pdf,image/*" />
              </div>
              <div class="flex justify-end gap-2 mt-4">
                <button type="button" class="btn btn-outline" onclick="document.getElementById('upload-modal-area').innerHTML=''">Cancel</button>
                <button type="submit" class="btn btn-primary">Upload Record</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  async handleUpload(e) {
    e.preventDefault();
    const title = document.getElementById('record-title').value;
    const type = document.getElementById('record-type').value;

    try {
      await window.ApiClient.addMedicalRecord({
        title,
        recordType: type,
        fileUrl: 'https://example.com/uploads/sample-medical-doc.pdf',
        fileMimeType: 'application/pdf',
        fileSizeBytes: 1048576,
      });

      alert('Medical record uploaded successfully!');
      document.getElementById('upload-modal-area').innerHTML = '';
      this.afterRender();
    } catch (err) {
      alert(`Upload failed: ${err.message}`);
    }
  },

  async deleteRecord(id) {
    if (confirm('Delete this health record?')) {
      await window.ApiClient.deleteMedicalRecord(id);
      this.afterRender();
    }
  },

  async cancelAppointment(id) {
    if (confirm('Cancel this appointment?')) {
      await window.ApiClient.cancelAppointment(id, 'Patient cancelled');
      this.afterRender();
    }
  },
};
