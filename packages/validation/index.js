// Validation engine for E-Ayurvedic AI Doctor System

function validatePatientRegistration(data) {
  const errors = [];
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('A valid email address is required');
  }
  if (!data.password || data.password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push('First name must be at least 2 characters');
  }
  if (!data.lastName || data.lastName.trim().length < 1) {
    errors.push('Last name is required');
  }
  return { isValid: errors.length === 0, errors };
}

function validateDoctorRegistration(data) {
  const errors = [];
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('A valid email address is required');
  }
  if (!data.password || data.password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push('First name must be at least 2 characters');
  }
  if (!data.lastName || data.lastName.trim().length < 1) {
    errors.push('Last name is required');
  }
  if (!data.medicalRegistrationNumber || data.medicalRegistrationNumber.trim().length < 3) {
    errors.push('Medical Registration Number is mandatory for doctors');
  }
  if (!data.stateMedicalCouncil || data.stateMedicalCouncil.trim().length < 2) {
    errors.push('State Medical Council name is required');
  }
  if (!data.specializations || !data.specializations.length) {
    errors.push('At least one specialization is required');
  }
  return { isValid: errors.length === 0, errors };
}

function validateLogin(data) {
  const errors = [];
  if (!data.email || !data.email.trim()) errors.push('Email is required');
  if (!data.password || !data.password.trim()) errors.push('Password is required');
  return { isValid: errors.length === 0, errors };
}

function validateAppointmentBooking(data) {
  const errors = [];
  if (!data.doctorId) errors.push('Doctor ID is required');
  if (!data.appointmentDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.appointmentDate)) {
    errors.push('Appointment date must be formatted YYYY-MM-DD');
  }
  if (!data.timeSlot || !data.timeSlot.startTime || !data.timeSlot.endTime) {
    errors.push('Valid timeSlot with startTime and endTime is required');
  }
  if (!data.reasonForVisit || data.reasonForVisit.trim().length < 3) {
    errors.push('Reason for visit must be specified');
  }
  return { isValid: errors.length === 0, errors };
}

module.exports = {
  validatePatientRegistration,
  validateDoctorRegistration,
  validateLogin,
  validateAppointmentBooking,
};
