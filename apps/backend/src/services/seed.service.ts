import { dbStore } from './store.service';
import { hashPassword } from '../utils/password';
import { env } from '../config/env';

export async function seedInitialData(): Promise<void> {
  console.log('[Seed] Verifying system seed records...');

  // =========================================================================
  // 1. Seed Administrator Account
  // =========================================================================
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
    console.log(`[Seed] Administrator account verified: ${env.ADMIN_EMAIL}`);
  }

  // =========================================================================
  // 2. Seed Distinguished Ayurvedic Physicians (6 Doctors)
  // =========================================================================
  const doctorCount = await dbStore.doctorProfiles.count();
  if (doctorCount < 6) {
    console.log('[Seed] Seeding complete verified Ayurvedic medical faculty (6 Doctors)...');

    const doctorsData = [
      {
        email: 'dr.rajeshwar@e-ayurveda.health',
        firstName: 'Dr. Rajeshwar',
        lastName: 'Sharma',
        phoneNumber: '+91 98765 43210',
        regNo: 'AYUSH-KAR-2008-1120',
        council: 'Karnataka Ayurvedic and Unani Practitioners Board',
        year: 2008,
        qualifications: [
          { degree: 'BAMS', institution: 'Government Ayurvedic Medical College, Bengaluru', year: 2007 },
          { degree: 'MD (Kayachikitsa)', institution: 'National Institute of Ayurveda, Jaipur', year: 2011 },
          { degree: 'PhD (Ayurvedic Medicine)', institution: 'Gujarat Ayurved University, Jamnagar', year: 2016 },
        ],
        specializations: ['Kayachikitsa (Internal Medicine)', 'Chronic Metabolic Disorders', 'Agni & Gut Pathology'],
        experienceYears: 16,
        bio: 'Head of Department & Chief Consultant Physician with 16 years of clinical excellence in treating chronic metabolic syndrome, IBS, liver disorders, and autoimmune imbalances through classical Charaka protocols.',
        fee: 500,
        languages: ['English', 'Kannada', 'Hindi', 'Sanskrit'],
        rating: 4.9,
        totalRatings: 248,
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
        designation: 'Head of Department & Chief Consultant',
        hospitalAffiliation: 'National Institute of Ayurvedic Sciences, Bengaluru',
      },
      {
        email: 'dr.ananya@e-ayurveda.health',
        firstName: 'Dr. Ananya',
        lastName: 'Bhat Sen',
        phoneNumber: '+91 98450 11223',
        regNo: 'AYUSH-KAR-2013-4421',
        council: 'Karnataka Ayurvedic and Unani Practitioners Board',
        year: 2013,
        qualifications: [
          { degree: 'BAMS', institution: 'SDM College of Ayurveda, Udupi', year: 2012 },
          { degree: 'MS (Panchakarma)', institution: 'Gujarat Ayurved University, Jamnagar', year: 2016 },
        ],
        specializations: ['Panchakarma (Detoxification)', 'Neurological Rehabilitation', 'Rasayana & Longevity'],
        experienceYears: 11,
        bio: 'Senior Panchakarma Specialist & Clinical Director focusing on classical 5-stage bio-cleansing (Vamana, Virechana, Basti, Nasya, Raktamokshana), post-stroke rehabilitation, and chronic stress burnout.',
        fee: 450,
        languages: ['English', 'Kannada', 'Hindi'],
        rating: 4.9,
        totalRatings: 184,
        image: 'https://images.unsplash.com/photo-1594824813589-3d14902b4d96?w=400&auto=format&fit=crop&q=80',
        designation: 'Senior Panchakarma Consultant & Director',
        hospitalAffiliation: 'AyurSanjeevani Specialty Hospital, Mysore',
      },
      {
        email: 'dr.vikramaditya@e-ayurveda.health',
        firstName: 'Dr. Vikramaditya',
        lastName: 'Joshi',
        phoneNumber: '+91 97654 32198',
        regNo: 'AYUSH-MAH-2006-7782',
        council: 'Maharashtra Council of Indian Medicine, Mumbai',
        year: 2006,
        qualifications: [
          { degree: 'BAMS', institution: 'Podar Ayurvedic Medical College, Mumbai', year: 2005 },
          { degree: 'MD (Dravyaguna Vijnana)', institution: 'Banaras Hindu University (BHU), Varanasi', year: 2009 },
          { degree: 'DSc (Pharmacognosy)', institution: 'International Academy of Ayurveda', year: 2015 },
        ],
        specializations: ['Dravyaguna (Herbal Pharmacology)', 'Complex Chronic Illness', 'Formulation Design'],
        experienceYears: 18,
        bio: 'Professor of Dravyaguna & Botanical Pharmacognosy. Renowned authority on single-herb therapies, classical shloka-based formulation matching, and herb-drug interaction safety.',
        fee: 600,
        languages: ['English', 'Hindi', 'Marathi', 'Sanskrit'],
        rating: 5.0,
        totalRatings: 312,
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400',
        designation: 'Professor & Chair of Dravyaguna Vijnana',
        hospitalAffiliation: 'Ayurvedic Pharmacopoeia Research Hospital, Pune',
      },
      {
        email: 'dr.priyadarshini@e-ayurveda.health',
        firstName: 'Dr. Priyadarshini',
        lastName: 'Iyer',
        phoneNumber: '+91 94441 55667',
        regNo: 'AYUSH-TN-2012-3391',
        council: 'Tamil Nadu Board of Indian Medicine, Chennai',
        year: 2012,
        qualifications: [
          { degree: 'BAMS', institution: 'Venkatramana Ayurveda College, Chennai', year: 2011 },
          { degree: 'MS (Prasuti Tantra & Stri Roga)', institution: 'All India Institute of Ayurveda, New Delhi', year: 2015 },
        ],
        specializations: ['Prasuti Tantra & Stri Roga (Women Health)', 'PCOS & Hormonal Equilibrium', 'Garbha Sanskar'],
        experienceYears: 12,
        bio: 'Senior Consultant in Women’s Holistic Health, PCOS reversal, thyroid balancing, and Garbha Sanskar pre-conception care with gentle, individualized doshic herbal therapies.',
        fee: 450,
        languages: ['English', 'Tamil', 'Hindi', 'Kannada'],
        rating: 4.8,
        totalRatings: 167,
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
        designation: 'Senior Consultant - Prasuti Tantra & Stri Roga',
        hospitalAffiliation: 'Narayana Ayurvedic Wellness & Maternity Center, Chennai',
      },
      {
        email: 'dr.arjun@e-ayurveda.health',
        firstName: 'Dr. Arjun',
        lastName: 'Dev',
        phoneNumber: '+91 98112 44332',
        regNo: 'AYUSH-DEL-2010-9923',
        council: 'Delhi Bharatiya Chikitsa Parishad, New Delhi',
        year: 2010,
        qualifications: [
          { degree: 'BAMS', institution: 'Ayurvedic & Unani Tibbia College, Karol Bagh, Delhi', year: 2009 },
          { degree: 'MS (Shalya Tantra)', institution: 'National Institute of Ayurveda, Jaipur', year: 2013 },
          { degree: 'Fellowship in Marma Chikitsa', institution: 'Kottakkal Arya Vaidya Sala', year: 2017 },
        ],
        specializations: ['Shalya Tantra (Surgical & Orthopaedic)', 'Marma Therapy & Sports Injuries', 'Spine & Sciatica'],
        experienceYears: 14,
        bio: 'Associate Professor & Marma Chikitsa Specialist specializing in non-invasive spine care, slip disc, sciatica management, frozen shoulder, and sports injury rehabilitation.',
        fee: 550,
        languages: ['English', 'Hindi', 'Punjabi'],
        rating: 4.9,
        totalRatings: 215,
        image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400',
        designation: 'Associate Professor & Marma Chikitsa Specialist',
        hospitalAffiliation: 'Vaidya Ratnam Orthopaedic & Marma Center, New Delhi',
      },
      {
        email: 'dr.meera@e-ayurveda.health',
        firstName: 'Dr. Meera',
        lastName: 'Nambiar',
        phoneNumber: '+91 97440 88990',
        regNo: 'AYUSH-KER-2015-6614',
        council: 'Travancore-Cochin Medical Council, Kerala',
        year: 2015,
        qualifications: [
          { degree: 'BAMS', institution: 'Vaidyaratnam P.S. Varier Ayurveda College, Kottakkal', year: 2014 },
          { degree: 'MD (Kayachikitsa - Twak Roga)', institution: 'Government Ayurveda College, Thiruvananthapuram', year: 2018 },
        ],
        specializations: ['Twak Roga (Ayurvedic Dermatology)', 'Psoriasis & Eczema Management', 'Raktamokshana'],
        experienceYears: 9,
        bio: 'Ayurvedic Dermatologist with specialized training from Kottakkal in treating persistent psoriasis, lichen planus, eczema, and severe allergic dermatitis through blood purification (Rakta Shodhana) and external Lepas.',
        fee: 400,
        languages: ['English', 'Malayalam', 'Hindi', 'Tamil'],
        rating: 4.8,
        totalRatings: 139,
        image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&auto=format&fit=crop&q=80',
        designation: 'Ayurvedic Dermatologist & Twak Roga Specialist',
        hospitalAffiliation: 'Kottakkal Classical Dermatology Center, Kochi',
      },
    ];

    for (const d of doctorsData) {
      let user = await dbStore.users.findOne({ email: d.email });
      if (!user) {
        const pass = await hashPassword('DoctorSecure123!');
        user = await dbStore.users.create({
          email: d.email,
          passwordHash: pass,
          role: 'doctor',
          firstName: d.firstName,
          lastName: d.lastName,
          phoneNumber: d.phoneNumber,
          isEmailVerified: true,
          isActive: true,
          preferredLanguage: 'en',
        });
      }

      let profile = await dbStore.doctorProfiles.findOne({ userId: user._id });
      if (!profile) {
        profile = await dbStore.doctorProfiles.create({
          userId: user._id,
          medicalRegistrationNumber: d.regNo,
          stateMedicalCouncil: d.council,
          yearOfRegistration: d.year,
          qualifications: d.qualifications,
          specializations: d.specializations,
          experienceYears: d.experienceYears,
          bio: d.bio,
          consultationFee: d.fee,
          languagesSpoken: d.languages,
          verificationStatus: 'approved',
          averageRating: d.rating,
          totalRatings: d.totalRatings,
          profileImageUrl: d.image,
          designation: d.designation,
          hospitalAffiliation: d.hospitalAffiliation,
        });

        // Seed doctor availability slots (Mon - Sat)
        for (let day = 1; day <= 6; day++) {
          await dbStore.doctorAvailability.create({
            doctorId: profile._id,
            dayOfWeek: day,
            timeSlots: [
              { startTime: '09:00', endTime: '09:30', maxPatients: 1 },
              { startTime: '09:30', endTime: '10:00', maxPatients: 1 },
              { startTime: '10:00', endTime: '10:30', maxPatients: 1 },
              { startTime: '11:00', endTime: '11:30', maxPatients: 1 },
              { startTime: '14:00', endTime: '14:30', maxPatients: 1 },
              { startTime: '15:00', endTime: '15:30', maxPatients: 1 },
              { startTime: '16:00', endTime: '16:30', maxPatients: 1 },
            ],
            isActive: true,
          });
        }
      }
    }
    console.log('[Seed] 6 Verified Doctors faculty seeded with availability schedules.');
  }

  // =========================================================================
  // 3. Seed Demo Patient Account
  // =========================================================================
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

  // =========================================================================
  // 4. Seed Classical Ayurvedic Medicines (14 Formulations with E-Commerce)
  // =========================================================================
  const medCount = await dbStore.medicines.count();
  if (medCount < 14) {
    console.log('[Seed] Seeding 14 Authentic Classical Ayurvedic Formulations with E-Commerce pricing...');

    const medicinesData = [
      {
        name: 'Triphala Churna',
        sanskritName: 'त्रिफला चूर्ण',
        commonName: 'Triphala Powder',
        formulationType: 'Churna',
        category: 'Digestion & Detox',
        price: 180,
        discountPrice: 155,
        inStock: true,
        stockQuantity: 95,
        rating: 4.9,
        reviewsCount: 124,
        packSize: '100g Jar',
        keyIngredients: ['Amalaki (Emblica officinalis)', 'Bibhitaki (Terminalia bellirica)', 'Haritaki (Terminalia chebula)'],
        classicalIndications: ['Constipation (Vibandha)', 'Sluggish Digestion (Mandagni)', 'Eye Health (Netra Roga)', 'Gentle Detox (Ama Nashana)'],
        traditionalUses: 'Classical Tridosha balancing Rasayana for bowel regulation, ocular strength, gentle detoxification, and digestive harmony.',
        safetyPrecautions: ['Avoid in acute diarrhea', 'Consult practitioner during pregnancy', 'Do not exceed recommended dosage'],
        contraindications: ['Severe dehydration', 'Acute dysentery'],
        knownInteractions: ['May increase absorption of other oral medications'],
        classicalReferenceSource: 'Charaka Samhita, Chikitsa Sthana 1:3',
        standardDosageNotes: '3 to 6 grams with lukewarm water at bedtime or with pure honey/ghee.',
      },
      {
        name: 'Ashwagandharishta',
        sanskritName: 'अश्वगन्धारिष्ट',
        commonName: 'Ashwagandha Fermented Tonic',
        formulationType: 'Asava/Arishta',
        category: 'Mind & Vitality',
        price: 240,
        discountPrice: 210,
        inStock: true,
        stockQuantity: 60,
        rating: 4.8,
        reviewsCount: 88,
        packSize: '450ml Bottle',
        keyIngredients: ['Ashwagandha (Withania somnifera)', 'Mushali (Curculigo orchioides)', 'Manjistha (Rubia cordifolia)', 'Dhataki (Woodfordia fruticosa)'],
        classicalIndications: ['Nervous Debility (Vata Vyadhi)', 'Emaciation (Karshya)', 'Loss of Memory (Smriti Bhramsha)', 'Insomnia (Anidra)'],
        traditionalUses: 'Naturally fermented restorative tonic promoting neuromuscular stamina, stress alleviation, cognitive calmness, and vitality.',
        safetyPrecautions: ['Contains self-generated alcohol (up to 11%)', 'Take with equal quantity of warm water after meals'],
        contraindications: ['Active gastritis or peptic ulcers', 'Severe hyperacidity'],
        knownInteractions: ['May augment sedatives or thyroid hormone supplements'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Murcha Rogadhikara',
        standardDosageNotes: '15 to 25 ml with equal parts warm water twice daily after food.',
      },
      {
        name: 'Brahmi Vati (Medhya Rasayana)',
        sanskritName: 'ब्राह्मी वटी',
        commonName: 'Brahmi Cognitive Tablets',
        formulationType: 'Vati',
        category: 'Mind & Memory',
        price: 320,
        discountPrice: 285,
        inStock: true,
        stockQuantity: 75,
        rating: 4.9,
        reviewsCount: 110,
        packSize: '60 Tablets',
        keyIngredients: ['Brahmi (Bacopa monnieri)', 'Shankhapushpi (Convolvulus pluricaulis)', 'Vacha (Acorus calamus)', 'Swarna Makshika Bhasma'],
        classicalIndications: ['Mental Fatigue (Manasa Shrama)', 'Memory Impairment (Smriti Daurbalya)', 'Anxiety (Chitta Udvega)', 'Insomnia'],
        traditionalUses: 'Premier Medhya Rasayana (cognitive revitalizer) that calms aggravated Vata and Pitta in the central nervous system.',
        safetyPrecautions: ['Use under professional Ayurvedic medical supervision', 'Monitor blood pressure if on anti-hypertensives'],
        contraindications: ['Bradycardia', 'Hypotension without supervision'],
        knownInteractions: ['May potentiate sedative and anxiolytic drugs'],
        classicalReferenceSource: 'Siddha Yoga Sangraha',
        standardDosageNotes: '1 to 2 tablets twice daily with warm milk or honey.',
      },
      {
        name: 'Chyawanprash Avaleha Special',
        sanskritName: 'च्यवनप्राश अवलेह',
        commonName: 'Chyawanprash Herbal Jam',
        formulationType: 'Avaleha',
        category: 'Immunity & Rasayana',
        price: 380,
        discountPrice: 340,
        inStock: true,
        stockQuantity: 120,
        rating: 4.9,
        reviewsCount: 230,
        packSize: '500g Jar',
        keyIngredients: ['Fresh Amalaki Pulp', 'Cow Ghee', 'Raw Forest Honey', 'Dashamula', 'Pippali', 'Karkatashringi', 'Vanshalochan'],
        classicalIndications: ['Respiratory Weakness (Kasa, Shwasa)', 'General Debility (Kshaya)', 'Immunity Depletion (Ojas Deficiency)'],
        traditionalUses: 'Time-honored rejuvenating jam formulated by Sage Chyavana for pulmonary vigor, cellular rejuvenation, and immune defense.',
        safetyPrecautions: ['High natural jaggery/honey content; diabetics should seek physician advice'],
        contraindications: ['Severe indigestion (Ajeerna)', 'Uncontrolled diabetes mellitus'],
        knownInteractions: ['None reported with standard dietary use'],
        classicalReferenceSource: 'Charaka Samhita, Chikitsa Sthana 1:1',
        standardDosageNotes: '10 to 15 grams (1 teaspoon) twice daily, followed by warm cow milk.',
      },
      {
        name: 'Yograj Guggulu',
        sanskritName: 'योगराज गुग्गुलु',
        commonName: 'Joint & Nerve Support Tablets',
        formulationType: 'Vati',
        category: 'Joints & Bones',
        price: 260,
        discountPrice: 225,
        inStock: true,
        stockQuantity: 80,
        rating: 4.8,
        reviewsCount: 92,
        packSize: '80 Tablets',
        keyIngredients: ['Shuddha Guggulu', 'Chitrak', 'Pippali', 'Ajwain', 'Vidanga', 'Rasna', 'Gokshura'],
        classicalIndications: ['Joint Pain & Stiffness (Sandhivata)', 'Sciatica (Gridhrasi)', 'Neuromuscular Ailments (Vata Rogadhikara)'],
        traditionalUses: 'Premier classical anti-inflammatory detoxifying formulation specifically targeting deep seated Vata in musculoskeletal joints.',
        safetyPrecautions: ['Do not take during acute pregnancy', 'Avoid with severe liver impairment'],
        contraindications: ['Acute gastritis', 'Bleeding disorders'],
        knownInteractions: ['Caution when combined with allopathic NSAIDs'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Amavata Rogadhikara',
        standardDosageNotes: '2 tablets twice daily after meals with lukewarm water.',
      },
      {
        name: 'Avipattikar Churna',
        sanskritName: 'अविपत्तिकर चूर्ण',
        commonName: 'Hyperacidity & GERD Pacifier',
        formulationType: 'Churna',
        category: 'Digestion & Detox',
        price: 195,
        discountPrice: 165,
        inStock: true,
        stockQuantity: 90,
        rating: 4.9,
        reviewsCount: 145,
        packSize: '100g Jar',
        keyIngredients: ['Trikatu (Shunthi, Maricha, Pippali)', 'Triphala', 'Musta', 'Vidanga', 'Ela', 'Tejpatra', 'Lavanga', 'Trivrit'],
        classicalIndications: ['Hyperacidity (Amlapitta)', 'Heartburn & Sour Belching', 'Gastric Ulcer Discomfort', 'Bilious Headache'],
        traditionalUses: 'Unrivaled Pitta-pacifying digestive formulation that neutralizes stomach acid and gently regulates bowel elimination.',
        safetyPrecautions: ['Contains Trivrit (mild laxative effect)', 'Reduce dose if loose motions occur'],
        contraindications: ['Severe acute diarrhea', 'Ulcerative colitis in active flare'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Amlapitta Rogadhikara',
        standardDosageNotes: '3 to 5 grams with lukewarm water or tender coconut water before meals.',
      },
      {
        name: 'Maharasnadi Kwath',
        sanskritName: 'महारास्नादि क्वाथ',
        commonName: 'Arthritis & Nerve Decoction',
        formulationType: 'Asava/Arishta',
        category: 'Joints & Bones',
        price: 290,
        discountPrice: 250,
        inStock: true,
        stockQuantity: 65,
        rating: 4.8,
        reviewsCount: 78,
        packSize: '450ml Bottle',
        keyIngredients: ['Rasna (Pluchea lanceolata)', 'Dhanvayasa', 'Bala', 'Erandamula', 'Devadaru', 'Guduchi', 'Ashwagandha'],
        classicalIndications: ['Osteoarthritis', 'Rheumatoid Arthritis (Amavata)', 'Cervical & Lumbar Spondylosis', 'Paralysis (Pakshaghata)'],
        traditionalUses: 'Potent time-tested 26-herb decoction for soothing profound chronic Vata afflictions in nerves, tendons, and cartilage.',
        safetyPrecautions: ['Dilute with warm water before consumption'],
        contraindications: ['Acute inflammatory Pitta flare-ups'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Sahasrayogam, Kashaya Prakarana',
        standardDosageNotes: '15 to 20 ml diluted with 40 ml warm water twice daily before meals.',
      },
      {
        name: 'Sitopaladi Churna',
        sanskritName: 'सितोपलादि चूर्ण',
        commonName: 'Respiratory Soothe & Bronchial Churna',
        formulationType: 'Churna',
        category: 'Respiratory Health',
        price: 210,
        discountPrice: 180,
        inStock: true,
        stockQuantity: 110,
        rating: 4.9,
        reviewsCount: 160,
        packSize: '60g Jar',
        keyIngredients: ['Mishri (Rock Sugar Crystals)', 'Vanshalochan (Bamboo Manna)', 'Pippali (Long Pepper)', 'Ela (Cardamom)', 'Twak (Cinnamon)'],
        classicalIndications: ['Dry Cough & Wet Cough (Kasa)', 'Bronchitis (Shwasa)', 'Loss of Taste & Burning in Extremities', 'Low-grade Fever'],
        traditionalUses: 'Classical bio-balancing respiratory formula that thins mucus, soothes tracheal irritation, and strengthens pulmonary tissues.',
        safetyPrecautions: ['High natural sugar content; monitor in diabetic patients'],
        contraindications: ['Uncontrolled diabetes mellitus'],
        knownInteractions: ['Safe across all age groups when dosage adjusted'],
        classicalReferenceSource: 'Sharangadhara Samhita, Madhyama Khanda Ch. 6',
        standardDosageNotes: '2 to 3 grams mixed with pure honey and ghee in unequal proportions twice daily.',
      },
      {
        name: 'Kaishore Guggulu',
        sanskritName: 'कैशोर गुग्गुलु',
        commonName: 'Blood Purifier & Uric Acid Balancer',
        formulationType: 'Vati',
        category: 'Skin & Detox',
        price: 275,
        discountPrice: 235,
        inStock: true,
        stockQuantity: 70,
        rating: 4.8,
        reviewsCount: 84,
        packSize: '80 Tablets',
        keyIngredients: ['Guduchi', 'Triphala', 'Shuddha Guggulu', 'Trikatu', 'Vidanga', 'Danti Mula', 'Trivrit'],
        classicalIndications: ['Gout & Elevated Uric Acid (Vatarakta)', 'Chronic Eczema & Skin Rashes', 'Non-healing Wounds', 'Boils & Carbuncles'],
        traditionalUses: 'Specialized formulation combining Guduchi and Guggulu to eliminate toxins (Ama) from the bloodstream and joint capsules.',
        safetyPrecautions: ['Avoid sour, fermented, and excessively spicy foods during treatment'],
        contraindications: ['Pregnancy and lactation without supervision'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Vataraktadhikara',
        standardDosageNotes: '2 tablets twice daily with lukewarm water after food.',
      },
      {
        name: 'Khadirarishta',
        sanskritName: 'खदिरारिष्ट',
        commonName: 'Classical Skin Cleansing Elixir',
        formulationType: 'Asava/Arishta',
        category: 'Skin & Detox',
        price: 230,
        discountPrice: 195,
        inStock: true,
        stockQuantity: 55,
        rating: 4.7,
        reviewsCount: 66,
        packSize: '450ml Bottle',
        keyIngredients: ['Khadira (Acacia catechu)', 'Devadaru', 'Bakuchi', 'Daruharidra', 'Triphala', 'Dhataki', 'Honey'],
        classicalIndications: ['All Chronic Dermatological Disorders (Kushtha)', 'Psoriasis', 'Acne Vulgaris (Yuvanpidika)', 'Intense Pruritus (Itching)'],
        traditionalUses: 'Premier blood-purifying fermented tonic that harmonizes Rakta and Twak Dhatus, restoring radiant, clear skin.',
        safetyPrecautions: ['Take with equal volume of water after meals'],
        contraindications: ['Active gastric bleeding'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Sharangadhara Samhita, Madhyama Khanda',
        standardDosageNotes: '15 to 25 ml with equal parts lukewarm water twice daily after meals.',
      },
      {
        name: 'Shankhapushpi Syrup',
        sanskritName: 'शंखपुष्पी सिरप',
        commonName: 'Intellect & Memory Enhancing Tonic',
        formulationType: 'Asava/Arishta',
        category: 'Mind & Memory',
        price: 185,
        discountPrice: 160,
        inStock: true,
        stockQuantity: 100,
        rating: 4.9,
        reviewsCount: 130,
        packSize: '200ml Bottle',
        keyIngredients: ['Shankhapushpi (Convolvulus pluricaulis)', 'Brahmi (Bacopa monnieri)', 'Nimbu Ras', 'Sharkara'],
        classicalIndications: ['Poor Concentration & Study Fatigue', 'Nervous Anxiety', 'Mild Insomnia', 'Restless Mind'],
        traditionalUses: 'Gentle Medhya tonic prized for students and professionals to sharpen focus, soothe mental overstimulation, and aid restful sleep.',
        safetyPrecautions: ['Contains sugar syrup'],
        contraindications: ['Uncontrolled diabetes mellitus'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Charaka Samhita, Chikitsa Sthana 1:3',
        standardDosageNotes: '10 to 15 ml twice daily with equal quantity of water or milk.',
      },
      {
        name: 'Dashamularishta',
        sanskritName: 'दशमूलारिष्ट',
        commonName: 'Restorative Stamina & Vitality Elixir',
        formulationType: 'Asava/Arishta',
        category: 'Immunity & Rasayana',
        price: 250,
        discountPrice: 215,
        inStock: true,
        stockQuantity: 70,
        rating: 4.8,
        reviewsCount: 95,
        packSize: '450ml Bottle',
        keyIngredients: ['Dashamula (Ten Sacred Roots)', 'Chitraka', 'Pushkaramula', 'Lodhra', 'Guduchi', 'Amalaki', 'Dhataki'],
        classicalIndications: ['Post-Illness Convalescence', 'Maternal Postpartum Recovery (Sutika Roga)', 'Chronic Fatigue & Emaciation'],
        traditionalUses: 'Celebrated restorative formulation rebuilding Ojas, digestive vigor, and neuromuscular strength after debilitating illness.',
        safetyPrecautions: ['Contains self-generated fermented alcohol (up to 11%)'],
        contraindications: ['Severe liver failure'],
        knownInteractions: ['None reported'],
        classicalReferenceSource: 'Sharangadhara Samhita, Madhyama Khanda Ch. 10',
        standardDosageNotes: '15 to 20 ml with equal water twice daily after food.',
      },
      {
        name: 'Anu Thailam (Nasal Drops)',
        sanskritName: 'अणु तैलम्',
        commonName: 'Medicated Nasal Therapy Drops',
        formulationType: 'Taila',
        category: 'Respiratory Health',
        price: 160,
        discountPrice: 135,
        inStock: true,
        stockQuantity: 140,
        rating: 4.9,
        reviewsCount: 175,
        packSize: '20ml Dropper Bottle',
        keyIngredients: ['Jivanti', 'Jala', 'Devadaru', 'Jalada', 'Twak', 'Sevya', 'Gopi', 'Himakara', 'Daruharidra', 'Sesame Oil Base'],
        classicalIndications: ['Sinusitis & Head Heaviness (Shiro Roga)', 'Premature Hair Graying (Palitya)', 'Cervical Stiffness', 'Allergic Rhinitis'],
        traditionalUses: 'Classical daily Nasya oil that lubricates the nasal passages, protects against inhaled pathogens, and clarifies sensory perception.',
        safetyPrecautions: ['Warm bottle gently in warm water before administering', 'Do not ingest orally'],
        contraindications: ['Acute fever', 'Immediately after head bath or meals'],
        knownInteractions: ['None'],
        classicalReferenceSource: 'Ashtanga Hridaya, Sutrasthana Ch. 20',
        standardDosageNotes: '2 drops in each nostril daily in the morning following gentle facial massage.',
      },
      {
        name: 'Mahanarayan Thailam',
        sanskritName: 'महानारायण तैलम्',
        commonName: 'Nerve & Muscle Pain Relief Oil',
        formulationType: 'Taila',
        category: 'Joints & Bones',
        price: 310,
        discountPrice: 265,
        inStock: true,
        stockQuantity: 85,
        rating: 4.9,
        reviewsCount: 155,
        packSize: '100ml Bottle',
        keyIngredients: ['Bilva', 'Ashwagandha', 'Brihati', 'Gokshura', 'Syonaaka', 'Bala', 'Paribhadra', 'Cow Milk & Sesame Oil Base'],
        classicalIndications: ['Severe Joint Stiffness', 'Sciatica', 'Lumbago', 'Paralysis & Muscle Wasting', 'Tremors'],
        traditionalUses: 'Peerless classical medicated oil providing deep musculoskeletal tissue nourishment, pain mitigation, and nervous grounding.',
        safetyPrecautions: ['For external application only', 'Do not apply over broken skin or open wounds'],
        contraindications: ['Active skin abrasions or infections'],
        knownInteractions: ['None'],
        classicalReferenceSource: 'Bhaishajya Ratnavali, Vata Vyadhadhikara',
        standardDosageNotes: 'Warm the oil and massage gently over affected joints followed by hot water compress.',
      },
    ];

    for (const med of medicinesData) {
      const existing = await dbStore.medicines.findOne({ name: med.name });
      if (!existing) {
        await dbStore.medicines.create(med);
      }
    }
    console.log('[Seed] 14 Classical Ayurvedic Medicines seeded with pricing & inventory.');
  }

  // =========================================================================
  // 5. Seed Classical Medicinal Botanicals (6 Plants with Leaf Diagnostics)
  // =========================================================================
  const plantCount = await dbStore.medicinalPlants.count();
  if (plantCount < 6) {
    console.log('[Seed] Seeding 6 Classical Medicinal Plants with Vision Leaf Attributes...');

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
          'Adaptogenic stress and cortisol regulation',
          'Neuromuscular strengthening and endurance',
          'Spermatogenesis and reproductive vitality',
          'Joint pain and Vata stiffness relief',
        ],
        partsUsed: ['Root (Mula)', 'Leaves (Patra)'],
        morphologyDescription: 'Small erect shrub reaching 35-75 cm in height with central stem, ovate dull-green leaves (10-12 cm long), greenish flowers, and orange-red berries when mature.',
        leafDiagnostics: {
          shape: 'Ovate to Elliptic',
          margin: 'Entire or slightly sinuate',
          venation: 'Pinnate reticulate',
          surface: 'Minutely stellate-pubescent with fine silver hairs',
        },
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
        morphologyDescription: 'Erect, many-branched aromatic sub-shrub, 30-60 cm high with hairy stems and simple, opposite green or purple-tinted aromatic leaves.',
        leafDiagnostics: {
          shape: 'Elliptic-oblong to ovate',
          margin: 'Entire or serrate',
          venation: 'Pinnate with distinct aromatic oil glands',
          surface: 'Pubescent on both surfaces, strongly aromatic when crushed',
        },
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
          'Immune defense modulation and white blood cell stimulation',
          'Liver detoxification and metabolic support',
          'Gout and uric acid regulation (Vatarakta)',
        ],
        partsUsed: ['Stem (Kanda)', 'Leaves (Patra)'],
        morphologyDescription: 'Large, deciduous extensively spreading climbing shrub with characteristic heart-shaped cordate leaves and succulent warty bark.',
        leafDiagnostics: {
          shape: 'Distinctly Cordate (Heart-shaped)',
          margin: 'Entire',
          venation: 'Palmate 7-nerved from the base',
          surface: 'Glabrous, membranous with long petiole (up to 7 cm)',
        },
        safetyWarnings: ['Monitor blood sugar when taken with anti-diabetic medications'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'],
      },
      {
        botanicalName: 'Azadirachta indica',
        sanskritName: 'Nimba / Neem (निम्ब)',
        commonNames: ['Indian Lilac', 'Margosa Tree', 'Neem'],
        ayurvedicProperties: {
          rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)'],
          guna: ['Laghu (Light)', 'Ruksha (Dry)'],
          virya: 'Sheeta (Cooling)',
          vipaka: 'Katu (Pungent)',
          doshaAction: 'Pacifies Pitta and Kapha; increases Vata in excess',
        },
        therapeuticUses: [
          'Dermatological conditions (Kushtha, Eczema, Psoriasis, Acne)',
          'Blood purification (Rakta Shodhana)',
          'Anthelmintic and antimicrobial (Krimighna)',
          'Dental and oral health (Dantadhavana)',
        ],
        partsUsed: ['Leaves (Patra)', 'Bark (Twak)', 'Seeds (Beeja)'],
        morphologyDescription: 'Large evergreen tree with compound imparipinnate leaves. Leaflets are sub-opposite, falcate, with serrated margins.',
        leafDiagnostics: {
          shape: 'Falcate (Curved like a sickle), lanceolate',
          margin: 'Sharply serrate or dentate',
          venation: 'Reticulate with asymmetric base',
          surface: 'Glabrous, bright green, intensely bitter taste',
        },
        safetyWarnings: ['Avoid in severe debility or emaciation; contraindicated in infants'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500'],
      },
      {
        botanicalName: 'Bacopa monnieri',
        sanskritName: 'Brahmi (ब्राह्मी)',
        commonNames: ['Water Hyssop', 'Herb of Grace', 'Jalanimba'],
        ayurvedicProperties: {
          rasa: ['Tikta (Bitter)', 'Kashaya (Astringent)', 'Madhura (Sweet)'],
          guna: ['Laghu (Light)', 'Sara (Flowing)'],
          virya: 'Sheeta (Cooling)',
          vipaka: 'Madhura (Sweet)',
          doshaAction: 'Tridoshic (Balances Vata, Pitta, and Kapha)',
        },
        therapeuticUses: [
          'Cognitive revitalization and memory retention (Medhya)',
          'Anxiety, nervous agitation, and insomnia alleviation',
          'Neuro-protective antioxidant support',
          'Epilepsy and behavioral balance (Unmada, Apasmara)',
        ],
        partsUsed: ['Whole creeping plant (Panchanga)', 'Leaves (Patra)'],
        morphologyDescription: 'Non-aromatic succulent herb with prostrate creeping stems rooting at nodes. Small oblong succulent leaves and pale blue/white flowers.',
        leafDiagnostics: {
          shape: 'Oblanceolate to Spatulate',
          margin: 'Entire',
          venation: 'Indistinct, fleshy succulent',
          surface: 'Glabrous, thick, sessile, opposite pairs along stem',
        },
        safetyWarnings: ['May cause mild gastrointestinal cramps on empty stomach; take with warm milk or ghee'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=500'],
      },
      {
        botanicalName: 'Aloe barbadensis',
        sanskritName: 'Ghritakumari / Aloe Vera (घृतकुमारी)',
        commonNames: ['Aloe Vera', 'Indian Aloe', 'Kanya'],
        ayurvedicProperties: {
          rasa: ['Tikta (Bitter)', 'Madhura (Sweet)'],
          guna: ['Guru (Heavy)', 'Snigdha (Unctuous)', 'Picchila (Slimy)'],
          virya: 'Sheeta (Cooling)',
          vipaka: 'Madhura (Sweet)',
          doshaAction: 'Tridosha shamaka, especially pacifies Pitta',
        },
        therapeuticUses: [
          'Skin regeneration, burn wound healing, and anti-aging',
          'Female reproductive tonic and menstrual regulation (Artavajanana)',
          'Liver stimulant and mild laxative (Bhedana)',
          'Gastric mucosal soothing for peptic irritation',
        ],
        partsUsed: ['Leaf Gel / Pulp (Majja)', 'Dry Juice (Elwa)'],
        morphologyDescription: 'Stemless or short-stemmed succulent plant with thick fleshy lanceolate leaves arranged in dense rosettes, bordered by small whitish spiny teeth.',
        leafDiagnostics: {
          shape: 'Thick fleshy Lanceolate',
          margin: 'Spiny-dentate with white teeth',
          venation: 'Succulent non-apparent',
          surface: 'Smooth, grey-green with clear inner mucilaginous hydrogel',
        },
        safetyWarnings: ['Avoid internal yellow latex during pregnancy and acute intestinal colic'],
        referenceImageUrls: ['https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=500'],
      },
    ];

    for (const plant of plantsData) {
      const existing = await dbStore.medicinalPlants.findOne({ botanicalName: plant.botanicalName });
      if (!existing) {
        await dbStore.medicinalPlants.create(plant);
      }
    }
    console.log('[Seed] 6 Classical Medicinal Flora seeded.');
  }

  // =========================================================================
  // 6. Seed Classical Knowledge Base Chunks (RAG Corpus)
  // =========================================================================
  const chunkCount = await dbStore.knowledgeChunks.count();
  if (chunkCount < 8) {
    console.log('[Seed] Seeding Comprehensive Classical RAG Knowledge Base...');

    const doc = await dbStore.knowledgeDocuments.create({
      title: 'Charaka, Sushruta & Ashtanga Hridaya Compendium',
      classicalTextSource: 'Brihat Trayi (Great Classical Triad)',
      author: 'Maharshi Agnivesha, Charaka, Sushruta, Vagbhata',
      category: 'General Ayurveda & Clinical Medicine',
      totalChunks: 8,
    });

    const chunks = [
      {
        documentId: doc._id,
        chunkText:
          'Tridosha Theory: Vata, Pitta, and Kapha are the three primary functional bio-energies maintaining physical and psychological equilibrium. Vata governs movement, nervous transmission, respiration, and elimination. Pitta governs metabolism, digestion (Agni), thermoregulation, and vision. Kapha governs structural stability, cohesion, lubrication, and immunity (Ojas). When in balance, health (Arogya) prevails; when imbalanced (Vaishamya), pathological disease processes develop.',
        chunkIndex: 0,
        keywords: ['Tridosha', 'Vata', 'Pitta', 'Kapha', 'Agni', 'Ojas', 'Arogya', 'Balance'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 1: Deerghanjivitiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Dinacharya (Daily Circadian Regimen): To preserve health and longevity, one should wake during the Brahma Muhurta (approximately 96 minutes before sunrise). Cleanse sense organs, practice Gandusha (oil pulling with warm sesame oil), apply Nasya (herbal nasal drops), and perform daily Abhyanga (warm oil bodily massage). Follow with moderate Vyayama (exercise to half of one’s capacity) and a bath to invigorate digestive fire.',
        chunkIndex: 1,
        keywords: ['Dinacharya', 'Brahma Muhurta', 'Abhyanga', 'Gandusha', 'Nasya', 'Vyayama', 'Routine'],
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
        keywords: ['Ritucharya', 'Grishma', 'Varsha', 'Agni', 'Pitta', 'Vata', 'Season'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 6: Tasyashitiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Symptom Evaluation and Clinical Emergency Nidana: Disease assessment requires examining Hetu (etiology), Linga (signs and symptoms), and Aushadha (therapeutic remedies). Red flag emergency signs including severe chest pain (Hridshoola), acute breathlessness (Tivra Shwasa), impaired consciousness (Sanjnahani), or sudden motor paralysis demand urgent emergency hospital interventions rather than unmonitored home therapies.',
        chunkIndex: 3,
        keywords: ['Nidana', 'Hetu', 'Linga', 'Hridshoola', 'Shwasa', 'Emergency', 'Red Flag', 'Chest pain'],
        metadata: {
          section: 'Nidanasthana',
          chapter: 'Chapter 1: Hridroga & Shwasa Triage',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Agni & Ama Concept: Jatharagni is the master digestive fire situated in the stomach and duodenum (Grahani). When Agni is compromised by irregular eating, incompatible foods, or stress, food remains improperly digested, fermenting into a toxic, sticky residue known as Ama. Ama blocks bodily micro-channels (Srotorodha), vitiates the doshas, and forms the root cause of systemic inflammatory diseases.',
        chunkIndex: 4,
        keywords: ['Agni', 'Ama', 'Jatharagni', 'Digestion', 'Toxins', 'Grahani', 'Metabolism'],
        metadata: {
          section: 'Chikitsasthana',
          chapter: 'Chapter 15: Grahani Chikitsa',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Panchakarma (Five Cleansing Therapies): When doshas are excessively aggravated and cannot be pacified by mild dietary remedies alone (Shamana), classical bio-purification (Shodhana) is prescribed. This comprises five cardinal procedures: Vamana (therapeutic emesis for Kapha), Virechana (therapeutic purgation for Pitta), Basti (medicated enema for Vata), Nasya (nasal administration for head disorders), and Raktamokshana (bloodletting for Rakta/Pitta diseases).',
        chunkIndex: 5,
        keywords: ['Panchakarma', 'Shodhana', 'Vamana', 'Virechana', 'Basti', 'Nasya', 'Detox'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 14: Svedavidhi Adhyaya',
          sourceTitle: 'Sushruta Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Dravyaguna Herbology (Rasa, Guna, Virya, Vipaka): Every medicinal botanical exerts therapeutic effects through five energetic attributes: Rasa (initial taste on tongue - Sweet, Sour, Salty, Pungent, Bitter, Astringent), Guna (twenty physical qualities like Light, Heavy, Unctuous, Dry), Virya (thermodynamic potency - Cold or Hot), Vipaka (post-digestive transformation - Sweet, Sour, or Pungent), and Prabhava (specific unexplained pharmacological action).',
        chunkIndex: 6,
        keywords: ['Dravyaguna', 'Rasa', 'Guna', 'Virya', 'Vipaka', 'Prabhava', 'Herbs'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 26: Atreya Bhadrakapyiya Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
      {
        documentId: doc._id,
        chunkText:
          'Pathya-Apathya & Viruddha Ahara (Food Synergy): Food consumed in harmony with bodily constitution and seasonal conditions is called Pathya; that which fosters disease is Apathya. Incompatible food combinations (Viruddha Ahara)—such as mixing fish with milk, equal parts honey and ghee, or eating sour citrus fruits with hot dairy—induce cellular toxicity, allergic hypersensitivity, and skin eruptions.',
        chunkIndex: 7,
        keywords: ['Pathya', 'Apathya', 'Viruddha Ahara', 'Food combinations', 'Nutrition', 'Diet'],
        metadata: {
          section: 'Sutrasthana',
          chapter: 'Chapter 27: Annapanavidhi Adhyaya',
          sourceTitle: 'Charaka Samhita',
        },
      },
    ];

    for (const ch of chunks) {
      await dbStore.knowledgeChunks.create(ch);
    }
    console.log('[Seed] Classical Knowledge Base chunks seeded for RAG.');
  }

  // =========================================================================
  // 7. Seed Educational Articles (6 Comprehensive Articles)
  // =========================================================================
  const articleCount = await dbStore.articles.count();
  if (articleCount < 6) {
    console.log('[Seed] Seeding 6 Classical Educational Research Articles...');

    const articles = [
      {
        title: 'Mastering Dinacharya: The Classical Ayurvedic Blueprint for Circadian Vitality',
        slug: 'mastering-dinacharya-daily-vitality',
        content: `Dinacharya is the cornerstone of preventative health in Ayurvedic philosophy. Rooted in aligning personal biological clocks with natural solar rhythms, a mindful daily routine promotes stable energy, strong digestion (Agni), and mental clarity.\n\n### The Sacred Morning Sequence:\n1. **Brahma Muhurta (4:30 AM - 5:30 AM)**: Waking 96 minutes before sunrise when atmospheric Sattva (clarity) is at its peak. The mind is peaceful and receptive to meditation.\n2. **Ushapan (Hydration)**: Drinking 1 to 2 glasses of lukewarm water stored in a pure copper vessel to activate peristalsis.\n3. **Jihwa Nirlekhana (Tongue Scraping)**: Using a copper or stainless steel tongue scraper to eliminate overnight metabolic waste (Ama).\n4. **Gandusha (Oil Pulling)**: Swishing 1 tablespoon of cold-pressed untoasted sesame oil for 5-10 minutes to strengthen gums and jaw.\n5. **Abhyanga (Warm Self-Massage)**: Massaging warm sesame or almond oil over the entire body before showering to ground Vata dosha.\n6. **Vyayama (Exercise to Half Capacity)**: Engaging in Surya Namaskar or brisk walking until light sweat appears on forehead and armpits (Ardha Shakti).`,
        excerpt: 'Discover the ancient daily routines described in classical texts that revitalize digestion, sleep, and emotional grounding.',
        category: 'dinacharya',
        tags: ['Dinacharya', 'Daily Regimen', 'Vata Balance', 'Preventative Care', 'Circadian'],
        coverImageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Ritucharya: Adapting Your Diet and Routine to Seasonal Shifts',
        slug: 'ritucharya-seasonal-wellness-guide',
        content: `Every seasonal transition brings distinct climatic influences that cause doshas to accumulate (Chaya), aggravate (Prakopa), or calm (Prashama).\n\n### The Six Ayurvedic Seasons:\n1. **Shishira & Hemanta (Late & Early Winter)**: Digestive fire (Agni) is intensely strong. Favor nourishing, warm, sweet, unctuous foods and healthy fats like cow ghee.\n2. **Vasanta (Spring)**: Accumulated Kapha melts under the warming sun, causing lethargy, colds, and allergies. Favor bitter, pungent, and light foods (barley, honey, dry ginger).\n3. **Grishma (Summer)**: Intense solar heat depletes bodily strength (Visarga Kala). Pitta accumulates. Sip coconut water, sweet lassi, and favor mint, cucumber, and cooling rice.\n4. **Varsha (Monsoon)**: Rain and dampness weaken Agni while aggravating Vata. Eat warm, freshly cooked soups with cumin, black pepper, and rock salt.\n5. **Sharad (Autumn)**: The sudden clear autumn sun overheats accumulated Pitta. Bitter ghee (Tikta Ghrita) and amla are recommended to cleanse the liver.`,
        excerpt: 'A practical guide to syncing your nutrition and lifestyle with seasonal changes to prevent doshic imbalance.',
        category: 'ritucharya',
        tags: ['Ritucharya', 'Seasons', 'Seasonal Diet', 'Immunity', 'Pitta'],
        coverImageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Agni and Ama: The Classical Science of Gut Microbiome and Metabolic Fire',
        slug: 'agni-ama-gut-metabolism-science',
        content: `In Ayurveda, the digestive fire (**Jatharagni**) is regarded as the source of life, complexion, strength, and longevity (*Rogaah Sarvepi Mandagnau* - all diseases stem from sluggish Agni).\n\n### The Four States of Agni:\n• **Sama Agni (Balanced)**: Digests food comfortably within 3-4 hours without gas or burning.\n• **Vishama Agni (Irregular - Vata)**: Alternates unpredictably between ravenous hunger and loss of appetite with bloating.\n• **Tikshna Agni (Hyperactive - Pitta)**: Intense, burning hunger causing acid reflux, loose stools, and irritability if meals are delayed.\n• **Manda Agni (Sluggish - Kapha)**: Slow, heavy digestion, loss of taste, post-meal fatigue, and mucus accumulation.\n\nWhen Agni is impaired, unabsorbed food transforms into toxic cellular sludge known as **Ama**. Clearing Ama requires fasting (Langhana), sipping warm CCF tea, and chewing fresh ginger before meals.`,
        excerpt: 'Explore how ancient Ayurvedic concepts of Agni mirror modern gut microbiome science and metabolic health.',
        category: 'nutrition',
        tags: ['Agni', 'Ama', 'Gut Health', 'Microbiome', 'Digestion'],
        coverImageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Viruddha Ahara: Incompatible Food Combinations and Cellular Toxicity',
        slug: 'viruddha-ahara-incompatible-foods',
        content: `Classical Ayurvedic texts (*Charaka Samhita Sutrasthana* Ch. 26) identify eighteen forms of **Viruddha Ahara** (incompatible foods) that disturb bodily tissues and impair immunity.\n\n### Critical Incompatible Combinations to Avoid:\n1. **Milk with Sour Fruits / Citrus**: Curdles milk proteins inside the stomach, producing toxic metabolic byproducts that trigger skin rashes and eczema.\n2. **Fish with Milk**: Both are sweet in post-digestive effect, but fish is heating (Ushna) while milk is cooling (Sheeta). This profound conflict vitiates blood (Rakta Dhatu).\n3. **Equal Quantities of Honey and Ghee**: Honey is heating and scraping, whereas ghee is cooling and building. In equal proportions, they produce opposing thermodynamic shock in cellular tissues.\n4. **Heating Honey**: Raw honey heated above 40°C chemically degrades into toxic sticky molecules that clog micro-channels.\n5. **Curd (Yogurt) at Night**: Curd obstructs bodily channels (*Abhishyandi*) and aggravates Kapha when consumed after sunset.`,
        excerpt: 'Learn the classical rules of food synergy to prevent hidden metabolic toxins, skin flare-ups, and chronic digestive distress.',
        category: 'nutrition',
        tags: ['Viruddha Ahara', 'Food Synergy', 'Toxins', 'Dietary Rules', 'Skin'],
        coverImageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Sattvavajaya Chikitsa: Ayurvedic Psychotherapy and Mindful Mental Health',
        slug: 'sattvavajaya-ayurvedic-psychotherapy',
        content: `While modern psychiatry often focuses solely on neurochemistry, Ayurveda classifies healthcare into three holistic therapies: Daivavyapashraya (spiritual), Yuktivyapashraya (pharmacological), and **Sattvavajaya Chikitsa** (mind control and psychotherapy).\n\n### Nourishing the Three Gunas of Mind:\n• **Sattva**: Purity, discernment, empathy, and mental tranquility.\n• **Rajas**: Passion, agitation, ambition, hyper-reactivity, and anxiety.\n• **Tamas**: Lethargy, depression, inertia, denial, and cognitive fog.\n\nSattvavajaya teaches withdrawing the senses from unhealthy stimuli (*Pratyahara*), practicing alternate nostril breathing (*Nadi Shodhana*), and utilizing **Medhya Rasayanas** (Brahmi, Shankhapushpi, Ashwagandha) to nourish brain and nervous tissue (*Majja Dhatu*).`,
        excerpt: 'An evidence-based exploration of Ayurvedic psychology, stress modulation, and cognitive wellness.',
        category: 'mental-health',
        tags: ['Mental Health', 'Psychology', 'Sattva', 'Stress', 'Meditation'],
        coverImageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
        isPublished: true,
        language: 'en',
      },
      {
        title: 'Panchakarma Decoded: The Five Classical Bio-Purification Protocols',
        slug: 'panchakarma-five-detox-protocols-decoded',
        content: `Panchakarma is Ayurveda’s premier therapeutic detox protocol, designed to extract deep-seated toxins (Ama) from connective tissues and eliminate them through the body's natural channels.\n\n### The Three Sequential Phases:\n1. **Purva Karma (Preparatory Phase)**: Includes **Snehana** (internal and external oleation with medicated ghee) and **Swedana** (herbal steam sweating) to loosen toxins and mobilize them toward the digestive tract.\n2. **Pradhana Karma (The Five Core Actions)**:\n   • **Vamana**: Therapeutic induced emesis targeting aggravated Kapha disorders.\n   • **Virechana**: Controlled herbal purgation targeting Pitta in the liver and gallbladder.\n   • **Basti**: Medicated herbal oil and decoction enemas; the undisputed master therapy for all Vata ailments.\n   • **Nasya**: Medicated drops administered through nostrils for brain, sinus, and sensory clarity.\n   • **Raktamokshana**: Therapeutic bloodletting for severe dermatological and vascular toxicities.\n3. **Paschat Karma (Post-Care Regimen)**: The gentle dietary reintroduction (*Samsarjana Krama*) starting with warm rice water (Manda) and progressing to hearty Khichdi to rekindle digestive fire.`,
        excerpt: 'A comprehensive medical guide to classical Ayurvedic Panchakarma detoxification and cellular rejuvenation.',
        category: 'panchakarma',
        tags: ['Panchakarma', 'Detoxification', 'Rejuvenation', 'Therapies', 'Vata'],
        coverImageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600',
        isPublished: true,
        language: 'en',
      },
    ];

    for (const art of articles) {
      const existing = await dbStore.articles.findOne({ slug: art.slug });
      if (!existing) {
        await dbStore.articles.create(art);
      }
    }
    console.log('[Seed] 6 Classical Educational Articles verified.');
  }

  console.log('[Seed] All initial data checks and faculty expansions completed successfully.');
}
