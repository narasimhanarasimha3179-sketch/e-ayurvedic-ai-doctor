import { IPrakritiQuestion } from '@e-ayurveda/types';

export const PRAKRITI_QUESTIONS: IPrakritiQuestion[] = [
  {
    id: 'body_frame',
    category: 'physical',
    question: 'How would you describe your natural physical frame and body structure?',
    options: [
      { optionId: 'v1', text: 'Slender, thin, prominent joints, difficulty gaining weight', dosha: 'Vata' },
      { optionId: 'p1', text: 'Medium, athletic, well-proportioned, easily maintains weight', dosha: 'Pitta' },
      { optionId: 'k1', text: 'Broad, heavy, sturdy frame, easily gains weight and hard to lose', dosha: 'Kapha' },
      { optionId: 's1', text: 'Balanced / Normal frame (neither too thin nor heavy - Sama/Neutral)', dosha: 'Sama' as any },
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
      { optionId: 's2', text: 'Normal / Healthy skin (neither excessively dry, oily, nor sensitive)', dosha: 'Sama' as any },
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
      { optionId: 's3', text: 'Normal / Healthy hair (moderate thickness, balanced texture)', dosha: 'Sama' as any },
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
      { optionId: 's4', text: 'Balanced / Regular digestion (digest meals easily on time - Sama Agni)', dosha: 'Sama' as any },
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
      { optionId: 's5', text: 'Comfortable in all seasons / Adaptable to changing weather', dosha: 'Sama' as any },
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
      { optionId: 's6', text: 'Normal, restful, balanced sleep (7-8 hours without interruption)', dosha: 'Sama' as any },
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
      { optionId: 's7', text: 'Steady & Resilient (handle stress calmly without extreme worry or rage)', dosha: 'Sama' as any },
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
      { optionId: 's8', text: 'Balanced / Good learning capacity with consistent memory retention', dosha: 'Sama' as any },
    ],
  },
];
