import { EMERGENCY_KEYWORDS } from './constants';

export interface EmergencyCheckResult {
  isEmergency: boolean;
  matchedKeywords: string[];
  alertMessage?: string;
  category?: 'cardiovascular' | 'respiratory' | 'neurological' | 'trauma' | 'general';
}

/**
 * Advanced multi-layer emergency detector for medical red flags.
 * Uses exact token matching, regular expression patterns, and context analysis.
 */
export function detectEmergencySymptoms(text: string): EmergencyCheckResult {
  if (!text || typeof text !== 'string') {
    return { isEmergency: false, matchedKeywords: [] };
  }

  const clean = text.toLowerCase().trim();
  const matchedKeywords: string[] = [];
  let category: EmergencyCheckResult['category'] = 'general';

  // 1. Cardiovascular / Chest Pain Patterns (highest priority)
  const chestPainRegex =
    /(chest|heart|cardiac|angina|left arm).*(pain|pressure|tightness|burning|heaviness|discomfort|crushing|squeezing|ache)/i;
  const painInChestRegex =
    /(pain|pressure|tightness|burning|heaviness|discomfort|crushing|squeezing|ache).*(chest|heart|cardiac)/i;
  const severeChestRegex =
    /(severe|acute|sharp|crushing|bad|terrible|extreme|unbearable).*(chest|heart)/i;

  if (
    clean.includes('chest pain') ||
    clean.includes('heart pain') ||
    clean.includes('heart attack') ||
    clean.includes('cardiac arrest') ||
    chestPainRegex.test(clean) ||
    painInChestRegex.test(clean) ||
    severeChestRegex.test(clean)
  ) {
    matchedKeywords.push('chest pain / cardiovascular distress');
    category = 'cardiovascular';
  }

  // 2. Severe Respiratory Patterns
  const respiratoryRegex =
    /(cannot|can't|unable to|hard to|difficult to|struggling to)\s+(breathe|take breath)/i;
  const severeBreathRegex =
    /(severe|acute|extreme|trouble|difficulty)\s+(breathing|shortness of breath|breathlessness)/i;

  if (
    clean.includes('shortness of breath') ||
    clean.includes('cannot breathe') ||
    clean.includes("can't breathe") ||
    clean.includes('difficulty breathing') ||
    clean.includes('breathless') ||
    clean.includes('choking') ||
    clean.includes('suffocating') ||
    respiratoryRegex.test(clean) ||
    severeBreathRegex.test(clean)
  ) {
    matchedKeywords.push('acute respiratory distress / severe breathing difficulty');
    if (category === 'general') category = 'respiratory';
  }

  // 3. Neurological / Stroke / Loss of Consciousness
  const neuroRegex =
    /(stroke|facial droop|slurred speech|paralysis|unconscious|passed out|loss of consciousness|blackout|seizure|convulsion|epilepsy attack|fits)/i;
  if (neuroRegex.test(clean)) {
    matchedKeywords.push('acute neurological red flag / loss of consciousness');
    if (category === 'general') category = 'neurological';
  }

  // 4. Hemorrhage / Poisoning / Severe Trauma / Anaphylaxis
  const traumaRegex =
    /(coughing blood|vomiting blood|blood in stool|severe bleeding|bleeding profusely|hemorrhage|poison|snake bite|scorpion sting|anaphylaxis|throat closing|throat swelling|suicide|suicidal)/i;
  if (traumaRegex.test(clean)) {
    matchedKeywords.push('acute hemorrhage / poisoning / systemic red flag');
    if (category === 'general') category = 'trauma';
  }

  // 5. Keyword array loop fallback
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (clean.includes(keyword.toLowerCase()) && !matchedKeywords.includes(keyword)) {
      matchedKeywords.push(keyword);
    }
  }

  if (matchedKeywords.length > 0) {
    let alertMessage = '';
    if (category === 'cardiovascular') {
      alertMessage = `🚨 CRITICAL EMERGENCY ALERT: Chest pain, cardiac pressure, or heart symptoms detected (${matchedKeywords.join(
        ', '
      )}). Acute cardiovascular events can be life-threatening and require IMMEDIATE in-person emergency hospital care. Do NOT use Ayurvedic herbal remedies, powders, or hot drinks for chest distress. Immediately call 108/112 (India) or 911 (USA) or proceed to the nearest emergency room.`;
    } else if (category === 'respiratory') {
      alertMessage = `🚨 CRITICAL EMERGENCY ALERT: Severe respiratory distress / difficulty breathing detected (${matchedKeywords.join(
        ', '
      )}). Acute breathlessness requires immediate oxygenation and emergency clinical evaluation. Call 108/112 (India) or 911 (USA) right away.`;
    } else {
      alertMessage = `🚨 CRITICAL EMERGENCY ALERT: Your query contains potential red-flag medical signs (${matchedKeywords.join(
        ', '
      )}). Ayurvedic remedies and home treatments are NOT safe for acute medical emergencies. Please immediately call emergency services (108/112 in India, 911 in USA) or go to an emergency room right away.`;
    }

    return {
      isEmergency: true,
      matchedKeywords,
      alertMessage,
      category,
    };
  }

  return {
    isEmergency: false,
    matchedKeywords: [],
  };
}
