// Classical Ayurvedic Symptoms & Dosha Triage Data for Mobile
module.exports = {
  categories: [
    { id: 'all', nameEn: 'All Symptoms', nameHi: 'सभी लक्षण', nameKn: 'ಎಲ್ಲಾ ಲಕ್ಷಣಗಳು' },
    { id: 'digestion', nameEn: 'Digestion & Agni', nameHi: 'पाचन और अग्नि', nameKn: 'ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಅಗ್ನಿ' },
    { id: 'joints', nameEn: 'Joints & Pains', nameHi: 'जोड़ और दर्द', nameKn: 'ಕೀಲುಗಳು ಮತ್ತು ನೋವು' },
    { id: 'mind', nameEn: 'Head & Mind', nameHi: 'सिर और मन', nameKn: 'ತಲೆ ಮತ್ತು ಮನಸ್ಸು' },
    { id: 'respiratory', nameEn: 'Respiratory & Cough', nameHi: 'श्वसन और खांसी', nameKn: 'ಉಸಿರಾಟ ಮತ್ತು ಕೆಮ್ಮು' },
    { id: 'skin', nameEn: 'Skin & Allergies', nameHi: 'त्वचा और एलर्जी', nameKn: 'ಚರ್ಮ ಮತ್ತು ಅಲರ್ಜಿ' },
  ],

  symptomPresets: [
    // Digestion
    { id: 'sym_1', name: 'Acidity, Heartburn & Sour Belching', category: 'digestion', dosha: 'Pitta' },
    { id: 'sym_2', name: 'Indigestion, Gas & Abdominal Bloating', category: 'digestion', dosha: 'Vata' },
    { id: 'sym_3', name: 'Chronic Constipation & Incomplete Evacuation', category: 'digestion', dosha: 'Vata' },
    { id: 'sym_4', name: 'Loss of Appetite & Coated Tongue (Ama)', category: 'digestion', dosha: 'Kapha' },
    { id: 'sym_5', name: 'IBS, Cramping & Loose Stools', category: 'digestion', dosha: 'Pitta-Vata' },

    // Joints & Pains
    { id: 'sym_6', name: 'Knee Joint Pain & Morning Stiffness', category: 'joints', dosha: 'Vata' },
    { id: 'sym_7', name: 'Lower Backache & Sciatica Radiating Pain', category: 'joints', dosha: 'Vata' },
    { id: 'sym_8', name: 'Whole Body Musculoskeletal Aches & Soreness', category: 'joints', dosha: 'Vata' },
    { id: 'sym_9', name: 'Frozen Shoulder & Neck Muscle Spasms', category: 'joints', dosha: 'Vata' },
    { id: 'sym_10', name: 'Acute Inflammatory Joint Swelling & Redness', category: 'joints', dosha: 'Pitta' },

    // Head & Mind
    { id: 'sym_11', name: 'Tension Headache & Forehead Heaviness', category: 'mind', dosha: 'Vata' },
    { id: 'sym_12', name: 'Throbbing Unilateral Migraine with Nausea', category: 'mind', dosha: 'Pitta' },
    { id: 'sym_13', name: 'Insomnia, Racing Thoughts & Restlessness', category: 'mind', dosha: 'Vata' },
    { id: 'sym_14', name: 'Chronic Stress, Anxiety & Mental Agitation', category: 'mind', dosha: 'Vata' },
    { id: 'sym_15', name: 'Mental Exhaustion, Dizziness & Brain Fog', category: 'mind', dosha: 'Vata-Pitta' },

    // Respiratory
    { id: 'sym_16', name: 'Dry Persistent Cough & Scratchy Throat', category: 'respiratory', dosha: 'Vata' },
    { id: 'sym_17', name: 'Wet Productive Cough with Chest Congestion', category: 'respiratory', dosha: 'Kapha' },
    { id: 'sym_18', name: 'Nasal Congestion, Sneezing & Sinusitis', category: 'respiratory', dosha: 'Kapha-Vata' },
    { id: 'sym_19', name: 'Wheezing & Difficulty Breathing', category: 'respiratory', dosha: 'Vata-Kapha' },

    // Skin & Allergies
    { id: 'sym_20', name: 'Itchy Skin Rashes & Hives (Sheetapitta)', category: 'skin', dosha: 'Pitta-Kapha' },
    { id: 'sym_21', name: 'Dry Cracked Eczema & Flaking Skin', category: 'skin', dosha: 'Vata' },
    { id: 'sym_22', name: 'Acne Vulgaris & Inflammatory Breakouts', category: 'skin', dosha: 'Pitta' },
    { id: 'sym_23', name: 'Fungal Skin Infections & Burning Sensation', category: 'skin', dosha: 'Pitta-Kapha' },
  ],

  // Evaluation Engine
  analyzeSymptoms: (selectedSymptoms, severity = 'moderate', duration = '1-2 weeks') => {
    let vata = 0;
    let pitta = 0;
    let kapha = 0;

    selectedSymptoms.forEach((s) => {
      const d = s.dosha || 'Vata';
      if (d.includes('Vata')) vata += 3;
      if (d.includes('Pitta')) pitta += 3;
      if (d.includes('Kapha')) kapha += 3;
    });

    if (vata === 0 && pitta === 0 && kapha === 0) {
      vata = 5;
      pitta = 3;
      kapha = 2;
    }

    const total = vata + pitta + kapha;
    const vataPct = Math.round((vata / total) * 100);
    const pittaPct = Math.round((pitta / total) * 100);
    const kaphaPct = 100 - vataPct - pittaPct;

    let primaryDosha = 'Vata';
    if (pittaPct > vataPct && pittaPct >= kaphaPct) primaryDosha = 'Pitta';
    if (kaphaPct > vataPct && kaphaPct > pittaPct) primaryDosha = 'Kapha';

    // Triage Level
    let tier = 'Triage Tier 1: Self-Care & Classical Home Chikitsa';
    let tierColor = '#15803d';
    let tierBadge = 'Low Acuity / Home Management';
    let urgencyAdvice = 'Safe for classical home remedies and dietary adjustments.';

    if (severity === 'severe' || duration === '> 1 month') {
      tier = 'Triage Tier 3: Priority Vaidya Consultation Required';
      tierColor = '#b91c1c';
      tierBadge = 'High Acuity / Doctor Required';
      urgencyAdvice = 'Due to chronicity or severity, professional consultation is strongly advised.';
    } else if (severity === 'moderate' || duration === '1-2 weeks') {
      tier = 'Triage Tier 2: Telemedicine Consultation Recommended';
      tierColor = '#d97706';
      tierBadge = 'Moderate Acuity / Telemedicine Advised';
      urgencyAdvice = 'Telemedicine consultation recommended if symptoms persist beyond 5 days.';
    }

    // Recommended Classical Formulations
    const recommendations = [];
    if (primaryDosha === 'Vata') {
      recommendations.push(
        { name: 'Yogaraj Guggulu', dose: '2 tablets twice daily with warm water', medId: 'med_3', price: 260 },
        { name: 'Ashwagandha Churna', dose: '1 tsp with warm milk at bedtime', medId: 'med_6', price: 180 },
        { name: 'Mahanarayan Thailam', dose: 'Warm external application over affected areas', medId: 'med_5', price: 310 }
      );
    } else if (primaryDosha === 'Pitta') {
      recommendations.push(
        { name: 'Avipattikar Churna', dose: '1 tsp with cool water before meals', medId: 'med_1', price: 195 },
        { name: 'Neem Ghan Vati', dose: '1 tablet twice daily with water', medId: 'med_1', price: 210 },
        { name: 'Brahmi Vati', dose: '1 tablet twice daily with milk', medId: 'med_7', price: 240 }
      );
    } else {
      recommendations.push(
        { name: 'Sitopaladi Churna', dose: '3g with pure honey twice daily', medId: 'med_2', price: 210 },
        { name: 'Triphala Churna', dose: '1 tsp with warm water at bedtime', medId: 'med_2', price: 195 },
        { name: 'Trikatu Churna', dose: '1g with honey before meals to rekindle Agni', medId: 'med_1', price: 175 }
      );
    }

    // Home remedies
    const homeRemedies = [
      `Drink warm water infused with ${primaryDosha === 'Pitta' ? 'fennel & coriander seeds' : primaryDosha === 'Kapha' ? 'dry ginger & black pepper' : 'roasted cumin & dry ginger'} throughout the day.`,
      `Practice ${primaryDosha === 'Pitta' ? 'Sheetali & Chandrabhedi' : 'Nadi Shodhana & Bhastrika'} Pranayama for 15 minutes twice daily.`,
      `Adopt a strictly ${primaryDosha === 'Pitta' ? 'Pitta-pacifying diet (avoid sour, spicy, fermented foods)' : primaryDosha === 'Kapha' ? 'Kapha-pacifying diet (warm, light, dry, avoid cold dairy & sweets)' : 'Vata-pacifying diet (warm, moist, unctuous with sesame oil and ghee)'}.`,
    ];

    return {
      primaryDosha,
      doshaBreakdown: { vata: vataPct, pitta: pittaPct, kapha: kaphaPct },
      tier,
      tierColor,
      tierBadge,
      urgencyAdvice,
      recommendations,
      homeRemedies,
    };
  },
};
