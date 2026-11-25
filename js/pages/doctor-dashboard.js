// Doctor Clinic Management & Telemedicine Dashboard
window.DoctorDashboardPage = {
  appointments: [],
  profile: null,

  async render() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'doctor') {
      return `
        <div class="container" style="padding: 60px 20px; text-align: center;">
          <div class="card max-w-md mx-auto" style="max-width: 480px; margin: 0 auto;">
            <h2 style="font-size: 20px; font-weight: 700; color: #1b5e20;">Ayurvedic Practitioner Portal</h2>
            <p style="color: #6b7280; font-size: 14px; margin: 12px 0;">Please sign in with a registered doctor account to access your clinic schedule.</p>
            <button class="btn btn-primary" onclick="AuthModal.open('login')">Sign In &rarr;</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="container" style="padding: 40px 20px;">
        <!-- Header Banner -->
        <div class="card mb-6 flex justify-between items-center flex-wrap gap-4" style="border-left: 5px solid #16a34a;">
          <div>
            <div class="badge badge-success mb-1">Doctor Clinic Control</div>
            <h1 style="font-size: 26px; font-weight: 800; color: #15803d;">
              Dr. ${user.firstName} ${user.lastName}
            </h1>
            <p style="color: #4b5563; font-size: 14px; margin-top: 2px;">
              Manage patient consultation requests, conduct telemedicine calls, and issue certified Ayurvedic prescriptions.
            </p>
          </div>

          <div id="doctor-verification-pill">
            <span class="badge badge-info">Checking verification status...</span>
          </div>
        </div>

        <!-- Appointments List -->
        <div class="card">
          <div class="flex justify-between items-center mb-4">
            <h3 style="font-size: 18px; font-weight: 700; color: #15803d;">Patient Consultation Appointments</h3>
            <span class="badge badge-info" id="doc-apt-count">Loading...</span>
          </div>

          <div id="doctor-appointments-container">
            <em>Loading appointments...</em>
          </div>
        </div>

        <!-- Consultation Notes Modal Area -->
        <div id="notes-modal-area"></div>
      </div>
    `;
  },

  async afterRender() {
    const user = window.ApiClient.getUser();
    if (!user || user.role !== 'doctor') return;

    try {
      const [docRes, aptRes] = await Promise.all([
        window.ApiClient.getDoctorSelf(),
        window.ApiClient.getDoctorAppointments(),
      ]);

      this.profile = docRes.data;
      this.appointments = aptRes.data || [];

      // Update verification pill
      const pill = document.getElementById('doctor-verification-pill');
      if (pill && this.profile) {
        const isApproved = this.profile.verificationStatus === 'approved';
        pill.innerHTML = `
          <div class="badge ${isApproved ? 'badge-success' : 'badge-warning'}" style="font-size: 13px; padding: 6px 14px;">
            ${isApproved ? '✓ Verified Practitioner' : '⏳ Pending Administrative Verification'}
          </div>
        `;
      }

      this.renderAppointments();
    } catch (err) {
      console.error('Error in doctor dashboard:', err);
    }
  },

  renderAppointments() {
    const container = document.getElementById('doctor-appointments-container');
    const badge = document.getElementById('doc-apt-count');
    if (!container) return;

    badge.innerText = `${this.appointments.length} Consultations`;

    if (this.appointments.length === 0) {
      container.innerHTML = `
        <div class="text-center" style="padding: 30px; background: #f9fafb; border-radius: 8px;">
          <p style="color: #9ca3af; font-size: 14px;">No patient consultations scheduled currently.</p>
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
            <div class="flex justify-between items-start flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <h4 style="font-size: 16px; font-weight: 700; color: #111827;">${apt.patientName}</h4>
                  <span class="badge ${apt.status === 'confirmed' ? 'badge-success' : apt.status === 'completed' ? 'badge-info' : 'badge-warning'}">
                    ${apt.status.toUpperCase()}
                  </span>
                  ${apt.prakriti ? `<span class="badge badge-success">Prakriti: ${apt.prakriti}</span>` : ''}
                </div>
                <div style="font-size: 13px; color: #166534; font-weight: 600; margin-top: 4px;">
                  📅 ${apt.appointmentDate} at ${apt.timeSlot?.startTime} - ${apt.timeSlot?.endTime}
                </div>
                <p style="font-size: 13px; color: #374151; margin-top: 6px;">Chief Complaint: ${apt.reasonForVisit}</p>
              </div>

              <!-- Action Controls -->
              <div class="flex gap-2 flex-wrap">
                ${apt.status === 'pending'
                  ? `
                  <button class="btn btn-sm btn-primary" onclick="DoctorDashboardPage.accept('${apt._id}')">✓ Accept</button>
                  <button class="btn btn-sm btn-outline" style="color: #dc2626;" onclick="DoctorDashboardPage.reject('${apt._id}')">✕ Decline</button>
                `
                  : ''}
                ${apt.status === 'confirmed'
                  ? `
                  <button class="btn btn-sm btn-primary" onclick="Router.navigate('video-room')">📹 Start Video Call</button>
                  <button class="btn btn-sm btn-secondary" onclick="DoctorDashboardPage.openNotesModal('${apt._id}')">📝 Prescribe</button>
                `
                  : ''}
                ${apt.status === 'completed'
                  ? `<span class="badge badge-info">✓ Consultation Completed</span>`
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

  async accept(id) {
    await window.ApiClient.acceptAppointment(id);
    this.afterRender();
  },

  async reject(id) {
    const reason = prompt('Reason for declining this consultation:');
    if (reason) {
      await window.ApiClient.rejectAppointment(id, reason);
      this.afterRender();
    }
  },

  openNotesModal(aptId) {
    const apt = this.appointments.find((a) => a._id === aptId);
    if (!apt) return;

    const modalArea = document.getElementById('notes-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) this.innerHTML=''">
        <div class="modal-content" style="max-width: 650px;">
          <div class="flex justify-between items-center mb-4">
            <h3 style="font-size: 20px; font-weight: 700; color: #1b5e20;">
              Clinical Consultation & Prescription for ${apt.patientName}
            </h3>
            <button class="btn btn-sm btn-outline" onclick="document.getElementById('notes-modal-area').innerHTML=''">✕</button>
          </div>

          <form onsubmit="DoctorDashboardPage.handleSaveNotes(event, '${aptId}')">
            <div class="flex flex-col gap-4">
              <div>
                <label style="font-size: 13px; font-weight: 600;">Clinical Diagnosis (Roga Pariksha)</label>
                <input type="text" id="presc-diagnosis" class="input" placeholder="e.g. Amavata (Rheumatoid), Amlapitta (Hyperacidity)" required />
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600;">Ayurvedic Nidana (Pathology & Dosha Involvement)</label>
                <input type="text" id="presc-doshas" class="input" placeholder="e.g. Vata-Kapha vitiation with Sama Agni" value="Vata-Pitta" required />
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600;">Treatment Strategy & Clinical Plan</label>
                <textarea id="presc-plan" class="textarea" rows="2" placeholder="e.g. Deepana, Pachana followed by gentle Snehana" required></textarea>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600;">Ayurvedic Prescriptions</label>
                <div class="grid grid-cols-2 gap-2 mt-1">
                  <input type="text" id="presc-med-name" class="input" placeholder="Medicine Name (e.g. Triphala Churna)" value="Triphala Churna" required />
                  <input type="text" id="presc-med-dose" class="input" placeholder="Dosage (e.g. 1 tsp with warm water)" value="5g at bedtime" required />
                </div>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600;">Dietary Advice (Pathya-Apathya)</label>
                <textarea id="presc-diet" class="textarea" rows="2" placeholder="e.g. Avoid sour, excessively salty foods; consume freshly cooked green gram soup."></textarea>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600;">Lifestyle Recommendations</label>
                <textarea id="presc-lifestyle" class="textarea" rows="2" placeholder="e.g. Abhyanga with warm sesame oil before bath; avoid daytime sleep."></textarea>
              </div>

              <div class="flex justify-end gap-3 mt-4">
                <button type="button" class="btn btn-outline" onclick="document.getElementById('notes-modal-area').innerHTML=''">Cancel</button>
                <button type="submit" class="btn btn-primary">Sign & Issue Prescription &rarr;</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  async handleSaveNotes(e, aptId) {
    e.preventDefault();
    const diagnosis = document.getElementById('presc-diagnosis').value;
    const doshas = document.getElementById('presc-doshas').value;
    const plan = document.getElementById('presc-plan').value;
    const medName = document.getElementById('presc-med-name').value;
    const medDose = document.getElementById('presc-med-dose').value;
    const diet = document.getElementById('presc-diet').value;
    const lifestyle = document.getElementById('presc-lifestyle').value;

    try {
      await window.ApiClient.addConsultationNotes(aptId, {
        clinicalDiagnosis: diagnosis,
        ayurvedicNidana: { doshaInvolvement: [doshas] },
        treatmentPlan: plan,
        ayurvedicPrescriptions: [
          {
            medicineName: medName,
            dosage: medDose,
            formulation: 'Churna',
            timing: 'Bedtime',
            anupana: 'Warm water',
            durationDays: 14,
          },
        ],
        dietaryAdvice: diet ? [diet] : [],
        lifestyleAdvice: lifestyle ? [lifestyle] : [],
      });

      alert('Prescription and consultation notes recorded successfully!');
      document.getElementById('notes-modal-area').innerHTML = '';
      this.afterRender();
    } catch (err) {
      alert(`Failed to save consultation: ${err.message}`);
    }
  },
};
