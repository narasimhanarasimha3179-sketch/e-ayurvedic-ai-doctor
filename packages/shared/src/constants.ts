export const APP_NAME = 'E-Ayurvedic AI Doctor System';
export const API_VERSION = 'v1';

export const MEDICAL_SAFETY_DISCLAIMER =
  'IMPORTANT MEDICAL NOTICE: This AI system is an educational and wellness reference tool developed under classical Ayurvedic literature principles. It is NOT a substitute for professional clinical medical evaluation, in-person diagnosis, or emergency healthcare. If you are experiencing severe, acute, or life-threatening symptoms, immediately contact emergency medical services (108/112 in India, 911 in USA) or proceed to the nearest hospital.';

export const DOSHAS = ['Vata', 'Pitta', 'Kapha'] as const;

export const RASA_TYPES = [
  'Madhura (Sweet)',
  'Amla (Sour)',
  'Lavana (Salty)',
  'Katu (Pungent)',
  'Tikta (Bitter)',
  'Kashaya (Astringent)',
] as const;

// Comprehensive emergency keywords & phrases covering professor tests and real-world clinical red flags
export const EMERGENCY_KEYWORDS = [
  'chest pain',
  'chest heaviness',
  'chest pressure',
  'chest tightness',
  'pain in chest',
  'pain in my chest',
  'heart pain',
  'heart attack',
  'cardiac arrest',
  'severe breathing difficulty',
  'difficulty breathing',
  'trouble breathing',
  'hard to breathe',
  'cannot breathe',
  "can't breathe",
  'shortness of breath',
  'breathless',
  'unconscious',
  'passed out',
  'loss of consciousness',
  'fainting',
  'blackout',
  'stroke',
  'facial droop',
  'slurred speech',
  'paralysis',
  'numbness in arm',
  'severe bleeding',
  'heavy bleeding',
  'hemorrhage',
  'bleeding profusely',
  'coughing blood',
  'vomiting blood',
  'blood in stool',
  'poisoning',
  'consumed poison',
  'snake bite',
  'scorpion sting',
  'seizure',
  'convulsion',
  'fits',
  'epilepsy attack',
  'anaphylaxis',
  'severe allergic reaction',
  'throat closing',
  'throat swelling',
  'suicidal ideation',
  'suicide',
  'severe head injury',
  'high fever with convulsion',
];
