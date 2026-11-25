const APP_NAME = 'E-Ayurvedic AI Doctor System';
const API_VERSION = 'v1';

const MEDICAL_SAFETY_DISCLAIMER =
  'IMPORTANT MEDICAL NOTICE: This AI system is an educational and wellness reference tool developed under classical Ayurvedic literature principles. It is NOT a substitute for professional clinical medical evaluation, in-person diagnosis, or emergency healthcare. If you are experiencing severe, acute, or life-threatening symptoms, immediately contact emergency medical services or proceed to the nearest hospital.';

const DOSHAS = ['Vata', 'Pitta', 'Kapha'];

const EMERGENCY_KEYWORDS = [
  'chest pain',
  'heart attack',
  'severe breathing difficulty',
  'shortness of breath',
  'unconscious',
  'stroke',
  'paralysis',
  'severe bleeding',
  'hemorrhage',
  'poisoning',
  'seizure',
  'convulsion',
  'anaphylaxis',
  'severe allergic reaction',
  'suicidal ideation',
  'coughing blood',
  'vomiting blood',
];

function detectEmergencySymptoms(text) {
  if (!text) return { isEmergency: false, matchedKeywords: [] };
  const lower = text.toLowerCase();
  const matched = [];
  for (const kw of EMERGENCY_KEYWORDS) {
    if (lower.includes(kw)) matched.push(kw);
  }
  if (matched.length > 0) {
    return {
      isEmergency: true,
      matchedKeywords: matched,
      alertMessage: `CRITICAL ALERT: Your query contains potential red-flag medical signs (${matched.join(
        ', '
      )}). Ayurvedic remedies and home treatments are NOT safe for acute medical emergencies. Please immediately call emergency services (108/112 in India, 911 in USA) or go to an emergency room right away.`,
    };
  }
  return { isEmergency: false, matchedKeywords: [] };
}

const PRAKRITI_QUESTIONS = [
  {
    id: 'body_frame',
    category: 'physical',
    question: 'How would you describe your natural physical frame and body structure?',
    options: [
      { optionId: 'v1', text: 'Slender, thin, prominent joints, difficulty gaining weight', dosha: 'Vata' },
      { optionId: 'p1', text: 'Medium, athletic, well-proportioned, easily maintains weight', dosha: 'Pitta' },
      { optionId: 'k1', text: 'Broad, heavy, sturdy frame, easily gains weight and hard to lose', dosha: 'Kapha' },
    ],
  },
  {
    id: 'skin_texture',
    category: 'physical',
    question: 'What is the natural texture and temperature of your skin?',
    options: [
      { optionId: 'v2', text: 'Dry, rough, thin, cool to touch, prone to cracking in winter', dosha: 'Vata' },
      { optionId: 'p2', text: 'Warm, soft, sensitive, prone to redness, moles, freckles or acne', dosha: 'Pitta' },
      { optionId: 'k2', text: 'Thick, oily, smooth, cool, soft and well-hydrated', dosha: 'Kapha' },
    ],
  },
  {
    id: 'hair_type',
    category: 'physical',
    question: 'How would you characterize your natural hair?',
    options: [
      { optionId: 'v3', text: 'Dry, brittle, frizzy, coarse, slightly dark or dull', dosha: 'Vata' },
      { optionId: 'p3', text: 'Fine, silky, straight, tendency toward early graying or thinning', dosha: 'Pitta' },
      { optionId: 'k3', text: 'Thick, lustrous, wavy or curly, strong and abundant', dosha: 'Kapha' },
    ],
  },
  {
    id: 'appetite_digestion',
    category: 'physiological',
    question: 'How is your appetite and digestive fire (Agni)?',
    options: [
      { optionId: 'v4', text: 'Variable, irregular, sometimes ravenous and sometimes forgetting to eat (Vishama Agni)', dosha: 'Vata' },
      { optionId: 'p4', text: 'Strong, intense, irritable if meals are skipped or delayed (Tikshna Agni)', dosha: 'Pitta' },
      { optionId: 'k4', text: 'Steady, slow, can easily skip meals without irritability (Manda Agni)', dosha: 'Kapha' },
    ],
  },
  {
    id: 'weather_preference',
    category: 'physiological',
    question: 'Which weather or climate do you find least comfortable?',
    options: [
      { optionId: 'v5', text: 'Dislike cold, dry and windy climates; love warm sunshine', dosha: 'Vata' },
      { optionId: 'p5', text: 'Dislike heat and intense sunlight; thrive in cool breezy weather', dosha: 'Pitta' },
      { optionId: 'k5', text: 'Dislike cold and damp/humid weather; prefer warm and dry conditions', dosha: 'Kapha' },
    ],
  },
  {
    id: 'sleep_pattern',
    category: 'physiological',
    question: 'What is your typical sleep pattern?',
    options: [
      { optionId: 'v6', text: 'Light, interrupted sleep, light sleeper, prone to insomnia or vivid dreams', dosha: 'Vata' },
      { optionId: 'p6', text: 'Moderate (6-7 hours), wake up alert, occasionally wake feeling warm', dosha: 'Pitta' },
      { optionId: 'k6', text: 'Deep, heavy, uninterrupted sleep (8+ hours), slow to get out of bed', dosha: 'Kapha' },
    ],
  },
  {
    id: 'mental_temperament',
    category: 'psychological',
    question: 'Under stress or pressure, how do you tend to react?',
    options: [
      { optionId: 'v7', text: 'Anxious, worried, overthinking, restless, nervous', dosha: 'Vata' },
      { optionId: 'p7', text: 'Impatient, irritable, critical, passionate, frustrated', dosha: 'Pitta' },
      { optionId: 'k7', text: 'Calm, patient, slow to react, occasionally withdrawn or complacent', dosha: 'Kapha' },
    ],
  },
  {
    id: 'memory_learning',
    category: 'psychological',
    question: 'How do you learn and retain new information?',
    options: [
      { optionId: 'v8', text: 'Quick to grasp, highly creative, but quick to forget details', dosha: 'Vata' },
      { optionId: 'p8', text: 'Sharp, analytical, methodical intellect, excellent structured recall', dosha: 'Pitta' },
      { optionId: 'k8', text: 'Takes time to learn, but once grasped, retained permanently', dosha: 'Kapha' },
    ],
  },
];

