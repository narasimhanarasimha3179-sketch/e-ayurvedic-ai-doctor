// Centralized API Client for E-Ayurvedic AI Doctor System
const API_BASE_URL =
  window.API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? 'https://e-ayurvedic-ai-backend.onrender.com/api/v1'
    : typeof window !== 'undefined' && window.location.port === '3001'
    ? 'http://localhost:5001/api/v1'
    : 'http://localhost:5000/api/v1');

class ApiClient {
  static getToken() {
    return localStorage.getItem('ayur_access_token');
  }

  static getRefreshToken() {
    return localStorage.getItem('ayur_refresh_token');
  }

  static setTokens(accessToken, refreshToken) {
    if (accessToken) localStorage.setItem('ayur_access_token', accessToken);
    if (refreshToken) localStorage.setItem('ayur_refresh_token', refreshToken);
  }

  static clearTokens() {
    localStorage.removeItem('ayur_access_token');
    localStorage.removeItem('ayur_refresh_token');
    localStorage.removeItem('ayur_user');
  }

  static clearAuth() {
    this.clearTokens();
  }

  static getUser() {
    const raw = localStorage.getItem('ayur_user');
    return raw ? JSON.parse(raw) : null;
  }

  static setUser(user) {
    localStorage.setItem('ayur_user', JSON.stringify(user));
  }

  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      'Bypass-Tunnel-Reminder': 'true',
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json().catch(() => ({}));

      // Handle 401 Unauthorized: Attempt token refresh
      if (response.status === 401 && this.getRefreshToken() && !options._isRetry) {
        const refreshed = await this.refreshToken();
        if (refreshed) {
          return this.request(endpoint, { ...options, _isRetry: true });
        } else {
          this.clearTokens();
          window.dispatchEvent(new CustomEvent('auth:expired'));
        }
      }

      if (!response.ok) {
        throw new Error(data.message || `API error (${response.status})`);
      }

      return data;
    } catch (err) {
      console.error(`[API Error] ${endpoint}:`, err);
      throw err;
    }
  }

  static async refreshToken() {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: this.getRefreshToken() }),
      });
      const data = await res.json();
      if (res.ok && data.data?.accessToken) {
        this.setTokens(data.data.accessToken);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  // Auth endpoints
  static registerPatient(payload) { return this.request('/auth/register/patient', { method: 'POST', body: JSON.stringify(payload) }); }
  static registerDoctor(payload) { return this.request('/auth/register/doctor', { method: 'POST', body: JSON.stringify(payload) }); }
  static login(payload) { return this.request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }); }
  static getCurrentUser() { return this.request('/auth/me'); }
  static logout() { return this.request('/auth/logout', { method: 'POST' }); }

  // Patient endpoints
  static getPatientProfile() { return this.request('/patient/profile'); }
  static updatePatientProfile(payload) { return this.request('/patient/profile', { method: 'PUT', body: JSON.stringify(payload) }); }
  static getMedicalRecords() { return this.request('/patient/records'); }
  static addMedicalRecord(payload) { return this.request('/patient/records', { method: 'POST', body: JSON.stringify(payload) }); }
  static deleteMedicalRecord(id) { return this.request(`/patient/records/${id}`, { method: 'DELETE' }); }

  // Doctor directory & profiles
  static getDoctors(params = '') { return this.request(`/doctors${params ? '?' + params : ''}`); }
  static getDoctorById(id) { return this.request(`/doctors/${id}`); }
  static getDoctorSelf() { return this.request('/doctors/profile/me'); }
  static updateDoctorProfile(payload) { return this.request('/doctors/profile/me', { method: 'PUT', body: JSON.stringify(payload) }); }
  static updateDoctorAvailability(payload) { return this.request('/doctors/availability/me', { method: 'PUT', body: JSON.stringify(payload) }); }

  // Appointments
  static bookAppointment(payload) { return this.request('/appointments/book', { method: 'POST', body: JSON.stringify(payload) }); }
  static getPatientAppointments() { return this.request('/appointments/patient'); }
  static getDoctorAppointments() { return this.request('/appointments/doctor'); }
  static acceptAppointment(id) { return this.request(`/appointments/${id}/accept`, { method: 'PUT' }); }
  static rejectAppointment(id, reason) { return this.request(`/appointments/${id}/reject`, { method: 'PUT', body: JSON.stringify({ reason }) }); }
  static cancelAppointment(id, reason) { return this.request(`/appointments/${id}/cancel`, { method: 'PUT', body: JSON.stringify({ reason }) }); }
  static addConsultationNotes(id, payload) { return this.request(`/appointments/${id}/consultation`, { method: 'POST', body: JSON.stringify(payload) }); }

  // AI & RAG
  static sendAiMessage(message, language = 'en', category = 'general', sessionId = null) {
    return this.request('/ai/chat', { method: 'POST', body: JSON.stringify({ message, language, category, sessionId }) });
  }
  static getAiChatHistory() { return this.request('/ai/history'); }
  static checkSymptoms(symptoms, associatedFactors = []) {
    return this.request('/ai/symptom-check', { method: 'POST', body: JSON.stringify({ symptoms, associatedFactors }) });
  }
  static identifyPlant(filename, mimeType) {
    return this.request('/ai/plant-identify', { method: 'POST', body: JSON.stringify({ filename, mimeType }) });
  }

  // Prakriti
  static getPrakritiQuestions() { return this.request('/prakriti/questions'); }
  static calculatePrakriti(answers) { return this.request('/prakriti/calculate', { method: 'POST', body: JSON.stringify({ answers }) }); }
  static getPrakritiHistory() { return this.request('/prakriti/history'); }

  // Catalog
  static getMedicines(params = '') { return this.request(`/catalog/medicines${params ? '?' + params : ''}`); }
  static getMedicineById(id) { return this.request(`/catalog/medicines/${id}`); }
  static getPlants(params = '') { return this.request(`/catalog/plants${params ? '?' + params : ''}`); }
  static getPlantById(id) { return this.request(`/catalog/plants/${id}`); }
  static getArticles(params = '') { return this.request(`/catalog/articles${params ? '?' + params : ''}`); }

  // Video session
  static getVideoSession(appointmentId) { return this.request(`/video/session/${appointmentId}`); }
  static joinVideoSession(appointmentId) { return this.request(`/video/session/${appointmentId}/join`, { method: 'POST' }); }
  static endVideoSession(appointmentId) { return this.request(`/video/session/${appointmentId}/end`, { method: 'POST' }); }

  // Admin
  static getAdminDashboard() { return this.request('/admin/dashboard'); }
  static getPendingDoctors() { return this.request('/admin/doctors/pending'); }
  static verifyDoctor(id, status, adminNotes = '') { return this.request(`/admin/doctors/${id}/verify`, { method: 'PUT', body: JSON.stringify({ status, adminNotes }) }); }
  static getUsers(role = '') { return this.request(`/admin/users${role ? '?role=' + role : ''}`); }
  static updateUserStatus(id, isActive) { return this.request(`/admin/users/${id}/status`, { method: 'PUT', body: JSON.stringify({ isActive }) }); }
  static getAuditLogs() { return this.request('/admin/audit-logs'); }

  // Notifications & Feedback
  static getNotifications() { return this.request('/feedback/notifications'); }
  static markNotificationRead(id) { return this.request(`/feedback/notifications/${id}/read`, { method: 'PUT' }); }
  static submitFeedback(payload) { return this.request('/feedback', { method: 'POST', body: JSON.stringify(payload) }); }
}

window.ApiClient = ApiClient;
