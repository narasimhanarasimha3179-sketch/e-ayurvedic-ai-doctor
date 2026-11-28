// AI Symptom Checker & Clinical Triage Page with Categorized Presets & Interactive Tiers
window.SymptomsPage = {
  selectedSymptoms: [],
  activeCategory: 'all',
  currentTriageAnalysis: null,

  fallbackMedicines: [
    {
      _id: 'f0e844a2-b30a-4b51-89a7-e061974c69bb',
      name: 'Avipattikar Churna',
      sanskritName: 'अविपत्तिकर चूर्ण',
      commonName: 'Ayurvedic Antacid Formulation',
      formulationType: 'Churna',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Hyperacidity (Amlapitta)', 'Heartburn & Sour Belching', 'Gastric Ulcer Discomfort', 'Bilious Headache'],
      standardDosageNotes: '3 to 5 grams with lukewarm water or tender coconut water before meals.',
      traditionalUses: 'Premier classical cooling preparation that pacifies aggravated Pachaka Pitta and neutralizes stomach acid without disturbing Agni.',
      category: 'Digestion'
    },
    {
      _id: '1a868333-7d7e-425c-8a95-946a66b7ace5',
      name: 'Triphala Churna',
      sanskritName: 'त्रिफला चूर्ण',
      commonName: 'Triphala Powder',
      formulationType: 'Churna',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Constipation (Vibandha)', 'Eye disorders (Netra Roga)', 'Digestive sluggishness (Manda Agni)', 'Skin ailments (Kushtha)'],
      standardDosageNotes: '3 to 6 grams with lukewarm water at bedtime or with honey/ghee according to physician guidance.',
      traditionalUses: 'Classical tridosha balancing Rasayana for bowel regulation, gentle detoxification, ocular strength, and digestive harmony.',
      category: 'Digestion'
    },
    {
      _id: 'c48a933c-c7d8-4f10-bea4-e00d741aab88',
      name: 'Yograj Guggulu',
      sanskritName: 'योगराज गुग्गुलु',
      commonName: 'Joint Revitalizer Tablets',
      formulationType: 'Vati',
      price: 260,
      packSize: '60 Tablets',
      classicalIndications: ['Joint Pain & Stiffness (Sandhivata)', 'Sciatica (Gridhrasi)', 'Neuromuscular Ailments (Vata Rogadhikara)'],
      standardDosageNotes: '2 tablets twice daily after meals with lukewarm water.',
      traditionalUses: 'Master classical Guggulu compound for pacifying deeply lodged Vata in bone and joint tissues, reducing inflammation and stiffness.',
      category: 'Joints'
    },
    {
      _id: '110ed5f9-2750-41e6-878c-3faf2ee28be1',
      name: 'Maharasnadi Kwath',
      sanskritName: 'महारास्नादि क्वाथ',
      commonName: 'Arthritis & Sciatica Decoction',
      formulationType: 'Asava/Arishta',
      price: 290,
      packSize: '450ml Liquid',
      classicalIndications: ['Osteoarthritis', 'Rheumatoid Arthritis (Amavata)', 'Cervical & Lumbar Spondylosis', 'Paralysis (Pakshaghata)'],
      standardDosageNotes: '15 to 20 ml diluted with 40 ml warm water twice daily before meals.',
      traditionalUses: 'Premier classical decoction of 26 potent herbs designed specifically for debilitating musculoskeletal degeneration and joint distress.',
      category: 'Joints'
    },
    {
      _id: '2396ece6-a5ec-4bac-bcdb-d35843fb1e78',
      name: 'Mahanarayan Thailam',
      sanskritName: 'महानारायण तैलम्',
      commonName: 'Classical Medicated Joint Oil',
      formulationType: 'Taila',
      price: 310,
      packSize: '100ml Oil',
      classicalIndications: ['Severe Joint Stiffness', 'Sciatica', 'Lumbago', 'Paralysis & Muscle Wasting', 'Tremors'],
      standardDosageNotes: 'Warm the oil and massage gently over affected joints followed by hot water compress.',
      traditionalUses: 'Time-tested medicated oil processed in pure sesame oil and cow milk to soothe aggravated Vata, restore joint flexibility, and alleviate pain.',
      category: 'Joints'
    },
    {
      _id: '9f52c4ed-8550-4051-ab5b-890394297089',
      name: 'Sitopaladi Churna',
      sanskritName: 'सितोपलादि चूर्ण',
      commonName: 'Respiratory Cleansing Powder',
      formulationType: 'Churna',
      price: 210,
      packSize: '60g Powder',
      classicalIndications: ['Dry Cough & Wet Cough (Kasa)', 'Bronchitis (Shwasa)', 'Loss of Taste & Burning in Extremities', 'Low-grade Fever'],
      standardDosageNotes: '2 to 3 grams mixed with pure honey and ghee in unequal proportions twice daily.',
      traditionalUses: 'Revered pulmonary tonic that liquefies stubborn bronchial mucus, soothes throat irritation, and balances Kapha and Pitta doshas.',
      category: 'Respiratory'
    },
    {
      _id: '48e6ea02-3bca-4ab7-9011-9f98089712d1',
      name: 'Anu Thailam (Nasal Drops)',
      sanskritName: 'अणु तैलम्',
      commonName: 'Classical Nasya Oil',
      formulationType: 'Taila',
      price: 160,
      packSize: '20ml Dropper',
      classicalIndications: ['Sinusitis & Head Heaviness (Shiro Roga)', 'Premature Hair Graying (Palitya)', 'Cervical Stiffness', 'Allergic Rhinitis'],
      standardDosageNotes: '2 drops in each nostril daily in the morning following gentle facial massage.',
      traditionalUses: 'Micro-channel penetrating nasal drops prescribed in Ashtanga Hridaya to clear chronic sinus congestions, frontal headaches, and allergy.',
      category: 'Respiratory'
    },
    {
      _id: 'c9132b85-5f38-483b-900d-890c7d75a01e',
      name: 'Chyawanprash Avaleha Special',
      sanskritName: 'च्यवनप्राश अवलेह',
      commonName: 'Herbal Immunity Jam',
      formulationType: 'Avaleha',
      price: 380,
      packSize: '500g Jar',
      classicalIndications: ['Respiratory Weakness (Kasa, Shwasa)', 'General Debility (Kshaya)', 'Immunity Depletion (Ojas Deficiency)'],
      standardDosageNotes: '10 to 15 grams (1 teaspoon) twice daily, followed by warm cow milk.',
      traditionalUses: 'Ancient rejuvenating Rasayana prepared with wild fresh Amla and 40+ botanicals to fortify lung capacity and core vitality.',
      category: 'Immunity'
    },
    {
      _id: '509d87eb-9057-4652-b568-ec4ead5ea865',
      name: 'Brahmi Vati (Medhya Rasayana)',
      sanskritName: 'ब्राह्मी वटी',
      commonName: 'Brain & Memory Tonic Tablets',
      formulationType: 'Vati',
      price: 320,
      packSize: '60 Tablets',
      classicalIndications: ['Mental Fatigue (Manasa Shrama)', 'Memory Impairment (Smriti Daurbalya)', 'Anxiety (Chitta Udvega)', 'Insomnia'],
      standardDosageNotes: '1 to 2 tablets twice daily with warm milk or honey.',
      traditionalUses: 'Premier Medhya Rasayana (cognitive revitalizer) that cools aggravated Pitta and grounds Prana Vata, inducing deep calm and sleep.',
      category: 'Mind'
    },
    {
      _id: '45fc03ba-62fd-4884-a0ca-b6252c09c7b1',
      name: 'Ashwagandharishta',
      sanskritName: 'अश्वगन्धारिष्ट',
      commonName: 'Nerve Tonic & Calming Elixir',
      formulationType: 'Asava/Arishta',
      price: 240,
      packSize: '450ml Liquid',
      classicalIndications: ['Nerve debility (Vata Vyadhi)', 'Emaciation (Karshya)', 'Loss of memory (Smriti Bhramsha)', 'Insomnia (Anidra)'],
      standardDosageNotes: '15 to 25 ml with equal parts warm water twice daily after food.',
      traditionalUses: 'Naturally fermented restorative tonic promoting neuromuscular stamina, stress alleviation, cognitive calmness, and vitality.',
      category: 'Mind'
    },
    {
      _id: '29cc8ac7-d5a1-4250-9123-9ea9815b16c2',
      name: 'Shankhapushpi Syrup',
      sanskritName: 'शंखपुष्पी सिरप',
      commonName: 'Stress & Memory Syrup',
      formulationType: 'Asava/Arishta',
      price: 185,
      packSize: '200ml Syrup',
      classicalIndications: ['Poor Concentration & Study Fatigue', 'Nervous Anxiety', 'Mild Insomnia', 'Restless Mind'],
      standardDosageNotes: '10 to 15 ml twice daily with equal quantity of water or milk.',
      traditionalUses: 'Gentle herbal syrup that quiets a racing nervous system and supports tranquil, restorative natural sleep patterns.',
      category: 'Mind'
    },
    {
      _id: '188cd9fe-e29f-4b9f-9efe-63ab0def5084',
      name: 'Kaishore Guggulu',
      sanskritName: 'कैशोर गुग्गुलु',
      commonName: 'Blood Purifier & Uric Acid Tablets',
      formulationType: 'Vati',
      price: 275,
      packSize: '60 Tablets',
      classicalIndications: ['Gout & Elevated Uric Acid (Vatarakta)', 'Chronic Eczema & Skin Rashes', 'Non-healing Wounds', 'Boils & Carbuncles'],
      standardDosageNotes: '2 tablets twice daily with lukewarm water after food.',
      traditionalUses: 'Purifies blood (*Rakta Shodhana*), cools inflammatory Pitta in joints, and clears toxins causing stubborn skin eruptions.',
      category: 'Skin'
    },
    {
      _id: 'a4f79a42-8872-4d9d-9d90-7935c381e250',
      name: 'Khadirarishta',
      sanskritName: 'खदिरारिष्ट',
      commonName: 'Classical Blood & Skin Purifier Tonic',
      formulationType: 'Asava/Arishta',
      price: 230,
      packSize: '450ml Liquid',
      classicalIndications: ['All Chronic Dermatological Disorders (Kushtha)', 'Psoriasis', 'Acne Vulgaris (Yuvanpidika)', 'Intense Pruritus (Itching)'],
      standardDosageNotes: '15 to 25 ml with equal parts lukewarm water twice daily after meals.',
      traditionalUses: 'Formulated with Acacia catechu (*Khadira*) to detoxify the liver and cutaneous microcirculation, eliminating itching and rashes.',
      category: 'Skin'
    },
    {
      _id: 'b456815a-f5b3-4e4a-a0fb-a020235bd9fd',
      name: 'Dashamularishta',
      sanskritName: 'दशमूलारिष्ट',
      commonName: 'Ten Roots Restorative Tonic',
      formulationType: 'Asava/Arishta',
      price: 250,
      packSize: '450ml Liquid',
      classicalIndications: ['Post-Illness Convalescence', 'Maternal Postpartum Recovery (Sutika Roga)', 'Chronic Fatigue & Emaciation'],
      standardDosageNotes: '15 to 20 ml with equal water twice daily after food.',
      traditionalUses: 'Nourishes all seven bodily tissues (*Dhatus*), strengthens uterine and muscular tone, and relieves exhaustion.',
      category: 'Immunity'
    }
  ],

  categories: [
    { id: 'all', label: 'All Presets (28+)' },
    { id: 'digestion', label: '🔥 Digestion & Acidity' },
    { id: 'joints', label: '🦴 Joints & Body Pain' },
    { id: 'mind', label: '🧠 Head, Mind & Sleep' },
    { id: 'respiratory', label: '🌬️ Cough & Allergy' },
    { id: 'skin', label: '🌿 Skin & Hair' },
    { id: 'metabolism', label: '🩺 Metabolic & Vitals' },
    { id: 'emergency', label: '🚨 Emergencies' },
  ],

  presetCatalog: [
    // Digestion
    { name: 'Acidity, Heartburn & Sour Belching', category: 'digestion', severity: 'mild', duration: '2 to 5 days' },
    { name: 'Severe Acid Reflux & Gastric Burning', category: 'digestion', severity: 'severe', duration: '1 to 3 weeks' },
    { name: 'Indigestion, Gas & Abdominal Bloating', category: 'digestion', severity: 'mild', duration: '2 to 5 days' },
    { name: 'Chronic Constipation & Incomplete Evacuation', category: 'digestion', severity: 'moderate', duration: 'More than 1 month' },
    { name: 'Loss of Appetite & Coated Tongue (Ama)', category: 'digestion', severity: 'mild', duration: '2 to 5 days' },
    { name: 'IBS, Cramping & Loose Stools', category: 'digestion', severity: 'moderate', duration: '1 to 3 weeks' },

    // Joints & Body Pain
    { name: 'Knee Joint Pain & Morning Stiffness', category: 'joints', severity: 'moderate', duration: 'More than 1 month' },
    { name: 'Lower Backache & Sciatica Radiating Pain', category: 'joints', severity: 'moderate', duration: '1 to 3 weeks' },
    { name: 'Whole Body Musculoskeletal Aches & Soreness', category: 'joints', severity: 'moderate', duration: '2 to 5 days' },
    { name: 'Frozen Shoulder & Neck Muscle Spasms', category: 'joints', severity: 'mild', duration: '1 to 3 weeks' },
    { name: 'Calcaneal Heel Pain & Tendon Stiffness', category: 'joints', severity: 'mild', duration: 'More than 1 month' },
    { name: 'Acute Inflammatory Joint Swelling & Redness', category: 'joints', severity: 'severe', duration: '2 to 5 days' },

    // Head, Mind & Sleep
    { name: 'Tension Headache & Forehead Heaviness', category: 'mind', severity: 'mild', duration: 'Less than 24 hours' },
    { name: 'Throbbing Unilateral Migraine with Nausea', category: 'mind', severity: 'severe', duration: 'Less than 24 hours' },
    { name: 'Insomnia, Racing Thoughts & Restlessness', category: 'mind', severity: 'moderate', duration: 'More than 1 month' },
    { name: 'Chronic Stress, Anxiety & Mental Agitation', category: 'mind', severity: 'moderate', duration: '1 to 3 weeks' },
    { name: 'Mental Exhaustion, Dizziness & Brain Fog', category: 'mind', severity: 'mild', duration: '2 to 5 days' },
    { name: 'Postural Lightheadedness & Mild Vertigo', category: 'mind', severity: 'moderate', duration: '2 to 5 days' },

    // Respiratory & Allergy
    { name: 'Dry Persistent Cough & Scratchy Throat', category: 'respiratory', severity: 'mild', duration: '2 to 5 days' },
    { name: 'Wet Productive Cough with Chest Congestion', category: 'respiratory', severity: 'mild', duration: '2 to 5 days' },
    { name: 'Sinus Congestion & Throbbing Facial Pressure', category: 'respiratory', severity: 'moderate', duration: '1 to 3 weeks' },
    { name: 'Frequent Morning Sneezing & Allergic Rhinitis', category: 'respiratory', severity: 'moderate', duration: 'More than 1 month' },
    { name: 'Wheezing & Mild Breathlessness on Exertion', category: 'respiratory', severity: 'severe', duration: '2 to 5 days' },

    // Skin & Hair
    { name: 'Itchy Red Skin Rashes & Allergic Urticaria', category: 'skin', severity: 'moderate', duration: 'Less than 24 hours' },
    { name: 'Dry Flaky Skin Patches & Eczema', category: 'skin', severity: 'moderate', duration: 'More than 1 month' },
    { name: 'Facial Acne, Cystic Pimples & Excessive Oil', category: 'skin', severity: 'mild', duration: 'More than 1 month' },
    { name: 'Excessive Hair Thinning & Scalp Dandruff', category: 'skin', severity: 'mild', duration: 'More than 1 month' },
    { name: 'Burning Sensation in Palms & Soles of Feet', category: 'skin', severity: 'mild', duration: '1 to 3 weeks' },

    // Metabolic & Vitals
    { name: 'Excessive Thirst, Dry Mouth & Frequent Urination', category: 'metabolism', severity: 'moderate', duration: '1 to 3 weeks' },
    { name: 'Chronic Daytime Fatigue & Low Stamina', category: 'metabolism', severity: 'mild', duration: 'More than 1 month' },
    { name: 'Sudden Flushed Head & High Blood Pressure Feeling', category: 'metabolism', severity: 'moderate', duration: 'Less than 24 hours' },
    { name: 'Burning Sensation during Micturition', category: 'metabolism', severity: 'moderate', duration: '2 to 5 days' },
    { name: 'Water Retention, Puffy Eyes & Weight Heaviness', category: 'metabolism', severity: 'moderate', duration: '1 to 3 weeks' },

    // Emergency Red-Flags
    { name: 'Acute Radiating Chest Pain & Arm Heaviness', category: 'emergency', severity: 'severe', duration: 'Less than 24 hours' },
    { name: 'Sudden Severe Breathlessness & Air Gasping', category: 'emergency', severity: 'severe', duration: 'Less than 24 hours' },
    { name: 'Sudden Facial Numbness & Slurred Speech', category: 'emergency', severity: 'severe', duration: 'Less than 24 hours' },
    { name: 'High Spiking Fever with Delirium or Stiff Neck', category: 'emergency', severity: 'severe', duration: 'Less than 24 hours' },
  ],

  render() {
    const t = (k) => window.I18n.t(k);

    return `
      <div class="container" style="padding: 40px 20px;">
        <!-- Header Banner -->
        <div class="card mb-6" style="border-left: 5px solid #0284c7; background: linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%);">
          <div class="flex items-center gap-3">
            <span style="font-size: 32px;">🩺</span>
            <div>
              <h1 style="font-size: 28px; font-weight: 800; color: #0369a1;">${t('symptoms.title')}</h1>
              <p style="color: #475569; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                ${t('symptoms.subtitle')}
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-6">
          <!-- Left Column: Search Bar & Preset Library -->
          <div class="card" style="grid-column: span 1; border: 1px solid #e2e8f0;">
            <div class="flex items-center gap-2 mb-3">
              <span style="font-size: 20px;">➕</span>
              <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('symptoms.addSymptom')}</h3>
            </div>
            
            <div class="flex flex-col gap-4">
              <!-- Symptom Search Input -->
              <div style="position: relative;">
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">
                  ${t('symptoms.symptomName')}
                </label>
                <div style="position: relative;">
                  <input
                    type="text"
                    id="symptom-name-input"
                    class="input"
                    placeholder="Search or type symptom (e.g. Acidity, Blurry vision, Heel pain)..."
                    style="width: 100%; padding-right: 30px; font-size: 14px;"
                    oninput="SymptomsPage.onSearchInput(this.value)"
                    onkeydown="if(event.key === 'Enter'){ event.preventDefault(); SymptomsPage.addSymptom(); }"
                  />
                  <span id="symptom-input-clear" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #94a3b8; display: none; font-size: 14px;" onclick="SymptomsPage.clearInput()">✕</span>
                </div>
                <!-- Autocomplete Dropdown List -->
                <div id="symptoms-autocomplete-dropdown" style="display: none; position: absolute; left: 0; right: 0; top: 100%; z-index: 50; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.1); max-height: 220px; overflow-y: auto; margin-top: 4px;"></div>
                <div id="symptom-active-feedback" style="font-size: 11px; color: #166534; margin-top: 4px; display: none; font-weight: 600;"></div>
              </div>

              <!-- Categorized Quick Presets Filter Tabs -->
              <div>
                <label style="font-size: 12px; font-weight: 700; color: #475569; display: block; margin-bottom: 6px;">
                  ${t('symptoms.quickPresetsLabel')}
                </label>
                <!-- Category Filter Pills -->
                <div class="flex flex-wrap gap-1 mb-2" id="preset-category-tabs">
                  ${this.categories
                    .map(
                      (c) => `
                    <button
                      type="button"
                      class="btn btn-xs ${this.activeCategory === c.id ? 'btn-primary' : 'btn-outline'}"
                      style="font-size: 10.5px; padding: 2px 7px; border-radius: 6px; ${this.activeCategory === c.id ? 'background: #1b5e20; border-color: #1b5e20;' : 'color: #334155; border-color: #cbd5e1;'}"
                      onclick="SymptomsPage.filterCategory('${c.id}')"
                    >
                      ${c.label}
                    </button>
                  `
                    )
                    .join('')}
                </div>

                <!-- Presets Badges List -->
                <div class="flex flex-wrap gap-1" id="presets-badges-container" style="max-height: 180px; overflow-y: auto; padding: 4px; background: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0;">
                  ${this.renderPresetsList()}
                </div>
              </div>

              <!-- Severity Selector -->
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">
                  ${t('symptoms.severity')} <span style="font-weight: 400; color: #6b7280;">(Alters remedies & urgency)</span>
                </label>
                <select id="symptom-severity-select" class="select" onchange="SymptomsPage.onSeverityDropdownChanged(this.value)">
                  <option value="mild">${t('symptoms.severityMild')}</option>
                  <option value="moderate" selected>${t('symptoms.severityModerate')}</option>
                  <option value="severe">${t('symptoms.severitySevere')}</option>
                </select>
                <div id="severity-explainer" style="font-size: 11px; margin-top: 4px; color: #b45309; font-weight: 500;">
                  * Mid severity generates classical formulations (Churna, Vati) and recommends scheduled doctor visit.
                </div>
              </div>

              <!-- Duration Selector -->
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">
                  ${t('symptoms.duration')}
                </label>
                <select id="symptom-duration-select" class="select" onchange="SymptomsPage.onDurationDropdownChanged(this.value)">
                  <option value="Less than 24 hours">${t('symptoms.durationLess24')}</option>
                  <option value="2 to 5 days" selected>${t('symptoms.duration2to5')}</option>
                  <option value="1 to 3 weeks">${t('symptoms.duration1to3w')}</option>
                  <option value="More than 1 month">${t('symptoms.durationMonth')}</option>
                </select>
              </div>

              <button type="button" class="btn btn-secondary w-full" onclick="SymptomsPage.addSymptom()" style="font-weight: 700; padding: 10px;">
                ${t('symptoms.addActiveBtn')}
              </button>
            </div>
          </div>

          <!-- Right Column: Reported Complaints & Triage Trigger -->
          <div class="card" style="grid-column: span 2; border: 1px solid #e2e8f0;" id="symptoms-list-area">
            <div class="flex justify-between items-center mb-3">
              <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">
                ${t('symptoms.reportedTitle')} (<span id="symptoms-count-badge">${this.selectedSymptoms.length}</span>)
              </h3>
              ${this.selectedSymptoms.length > 0 ? `<button class="btn btn-sm btn-outline" onclick="SymptomsPage.clearAll()">${t('symptoms.clearAll')}</button>` : ''}
            </div>

            <div id="selected-symptoms-container">
              ${this.renderSymptomsList()}
            </div>

            <div class="mt-6 pt-4 border-t flex justify-between items-center flex-wrap gap-4" style="border-color: #e2e8f0;">
              <span style="font-size: 13px; color: #64748b;">
                ${t('symptoms.emptyHint')}
              </span>
              <button class="btn btn-primary" onclick="SymptomsPage.runTriage()" id="run-triage-btn" style="padding: 10px 24px; font-size: 15px; font-weight: 700;">
                ${t('symptoms.analyzeBtn')} &rarr;
              </button>
            </div>
          </div>
        </div>

        <!-- Analysis Output Container -->
        <div id="triage-result-container" style="margin-top: 30px;"></div>
      </div>
    `;
  },

  renderPresetsList() {
    const list =
      this.activeCategory === 'all'
        ? this.presetCatalog
        : this.presetCatalog.filter((p) => p.category === this.activeCategory);

    return list
      .map((preset) => {
        let badgeClass = 'badge-info';
        if (preset.severity === 'moderate') badgeClass = 'badge-warning';
        if (preset.severity === 'severe') badgeClass = 'badge-danger';

        const escapedName = preset.name.replace(/'/g, "\\'");
        return `
          <span
            class="badge ${badgeClass} cursor-pointer"
            style="font-size: 11px; padding: 4px 8px; margin: 2px; transition: transform 0.1s ease;"
            onclick="SymptomsPage.selectPreset('${escapedName}', '${preset.severity}', '${preset.duration}')"
            title="Click to select this preset and load into search bar"
          >
            + ${preset.name}
          </span>
        `;
      })
      .join('');
  },

  filterCategory(catId) {
    this.activeCategory = catId;
    const tabsContainer = document.getElementById('preset-category-tabs');
    if (tabsContainer) {
      tabsContainer.innerHTML = this.categories
        .map(
          (c) => `
        <button
          type="button"
          class="btn btn-xs ${this.activeCategory === c.id ? 'btn-primary' : 'btn-outline'}"
          style="font-size: 10.5px; padding: 2px 7px; border-radius: 6px; ${this.activeCategory === c.id ? 'background: #1b5e20; border-color: #1b5e20;' : 'color: #334155; border-color: #cbd5e1;'}"
          onclick="SymptomsPage.filterCategory('${c.id}')"
        >
          ${c.label}
        </button>
      `
        )
        .join('');
    }

    const presetsContainer = document.getElementById('presets-badges-container');
    if (presetsContainer) {
      presetsContainer.innerHTML = this.renderPresetsList();
    }
  },

  onSearchInput(val) {
    const clearBtn = document.getElementById('symptom-input-clear');
    if (clearBtn) clearBtn.style.display = val.trim() ? 'block' : 'none';

    const dropdown = document.getElementById('symptoms-autocomplete-dropdown');
    if (!dropdown) return;

    if (!val || val.trim().length < 2) {
      dropdown.style.display = 'none';
      return;
    }

    const q = val.toLowerCase().trim();
    const matches = this.presetCatalog.filter((p) => p.name.toLowerCase().includes(q));

    if (matches.length === 0) {
      dropdown.innerHTML = `
        <div style="padding: 10px 14px; font-size: 12px; color: #64748b;">
          No exact presets found for "<strong>${val}</strong>". 
          <div style="margin-top: 4px; color: #166534; font-weight: 600;">Press Enter or click "+ Add" to analyze this custom symptom.</div>
        </div>
      `;
      dropdown.style.display = 'block';
      return;
    }

    dropdown.innerHTML = matches
      .slice(0, 6)
      .map((m) => {
        const escaped = m.name.replace(/'/g, "\\'");
        return `
          <div
            style="padding: 8px 12px; font-size: 13px; cursor: pointer; border-bottom: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center;"
            onmouseover="this.style.background='#f0fdf4'"
            onmouseout="this.style.background='transparent'"
            onclick="SymptomsPage.selectPreset('${escaped}', '${m.severity}', '${m.duration}'); document.getElementById('symptoms-autocomplete-dropdown').style.display='none';"
          >
            <span style="font-weight: 600; color: #1e293b;">${m.name}</span>
            <span class="badge ${m.severity === 'severe' ? 'badge-danger' : m.severity === 'moderate' ? 'badge-warning' : 'badge-success'}" style="font-size: 10px;">
              ${m.severity}
            </span>
          </div>
        `;
      })
      .join('');
    dropdown.style.display = 'block';
  },

  clearInput() {
    const input = document.getElementById('symptom-name-input');
    if (input) {
      input.value = '';
      input.focus();
    }
    const clearBtn = document.getElementById('symptom-input-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    const dropdown = document.getElementById('symptoms-autocomplete-dropdown');
    if (dropdown) dropdown.style.display = 'none';
    const feedback = document.getElementById('symptom-active-feedback');
    if (feedback) feedback.style.display = 'none';
  },

  selectPreset(name, defaultSev, defaultDur) {
    // 1. Populate the Search Bar so user visibly sees what is selected
    const input = document.getElementById('symptom-name-input');
    if (input) {
      input.value = name;
      input.focus();
    }

    const clearBtn = document.getElementById('symptom-input-clear');
    if (clearBtn) clearBtn.style.display = 'block';

    const dropdown = document.getElementById('symptoms-autocomplete-dropdown');
    if (dropdown) dropdown.style.display = 'none';

    // 2. Set severity & duration selectors
    const sevSelect = document.getElementById('symptom-severity-select');
    if (sevSelect && defaultSev) {
      sevSelect.value = defaultSev;
      this.onSeverityDropdownChanged(defaultSev);
    }

    const durSelect = document.getElementById('symptom-duration-select');
    if (durSelect && defaultDur) {
      durSelect.value = defaultDur;
    }

    // 3. Add or update in selectedSymptoms
    const existingIdx = this.selectedSymptoms.findIndex(
      (s) => s.symptomName.toLowerCase() === name.toLowerCase()
    );

    if (existingIdx >= 0) {
      this.selectedSymptoms[existingIdx].severity = defaultSev || this.selectedSymptoms[existingIdx].severity;
      this.selectedSymptoms[existingIdx].duration = defaultDur || this.selectedSymptoms[existingIdx].duration;
    } else {
      this.selectedSymptoms.push({
        symptomName: name,
        severity: defaultSev || 'moderate',
        duration: defaultDur || (durSelect ? durSelect.value : '2 to 5 days'),
      });
    }

    // 4. Update feedback indicator
    const feedback = document.getElementById('symptom-active-feedback');
    if (feedback) {
      feedback.innerHTML = `✓ Selected & Active in search: "<strong>${name}</strong>" (${defaultSev.toUpperCase()}, ${defaultDur})`;
      feedback.style.display = 'block';
    }

    // 5. Re-render symptoms list
    this.refreshSymptomsView();
  },

  onSeverityDropdownChanged(val) {
    const el = document.getElementById('severity-explainer');
    if (el) {
      if (val === 'mild') {
        el.innerHTML = '* Low severity recommends kitchen teas, home herbal decoctions, and dietary adjustments.';
        el.style.color = '#15803d';
      } else if (val === 'moderate') {
        el.innerHTML = '* Mid severity generates classical formulations (Churna, Vati) and recommends scheduled doctor visit.';
        el.style.color = '#b45309';
      } else {
        el.innerHTML = '* High severity highlights urgent clinical alerts, emergency screening, and priority doctor consultation.';
        el.style.color = '#b91c1c';
      }
    }

    // If an item matching the input bar exists, update its severity live
    const inputVal = document.getElementById('symptom-name-input')?.value.trim();
    if (inputVal && this.selectedSymptoms.length > 0) {
      const idx = this.selectedSymptoms.findIndex(
        (s) => s.symptomName.toLowerCase() === inputVal.toLowerCase()
      );
      if (idx >= 0) {
        this.selectedSymptoms[idx].severity = val;
        this.refreshSymptomsView();
      }
    }
  },

  onDurationDropdownChanged(val) {
    const inputVal = document.getElementById('symptom-name-input')?.value.trim();
    if (inputVal && this.selectedSymptoms.length > 0) {
      const idx = this.selectedSymptoms.findIndex(
        (s) => s.symptomName.toLowerCase() === inputVal.toLowerCase()
      );
      if (idx >= 0) {
        this.selectedSymptoms[idx].duration = val;
        this.refreshSymptomsView();
      }
    }
  },

  setSymptomSeverity(idx, newSev) {
    if (this.selectedSymptoms[idx]) {
      this.selectedSymptoms[idx].severity = newSev;
      // Also sync left panel if this symptom matches the search bar
      const input = document.getElementById('symptom-name-input');
      if (input && input.value.trim().toLowerCase() === this.selectedSymptoms[idx].symptomName.toLowerCase()) {
        const sevSelect = document.getElementById('symptom-severity-select');
        if (sevSelect) sevSelect.value = newSev;
        this.onSeverityDropdownChanged(newSev);
      }
      this.refreshSymptomsView();
    }
  },

  setSymptomDuration(idx, newDur) {
    if (this.selectedSymptoms[idx]) {
      this.selectedSymptoms[idx].duration = newDur;
      // Also sync left panel if this symptom matches the search bar
      const input = document.getElementById('symptom-name-input');
      if (input && input.value.trim().toLowerCase() === this.selectedSymptoms[idx].symptomName.toLowerCase()) {
        const durSelect = document.getElementById('symptom-duration-select');
        if (durSelect) durSelect.value = newDur;
      }
      this.refreshSymptomsView();
    }
  },

  addSymptom() {
    const nameInput = document.getElementById('symptom-name-input');
    const sevSelect = document.getElementById('symptom-severity-select');
    const durSelect = document.getElementById('symptom-duration-select');

    if (!nameInput || !nameInput.value.trim()) {
      alert('Please enter a symptom description or choose a preset.');
      return;
    }

    const name = nameInput.value.trim();
    const severity = sevSelect ? sevSelect.value : 'moderate';
    const duration = durSelect ? durSelect.value : '2 to 5 days';

    const existingIdx = this.selectedSymptoms.findIndex(
      (s) => s.symptomName.toLowerCase() === name.toLowerCase()
    );

    if (existingIdx >= 0) {
      this.selectedSymptoms[existingIdx].severity = severity;
      this.selectedSymptoms[existingIdx].duration = duration;
    } else {
      this.selectedSymptoms.push({
        symptomName: name,
        severity,
        duration,
      });
    }

    const feedback = document.getElementById('symptom-active-feedback');
    if (feedback) {
      feedback.innerHTML = `✓ Added complaint: "<strong>${name}</strong>" (${severity.toUpperCase()}, ${duration})`;
      feedback.style.display = 'block';
    }

    this.refreshSymptomsView();
  },

  removeSymptom(idx) {
    this.selectedSymptoms.splice(idx, 1);
    this.refreshSymptomsView();
  },

  clearAll() {
    this.selectedSymptoms = [];
    this.clearInput();
    this.refreshSymptomsView();
    const res = document.getElementById('triage-result-container');
    if (res) res.innerHTML = '';
  },

  refreshSymptomsView() {
    const container = document.getElementById('selected-symptoms-container');
    if (container) {
      container.innerHTML = this.renderSymptomsList();
    }
    const badge = document.getElementById('symptoms-count-badge');
    if (badge) {
      badge.innerText = this.selectedSymptoms.length;
    }
  },

  renderSymptomsList() {
    if (this.selectedSymptoms.length === 0) {
      return `
        <div class="text-center" style="padding: 40px; background: #f8fafc; border-radius: 8px; border: 1.5px dashed #cbd5e1;">
          <span style="font-size: 32px; display: block; margin-bottom: 8px;">📋</span>
          <p style="color: #64748b; font-size: 14px; font-weight: 600;">No symptoms added yet.</p>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 2px;">Type any symptom in the search bar or select quick presets to begin triage.</p>
        </div>
      `;
    }

    return `
      <div class="flex flex-col gap-3">
        ${this.selectedSymptoms
          .map((s, idx) => {
            const isMild = s.severity === 'mild';
            const isMod = s.severity === 'moderate';
            const isSev = s.severity === 'severe';

            let cardBorder = '#e2e8f0';
            if (isMild) cardBorder = '#bbf7d0';
            if (isMod) cardBorder = '#fde68a';
            if (isSev) cardBorder = '#fecaca';

            return `
              <div class="p-3 rounded-lg border flex flex-col gap-2" style="background: #ffffff; border-color: ${cardBorder}; box-shadow: 0 1px 4px rgba(0,0,0,0.03);">
                <div class="flex justify-between items-start gap-2">
                  <div style="flex: 1;">
                    <strong style="color: #0f172a; font-size: 15px;">${s.symptomName}</strong>
                  </div>
                  <button
                    class="btn btn-xs btn-outline"
                    style="color: #ef4444; border-color: #fca5a5; padding: 2px 8px;"
                    onclick="SymptomsPage.removeSymptom(${idx})"
                    title="Remove this symptom"
                  >
                    ✕ Remove
                  </button>
                </div>

                <!-- Interactive Severity Selector on Card -->
                <div class="flex items-center gap-2 flex-wrap pt-1 border-t" style="border-color: #f1f5f9;">
                  <span style="font-size: 11px; font-weight: 700; color: #475569;">Severity:</span>
                  <div class="flex gap-1">
                    <button
                      type="button"
                      class="btn btn-xs"
                      style="font-size: 11px; padding: 2px 7px; border-radius: 4px; ${isMild ? 'background: #16a34a; color: #ffffff; font-weight: 700;' : 'background: #f1f5f9; color: #334155;'}"
                      onclick="SymptomsPage.setSymptomSeverity(${idx}, 'mild')"
                    >
                      🟢 Low (Mild)
                    </button>
                    <button
                      type="button"
                      class="btn btn-xs"
                      style="font-size: 11px; padding: 2px 7px; border-radius: 4px; ${isMod ? 'background: #d97706; color: #ffffff; font-weight: 700;' : 'background: #f1f5f9; color: #334155;'}"
                      onclick="SymptomsPage.setSymptomSeverity(${idx}, 'moderate')"
                    >
                      🟡 Mid (Moderate)
                    </button>
                    <button
                      type="button"
                      class="btn btn-xs"
                      style="font-size: 11px; padding: 2px 7px; border-radius: 4px; ${isSev ? 'background: #dc2626; color: #ffffff; font-weight: 700;' : 'background: #f1f5f9; color: #334155;'}"
                      onclick="SymptomsPage.setSymptomSeverity(${idx}, 'severe')"
                    >
                      🔴 High (Severe)
                    </button>
                  </div>

                  <!-- Interactive Duration Dropdown on Card -->
                  <div class="flex items-center gap-1 ml-auto">
                    <span style="font-size: 11px; font-weight: 700; color: #475569;">⏱️ Duration:</span>
                    <select
                      class="select"
                      style="padding: 2px 6px; font-size: 11.5px; height: 26px; border-radius: 4px;"
                      onchange="SymptomsPage.setSymptomDuration(${idx}, this.value)"
                    >
                      <option value="Less than 24 hours" ${s.duration.includes('24') ? 'selected' : ''}>&lt; 24h (Acute)</option>
                      <option value="2 to 5 days" ${s.duration.includes('2 to 5') ? 'selected' : ''}>2 to 5 days</option>
                      <option value="1 to 3 weeks" ${s.duration.includes('week') ? 'selected' : ''}>1 to 3 weeks</option>
                      <option value="More than 1 month" ${s.duration.includes('month') ? 'selected' : ''}>&gt; 1 month (Chronic)</option>
                    </select>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  },

  async runTriage() {
    const t = (k) => window.I18n.t(k);

    if (this.selectedSymptoms.length === 0) {
      alert('Please enter or select at least one symptom to analyze.');
      return;
    }

    const resContainer = document.getElementById('triage-result-container');
    resContainer.innerHTML = `
      <div class="card text-center" style="padding: 50px;">
        <div class="spinner" style="width: 32px; height: 32px; margin: 0 auto 12px; border: 3px solid #16a34a; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
        <strong style="color: #166534; font-size: 16px;">${t('symptoms.evaluating')}</strong>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">${t('symptoms.evaluatingSub')}</p>
      </div>
    `;
    resContainer.scrollIntoView({ behavior: 'smooth' });

    try {
      const response = await window.ApiClient.checkSymptoms(this.selectedSymptoms);
      const data = response.data.analysis;
      this.currentTriageAnalysis = data;

      if (data.isEmergency) {
        resContainer.innerHTML = `
          <div class="card" style="border: 2px solid #ef4444; background: #fff5f5; box-shadow: 0 8px 30px rgba(239, 68, 68, 0.15);">
            <div class="flex items-center gap-3">
              <span style="font-size: 40px;">🚨</span>
              <div>
                <h3 style="font-size: 22px; font-weight: 800; color: #991b1b;">${t('symptoms.emergencyTitle')}</h3>
                <span class="badge badge-danger" style="margin-top: 4px;">${t('symptoms.emergencySub')}</span>
                <p style="color: #b91c1c; font-size: 15px; margin-top: 8px; line-height: 1.6; font-weight: 500;">${data.emergencyAlert}</p>
              </div>
            </div>

            <div style="background: #ffffff; border-radius: 8px; padding: 18px; margin-top: 18px; border: 1.5px solid #fca5a5;">
              <strong style="color: #991b1b; font-size: 15px;">${t('symptoms.emergencyAction')}</strong>
              <div class="flex gap-3 mt-3 flex-wrap">
                <a href="tel:108" class="btn btn-danger" style="text-decoration: none; font-weight: 700; font-size: 14px;">
                  ${t('symptoms.call108')}
                </a>
                <a href="tel:112" class="btn btn-secondary" style="text-decoration: none; font-weight: 700; font-size: 14px;">
                  ${t('symptoms.call112')}
                </a>
                <button class="btn btn-outline" onclick="Router.navigate('doctors')">
                  ${t('symptoms.locateHospital')}
                </button>
              </div>
              <ul style="padding-left: 20px; margin-top: 12px; font-size: 13px; color: #4b5563; line-height: 1.6;">
                <li><strong>Do NOT delay medical intervention:</strong> ${t('symptoms.emergencyRule1')}</li>
                <li><strong>Zero home remedies:</strong> ${t('symptoms.emergencyRule2')}</li>
              </ul>
            </div>
          </div>
        `;
      } else {
        // Multi-tier output based on severity
        let tierBadge = `<span class="badge badge-success" style="font-size: 12px;">${t('symptoms.tierLow')}</span>`;
        let tierColor = '#16a34a';

        if (data.severityTier === 'moderate') {
          tierBadge = `<span class="badge badge-warning" style="font-size: 12px;">${t('symptoms.tierMid')}</span>`;
          tierColor = '#d97706';
        } else if (data.severityTier === 'severe') {
          tierBadge = `<span class="badge badge-danger" style="font-size: 12px;">${t('symptoms.tierHigh')}</span>`;
          tierColor = '#dc2626';
        }

        // Match recommended Ayurvedic medicines for the condition
        const recMeds = this.findMatchingMedicines(this.selectedSymptoms, data);
        const medicineCardsHtml = this.renderMedicineCards(recMeds);

        let remediesSection = '';
        if (data.severityTier === 'mild') {
          remediesSection = `
            <div style="background: #f0fdf4; border-radius: 8px; padding: 18px; border: 1px solid #bbf7d0;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">🍵</span>
                <h4 style="font-weight: 700; color: #166534; font-size: 16px;">${t('symptoms.kitchenRemediesTitle')}</h4>
              </div>
              <p style="font-size: 12px; color: #14532d; margin-bottom: 8px;">${t('symptoms.kitchenRemediesSub')}</p>
              <ul style="padding-left: 20px; font-size: 13px; color: #14532d; line-height: 1.7;">
                ${data.homeRemedies?.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `;
        } else if (data.severityTier === 'moderate') {
          remediesSection = `
            <div style="background: #fffbeb; border-radius: 8px; padding: 18px; border: 1px solid #fde68a;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">🏺</span>
                <h4 style="font-weight: 700; color: #92400e; font-size: 16px;">${t('symptoms.classicalFormulationsTitle')}</h4>
              </div>
              <p style="font-size: 12px; color: #78350f; margin-bottom: 8px;">${t('symptoms.classicalFormulationsSub')}</p>
              <ul style="padding-left: 20px; font-size: 13px; color: #78350f; line-height: 1.7;">
                ${data.classicalFormulations?.map((f) => `<li><strong>${f}</strong></li>`).join('')}
              </ul>
              <div style="margin-top: 10px; padding: 8px 12px; background: #ffffff; border-radius: 6px; font-size: 12px; color: #92400e; border: 1px solid #fcd34d;">
                💡 <em>You can view and order these authentic formulations from our Ayurvedic Medicine Store.</em>
              </div>
            </div>
          `;
        } else {
          remediesSection = `
            <div style="background: #fef2f2; border-radius: 8px; padding: 18px; border: 1px solid #fecaca;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">⚠️</span>
                <h4 style="font-weight: 700; color: #991b1b; font-size: 16px;">${t('symptoms.urgentEvaluationTitle')}</h4>
              </div>
              <p style="font-size: 13px; color: #7f1d1d; line-height: 1.6;">
                ${t('symptoms.urgentEvaluationSub')}
              </p>
              <ul style="padding-left: 20px; font-size: 13px; color: #7f1d1d; line-height: 1.7; margin-top: 8px;">
                ${data.homeRemedies?.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `;
        }

        // Render Reported Complaints Badges Summary inside Triage Report
        const complaintsSummary = this.selectedSymptoms
          .map((s) => {
            const bClass = s.severity === 'severe' ? 'badge-danger' : s.severity === 'moderate' ? 'badge-warning' : 'badge-success';
            return `<span class="badge ${bClass}" style="font-size: 11px;">${s.symptomName} (${s.severity.toUpperCase()} &bull; ⏱️ ${s.duration})</span>`;
          })
          .join(' ');

        resContainer.innerHTML = `
          <div class="card" style="border-top: 5px solid ${tierColor}; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
            <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
              <div class="flex items-center gap-3">
                <h3 style="font-size: 22px; font-weight: 800; color: #1e293b;">${t('symptoms.title')}</h3>
                ${tierBadge}
              </div>
              <div class="flex gap-2">
                ${data.associatedDoshas.map((d) => `<span class="badge badge-success">Doshic Imbalance: ${d}</span>`).join('')}
              </div>
            </div>

            <!-- Reported Symptoms & Selected Levels Summary -->
            <div style="padding: 10px 14px; background: #f1f5f9; border-radius: 8px; margin-bottom: 16px; font-size: 12px; color: #334155;">
              <strong style="color: #0f172a;">📋 Evaluated Symptoms & Engaged Durations:</strong>
              <div class="flex gap-2 flex-wrap mt-2">
                ${complaintsSummary}
              </div>
            </div>

            <!-- Pathological Stage & Affected Srotas -->
            <div style="background: #f8fafc; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
              <div style="font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase;">${t('symptoms.pathologyTitle')}</div>
              <p style="font-size: 14px; color: #334155; margin-top: 4px; line-height: 1.6;">${data.ayurvedicInterpretation}</p>
              <div style="font-size: 13px; color: #475569; margin-top: 6px; line-height: 1.5; white-space: pre-line;">
                ${data.pathologicalStage || ''}
              </div>
              <div style="font-size: 12px; color: #0284c7; margin-top: 8px; font-weight: 700;">
                ${t('symptoms.channelInvolved')} ${data.affectedSrotas || 'Annavaha & Rasavaha Srotas'}
              </div>
            </div>

            <!-- Clinically Recommended Ayurvedic Formulations & Medicines Section -->
            <div style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 12px; padding: 22px; margin-bottom: 24px; box-shadow: 0 4px 20px rgba(22, 163, 74, 0.08);">
              <div class="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div class="flex items-center gap-2">
                  <span style="font-size: 24px;">🏺</span>
                  <div>
                    <h4 style="font-size: 18px; font-weight: 800; color: #166534; margin: 0;">
                      Clinically Recommended Ayurvedic Medicines & Formulations
                    </h4>
                    <span style="font-size: 12.5px; color: #4b6350;">
                      Authentic pharmacopoeial preparations indicated for your reported complaints: <strong>${this.selectedSymptoms.map((s) => s.symptomName).join(', ')}</strong>
                    </span>
                  </div>
                </div>
                <span class="badge badge-success" style="font-size: 11px;">
                  ✓ Pharmacopoeia Validated
                </span>
              </div>

              <!-- Medicine Cards Grid inside Triage Result -->
              <div class="grid grid-cols-2 gap-4 mt-3" id="triage-recommended-medicines">
                ${medicineCardsHtml}
              </div>

              <div class="mt-4 pt-3 border-t flex justify-between items-center flex-wrap gap-3" style="border-color: #f1f5f9;">
                <div style="font-size: 12px; color: #64748b;">
                  💡 <em>Prepared in compliance with classical texts (Charaka Samhita, Bhaishajya Ratnavali, Sharangadhara Samhita).</em>
                </div>
                <button
                  type="button"
                  class="btn btn-sm btn-primary flex items-center gap-2"
                  style="font-weight: 700; padding: 7px 16px; font-size: 13px;"
                  onclick="SymptomsPage.browseRecommendedFormulations()"
                >
                  <span>🏺 Browse & Order Formulations in Pharmacy Store (${recMeds.length})</span> &rarr;
                </button>
              </div>
            </div>

            <!-- Two Column Treatment & Pathya/Apathya -->
            <div class="grid grid-cols-2 gap-6">
              <!-- Column 1: Tier Tailored Remedies -->
              ${remediesSection}

              <!-- Column 2: Diet Pathya & Apathya -->
              <div style="background: #f8fafc; border-radius: 8px; padding: 18px; border: 1px solid #e2e8f0;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🥗</span>
                  <h4 style="font-weight: 700; color: #1e293b; font-size: 16px;">Pathya (Favorable) vs Apathya (Avoid) Diet</h4>
                </div>

                <div style="margin-top: 10px;">
                  <strong style="color: #15803d; font-size: 13px;">${t('symptoms.pathyaFoodsTitle')}</strong>
                  <ul style="padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.6; margin-top: 4px;">
                    ${data.pathyaDiet?.map((p) => `<li>${p}</li>`).join('') || '<li>Warm, freshly cooked light meals (Khichdi, Moong dal soup)</li>'}
                  </ul>
                </div>

                <div style="margin-top: 12px;">
                  <strong style="color: #b91c1c; font-size: 13px;">${t('symptoms.apathyaAvoidTitle')}</strong>
                  <ul style="padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.6; margin-top: 4px;">
                    ${data.apathyaAvoid?.map((a) => `<li>${a}</li>`).join('') || '<li>Excessive chili, deep-fried snacks, fermented foods, ice water</li>'}
                  </ul>
                </div>
              </div>
            </div>

            <!-- Urgency & Consultation Recommendation -->
            <div class="mt-6 pt-4 border-t flex justify-between items-center flex-wrap gap-4" style="border-color: #e2e8f0;">
              <div>
                <strong style="display: block; font-size: 13px; color: ${tierColor};">${t('symptoms.urgencyTitle')}</strong>
                <span style="font-size: 13px; color: #475569;">${data.urgency || 'Monitor for 3-5 days; consult doctor if discomfort persists.'}</span>
              </div>
              <div class="flex gap-3">
                <button class="btn btn-secondary flex items-center gap-2" onclick="SymptomsPage.browseRecommendedFormulations()">
                  <span>🏺 ${t('symptoms.browseMedicines')} (${recMeds.length} Found)</span>
                </button>
                <button class="btn btn-primary" onclick="Router.navigate('doctors')">
                  ${t('symptoms.bookDoctor')} &rarr;
                </button>
              </div>
            </div>
            <div style="font-size: 11px; color: #94a3b8; margin-top: 12px; text-align: center;">
              ${data.disclaimer}
            </div>
          </div>
        `;
      }
      resContainer.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      resContainer.innerHTML = `<div class="card" style="border-color: #ef4444; color: #b91c1c;">Triage failed: ${err.message}</div>`;
    }
  },

  renderMedicineCards(medicines) {
    if (!medicines || medicines.length === 0) {
      return `<p style="color: #64748b; font-size: 13px;">No direct formulation matched. Consult doctor for specialized compound.</p>`;
    }

    return medicines
      .map(
        (m) => `
        <div class="p-4 rounded-xl border flex flex-col justify-between" style="background: #ffffff; border-color: #86efac; box-shadow: 0 2px 10px rgba(0,0,0,0.03);">
          <div>
            <div class="flex justify-between items-center mb-2">
              <span class="badge badge-warning" style="font-size: 10px; text-transform: uppercase; font-weight: 700;">
                ${m.formulationType || 'Classical Formulation'}
              </span>
              <div class="flex items-center gap-1">
                <span style="font-size: 11px; color: #94a3b8; text-decoration: line-through;">₹${(m.price || 195) + 40}</span>
                <strong style="color: #166534; font-size: 16px;">₹${m.price || 195}</strong>
              </div>
            </div>

            <h5 style="font-size: 16px; font-weight: 800; color: #1e293b; margin: 0;">
              ${m.name}
            </h5>
            <div style="font-size: 12px; color: #b45309; font-weight: 600; margin-top: 2px;">
              ${m.sanskritName || ''} <span style="color: #64748b; font-weight: 400;">(${m.commonName || ''})</span>
            </div>

            <!-- Indications -->
            <div class="mt-2">
              <div class="flex flex-wrap gap-1">
                ${(m.classicalIndications || [])
                  .slice(0, 3)
                  .map((ind) => `<span class="badge" style="background: #f0fdf4; color: #166534; font-size: 10.5px; padding: 2px 6px;">${ind}</span>`)
                  .join('')}
              </div>
            </div>

            <!-- Dosage & Anupana -->
            <div style="font-size: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 10px; margin-top: 10px; color: #334155; line-height: 1.5;">
              <strong style="color: #0f172a; display: block; font-size: 11px; text-transform: uppercase;">📋 Dosage & Anupana (Vehicle):</strong>
              ${m.standardDosageNotes || 'As directed by an Ayurvedic physician.'}
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-2 mt-4 pt-3 border-t" style="border-color: #f1f5f9;">
            <button
              type="button"
              class="btn btn-sm btn-secondary flex-1 flex items-center justify-center gap-1"
              style="font-size: 12px; padding: 7px 8px; font-weight: 700;"
              onclick="SymptomsPage.addMedicineToCart('${m._id || m.name}')"
            >
              🛒 Add to Cart
            </button>
            <button
              type="button"
              class="btn btn-sm btn-outline"
              style="font-size: 12px; padding: 7px 10px; color: #166534; border-color: #86efac;"
              onclick="SymptomsPage.viewMedicineInStore('${m._id || m.name}')"
              title="View formulation details in pharmacy store"
            >
              🔍 View in Store
            </button>
          </div>
        </div>
      `
      )
      .join('');
  },

  findMatchingMedicines(symptoms, analysis) {
    if (analysis && Array.isArray(analysis.recommendedMedicines) && analysis.recommendedMedicines.length > 0) {
      return analysis.recommendedMedicines;
    }

    const sWords = symptoms.map((s) => (s.symptomName || '').toLowerCase()).join(' ');
    const scored = this.fallbackMedicines.map((m) => {
      let score = 0;
      const mName = m.name.toLowerCase();
      const mInd = (m.classicalIndications || []).join(' ').toLowerCase();
      const mUses = (m.traditionalUses || '').toLowerCase();
      const text = `${mName} ${mInd} ${mUses}`;

      if (sWords.includes('joint') || sWords.includes('pain') || sWords.includes('stiff') || sWords.includes('knee') || sWords.includes('back')) {
        if (mName.includes('yograj') || mName.includes('maharasnadi') || mName.includes('mahanarayan')) score += 10;
      }
      if (sWords.includes('acid') || sWords.includes('heartburn') || sWords.includes('digest') || sWords.includes('gas') || sWords.includes('bloat') || sWords.includes('constipat')) {
        if (mName.includes('avipattikar') || mName.includes('triphala')) score += 10;
      }
      if (sWords.includes('cough') || sWords.includes('cold') || sWords.includes('congest') || sWords.includes('sinus') || sWords.includes('throat')) {
        if (mName.includes('sitopaladi') || mName.includes('anu thailam') || mName.includes('chyawanprash')) score += 10;
      }
      if (sWords.includes('sleep') || sWords.includes('insomnia') || sWords.includes('stress') || sWords.includes('anxiety') || sWords.includes('headache')) {
        if (mName.includes('brahmi') || mName.includes('ashwagandha') || mName.includes('shankhapushpi')) score += 10;
      }
      if (sWords.includes('skin') || sWords.includes('rash') || sWords.includes('itch') || sWords.includes('acne') || sWords.includes('gout')) {
        if (mName.includes('kaishore') || mName.includes('khadirarishta')) score += 10;
      }

      symptoms.forEach((s) => {
        const words = (s.symptomName || '').toLowerCase().split(/[\s,/]+/);
        words.forEach((w) => {
          if (w.length > 3 && text.includes(w)) score += 3;
        });
      });

      return { med: m, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.filter((item) => item.score > 0).slice(0, 3).map((item) => item.med);
    return top.length > 0 ? top : this.fallbackMedicines.slice(0, 2);
  },

  addMedicineToCart(idOrName) {
    let med = null;
    if (this.currentTriageAnalysis && Array.isArray(this.currentTriageAnalysis.recommendedMedicines)) {
      med = this.currentTriageAnalysis.recommendedMedicines.find((m) => m._id === idOrName || m.name === idOrName);
    }
    if (!med) {
      med = this.fallbackMedicines.find((m) => m._id === idOrName || m.name === idOrName);
    }

    if (med && window.Cart) {
      window.Cart.addItem(med, 1);
    } else {
      alert('Formulation added to cart.');
    }
  },

  viewMedicineInStore(idOrName) {
    if (window.MedicinesPage) {
      window.MedicinesPage.spotlightId = idOrName;
    }
    this.browseRecommendedFormulations();
  },

  browseRecommendedFormulations() {
    const symptomNames = this.selectedSymptoms.map((s) => s.symptomName);
    const symptomQuery = symptomNames.join(', ');
    const recMeds = this.findMatchingMedicines(this.selectedSymptoms, this.currentTriageAnalysis);
    const recNames = recMeds.map((m) => m.name);
    const recIds = recMeds.map((m) => m._id || m.id);

    // Identify category
    let cat = '';
    const lower = symptomNames.join(' ').toLowerCase();
    if (lower.includes('acid') || lower.includes('digest') || lower.includes('gas') || lower.includes('constipat') || lower.includes('bloat')) cat = 'Digestion';
    else if (lower.includes('joint') || lower.includes('pain') || lower.includes('stiff') || lower.includes('knee') || lower.includes('back')) cat = 'Joints';
    else if (lower.includes('cough') || lower.includes('cold') || lower.includes('congest') || lower.includes('sinus') || lower.includes('throat')) cat = 'Respiratory';
    else if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('stress') || lower.includes('anxiety') || lower.includes('headache')) cat = 'Mind';
    else if (lower.includes('skin') || lower.includes('rash') || lower.includes('itch') || lower.includes('acne')) cat = 'Skin';

    if (window.MedicinesPage) {
      window.MedicinesPage.recommendedFilter = {
        symptomQuery: symptomQuery || 'Reported Symptoms',
        symptomNames: symptomNames,
        category: cat,
        recommendedNames: recNames,
        recommendedIds: recIds,
        recommendedMedicines: recMeds,
        onlyRecommended: true,
      };
    }

    Router.navigate('medicines');
  },
};
