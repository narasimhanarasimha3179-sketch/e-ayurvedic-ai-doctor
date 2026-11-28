const APP_NAME = 'E-Ayurvedic AI Doctor System';
const API_VERSION = 'v1';

const MEDICAL_SAFETY_DISCLAIMER =
  'IMPORTANT MEDICAL NOTICE: This AI system is an educational and wellness reference tool developed under classical Ayurvedic literature principles. It is NOT a substitute for professional clinical medical evaluation, in-person diagnosis, or emergency healthcare. If you are experiencing severe, acute, or life-threatening symptoms, immediately contact emergency medical services (108/112 in India, 911 in USA) or proceed to the nearest hospital.';

const DOSHAS = ['Vata', 'Pitta', 'Kapha'];

const RASA_TYPES = [
  'Madhura (Sweet)',
  'Amla (Sour)',
  'Lavana (Salty)',
  'Katu (Pungent)',
  'Tikta (Bitter)',
  'Kashaya (Astringent)',
];

const EMERGENCY_KEYWORDS = [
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

function detectEmergencySymptoms(text) {
  if (!text || typeof text !== 'string') {
    return { isEmergency: false, matchedKeywords: [] };
  }

  const clean = text.toLowerCase().trim();
  const matchedKeywords = [];
  let category = 'general';

  // 1. Cardiovascular / Chest Pain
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
    matchedKeywords.push('chest pain');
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
    if (!matchedKeywords.includes('shortness of breath') && clean.includes('shortness of breath')) {
      matchedKeywords.push('shortness of breath');
    } else if (!matchedKeywords.includes('severe breathing difficulty')) {
      matchedKeywords.push('severe breathing difficulty');
    }
    if (category === 'general') category = 'respiratory';
  }

  // 3. Neurological / Stroke / Loss of Consciousness
  const neuroRegex =
    /(stroke|facial droop|slurred speech|paralysis|unconscious|passed out|loss of consciousness|blackout|seizure|convulsion|epilepsy attack|fits)/i;
  if (neuroRegex.test(clean)) {
    if (clean.includes('stroke')) matchedKeywords.push('stroke');
    else if (clean.includes('unconscious')) matchedKeywords.push('unconscious');
    else if (clean.includes('seizure')) matchedKeywords.push('seizure');
    else matchedKeywords.push('loss of consciousness');
    if (category === 'general') category = 'neurological';
  }

  // 4. Hemorrhage / Poisoning / Severe Trauma / Anaphylaxis
  const traumaRegex =
    /(coughing blood|vomiting blood|blood in stool|severe bleeding|bleeding profusely|hemorrhage|poison|snake bite|scorpion sting|anaphylaxis|throat closing|throat swelling|suicide|suicidal)/i;
  if (traumaRegex.test(clean)) {
    if (clean.includes('bleeding')) matchedKeywords.push('severe bleeding');
    else if (clean.includes('poison')) matchedKeywords.push('poisoning');
    else matchedKeywords.push('acute trauma');
    if (category === 'general') category = 'trauma';
  }

  // 5. Keyword list lookup
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (clean.includes(keyword.toLowerCase()) && !matchedKeywords.includes(keyword)) {
      matchedKeywords.push(keyword);
    }
  }

  if (matchedKeywords.length > 0) {
    let alertMessage = '';
    if (category === 'cardiovascular') {
      alertMessage = `🚨 CRITICAL ALERT: Chest pain, cardiac pressure, or heart symptoms detected (${matchedKeywords.join(
        ', '
      )}). Acute cardiovascular events can be life-threatening and require IMMEDIATE in-person emergency hospital care. Do NOT use Ayurvedic herbal remedies, powders, or hot drinks for chest distress. Immediately call 108/112 (India) or 911 (USA) or proceed to the nearest emergency room.`;
    } else if (category === 'respiratory') {
      alertMessage = `🚨 CRITICAL ALERT: Severe respiratory distress / difficulty breathing detected (${matchedKeywords.join(
        ', '
      )}). Acute breathlessness requires immediate oxygenation and emergency clinical evaluation. Call 108/112 (India) or 911 (USA) right away.`;
    } else {
      alertMessage = `🚨 CRITICAL ALERT: Your query contains potential red-flag medical signs (${matchedKeywords.join(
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
      { optionId: 's1', text: 'Balanced / Normal frame (neither too thin nor heavy - Sama/Neutral)', dosha: 'Sama' },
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
      { optionId: 's2', text: 'Normal / Healthy skin (neither excessively dry, oily, nor sensitive)', dosha: 'Sama' },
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
      { optionId: 's3', text: 'Normal / Healthy hair (moderate thickness, balanced texture)', dosha: 'Sama' },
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
      { optionId: 's4', text: 'Balanced / Regular digestion (digest meals easily on time - Sama Agni)', dosha: 'Sama' },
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
      { optionId: 's5', text: 'Comfortable in all seasons / Adaptable to changing weather', dosha: 'Sama' },
    ],
  },
  {
    id: 'sleep_pattern',
    category: 'physiological',
    question: 'What is the nature and depth of your typical sleep?',
    options: [
      { optionId: 'v6', text: 'Light, interrupted, vivid dreams, prone to waking up early', dosha: 'Vata' },
      { optionId: 'p6', text: 'Moderate, sound 6-7 hours, passionate or adventurous dreams', dosha: 'Pitta' },
      { optionId: 'k6', text: 'Deep, heavy, prolonged 8+ hours, difficulty waking up in the morning', dosha: 'Kapha' },
      { optionId: 's6', text: 'Normal, restful, balanced sleep (7-8 hours without interruption)', dosha: 'Sama' },
    ],
  },
  {
    id: 'mental_temperament',
    category: 'psychological',
    question: 'How does your mind typically respond to sudden stress or pressure?',
    options: [
      { optionId: 'v7', text: 'Anxiety, worry, racing thoughts, restlessness and indecision', dosha: 'Vata' },
      { optionId: 'p7', text: 'Irritability, impatience, frustration, anger or critical reaction', dosha: 'Pitta' },
      { optionId: 'k7', text: 'Calm, steady, slow to react, withdrawal or complacency', dosha: 'Kapha' },
      { optionId: 's7', text: 'Steady & Resilient (handle stress calmly without extreme worry or rage)', dosha: 'Sama' },
    ],
  },
  {
    id: 'memory_learning',
    category: 'behavioral',
    question: 'How is your typical learning style and memory retention?',
    options: [
      { optionId: 'v8', text: 'Fast learner but quickly forgets; active, agile thinking', dosha: 'Vata' },
      { optionId: 'p8', text: 'Sharp, analytical, logical, retains key concepts with clarity', dosha: 'Pitta' },
      { optionId: 'k8', text: 'Slow to learn but retains permanently once grasped; steady memory', dosha: 'Kapha' },
      { optionId: 's8', text: 'Balanced / Good learning capacity with consistent memory retention', dosha: 'Sama' },
    ],
  },
];

function calculatePrakriti(answers) {
  let vataCount = 0;
  let pittaCount = 0;
  let kaphaCount = 0;

  if (Array.isArray(answers)) {
    for (const a of answers) {
      const d = a.doshaImpact || a.dosha;
      if (d === 'Vata') vataCount += 2;
      else if (d === 'Pitta') pittaCount += 2;
      else if (d === 'Kapha') kaphaCount += 2;
      else if (d === 'Sama') {
        vataCount += 1;
        pittaCount += 1;
        kaphaCount += 1;
      }
    }
  } else if (answers && typeof answers === 'object') {
    for (const q of PRAKRITI_QUESTIONS) {
      const selectedOptionId = answers[q.id];
      if (selectedOptionId) {
        const match = q.options.find((opt) => opt.optionId === selectedOptionId);
        if (match) {
          if (match.dosha === 'Vata') vataCount += 2;
          else if (match.dosha === 'Pitta') pittaCount += 2;
          else if (match.dosha === 'Kapha') kaphaCount += 2;
          else if (match.dosha === 'Sama') {
            vataCount += 1;
            pittaCount += 1;
            kaphaCount += 1;
          }
        }
      }
    }
  }

  const total = vataCount + pittaCount + kaphaCount || 1;
  const vataPercentage = Math.round((vataCount / total) * 100);
  const pittaPercentage = Math.round((pittaCount / total) * 100);
  const kaphaPercentage = 100 - (vataPercentage + pittaPercentage);

  const scores = [
    { dosha: 'Vata', score: vataPercentage, count: vataCount },
    { dosha: 'Pitta', score: pittaPercentage, count: pittaCount },
    { dosha: 'Kapha', score: kaphaPercentage, count: kaphaCount },
  ].sort((a, b) => b.score - a.score);

  const top1 = scores[0];
  const top2 = scores[1];

  let primaryDosha = top1.dosha;
  let secondaryDosha = top2.dosha;
  let constitutionType = 'Ekadoshaja';

  if (scores[0].score === scores[1].score && scores[1].score === scores[2].score) {
    primaryDosha = 'Tridoshic (Sama Dosha)';
    secondaryDosha = null;
    constitutionType = 'Samadoshaja';
  } else if (top1.score - top2.score <= 14 || top1.count === top2.count) {
    const pair = [top1.dosha, top2.dosha].sort().join('-');
    if (pair === 'Pitta-Vata' || pair === 'Vata-Pitta') primaryDosha = 'Vata-Pitta';
    else if (pair === 'Kapha-Pitta' || pair === 'Pitta-Kapha') primaryDosha = 'Pitta-Kapha';
    else primaryDosha = 'Vata-Kapha';
    secondaryDosha = top2.dosha;
    constitutionType = 'Dvidoshaja';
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

  const recommendations = {
    diet: dietaryGuidance.join(' '),
    lifestyle: lifestyleGuidance.join(' '),
  };

  return {
    vataScore: vataCount,
    pittaScore: pittaCount,
    kaphaScore: kaphaCount,
    vataPercentage,
    pittaPercentage,
    kaphaPercentage,
    primaryDosha,
    secondaryDosha,
    constitutionType,
    characteristics,
    dietaryGuidance,
    lifestyleGuidance,
    recommendations,
  };
}

module.exports = {
  APP_NAME,
  API_VERSION,
  MEDICAL_SAFETY_DISCLAIMER,
  DOSHAS,
  RASA_TYPES,
  EMERGENCY_KEYWORDS,
  PRAKRITI_QUESTIONS,
  detectEmergencySymptoms,
  calculatePrakriti,
  calculatePrakritiScore: calculatePrakriti,
};
