export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'completed'
  | 'rescheduled';

export type PaymentStatus = 'unpaid' | 'paid' | 'refunded' | 'exempt';

export interface IAppointmentTimeSlot {
  startTime: string; // e.g. "09:00"
  endTime: string;   // e.g. "09:30"
}

export interface IAppointment {
  _id: string;
  patientId: string;
  doctorId: string;
  appointmentDate: string; // ISO date string
  timeSlot: IAppointmentTimeSlot;
  status: AppointmentStatus;
  reasonForVisit: string;
  consultationType: 'video' | 'in_person';
  feeAmount: number;
  paymentStatus: PaymentStatus;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IDoctorAvailabilitySlot {
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  timeSlots: {
    startTime: string;
    endTime: string;
    maxPatients: number;
  }[];
  isActive: boolean;
  exceptionalLeaves?: string[];
}
