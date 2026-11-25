import { UserRole, LanguageCode } from './common.types';

export interface IUser {
  _id: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  preferredLanguage: LanguageCode;
  createdAt: string;
  updatedAt: string;
}

export interface IPatientProfile {
  _id: string;
  userId: string | IUser;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  bloodGroup?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  emergencyContact?: {
    name: string;
    relationship: string;
    phoneNumber: string;
  };
  prakritiResult?: {
    primaryDosha: string;
    secondaryDosha?: string;
    vataScore: number;
    pittaScore: number;
    kaphaScore: number;
    assessedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export type DoctorVerificationStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export interface IDoctorQualification {
  degree: string;
  institution: string;
  year: number;
}

export interface IDoctorProfile {
  _id: string;
  userId: string | IUser;
  medicalRegistrationNumber: string;
  stateMedicalCouncil: string;
  yearOfRegistration: number;
  qualifications: IDoctorQualification[];
  specializations: string[];
  experienceYears: number;
  bio: string;
  consultationFee: number;
  languagesSpoken: string[];
  verificationStatus: DoctorVerificationStatus;
  averageRating: number;
  totalRatings: number;
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}
