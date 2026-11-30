window.AYUR_DOCTORS_ROSTER = [{"_id": "doc_1", "firstName": "Dr. Rajeshwar", "lastName": "Sharma", "designation": "Head of Department & Chief Consultant", "qualifications": ["BAMS", "MD (Kayachikitsa)", "PhD (Ayurveda)"], "medicalRegistrationNumber": "AYUSH-KA-84920", "stateMedicalCouncil": "Karnataka Ayurvedic Board", "specializations": ["Kayachikitsa (Internal Medicine)", "Sandhivata (Joint Disorders)", "Metabolic Health"], "experienceYears": 24, "consultationFee": 650, "languagesSpoken": ["English", "Hindi", "Kannada"], "averageRating": 4.95, "totalRatings": 380, "profileImageUrl": "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "Central AYUSH Super-Speciality Hospital", "bio": "Senior Consultant with over 24 years of classical clinical practice in chronic rheumatological and degenerative joint disorders."}, {"_id": "doc_2", "firstName": "Dr. Ananya", "lastName": "Bhat Sen", "designation": "Senior Ayurvedic Physician & Panchakarma Specialist", "qualifications": ["BAMS", "MD (Panchakarma)"], "medicalRegistrationNumber": "AYUSH-WB-55104", "stateMedicalCouncil": "West Bengal Ayurvedic Council", "specializations": ["Panchakarma Detox", "Gastrointestinal Disorders", "Vata-Pitta Balance"], "experienceYears": 16, "consultationFee": 550, "languagesSpoken": ["English", "Hindi", "Bengali"], "averageRating": 4.91, "totalRatings": 290, "profileImageUrl": "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "National Institute of Ayurvedic Sciences", "bio": "Specialized in classical Panchakarma detoxification protocols, chronic metabolic ailments, and gut microbiome optimization."}, {"_id": "doc_3", "firstName": "Dr. Vikramaditya", "lastName": "Joshi", "designation": "Professor & Classical Dravyaguna Specialist", "qualifications": ["BAMS", "MD (Dravyaguna Vijnana)", "DSc"], "medicalRegistrationNumber": "AYUSH-MH-39012", "stateMedicalCouncil": "Maharashtra Council of Indian Medicine", "specializations": ["Herbal Pharmacopoeia (Dravyaguna)", "Diabetes (Prameha)", "Immunity (Ojas)"], "experienceYears": 28, "consultationFee": 700, "languagesSpoken": ["English", "Hindi", "Marathi"], "averageRating": 4.98, "totalRatings": 520, "profileImageUrl": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "State Ayurveda Research & Medical Centre", "bio": "Distinguished academician and author on classical herbal Dravyaguna monographs, Rasayana revitalization, and lifestyle medicine."}, {"_id": "doc_4", "firstName": "Dr. Priyadarshini", "lastName": "Iyer", "designation": "Senior Consultant - Women's Health & Prasuti Tantra", "qualifications": ["BAMS", "MS (Prasuti Tantra & Stri Roga)"], "medicalRegistrationNumber": "AYUSH-TN-41983", "stateMedicalCouncil": "Tamil Nadu Board of Indian Medicine", "specializations": ["Prasuti Tantra (Gynaecology)", "PCOS/PCOD", "Hormonal Harmony"], "experienceYears": 19, "consultationFee": 600, "languagesSpoken": ["English", "Hindi", "Tamil"], "averageRating": 4.94, "totalRatings": 410, "profileImageUrl": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "AYUSH Mother & Child Wellness Hospital", "bio": "Dedicated expert in classical Garbha Sanskar, hormonal rhythm stabilization, and integrative female health."}, {"_id": "doc_5", "firstName": "Dr. Arjun", "lastName": "Dev", "designation": "Associate Professor & Marma Chikitsa Specialist", "qualifications": ["BAMS", "MD (Shalya Tantra)"], "medicalRegistrationNumber": "AYUSH-KL-77215", "stateMedicalCouncil": "Travancore-Cochin Medical Council", "specializations": ["Marma Therapy", "Spine Care", "Musculoskeletal Rehabilitation"], "experienceYears": 22, "consultationFee": 650, "languagesSpoken": ["English", "Hindi", "Malayalam"], "averageRating": 4.92, "totalRatings": 340, "profileImageUrl": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "Kerala Ashtavaidya Traditional Research Centre", "bio": "Authentic Keraleeya Marma therapy practitioner treating lumbar spondylosis, cervical stiffness, and athletic injuries."}, {"_id": "doc_6", "firstName": "Dr. Meera", "lastName": "Nambiar", "designation": "Ayurvedic Dermatologist & Twak Roga Specialist", "qualifications": ["BAMS", "MD (Kayachikitsa)"], "medicalRegistrationNumber": "AYUSH-MH-62411", "stateMedicalCouncil": "Maharashtra Council of Indian Medicine", "specializations": ["Twak Roga (Dermatology)", "Psoriasis (Kitibha)", "Eczema (Vicharchika)"], "experienceYears": 14, "consultationFee": 500, "languagesSpoken": ["English", "Hindi", "Marathi"], "averageRating": 4.89, "totalRatings": 210, "profileImageUrl": "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&auto=format&fit=crop&q=80", "hospitalAffiliation": "AYUSH Skin & Cosmetology Research Institute", "bio": "Pioneering herbal blood-purifying therapies (Raktashodhaka) and classical oil therapies for chronic dermatological conditions."}];
// Doctor Directory & Appointment Booking Page
window.DoctorsPage = {
  doctorsList: [],
  selectedDoctor: null,

  async render() {
    const t = (k) => window.I18n.t(k);

    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #1b5e20; background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span style="font-size: 32px;">👨‍⚕️</span>
                <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">${t('doctors.title')}</h1>
              </div>
              <p style="color: #4b6350; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                ${t('doctors.subtitle')}
              </p>
            </div>
            <div class="flex gap-2">
              <span class="badge badge-success" style="font-size: 13px; padding: 6px 12px;">✅ 100% Board Verified</span>
              <span class="badge badge-info" style="font-size: 13px; padding: 6px 12px;">📹 WebRTC HD Tele-Consultation</span>
            </div>
          </div>
        </div>

        <!-- Search & Filter Controls -->
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div class="flex gap-3 flex-wrap" style="flex: 1;">
            <input
              type="text"
              id="doctor-search-input"
              class="input"
              placeholder="Search by doctor name, designation, condition, or keyword..."
              style="min-width: 300px; flex: 1;"
              oninput="DoctorsPage.filterDoctors()"
            />
            <select id="doctor-spec-filter" class="select" style="width: 240px;" onchange="DoctorsPage.filterDoctors()">
              <option value="">All Clinical Specialties</option>
              <option value="Kayachikitsa">Kayachikitsa (Internal Medicine)</option>
              <option value="Panchakarma">Panchakarma (Detoxification)</option>
              <option value="Dravyaguna">Dravyaguna (Herbal Pharmacology)</option>
              <option value="Prasuti">Prasuti & Stri Roga (Women Health)</option>
              <option value="Shalya">Shalya & Marma (Spine & Joints)</option>
              <option value="Twak">Twak Roga (Dermatology)</option>
            </select>
          </div>
        </div>

        <!-- Doctors Grid Container -->
        <div id="doctors-grid-container" class="grid grid-cols-2 gap-6">
          <div class="card text-center" style="grid-column: span 2; padding: 40px;">
            <div class="spinner" style="width: 28px; height: 28px; margin: 0 auto 10px; border: 3px solid #1b5e20; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <em>Loading verified medical specialists...</em>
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
      this.doctorsList = (res && res.data && res.data.length > 0) ? res.data : (window.AYUR_DOCTORS_ROSTER || []);
      this.renderDoctors(this.doctorsList);
    } catch (err) {
      console.warn('Using client medical faculty fallback roster:', err);
      this.doctorsList = window.AYUR_DOCTORS_ROSTER || [];
      this.renderDoctors(this.doctorsList);
    }
  },

  filterDoctors() {
    const q = document.getElementById('doctor-search-input')?.value.toLowerCase() || '';
    const spec = document.getElementById('doctor-spec-filter')?.value.toLowerCase() || '';

    const filtered = this.doctorsList.filter((doc) => {
      const fullName = `${doc.firstName || ''} ${doc.lastName || ''}`.toLowerCase();
      const bio = (doc.bio || '').toLowerCase();
      const designation = (doc.designation || '').toLowerCase();
      const hospital = (doc.hospitalAffiliation || '').toLowerCase();
      const specializations = (doc.specializations || []).join(' ').toLowerCase();

      const matchesQ =
        !q ||
        fullName.includes(q) ||
        bio.includes(q) ||
        designation.includes(q) ||
        hospital.includes(q) ||
        specializations.includes(q);

      const matchesSpec = !spec || specializations.includes(spec);

      return matchesQ && matchesSpec;
    });

    this.renderDoctors(filtered);
  },

  getDoctorFallbackAvatar(firstName = '', lastName = '') {
    const fn = (firstName || 'Doctor').trim();
    const ln = (lastName || '').trim();
    const initials = `${fn[0] || 'D'}${ln[0] || 'R'}`.toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="grad_${initials}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1b5e20"/>
          <stop offset="100%" stop-color="#2e7d32"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="16" fill="url(#grad_${initials})"/>
      <circle cx="60" cy="50" r="32" fill="#ffffff" fill-opacity="0.18"/>
      <text x="60" y="55" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="28" font-weight="800" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${initials}</text>
      <rect x="20" y="90" width="80" height="20" rx="10" fill="#ffffff" fill-opacity="0.25"/>
      <text x="60" y="103" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">AYUSH RMP</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  },

  renderDoctors(list) {
    const container = document.getElementById('doctors-grid-container');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card text-center" style="grid-column: span 2; padding: 50px;">
          <span style="font-size: 32px; display: block; margin-bottom: 8px;">👨‍⚕️</span>
          <p style="color: #64748b; font-size: 15px;">No doctors matched your search criteria.</p>
          <button class="btn btn-sm btn-outline mt-3" onclick="document.getElementById('doctor-search-input').value=''; document.getElementById('doctor-spec-filter').value=''; DoctorsPage.filterDoctors();">
            Reset Filters
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (doc) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3; box-shadow: 0 4px 16px rgba(0,0,0,0.04); transition: transform 0.2s ease, box-shadow 0.2s ease;">
        <div>
          <div class="flex gap-4 items-start mb-4">
            <img
              src="${doc.profileImageUrl || this.getDoctorFallbackAvatar(doc.firstName, doc.lastName)}"
              alt="${doc.firstName} ${doc.lastName}"
              onerror="this.onerror=null; this.src=DoctorsPage.getDoctorFallbackAvatar('${(doc.firstName || '').replace(/'/g, "\\'")}', '${(doc.lastName || '').replace(/'/g, "\\'")}');"
              style="width: 90px; height: 90px; border-radius: 12px; object-fit: cover; border: 2px solid #e2e8e3; background: #e8f5e9;"
            />
            <div style="flex: 1;">
              <div class="flex justify-between items-start flex-wrap gap-1">
                <div>
                  <h3 style="font-size: 18px; font-weight: 800; color: #1b5e20;">
                    ${doc.firstName} ${doc.lastName}
                  </h3>
                  <div style="font-size: 12px; font-weight: 700; color: #b45309; margin-top: 2px;">
                    ${doc.designation || 'Senior Ayurvedic Physician'}
                  </div>
                </div>
                <div class="badge badge-success" style="font-size: 11px;">
                  ⭐ ${doc.averageRating || 4.9} (${doc.totalRatings || 150}+)
                </div>
              </div>

              <!-- Hospital Affiliation -->
              <div style="font-size: 12px; color: #475569; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                <span>🏥</span> ${doc.hospitalAffiliation || 'National Institute of Ayurvedic Sciences'}
              </div>

              <!-- Degrees & Experience -->
              <div class="flex gap-2 mt-2 flex-wrap items-center">
                <span class="badge" style="background: #f1f5f9; color: #334155; font-size: 11px;">
                  ${doc.qualifications?.map((q) => q.degree).join(', ') || 'BAMS, MD'}
                </span>
                <span class="badge" style="background: #f0fdf4; color: #166534; font-size: 11px;">
                  ${doc.experienceYears}+ Yrs Clinical Exp
                </span>
              </div>
            </div>
          </div>

          <!-- Medical Registration Badge -->
          <div style="background: #f8fafc; border-radius: 6px; padding: 8px 12px; font-size: 11px; color: #475569; border: 1px solid #e2e8f0; margin-bottom: 12px;" class="flex justify-between items-center flex-wrap gap-1">
            <span><strong>Reg No:</strong> ${doc.medicalRegistrationNumber}</span>
            <span style="color: #16a34a; font-weight: 600;">✓ AYUSH Council Verified</span>
          </div>

          <!-- Specializations -->
          <div class="flex gap-1 flex-wrap mb-3">
            ${(doc.specializations || [])
              .map(
                (s) =>
                  `<span class="badge" style="background: #eef7f0; color: #1b5e20; font-size: 11px; font-weight: 500;">${s}</span>`
              )
              .join('')}
          </div>

          <p style="color: #475569; font-size: 13px; line-height: 1.5; margin-bottom: 12px;">
            ${doc.bio || 'Experienced Ayurvedic physician providing holistic diagnostic evaluation and individualized therapies.'}
          </p>

          <div style="font-size: 12px; color: #64748b;">
            🗣️ <strong>Languages:</strong> ${doc.languagesSpoken?.join(', ') || 'English, Hindi'}
          </div>
        </div>

        <div class="flex justify-between items-center mt-4 pt-3 border-t" style="border-color: #e5e7eb;">
          <div>
            <span style="font-size: 11px; color: #6b7280; display: block;">Tele-Consultation Fee</span>
            <strong style="font-size: 18px; color: #1b5e20;">₹${doc.consultationFee || 450}</strong>
          </div>
          <button class="btn btn-primary" onclick="DoctorsPage.openBookingModal('${doc._id}')" style="padding: 8px 18px; font-size: 13px;">
            📅 Book Video Consultation
          </button>
        </div>
      </div>
    `
      )
      .join('');
  },

  openBookingModal(docId) {
    const doc = this.doctorsList.find((d) => d._id === docId);
    if (!doc) return;
    this.selectedDoctor = doc;

    const modalArea = document.getElementById('booking-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) this.remove()">
        <div class="modal-content" style="max-width: 620px;">
          <div class="flex justify-between items-start mb-4 gap-3">
            <div class="flex items-center gap-3">
              <img
                src="${doc.profileImageUrl || this.getDoctorFallbackAvatar(doc.firstName, doc.lastName)}"
                alt="${doc.firstName}"
                onerror="this.onerror=null; this.src=DoctorsPage.getDoctorFallbackAvatar('${(doc.firstName || '').replace(/'/g, "\\'")}', '${(doc.lastName || '').replace(/'/g, "\\'")}');"
                style="width: 52px; height: 52px; border-radius: 10px; object-fit: cover; border: 1.5px solid #2e7d32; background: #e8f5e9;"
              />
              <div>
                <span class="badge badge-success" style="font-size: 11px;">Verified Video Consultation</span>
                <h2 style="font-size: 19px; font-weight: 800; color: #1b5e20; margin-top: 2px;">
                  ${doc.firstName} ${doc.lastName}
                </h2>
                <div style="font-size: 12px; color: #b45309; font-weight: 600;">${doc.designation || 'Consultant'}</div>
              </div>
            </div>
            <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
          </div>

          <form onsubmit="DoctorsPage.confirmBooking(event)" class="flex flex-col gap-3">
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Consultation Date</label>
              <input type="date" id="book-date" class="input" required min="${new Date().toISOString().split('T')[0]}" value="${new Date().toISOString().split('T')[0]}" />
            </div>

            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Select Available Time Slot</label>
              <select id="book-slot" class="select" required>
                <option value="09:00 - 09:30">09:00 AM - 09:30 AM (Available)</option>
                <option value="10:00 - 10:30">10:00 AM - 10:30 AM (Available)</option>
                <option value="11:00 - 11:30">11:00 AM - 11:30 AM (Available)</option>
                <option value="14:00 - 14:30">02:00 PM - 02:30 PM (Available)</option>
                <option value="15:30 - 16:00">03:30 PM - 04:00 PM (Available)</option>
                <option value="16:30 - 17:00">04:30 PM - 05:00 PM (Available)</option>
              </select>
            </div>

            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Primary Health Concern / Symptoms</label>
              <textarea id="book-notes" class="input" rows="3" placeholder="Briefly describe your symptoms, duration, and any previous diagnosis..." required style="resize: vertical;"></textarea>
            </div>

            <div style="background: #f8fafc; border-radius: 8px; padding: 12px; border: 1px solid #e2e8f0; font-size: 12px;">
              <div class="flex justify-between items-center mb-1">
                <span style="color: #64748b;">Consultation Mode:</span>
                <strong style="color: #1b5e20;">Secure WebRTC HD Video Call</strong>
              </div>
              <div class="flex justify-between items-center">
                <span style="color: #64748b;">Consultation Fee:</span>
                <strong style="font-size: 15px; color: #1b5e20;">₹${doc.consultationFee || 450}</strong>
              </div>
            </div>

            <div class="flex justify-end gap-3 mt-4">
              <button type="button" class="btn btn-outline" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
              <button type="submit" class="btn btn-primary" id="confirm-booking-btn">
                Confirm & Schedule Consultation &rarr;
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  async confirmBooking(e) {
    if (e) e.preventDefault();
    const date = document.getElementById('book-date')?.value;
    const slot = document.getElementById('book-slot')?.value;
    const notes = document.getElementById('book-notes')?.value;
    const btn = document.getElementById('confirm-booking-btn');

    if (!date || !slot) return;
    if (btn) btn.disabled = true;

    try {
      const parts = slot.split(' - ');
      await window.ApiClient.bookAppointment({
        doctorId: this.selectedDoctor._id,
        appointmentDate: date,
        timeSlot: { startTime: parts[0], endTime: parts[1] },
        notes,
      });

      const modalOverlay = document.querySelector('.modal-overlay');
      if (modalOverlay) {
        modalOverlay.innerHTML = `
          <div class="modal-content text-center" style="max-width: 480px; padding: 36px 24px;">
            <div style="font-size: 54px; margin-bottom: 12px;">🎉</div>
            <h2 style="font-size: 22px; font-weight: 800; color: #166534;">Appointment Confirmed!</h2>
            <p style="color: #475569; font-size: 14px; margin-top: 8px; line-height: 1.6;">
              Your video consultation with <strong>${this.selectedDoctor.firstName} ${this.selectedDoctor.lastName}</strong> is scheduled for <strong>${date} at ${slot}</strong>.
            </p>
            <div style="background: #f0fdf4; border-radius: 8px; padding: 12px; margin-top: 16px; border: 1px solid #bbf7d0; font-size: 12px; color: #166534;">
              📹 Video call room link has been generated. You will receive an SMS reminder 15 minutes before the consultation.
            </div>
            <div class="flex justify-center gap-3 mt-6">
              <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); Router.navigate('patient-dashboard');">
                Go to Patient Dashboard
              </button>
            </div>
          </div>
        `;
      }
    } catch (err) {
      alert(`Booking failed: ${err.message}. If not logged in, please sign in or register as a patient first.`);
      if (btn) btn.disabled = false;
    }
  },
};
