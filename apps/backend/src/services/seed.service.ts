import { dbStore } from './store.service';
import { hashPassword } from '../utils/password';
import { env } from '../config/env';

export async function seedInitialData(): Promise<void> {
  console.log('[Seed] Checking initial system data...');

  // 1. Seed Administrator if not exists
  const existingAdmin = await dbStore.users.findOne({ email: env.ADMIN_EMAIL.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await hashPassword(env.ADMIN_PASSWORD);
    await dbStore.users.create({
      email: env.ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: 'admin',
      firstName: env.ADMIN_FIRSTNAME,
      lastName: env.ADMIN_LASTNAME,
      isEmailVerified: true,
      isActive: true,
      preferredLanguage: 'en',
    });
    console.log(`[Seed] Administrator account seeded: ${env.ADMIN_EMAIL}`);
  }

  // 2. Seed Verified Doctors if none exist
  const doctorCount = await dbStore.doctorProfiles.count();
  if (doctorCount === 0) {
    // Doctor 1: Kayachikitsa specialist
    const doc1Hash = await hashPassword('DoctorSecure123!');
    const doc1User = await dbStore.users.create({
      email: 'dr.aarav@e-ayurveda.health',
      passwordHash: doc1Hash,
      role: 'doctor',
      firstName: 'Dr. Aarav',
      lastName: 'Sharma',
      phoneNumber: '+91 98765 43210',
      isEmailVerified: true,
      isActive: true,
      preferredLanguage: 'en',
    });

    const doc1Profile = await dbStore.doctorProfiles.create({
      userId: doc1User._id,
      medicalRegistrationNumber: 'AYUSH-KAR-2015-8849',
      stateMedicalCouncil: 'Karnataka Ayurvedic and Unani Practitioners Board',
      yearOfRegistration: 2015,
      qualifications: [
        { degree: 'BAMS', institution: 'Government Ayurvedic Medical College, Bengaluru', year: 2014 },
        { degree: 'MD (Kayachikitsa)', institution: 'National Institute of Ayurveda, Jaipur', year: 2018 },
      ],
      specializations: ['Kayachikitsa (Internal Medicine)', 'Digestive Health', 'Metabolic Disorders'],
      experienceYears: 10,
      bio: 'Senior Ayurvedic Physician specializing in chronic metabolic imbalances, gut health, Agni restoration, and holistic lifestyle management.',
      consultationFee: 400,
      languagesSpoken: ['English', 'Kannada', 'Hindi'],
      verificationStatus: 'approved',
      averageRating: 4.9,
      totalRatings: 128,
      profileImageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
    });

    // Add availability for Doctor 1 (Monday to Friday, 9:00 AM - 1:00 PM, 2:00 PM - 5:00 PM)
    for (let day = 1; day <= 5; day++) {
      await dbStore.doctorAvailability.create({
        doctorId: doc1Profile._id,
        dayOfWeek: day,
        timeSlots: [
          { startTime: '09:00', endTime: '09:30', maxPatients: 1 },
          { startTime: '09:30', endTime: '10:00', maxPatients: 1 },
          { startTime: '10:00', endTime: '10:30', maxPatients: 1 },
          { startTime: '10:30', endTime: '11:00', maxPatients: 1 },
          { startTime: '14:00', endTime: '14:30', maxPatients: 1 },
          { startTime: '14:30', endTime: '15:00', maxPatients: 1 },
          { startTime: '15:00', endTime: '15:30', maxPatients: 1 },
          { startTime: '15:30', endTime: '16:00', maxPatients: 1 },
        ],
        isActive: true,
      });
    }

    // Doctor 2: Panchakarma specialist
    const doc2Hash = await hashPassword('DoctorSecure123!');
    const doc2User = await dbStore.users.create({
      email: 'dr.ananya@e-ayurveda.health',
      passwordHash: doc2Hash,
      role: 'doctor',
      firstName: 'Dr. Ananya',
      lastName: 'Bhat',
      phoneNumber: '+91 98450 11223',
      isEmailVerified: true,
      isActive: true,
      preferredLanguage: 'en',
    });

    const doc2Profile = await dbStore.doctorProfiles.create({
      userId: doc2User._id,
      medicalRegistrationNumber: 'AYUSH-KAR-2018-4421',
      stateMedicalCouncil: 'Karnataka Ayurvedic and Unani Practitioners Board',
      yearOfRegistration: 2018,
      qualifications: [
        { degree: 'BAMS', institution: 'SDM College of Ayurveda, Udupi', year: 2017 },
        { degree: 'MS (Panchakarma)', institution: 'Gujarat Ayurved University, Jamnagar', year: 2021 },
      ],
      specializations: ['Panchakarma (Detoxification)', 'Joint & Musculoskeletal Care', 'Stress Management'],
      experienceYears: 7,
      bio: 'Ayurvedic Consultant focused on classical detoxification protocols, rejuvenation therapy (Rasayana), and stress-induced dosha disorders.',
      consultationFee: 500,
      languagesSpoken: ['English', 'Kannada'],
      verificationStatus: 'approved',
      averageRating: 4.8,
      totalRatings: 94,
      profileImageUrl: 'https://images.unsplash.com/photo-1594824813589-3d14902b4d96?w=400',
    });

    for (let day = 1; day <= 6; day++) {
      await dbStore.doctorAvailability.create({
        doctorId: doc2Profile._id,
        dayOfWeek: day,
        timeSlots: [
          { startTime: '10:00', endTime: '10:30', maxPatients: 1 },
          { startTime: '10:30', endTime: '11:00', maxPatients: 1 },
          { startTime: '11:00', endTime: '11:30', maxPatients: 1 },
          { startTime: '16:00', endTime: '16:30', maxPatients: 1 },
          { startTime: '16:30', endTime: '17:00', maxPatients: 1 },
        ],
        isActive: true,
      });
    }

    console.log('[Seed] Verified Ayurvedic Doctors seeded successfully.');
  }

  // 3. Seed Demo Patient if none exists
  const existingPatient = await dbStore.users.findOne({ email: 'patient@e-ayurveda.health' });
  if (!existingPatient) {
    const patHash = await hashPassword('PatientSecure123!');
    const patUser = await dbStore.users.create({
      email: 'patient@e-ayurveda.health',
      passwordHash: patHash,
      role: 'patient',
      firstName: 'Rahul',
      lastName: 'Verma',
      phoneNumber: '+91 91234 56789',
      isEmailVerified: true,
      isActive: true,
      preferredLanguage: 'en',
    });

    await dbStore.patientProfiles.create({
      userId: patUser._id,
      dateOfBirth: '1995-06-15',
      gender: 'male',
      bloodGroup: 'B+',
      address: {
        street: '42 MG Road, Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560038',
        country: 'India',
      },
      emergencyContact: {
        name: 'Sunita Verma',
        relationship: 'Spouse',
        phoneNumber: '+91 91234 98765',
      },
      prakritiResult: {
        primaryDosha: 'Pitta-Vata',
        secondaryDosha: 'Vata',
        vataScore: 6,
        pittaScore: 8,
        kaphaScore: 2,
        assessedAt: new Date().toISOString(),
      },
    });

    console.log('[Seed] Demo Patient seeded: patient@e-ayurveda.health');
  }

  // 4. Seed Classical Ayurvedic Medicines
  const medCount = await dbStore.medicines.count();
  if (medCount === 0) {
    const medicinesData = [
      {
        name: 'Triphala Churna',
        sanskritName: 'त्रिफला चूर्ण',
        commonName: 'Triphala Powder',
        formulationType: 'Churna',
        keyIngredients: ['Amalaki (Emblica officinalis)', 'Bibhitaki (Terminalia bellirica)', 'Haritaki (Terminalia chebula)'],
        classicalIndications: ['Constipation (Vibandha)', 'Eye disorders (Netra Roga)', 'Digestive sluggishness (Manda Agni)', 'Skin ailments (Kushtha)'],
        traditionalUses: 'Classical tridosha balancing Rasayana for bowel regulation, ocular strength, gentle detoxification, and digestive harmony.',
        safetyPrecautions: ['Avoid in acute diarrhea', 'Consult practitioner during pregnancy', 'Do not exceed recommended dosage'],
        contraindications: ['Severe dehydration', 'Acute dysentery'],
        knownInteractions: ['May increase absorption of other oral medications'],
        classicalReferenceSource: 'Charaka Samhita, Chikitsa Sthana 1:3',
        standardDosageNotes: '3 to 6 grams with lukewarm water at bedtime or with honey/ghee according to physician guidance.',
      },
      {
        name: 'Ashwagandharishta',
        sanskritName: 'अश्वगन्धारिष्ट',
        commonName: 'Ashwagandha Fermented Tonic',
        formulationType: 'Asava/Arishta',
        keyIngredients: ['Ashwagandha (Withania somnifera)', 'Mushali (Curculigo orchioides)', 'Manjistha (Rubia cordifolia)', 'Dhataki (Woodfordia fruticosa)'],
        classicalIndications: ['Nerve debility (Vata Vyadhi)', 'Emaciation (Karshya)', 'Loss of memory (Smriti Bhramsha)', 'Insomnia (Anidra)'],
        traditionalUses: 'Naturally fermented restorative tonic promoting neuromuscular stamina, stress alleviation, cognitive calmness, and vitality.',
        safetyPrecautions: ['Contains self-generated alcohol (up to 11%)', 'Take with equal quantity of water after meals'],
        contraindications: ['Active gastritis or peptic ulcers', 'Severe hyperacidity'],
        knownInteractions: ['May augment sedatives or thyroid hormone supplements'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Murcha Rogadhikara',
        standardDosageNotes: '15 to 25 ml with equal parts warm water twice daily after food.',
      },
      {
        name: 'Brahmi Vati',
        sanskritName: 'ब्राह्मी वटी',
        commonName: 'Brahmi Tablets',
        formulationType: 'Vati',
        keyIngredients: ['Brahmi (Bacopa monnieri)', 'Shankhapushpi (Convolvulus pluricaulis)', 'Vacha (Acorus calamus)', 'Swarna Makshika Bhasma'],
        classicalIndications: ['Mental fatigue (Manasa Shrama)', 'Memory impairment', 'Anxiety (Chitta Udvega)', 'Insomnia'],
        traditionalUses: 'Premier Medhya Rasayana (cognitive revitalizer) that calms an aggravated Vata and Pitta in the nervous system.',
        safetyPrecautions: ['Use under professional Ayurvedic medical supervision', 'Monitor blood pressure if on anti-hypertensives'],
        contraindications: ['Bradycardia', 'Hypotension without supervision'],
        knownInteractions: ['May potentiate sedative and anxiolytic drugs'],
        classicalReferenceSource: 'Siddha Yoga Sangraha',
        standardDosageNotes: '1 to 2 tablets twice daily with milk, honey, or warm water.',
      },
      {
        name: 'Chyawanprash Avaleha',
        sanskritName: 'च्यवनप्राश अवलेह',
        commonName: 'Chyawanprash Herbal Jam',
        formulationType: 'Avaleha',
        keyIngredients: ['Amalaki (Fresh Amla pulp)', 'Ghee', 'Honey', 'Dashamula', 'Pippali', 'Karkatashringi', 'Vanshalochan'],
        classicalIndications: ['Respiratory weakness (Kasa, Shwasa)', 'General debility (Kshaya)', 'Immunity depletion (Ojas deficiency)'],
        traditionalUses: 'Time-honored rejuvenating jam formulated by Sage Chyavana for pulmonary vigor, cellular rejuvenation, and immune defense.',
        safetyPrecautions: ['High jaggery/sugar content; diabetics require sugar-free variants'],
        contraindications: ['Severe indigestion', 'Uncontrolled diabetes mellitus (sugar variant)'],
        knownInteractions: ['None reported with standard dietary use'],
        classicalReferenceSource: 'Charaka Samhita, Chikitsa Sthana 1:1',
        standardDosageNotes: '10 to 15 grams (1 teaspoon) twice daily, preferably followed by warm milk.',
      },
    ];

    for (const med of medicinesData) {
      await dbStore.medicines.create(med);
    }
    console.log('[Seed] Classical Ayurvedic Medicines seeded.');
  }

  // 5. Seed Classical Medicinal Plants
  const plantCount = await dbStore.medicinalPlants.count();
  if (plantCount === 0) {
    const plantsData = [
      {
        botanicalName: 'Withania somnifera',
        sanskritName: 'Ashwagandha (अश्वगन्धा)',
        commonNames: ['Indian Ginseng', 'Winter Cherry', 'Asgandh'],
        ayurvedicProperties: {
          rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)', 'Madhura (Sweet)'],
          guna: ['Laghu (Light)', 'Snigdha (Unctuous)'],
          virya: 'Ushna (Warm)',
          vipaka: 'Madhura (Sweet)',
          prabhava: 'Balya & Rasayana',
          doshaAction: 'Pacifies Vata and Kapha, may mildly increase Pitta in excess',
        },
        therapeuticUses: [
          'Adaptogenic stress relief',
          'Neuromuscular strengthening',
          'Spermatogenesis and reproductive vitality',
          'Joint pain and Vata stiffness relief',
        ],
        partsUsed: ['Root (Mula)'],
        morphologyDescription: 'Small shrub reaching 35-75 cm in height with central stem, ovate leaves, greenish flowers, and orange-red berries when mature.',
        safetyWarnings: [
          'Avoid in excessive Pitta conditions or hyperthyroidism without guidance',
          'Exercise caution during pregnancy',
        ],
        referenceImageUrls: ['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500'],
      },
      {
        botanicalName: 'Ocimum sanctum',
        sanskritName: 'Tulasi (तुलसी)',
        commonNames: ['Holy Basil', 'Sacred Basil'],
        ayurvedicProperties: {
          rasa: ['Katu (Pungent)', 'Tikta (Bitter)'],
          guna: ['Laghu (Light)', 'Ruksha (Dry)', 'Tikshna (Sharp)'],
          virya: 'Ushna (Warm)',
          vipaka: 'Katu (Pungent)',
          doshaAction: 'Pacifies Kapha and Vata, increases Pitta in high doses',
        },
        therapeuticUses: [
          'Respiratory disorders (Pratishyaya, Kasa, Shwasa)',
          'Antimicrobial protection and fever alleviation',
          'Digestive stimulation (Deepana, Pachana)',
          'Cardioprotective and stress adaptive support',
        ],
        partsUsed: ['Leaves (Patra)', 'Seeds (Beeja)', 'Whole plant (Panchanga)'],
        morphologyDescription: 'Erect, many-branched aromatic sub-shrub, 30-60 cm high with hairy stems and simple, opposite green or purple leaves.',
        safetyWarnings: ['Avoid with anti-coagulant medications without monitoring'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=500'],
      },
      {
        botanicalName: 'Tinospora cordifolia',
        sanskritName: 'Guduchi / Giloy (गुडूची)',
        commonNames: ['Heart-leaved Moonseed', 'Amrita'],
        ayurvedicProperties: {
          rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)'],
          guna: ['Laghu (Light)', 'Snigdha (Unctuous)'],
          virya: 'Ushna (Warm - unique mild action)',
          vipaka: 'Madhura (Sweet)',
          prabhava: 'Rasayana & Vishaghna (Detoxifying)',
          doshaAction: 'Tridosha shamaka (Balances Vata, Pitta, and Kapha simultaneously)',
        },
        therapeuticUses: [
          'Chronic and recurring fevers (Jvara)',
          'Immune defense modulation',
          'Liver detoxification and metabolic support',
          'Gout and uric acid regulation (Vatarakta)',
        ],
        partsUsed: ['Stem (Kanda)'],
        morphologyDescription: 'Large, deciduous extensively spreading climbing shrub with heart-shaped leaves and succulent bark.',
        safetyWarnings: ['Monitor blood sugar when taken with anti-diabetic medications'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'],
      },
    ];

    for (const plant of plantsData) {
      await dbStore.medicinalPlants.create(plant);
    }
    console.log('[Seed] Classical Medicinal Plants seeded.');
  }

  // 6. Seed Classical Knowledge Base Chunks (RAG Corpus)
  const chunkCount = await dbStore.knowledgeChunks.count();
  if (chunkCount === 0) {
    const doc = await dbStore.knowledgeDocuments.create({
      title: 'Charaka Samhita Sutrasthana & Chikitsa Compendium',
      classicalTextSource: 'Charaka Samhita',
      author: 'Maharshi Agnivesha, redacted by Charaka',
      category: 'doshas',
      totalChunks: 4,
    });

    const chunks = [
      {
        documentId: doc._id,
        chunkText:
          'Tridosha Theory: Vata, Pitta, and Kapha are the three primary functional bio-energies maintaining physical and psychological equilibrium. Vata governs movement, nervous transmission, respiration, and elimination. Pitta governs metabolism, digestion (Agni), thermoregulation, and vision. Kapha governs structural stability, cohesion, lubrication, and immunity (Ojas). When in balance, health (Arogya) prevails; when imbalanced (Vaishamya), pathological disease processes develop.',
        chunkIndex: 0,
        keywords: ['Tridosha', 'Vata', 'Pitta', 'Kapha', 'Agni', 'Ojas', 'Arogya'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 1: Deerghanjivitiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Dinacharya (Daily Regimen): To preserve health and longevity, one should wake during the Brahma Muhurta (approximately 96 minutes before sunrise). Cleanse sense organs, practice Gandusha (oil pulling with warm sesame oil), apply Nasya (herbal nasal drops), and perform daily Abhyanga (warm oil bodily massage). Follow with moderate Vyayama (exercise to half of one’s capacity) and a bath to invigorate digestive fire.',
        chunkIndex: 1,
        keywords: ['Dinacharya', 'Brahma Muhurta', 'Abhyanga', 'Gandusha', 'Nasya', 'Vyayama'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 5: Matrashitiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Ritucharya (Seasonal Regimen): Human physiology is profoundly influenced by the movement of the sun and season (Adana Kala and Visarga Kala). In Grishma (Summer), Pitta accumulates while Kapha pacifies; cooling, light foods and sweet beverages are recommended. In Varsha (Monsoon), digestive Agni weakens and Vata vitiates; warm, unctuous, freshly prepared foods with honey and ginger are prescribed.',
        chunkIndex: 2,
        keywords: ['Ritucharya', 'Grishma', 'Varsha', 'Agni', 'Pitta', 'Vata'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 6: Tasyashitiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Symptom Evaluation and Clinical Nidana: Disease assessment requires examining Hetu (etiology), Linga (signs and symptoms), and Aushadha (therapeutic remedies). Red flag emergency signs including severe chest pain (Hridshoola), breathlessness (Tivra Shwasa), impaired consciousness (Sanjnahani), or sudden motor weakness demand urgent emergency interventions rather than unmonitored home therapies.',
        chunkIndex: 3,
        keywords: ['Nidana', 'Hetu', 'Linga', 'Hridshoola', 'Shwasa', 'Emergency', 'Red Flag'],
        metadata: {
          section: 'Nidanasthana',
          chapter: 'Chapter 1',
          sourceTitle: 'Charaka Samhita',
        },
      },
    ];

    for (const ch of chunks) {
      await dbStore.knowledgeChunks.create(ch);
    }
    console.log('[Seed] Classical Knowledge Base chunks seeded for RAG.');
  }

  // 7. Seed Educational Articles
  const articleCount = await dbStore.articles.count();
  if (articleCount === 0) {
    const articles = [
      {
        title: 'Mastering Dinacharya: The Ayurvedic Blueprint for Daily Vitality',
        slug: 'mastering-dinacharya-daily-vitality',
        content: `Dinacharya is the cornerstone of preventative health in Ayurvedic philosophy. Rooted in aligning personal biological clocks with natural solar rhythms, a mindful daily routine promotes stable energy, strong digestion (Agni), and mental clarity.\n\nKey practices include rising before sunrise, practicing tongue scraping (Jihwa Nirlekhana) to eliminate overnight toxins (Ama), oil pulling with cold-pressed sesame oil, and self-massage (Abhyanga) to nourish the nervous system and calm Vata dosha.`,
        excerpt: 'Discover the ancient daily routines described in classical texts that revitalize digestion, sleep, and emotional grounding.',
        category: 'dinacharya',
        tags: ['Dinacharya', 'Daily Regimen', 'Vata Balance', 'Preventative Care'],
        coverImageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Ritucharya: Adapting Your Diet and Routine to Seasonal Shifts',
        slug: 'ritucharya-seasonal-wellness-guide',
        content: `Every seasonal transition brings distinct climatic influences that cause doshas to accumulate (Chaya), aggravate (Prakopa), or calm (Prashama).\n\nDuring seasonal transitions (Ritusandhi), deliberate modifications in diet and exercise ensure that the immune system remains resilient against opportunistic illnesses. Learn how to modulate your diet across the six Indian seasons (Shishira, Vasanta, Grishma, Varsha, Sharad, and Hemanta).`,
        excerpt: 'A practical guide to syncing your nutrition and lifestyle with seasonal changes to prevent doshic imbalance.',
        category: 'ritucharya',
        tags: ['Ritucharya', 'Seasons', 'Seasonal Diet', 'Immunity'],
        coverImageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600',
        isPublished: true,
        language: 'en',
      },
    ];

    for (const art of articles) {
      await dbStore.articles.create(art);
    }
    console.log('[Seed] Educational Articles seeded.');
  }

  console.log('[Seed] Initial data verification and seed completed.');
}
