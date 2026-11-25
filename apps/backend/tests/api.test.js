const assert = require('assert');
const path = require('path');

const sharedPath = path.resolve(__dirname, '../../../packages/shared');
const validationPath = path.resolve(__dirname, '../../../packages/validation');

// Test 1: Shared Emergency Detector
console.log('--- TEST 1: Ayurvedic Emergency Detector ---');
const shared = require(sharedPath);
const redFlagCheck = shared.detectEmergencySymptoms('Patient has severe acute chest pain and shortness of breath');
assert.strictEqual(redFlagCheck.isEmergency, true, 'Emergency signs must be detected');
assert.ok(redFlagCheck.matchedKeywords.includes('chest pain'), 'Chest pain must be flagged');
assert.ok(redFlagCheck.alertMessage.includes('CRITICAL ALERT'), 'Alert message must be generated');

const normalCheck = shared.detectEmergencySymptoms('Looking for dietary tips for seasonal winter dry skin');
assert.strictEqual(normalCheck.isEmergency, false, 'Normal query should not trigger emergency');
console.log('✅ Emergency detector tests passed successfully.');

// Test 2: Deterministic Prakriti Scoring Engine
console.log('\n--- TEST 2: Deterministic Prakriti Scoring Engine ---');
const vataDominantAnswers = [
  { questionId: 'body_frame', selectedOption: 'v1', doshaImpact: 'Vata' },
  { questionId: 'skin_texture', selectedOption: 'v2', doshaImpact: 'Vata' },
  { questionId: 'hair_type', selectedOption: 'v3', doshaImpact: 'Vata' },
  { questionId: 'appetite_digestion', selectedOption: 'v4', doshaImpact: 'Vata' },
  { questionId: 'weather_preference', selectedOption: 'v5', doshaImpact: 'Vata' },
  { questionId: 'sleep_pattern', selectedOption: 'v6', doshaImpact: 'Vata' },
  { questionId: 'mental_temperament', selectedOption: 'p7', doshaImpact: 'Pitta' },
  { questionId: 'memory_learning', selectedOption: 'v8', doshaImpact: 'Vata' },
];

const vataResult = shared.calculatePrakriti(vataDominantAnswers);
assert.strictEqual(vataResult.primaryDosha, 'Vata', 'Primary dosha must be Vata for dominant answers');
assert.ok(vataResult.vataPercentage >= 70, 'Vata percentage should be >= 70%');
assert.ok(vataResult.dietaryGuidance.length > 0, 'Dietary guidance must be generated');
assert.ok(vataResult.lifestyleGuidance.length > 0, 'Lifestyle guidance must be generated');
console.log(`✅ Prakriti calculation passed: Identified ${vataResult.primaryDosha} (${vataResult.vataPercentage}% Vata).`);

// Test 3: Dual Dosha Calculation
const dualAnswers = [
  { questionId: 'q1', selectedOption: 'v1', doshaImpact: 'Vata' },
  { questionId: 'q2', selectedOption: 'v2', doshaImpact: 'Vata' },
  { questionId: 'q3', selectedOption: 'p1', doshaImpact: 'Pitta' },
  { questionId: 'q4', selectedOption: 'p2', doshaImpact: 'Pitta' },
];
const dualResult = shared.calculatePrakriti(dualAnswers);
assert.strictEqual(dualResult.primaryDosha, 'Vata-Pitta', 'Equal top doshas must resolve to dual dosha');
console.log(`✅ Dual-dosha calculation passed: Identified ${dualResult.primaryDosha}.`);

// Test 4: Validation Engine
console.log('\n--- TEST 4: Validation Schemas ---');
const validation = require(validationPath);
const invalidPatient = validation.validatePatientRegistration({
  email: 'not-an-email',
  password: 'short',
  firstName: '',
});
assert.strictEqual(invalidPatient.isValid, false, 'Invalid registration data must fail');
assert.ok(invalidPatient.errors.length >= 3, 'Multiple validation errors expected');

const validPatient = validation.validatePatientRegistration({
  email: 'arjun.sharma@example.com',
  password: 'StrongPassword123!',
  firstName: 'Arjun',
  lastName: 'Sharma',
});
assert.strictEqual(validPatient.isValid, true, 'Valid patient registration should pass');
console.log('✅ Validation engine tests passed successfully.');

console.log('\n=========================================');
console.log('🎉 ALL UNIT & VALIDATION TESTS PASSED 100%');
console.log('=========================================');