function calculatePrakriti(answers) {
  if (!answers || !answers.length) {
    throw new Error('At least one answer is required to calculate Prakriti');
  }

  let vataCount = 0;
  let pittaCount = 0;
  let kaphaCount = 0;

  for (const a of answers) {
    if (a.doshaImpact === 'Vata') vataCount++;
    else if (a.doshaImpact === 'Pitta') pittaCount++;
    else if (a.doshaImpact === 'Kapha') kaphaCount++;
  }

  const total = answers.length;
  const vataPercentage = Math.round((vataCount / total) * 100);
  const pittaPercentage = Math.round((pittaCount / total) * 100);
  const kaphaPercentage = Math.max(0, 100 - (vataPercentage + pittaPercentage));

  const scores = [
    { dosha: 'Vata', score: vataPercentage },
    { dosha: 'Pitta', score: pittaPercentage },
    { dosha: 'Kapha', score: kaphaPercentage },
  ].sort((a, b) => b.score - a.score);

  const top1 = scores[0];
  const top2 = scores[1];
  const top3 = scores[2];

  let primaryDosha;
  let secondaryDosha;

  if (top1.score - top3.score <= 10) {
    primaryDosha = 'Tridoshic';
  } else if (top1.score - top2.score <= 14) {
    const pair = [top1.dosha, top2.dosha].sort().join('-');
    if (pair === 'Pitta-Vata' || pair === 'Vata-Pitta') primaryDosha = 'Vata-Pitta';
    else if (pair === 'Kapha-Pitta' || pair === 'Pitta-Kapha') primaryDosha = 'Pitta-Kapha';
    else primaryDosha = 'Vata-Kapha';
    secondaryDosha = top2.dosha;
  } else {
    primaryDosha = top1.dosha;
    secondaryDosha = top2.dosha;
  }

  const characteristics = [];
  const dietaryGuidance = [];
  const lifestyleGuidance = [];

  if (top1.dosha === 'Vata' || primaryDosha.includes('Vata')) {
    characteristics.push(
      'Air & Ether elements: quick, creative, energetic, adaptable, sensitive to dry and cold weather.'
    );
    dietaryGuidance.push(
      'Favor warm, freshly cooked, grounding foods with unctuous qualities (healthy fats like ghee, sesame oil).'
    );
    dietaryGuidance.push(
      'Emphasize Sweet, Sour, and Salty tastes; limit raw, dry salads, cold water, and bitter/astringent foods.'
    );
    lifestyleGuidance.push(
      'Maintain regular daily routines (regular sleep and meal times), practice gentle yoga, and daily warm oil massage (Abhyanga).'
    );
  }

  if (top1.dosha === 'Pitta' || primaryDosha.includes('Pitta')) {
    characteristics.push(
      'Fire & Water elements: intelligent, decisive, ambitious, efficient digestion, sensitive to excessive heat.'
    );
    dietaryGuidance.push(
      'Favor cooling, moderately heavy foods; prioritize Sweet, Bitter, and Astringent tastes.'
    );
    dietaryGuidance.push(
      'Minimize excessively spicy, fried, fermented, salty, and sour foods; drink coconut water and mint infusions.'
    );
    lifestyleGuidance.push(
      'Avoid midday sun exposure, cultivate moderation, practice cooling breathing exercises (Sheetali/Sheetkari Pranayama).'
    );
  }

  if (top1.dosha === 'Kapha' || primaryDosha.includes('Kapha')) {
    characteristics.push(
      'Earth & Water elements: calm, loving, loyal, robust physical endurance, tendency toward sluggishness or congestion.'
    );
    dietaryGuidance.push(
      'Favor light, warm, dry, and stimulating meals; emphasize Pungent, Bitter, and Astringent tastes.'
    );
    dietaryGuidance.push(
      'Minimize heavy dairy, sweets, deep-fried snacks, and iced beverages; include warming spices like ginger, black pepper, and cinnamon.'
    );
    lifestyleGuidance.push(
      'Engage in regular vigorous physical activity, avoid daytime sleeping, and seek variety and mental stimulation.'
    );
  }

  return {
    vataScore: vataCount,
    pittaScore: pittaCount,
    kaphaScore: kaphaCount,
    vataPercentage,
    pittaPercentage,
    kaphaPercentage,
    primaryDosha,
    secondaryDosha,
    characteristics,
    dietaryGuidance,
    lifestyleGuidance,
  };
}

module.exports = {
  APP_NAME,
  API_VERSION,
  MEDICAL_SAFETY_DISCLAIMER,
  DOSHAS,
  EMERGENCY_KEYWORDS,
  detectEmergencySymptoms,
  PRAKRITI_QUESTIONS,
  calculatePrakriti,
};
