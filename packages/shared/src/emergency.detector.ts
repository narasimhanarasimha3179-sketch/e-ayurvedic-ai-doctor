import { EMERGENCY_KEYWORDS } from './constants';

export interface EmergencyCheckResult {
  isEmergency: boolean;
  matchedKeywords: string[];
  alertMessage?: string;
}

export function detectEmergencySymptoms(text: string): EmergencyCheckResult {
  if (!text) {
    return { isEmergency: false, matchedKeywords: [] };
  }

  const lower = text.toLowerCase();
  const matchedKeywords: string[] = [];

  for (const keyword of EMERGENCY_KEYWORDS) {
    if (lower.includes(keyword)) {
      matchedKeywords.push(keyword);
    }
  }

  if (matchedKeywords.length > 0) {
    return {
      isEmergency: true,
      matchedKeywords,
      alertMessage: `CRITICAL ALERT: Your query contains potential red-flag medical signs (${matchedKeywords.join(
        ', '
      )}). Ayurvedic remedies and home treatments are NOT safe for acute medical emergencies. Please immediately call emergency services (108/112 in India, 911 in USA) or go to an emergency room right away.`,
    };
  }

  return {
    isEmergency: false,
    matchedKeywords: [],
  };
}
