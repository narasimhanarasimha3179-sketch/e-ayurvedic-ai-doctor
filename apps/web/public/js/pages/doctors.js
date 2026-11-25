// Doctor Directory & Appointment Booking Page
window.DoctorsPage = {
  doctorsList: [],
  selectedDoctor: null,

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div>
            <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">Verified Ayurvedic Physicians</h1>
            <p style="color: #526356; font-size: 15px; margin-top: 4px;">
              Certified Ayurvedic Registered Medical Practitioners (RMPs) with verified state council credentials.
            </p>
          </div>

          <!-- Filters -->
          <div class="flex gap-3 flex-wrap">
            <input
              type="text"
              id="doctor-search-input"
              class="input"
              placeholder="Search by doctor name or condition..."
              style="width: 280px;"
              oninput="DoctorsPage.filterDoctors()"
            />
            <select id="doctor-spec-filter" class="select" style="width: 200px;" onchange="DoctorsPage.filterDoctors()">
              <option value="">All Specializations</option>
              <option value="Kayachikitsa">Kayachikitsa (Internal)</option>
              <option value="Panchakarma">Panchakarma (Detox)</option>
              <option value="Dravyaguna">Dravyaguna (Herbs)</option>
            </select>
          </div>
        </div>

        <!-- Doctors Grid Container -->
        <div id="doctors-grid-container" class="grid grid-cols-2 gap-6">
          <div class="card text-center" style="grid-column: span 2; padding: 40px;">
            <em>Loading verified physicians...</em>
          </div>
        </div>

        <!-- Booking Modal Container -->
        <div id="booking-modal-area"></div>
      </div>
    `;
  },

  async afterRender() {
    try {
      const res = await window.ApiClient.getDoctors();
      this.doctorsList = res.data || [];
      this.renderDoctors(this.doctorsList);
    } catch (err) {
      document.getElementById('doctors-grid-container').innerHTML = `
        <div class="card" style="grid-column: span 2; border-color: #ef4444; color: #b91c1c;">
          Failed to load doctors directory: ${err.message}
        </div>
      `;
    }
  },

  filterDoctors() {
    const q = document.getElementById('doctor-search-input')?.value.toLowerCase() || '';
    const spec = document.getElementById('doctor-spec-filter')?.value.toLowerCase() || '';

    const filtered = this.doctorsList.filter((doc) => {
      const matchesQ =
        !q ||
        doc.firstName?.toLowerCase().includes(q) ||
        doc.lastName?.toLowerCase().includes(q) ||
        doc.bio?.toLowerCase().includes(q) ||
        doc.specializations?.some((s) => s.toLowerCase().includes(q));

      const matchesSpec =
        !spec || doc.specializations?.some((s) => s.toLowerCase().includes(spec));

      return matchesQ && matchesSpec;
    });

    this.renderDoctors(filtered);
  },

  renderDoctors(list) {
    const container = document.getElementById('doctors-grid-container');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card text-center" style="grid-column: span 2; padding: 40px;">
          <p style="color: #6b7280;">No doctors matched your search criteria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (doc) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3;">
        <div>
          <div class="flex items-start gap-4">
            <img
              src="${doc.profileImageUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=160'}"
              alt="Doctor Avatar"
              style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid #a5d6a7;"
            />
            <div style="flex: 1;">
              <div class="flex justify-between items-start">
                <div>
                  <h3 style="font-size: 19px; font-weight: 700; color: #1b5e20;">
                    Dr. ${doc.firstName} ${doc.lastName}
                  </h3>
                  <div style="font-size: 13px; color: #4b5563; margin-top: 2px;">
                    ${doc.qualifications?.map((q) => q.degree).join(', ') || 'BAMS'} &bull; ${doc.experienceYears} Years Exp.
                  </div>
                </div>
                <div class="badge badge-success">
                  ★ ${doc.averageRating || '4.9'}
                </div>
              </div>

              <!-- Medical Reg Badge -->
              <div style="font-size: 11px; color: #15803d; background: #dcfce7; padding: 2px 8px; border-radius: 4px; display: inline-block; margin-top: 6px; font-weight: 600;">
                ✓ Reg: ${doc.medicalRegistrationNumber}
              </div>
            </div>
          </div>

          <!-- Specializations -->
          <div class="flex flex-wrap gap-1 mt-4">
            ${doc.specializations
              ?.map(
                (s) => `<span class="badge" style="background: #f1f5f9; color: #334155; font-size: 11px;">${s}</span>`
              )
              .join('')}
          </div>

          <p style="color: #4b5563; font-size: 13px; margin-top: 12px; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
            ${doc.bio || 'Ayurvedic specialist focused on classical wellness and individualized constitutional therapies.'}
          </p>
        </div>

        <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
          <div>
            <div style="font-size: 11px; color: #6b7280; text-transform: uppercase; font-weight: 600;">Consultation Fee</div>
            <div style="font-size: 18px; font-weight: 800; color: #1b5e20;">₹${doc.consultationFee}</div>
          </div>
          <button class="btn btn-primary" onclick="DoctorsPage.openBookingModal('${doc._id}')">
            📅 Book Consultation
          </button>
        </div>
      </div>
    `
      )
      .join('');
  },

  openBookingModal(docId) {
    const user = window.ApiClient.getUser();
    if (!user) {
      alert('Please sign in or register as a patient to schedule an appointment.');
      AuthModal.open('login');
      return;
    }

    const doc = this.doctorsList.find((d) => d._id === docId);
    if (!doc) return;
    this.selectedDoctor = doc;

    // Get today and upcoming dates for selector
    const today = new Date().toISOString().split('T')[0];

    const modalArea = document.getElementById('booking-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) DoctorsPage.closeModal()">
        <div class="modal-content">
          <div class="flex justify-between items-center mb-4">
            <h3 style="font-size: 20px; font-weight: 700; color: #1b5e20;">
              Schedule Consultation with Dr. ${doc.firstName} ${doc.lastName}
            </h3>
            <button class="btn btn-sm btn-outline" onclick="DoctorsPage.closeModal()">✕</button>
          </div>

          <form onsubmit="DoctorsPage.handleBookAppointment(event)">
            <div class="flex flex-col gap-4">
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Select Date</label>
                <input type="date" id="booking-date" class="input" required min="${today}" value="${today}" onchange="DoctorsPage.updateSlotsForDate(this.value)" />
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Available Time Slots</label>
                <select id="booking-slot" class="select" required>
                  <option value="09:00-09:30">09:00 AM - 09:30 AM</option>
                  <option value="09:30-10:00">09:30 AM - 10:00 AM</option>
                  <option value="10:00-10:30">10:00 AM - 10:30 AM</option>
                  <option value="10:30-11:00">10:30 AM - 11:00 AM</option>
                  <option value="14:00-14:30">02:00 PM - 02:30 PM</option>
                  <option value="14:30-15:00">02:30 PM - 03:00 PM</option>
                  <option value="15:00-15:30">03:00 PM - 03:30 PM</option>
                </select>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Consultation Mode</label>
                <select id="booking-type" class="select">
                  <option value="video">Secure WebRTC Video Consultation</option>
                  <option value="in_person">In-Person Clinic Visit</option>
                </select>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Primary Health Concern / Reason for Visit</label>
                <textarea id="booking-reason" class="textarea" rows="3" placeholder="Briefly describe your current health complaints..." required></textarea>
              </div>

              <div style="background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;" class="flex justify-between items-center">
                <span style="font-size: 14px; color: #475569;">Consultation Fee:</span>
                <span style="font-size: 18px; font-weight: 800; color: #166534;">₹${doc.consultationFee}</span>
              </div>

              <div class="flex justify-end gap-3 mt-4">
                <button type="button" class="btn btn-outline" onclick="DoctorsPage.closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary" id="confirm-booking-btn">Confirm Appointment &rarr;</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  updateSlotsForDate(dateStr) {
    // Dynamically update slots if doctor has specific day availability
  },

  closeModal() {
    document.getElementById('booking-modal-area').innerHTML = '';
  },

  async handleBookAppointment(e) {
    e.preventDefault();
    const date = document.getElementById('booking-date').value;
    const slotRaw = document.getElementById('booking-slot').value;
    const type = document.getElementById('booking-type').value;
    const reason = document.getElementById('booking-reason').value;

    const [startTime, endTime] = slotRaw.split('-');
    const submitBtn = document.getElementById('confirm-booking-btn');
    submitBtn.disabled = true;
    submitBtn.innerText = 'Reserving Slot...';

    try {
      const response = await window.ApiClient.bookAppointment({
        doctorId: this.selectedDoctor._id,
        appointmentDate: date,
        timeSlot: { startTime, endTime },
        consultationType: type,
        reasonForVisit: reason,
      });

      alert('Appointment request submitted successfully! The doctor will confirm the booking.');
      this.closeModal();
      Router.navigate('patient-dashboard');
    } catch (err) {
      alert(`Booking Failed: ${err.message}`);
      submitBtn.disabled = false;
      submitBtn.innerText = 'Confirm Appointment &rarr;';
    }
  },
};
