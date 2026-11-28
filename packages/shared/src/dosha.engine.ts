import {
  DoshaType,
  PrakritiClassification,
  IPrakritiCalculationResult,
} from '@e-ayurveda/types';

export interface AnswerInput {
  questionId: string;
  selectedOption: string;
  doshaImpact: DoshaType;
}

export function calculatePrakriti(answers: AnswerInput[]): IPrakritiCalculationResult {
  if (!answers || answers.length === 0) {
    throw new Error('At least one answer is required to calculate Prakriti');
  }

  let vataCount = 0;
  let pittaCount = 0;
  let kaphaCount = 0;

  for (const a of answers) {
    if (a.doshaImpact === 'Vata') vataCount += 2;
    else if (a.doshaImpact === 'Pitta') pittaCount += 2;
    else if (a.doshaImpact === 'Kapha') kaphaCount += 2;
    else if ((a.doshaImpact as string) === 'Sama') {
      vataCount += 1;
      pittaCount += 1;
      kaphaCount += 1;
    }
  }

  const total = (vataCount + pittaCount + kaphaCount) || 1;
  const vataPercentage = Math.round((vataCount / total) * 100);
  const pittaPercentage = Math.round((pittaCount / total) * 100);
  const kaphaPercentage = Math.max(0, 100 - (vataPercentage + pittaPercentage));

  // Determine classification
  const scores: { dosha: DoshaType; score: number }[] = [
    { dosha: 'Vata', score: vataPercentage },
    { dosha: 'Pitta', score: pittaPercentage },
    { dosha: 'Kapha', score: kaphaPercentage },
  ];

  scores.sort((a, b) => b.score - a.score);

  const top1 = scores[0];
  const top2 = scores[1];
  const top3 = scores[2];

  let primaryDosha: PrakritiClassification;
  let secondaryDosha: DoshaType | undefined;

  // If top doshas are close (difference <= 12%)
  if (top1.score - top3.score <= 10) {
    primaryDosha = 'Tridoshic';
  } else if (top1.score - top2.score <= 14) {
    // Dual dosha
    const pair = [top1.dosha, top2.dosha].sort().join('-');
    if (pair === 'Pitta-Vata' || pair === 'Vata-Pitta') primaryDosha = 'Vata-Pitta';
    else if (pair === 'Kapha-Pitta' || pair === 'Pitta-Kapha') primaryDosha = 'Pitta-Kapha';
    else primaryDosha = 'Vata-Kapha';
    secondaryDosha = top2.dosha;
  } else {
    primaryDosha = top1.dosha;
    secondaryDosha = top2.dosha;
  }

  // Guidance based on dominant dosha
  const characteristics: string[] = [];
  const dietaryGuidance: string[] = [];
  const lifestyleGuidance: string[] = [];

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
