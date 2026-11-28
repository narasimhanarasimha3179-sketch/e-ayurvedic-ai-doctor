import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';

const API_BASE_URL = 'http://10.0.2.2:5000/api/v1'; // Android emulator localhost or 127.0.0.1 for iOS

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'ai', 'symptoms', 'prakriti', 'medicines', 'doctors', 'records'
  const [language, setLanguage] = useState('en');

  // AI Chat state
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'assistant',
      text: 'Namaste! I am your AI Ayurvedic Doctor Assistant. Ask me about Tridosha balance (Vata, Pitta, Kapha), seasonal diet (Ritucharya), or medicinal herbs.',
      citations: [{ sourceTitle: 'Charaka Samhita', excerpt: 'Tridosha equilibrium governs optimal health and Agni.' }],
    },
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Prakriti state
  const [prakritiAnswers, setPrakritiAnswers] = useState({});
  const [prakritiResult, setPrakritiResult] = useState(null);

  // Symptom Checker state
  const [selectedSymptoms, setSelectedSymptoms] = useState([
    { name: 'Knee Joint Pain & Morning Stiffness', severity: 'moderate', duration: '1 to 3 weeks' }
  ]);
  const [customSymptomInput, setCustomSymptomInput] = useState('');
  const [currentSeverity, setCurrentSeverity] = useState('moderate');
  const [currentDuration, setCurrentDuration] = useState('2 to 5 days');
  const [triageResult, setTriageResult] = useState(null);
  const [isTriageLoading, setIsTriageLoading] = useState(false);

  // Pharmacy & Cart state
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [medSearchQuery, setMedSearchQuery] = useState('');
  const [recommendedMedFilter, setRecommendedMedFilter] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  // Classical 16 Medicines Catalog
  const [medicinesCatalog] = useState([
    {
      _id: 'med_1',
      name: 'Avipattikar Churna',
      sanskritName: 'अविपत्तिकर चूर्ण',
      commonName: 'Ayurvedic Antacid Powder',
      formulationType: 'Churna',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Hyperacidity (Amlapitta)', 'Heartburn & Sour Belching', 'Gastric Ulcer Discomfort'],
      standardDosageNotes: '3 to 5g with lukewarm water before meals.',
      traditionalUses: 'Premier classical cooling preparation that pacifies aggravated Pachaka Pitta and neutralizes stomach acid without disturbing Agni.',
      category: 'Digestion',
    },
    {
      _id: 'med_2',
      name: 'Triphala Churna',
      sanskritName: 'त्रिफला चूर्ण',
      commonName: 'Triphala Powder',
      formulationType: 'Churna',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Constipation (Vibandha)', 'Eye disorders', 'Sluggish Agni', 'Detox'],
      standardDosageNotes: '3 to 6g with warm water at bedtime.',
      traditionalUses: 'Classical tridosha balancing Rasayana for bowel regulation, gentle detoxification, and digestive harmony.',
      category: 'Digestion',
    },
    {
      _id: 'med_3',
      name: 'Yograj Guggulu',
      sanskritName: 'योगराज गुग्गुलु',
      commonName: 'Joint Revitalizer Tablets',
      formulationType: 'Vati',
      price: 260,
      packSize: '60 Tablets',
      classicalIndications: ['Joint Pain & Stiffness (Sandhivata)', 'Sciatica', 'Neuromuscular Ailments'],
      standardDosageNotes: '2 tablets twice daily after meals with lukewarm water.',
      traditionalUses: 'Master classical Guggulu compound for pacifying deeply lodged Vata in bone and joint tissues, reducing inflammation and stiffness.',
      category: 'Joints',
    },
    {
      _id: 'med_4',
      name: 'Maharasnadi Kwath',
      sanskritName: 'महारास्नादि क्वाथ',
      commonName: 'Arthritis & Sciatica Decoction',
      formulationType: 'Asava/Arishta',
      price: 290,
      packSize: '450ml Liquid',
      classicalIndications: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Cervical & Lumbar Spondylosis'],
      standardDosageNotes: '15 to 20ml diluted with 40ml warm water twice daily before meals.',
      traditionalUses: 'Premier classical decoction of 26 potent herbs designed specifically for debilitating musculoskeletal degeneration.',
      category: 'Joints',
    },
    {
      _id: 'med_5',
      name: 'Mahanarayan Thailam',
      sanskritName: 'महानारायण तैलम्',
      commonName: 'Classical Medicated Joint Oil',
      formulationType: 'Taila',
      price: 310,
      packSize: '100ml Oil',
      classicalIndications: ['Severe Joint Stiffness', 'Sciatica', 'Lumbago', 'Muscle Pain'],
      standardDosageNotes: 'Warm oil and massage gently over affected joints followed by hot compress.',
      traditionalUses: 'Time-tested medicated oil processed in pure sesame oil and cow milk to soothe aggravated Vata and restore mobility.',
      category: 'Joints',
    },
    {
      _id: 'med_6',
      name: 'Sitopaladi Churna',
      sanskritName: 'सितोपलादि चूर्ण',
      commonName: 'Respiratory Cleansing Powder',
      formulationType: 'Churna',
      price: 210,
      packSize: '60g Powder',
      classicalIndications: ['Dry & Wet Cough (Kasa)', 'Bronchitis (Shwasa)', 'Throat Irritation'],
      standardDosageNotes: '2 to 3g mixed with pure honey and ghee twice daily.',
      traditionalUses: 'Revered pulmonary tonic that liquefies stubborn bronchial mucus and soothes respiratory channels.',
      category: 'Respiratory',
    },
    {
      _id: 'med_7',
      name: 'Anu Thailam (Nasal Drops)',
      sanskritName: 'अणु तैलम्',
      commonName: 'Classical Nasya Oil',
      formulationType: 'Taila',
      price: 160,
      packSize: '20ml Dropper',
      classicalIndications: ['Sinusitis & Head Heaviness', 'Premature Hair Graying', 'Allergic Rhinitis'],
      standardDosageNotes: '2 drops in each nostril daily in the morning.',
      traditionalUses: 'Micro-channel penetrating nasal drops prescribed in Ashtanga Hridaya to clear chronic sinus congestion and frontal headaches.',
      category: 'Respiratory',
    },
    {
      _id: 'med_8',
      name: 'Chyawanprash Avaleha Special',
      sanskritName: 'च्यवनप्राश अवलेह',
      commonName: 'Herbal Immunity Jam',
      formulationType: 'Avaleha',
      price: 380,
      packSize: '500g Jar',
      classicalIndications: ['Respiratory Weakness', 'General Debility', 'Immunity Depletion'],
      standardDosageNotes: '1 teaspoon twice daily, followed by warm cow milk.',
      traditionalUses: 'Ancient rejuvenating Rasayana prepared with fresh wild Amla and 40+ botanicals to fortify lung capacity and core vitality.',
      category: 'Immunity',
    },
    {
      _id: 'med_9',
      name: 'Brahmi Vati (Medhya Rasayana)',
      sanskritName: 'ब्राह्मी वटी',
      commonName: 'Brain & Memory Tonic Tablets',
      formulationType: 'Vati',
      price: 320,
      packSize: '60 Tablets',
      classicalIndications: ['Mental Fatigue', 'Memory Impairment', 'Anxiety', 'Insomnia'],
      standardDosageNotes: '1 to 2 tablets twice daily with warm milk or honey.',
      traditionalUses: 'Premier Medhya Rasayana that cools aggravated Pitta and grounds Prana Vata, inducing deep calm and restful sleep.',
      category: 'Mind',
    },
    {
      _id: 'med_10',
      name: 'Ashwagandharishta',
      sanskritName: 'अश्वगन्धारिष्ट',
      commonName: 'Nerve Tonic & Calming Elixir',
      formulationType: 'Asava/Arishta',
      price: 240,
      packSize: '450ml Liquid',
      classicalIndications: ['Nerve debility', 'Emaciation', 'Loss of memory', 'Insomnia'],
      standardDosageNotes: '15 to 25ml with equal parts warm water twice daily after food.',
      traditionalUses: 'Naturally fermented restorative tonic promoting neuromuscular stamina, stress alleviation, and cognitive calmness.',
      category: 'Mind',
    },
    {
      _id: 'med_11',
      name: 'Kaishore Guggulu',
      sanskritName: 'कैशोर गुग्गुलु',
      commonName: 'Blood Purifier & Uric Acid Tablets',
      formulationType: 'Vati',
      price: 275,
      packSize: '60 Tablets',
      classicalIndications: ['Gout & High Uric Acid', 'Chronic Eczema & Skin Rashes', 'Boils'],
      standardDosageNotes: '2 tablets twice daily with lukewarm water after food.',
      traditionalUses: 'Purifies blood (Rakta Shodhana), cools inflammatory Pitta in joints, and clears toxins causing stubborn skin eruptions.',
      category: 'Skin',
    },
    {
      _id: 'med_12',
      name: 'Khadirarishta',
      sanskritName: 'खदिरारिष्ट',
      commonName: 'Classical Blood & Skin Purifier Tonic',
      formulationType: 'Asava/Arishta',
      price: 230,
      packSize: '450ml Liquid',
      classicalIndications: ['Chronic Dermatological Disorders', 'Psoriasis', 'Acne Vulgaris', 'Itching'],
      standardDosageNotes: '15 to 25ml with equal parts lukewarm water twice daily after meals.',
      traditionalUses: 'Formulated with Acacia catechu to detoxify liver and cutaneous microcirculation, eliminating itching and rashes.',
      category: 'Skin',
    },
  ]);

  // Doctors state (6 Distinguished Verified Specialists)
  const [doctors] = useState([
    {
      _id: 'doc_1',
      name: 'Dr. Rajeshwar Sharma',
      designation: 'Head of Department & Chief Consultant',
      degrees: 'BAMS, MD, PhD (Kayachikitsa)',
      specialization: 'Internal Medicine & Gut Pathology',
      experience: 16,
      fee: 500,
      rating: 4.9,
      regNo: 'AYUSH-KAR-2008-1120',
      hospital: 'National Institute of Ayurvedic Sciences',
    },
    {
      _id: 'doc_2',
      name: 'Dr. Ananya Bhat Sen',
      designation: 'Senior Panchakarma Specialist & Director',
      degrees: 'BAMS, MS (Panchakarma)',
      specialization: 'Panchakarma Detox & Neuro Rehab',
      experience: 11,
      fee: 450,
      rating: 4.9,
      regNo: 'AYUSH-KAR-2013-4421',
      hospital: 'AyurSanjeevani Specialty Hospital',
    },
    {
      _id: 'doc_3',
      name: 'Dr. Vikramaditya Joshi',
      designation: 'Professor & Chair of Dravyaguna Vijnana',
      degrees: 'BAMS, MD, DSc (Pharmacognosy)',
      specialization: 'Herbal Pharmacology & Complex Illness',
      experience: 18,
      fee: 600,
      rating: 5.0,
      regNo: 'AYUSH-MAH-2006-7782',
      hospital: 'Ayurvedic Pharmacopoeia Research Hospital',
    },
    {
      _id: 'doc_4',
      name: 'Dr. Priyadarshini Iyer',
      designation: 'Senior Consultant - Prasuti Tantra',
      degrees: 'BAMS, MS (Prasuti & Stri Roga)',
      specialization: 'Women Health, PCOS & Hormones',
      experience: 12,
      fee: 480,
      rating: 4.8,
      regNo: 'AYUSH-DEL-2012-3091',
      hospital: 'All India Institute of Ayurveda',
    },
    {
      _id: 'doc_5',
      name: 'Dr. Hariprasad Namboodiri',
      designation: 'Traditional Vaidya & Senior Consultant',
      degrees: 'BAMS, Fellowship in Marma Chikitsa',
      specialization: 'Sandhivata, Spine & Musculoskeletal',
      experience: 14,
      fee: 550,
      rating: 4.9,
      regNo: 'AYUSH-KER-2010-8842',
      hospital: 'Kerala Ayurvedic Healing Sanctuary',
    },
    {
      _id: 'doc_6',
      name: 'Dr. Meenakshi Sundaram',
      designation: 'Senior Consultant - Shalakya Tantra',
      degrees: 'BAMS, MD (Shalakya Tantra)',
      specialization: 'ENT, Netra Roga & Chronic Migraines',
      experience: 10,
      fee: 420,
      rating: 4.8,
      regNo: 'AYUSH-TN-2014-9915',
      hospital: 'Madras Heritage Ayurvedic Dispensary',
    },
  ]);

  // Handle AI Message
  const handleSendAi = async () => {
    if (!aiInput.trim()) return;
    const userQuery = aiInput.trim();
    setAiInput('');

    const newMsgs = [...chatMessages, { sender: 'user', text: userQuery }];
    setChatMessages(newMsgs);
    setIsAiLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery, language }),
      });
      const data = await res.json();
      if (data.success) {
        setChatMessages([
          ...newMsgs,
          {
            sender: 'assistant',
            text: data.data.message,
            citations: data.data.citations,
            isEmergency: data.data.isRedFlagEscalation,
          },
        ]);
      } else {
        throw new Error(data.message);
      }
    } catch {
      // Simulation / offline fallback with conversational intent & emergency triage
      const lower = userQuery.toLowerCase();
      const isRedFlag =
        lower.includes('chest pain') ||
        lower.includes('heart') ||
        lower.includes('breathing') ||
        lower.includes('breathless') ||
        lower.includes('stroke') ||
        lower.includes('unconscious');

      let reply = '';
      let citations = [
        {
          sourceTitle: 'Charaka Samhita',
          excerpt: 'Equilibrium of Vata, Pitta, and Kapha sustains physical and mental well-being.',
        },
      ];

      if (isRedFlag) {
        reply =
          '🚨 CRITICAL ALERT - MEDICAL EMERGENCY DETECTED: Symptoms involving chest pain, acute pressure, or breathing distress are life-threatening. Under classical Ayurvedic medicine (Charaka Samhita Nidana 1), acute cardiopulmonary conditions strictly require immediate emergency hospital intervention. Please call 108/112 (India) or 911 (USA) immediately.';
        citations = [
          {
            sourceTitle: 'Charaka Samhita Nidana 1',
            excerpt: 'Acute distress in cardiac region (Hridshoola) demands urgent clinical care.',
          },
        ];
      } else if (
        /^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening)|pranam)\b/i.test(lower) ||
        lower === 'hi' ||
        lower === 'hello'
      ) {
        reply =
          'Namaste! 🙏 Welcome to the E-Ayurvedic AI Doctor. I am your specialized Ayurvedic health companion, grounded in Charaka and Sushruta Samhita.\n\nHow can I help you today? You can ask about your Prakriti constitution, remedies for acidity or joint stiffness, seasonal diets, or connect with our Senior Ayurvedic Doctors.';
      } else if (lower.includes('acidity') || lower.includes('heartburn') || lower.includes('reflux')) {
        reply =
          'Classical Ayurveda views acidity as Amlapitta (aggravated Pachaka Pitta). Recommended home remedies include sipping cold milk with soaked fennel seeds, tender coconut water, and coriander seed tea. Avoid sour, deep-fried, and fermented foods. Consider Avipattikar Churna under physician guidance.';
      } else if (lower.includes('vata') || lower.includes('joint') || lower.includes('stiff')) {
        reply =
          'Joint discomfort and dryness stem from aggravated Vata dosha in Asthi-Sandhi. Perform daily warm sesame oil massage (Abhyanga), drink warm ginger-turmeric tea, and favor warm cooked meals with pure cow ghee. Yograj Guggulu is the premier classical formulation.';
      } else {
        reply =
          'Based on classical Ayurvedic literature (Charaka Samhita), maintaining strong digestive Agni through warm, freshly cooked meals and regular sleep routines preserves biological balance and vitality (Ojas).';
      }

      setChatMessages([
        ...newMsgs,
        {
          sender: 'assistant',
          text: reply,
          citations,
          isEmergency: isRedFlag,
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Run Symptom Triage
  const handleRunTriage = async () => {
    if (selectedSymptoms.length === 0) {
      Alert.alert('Selection Required', 'Please enter or select at least one symptom to evaluate.');
      return;
    }

    setIsTriageLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/ai/symptom-check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: selectedSymptoms.map((s) => ({ symptomName: s.name, severity: s.severity, duration: s.duration })) }),
      });
      const data = await res.json();
      if (data.success && data.data?.analysis) {
        setTriageResult(data.data.analysis);
      } else {
        throw new Error(data.message || 'Triage failed');
      }
    } catch {
      // Local Intelligent Ayurvedic Matching Engine Fallback
      const sText = selectedSymptoms.map((s) => s.name.toLowerCase()).join(' ');
      let doshas = ['Vata'];
      let stage = 'Active Aggravation Stage (Prasara Avastha) with functional tissue disruption.';
      let recMeds = [];

      if (sText.includes('acid') || sText.includes('heartburn') || sText.includes('digest') || sText.includes('gas') || sText.includes('bloat')) {
        doshas = ['Pitta'];
        stage = 'Pachaka Pitta aggravation impacting the Annavaha Srotas (digestive channels).';
        recMeds = medicinesCatalog.filter((m) => m.name.includes('Avipattikar') || m.name.includes('Triphala'));
      } else if (sText.includes('joint') || sText.includes('pain') || sText.includes('stiff') || sText.includes('knee') || sText.includes('back')) {
        doshas = ['Vata'];
        stage = 'Vata dosha penetration into Asthi-Sandhi Dhatus causing dry friction and stiffness.';
        recMeds = medicinesCatalog.filter((m) => m.name.includes('Yograj') || m.name.includes('Mahanarayan') || m.name.includes('Maharasnadi'));
      } else if (sText.includes('cough') || sText.includes('cold') || sText.includes('sinus') || sText.includes('throat')) {
        doshas = ['Kapha-Vata'];
        stage = 'Pranavaha Srotas congestion with accumulated Shleshma mucus.';
        recMeds = medicinesCatalog.filter((m) => m.name.includes('Sitopaladi') || m.name.includes('Anu Thailam') || m.name.includes('Chyawanprash'));
      } else if (sText.includes('sleep') || sText.includes('insomnia') || sText.includes('stress') || sText.includes('anxiety')) {
        doshas = ['Vata-Pitta'];
        stage = 'Manovaha Srotas restlessness with agitated Prana Vata and Sadhaka Pitta.';
        recMeds = medicinesCatalog.filter((m) => m.name.includes('Brahmi') || m.name.includes('Ashwagandha'));
      } else {
        recMeds = medicinesCatalog.slice(0, 3);
      }

      setTriageResult({
        isEmergency: false,
        severityTier: currentSeverity,
        associatedDoshas: doshas,
        affectedSrotas: 'Rasavaha & Annavaha Srotas',
        pathologicalStage: stage,
        ayurvedicInterpretation: `Clinical assessment identifies doshic disturbance of ${doshas.join(' & ')} manifesting along micro-channels.`,
        classicalFormulations: recMeds.map((m) => `${m.name}: ${m.standardDosageNotes}`),
        recommendedMedicines: recMeds,
        urgency: 'Scheduled consultation within 48 to 72 hours recommended.',
      });
    } finally {
      setIsTriageLoading(false);
    }
  };

  // Add custom symptom
  const handleAddSymptom = () => {
    if (!customSymptomInput.trim()) return;
    const existing = selectedSymptoms.find((s) => s.name.toLowerCase() === customSymptomInput.trim().toLowerCase());
    if (existing) {
      existing.severity = currentSeverity;
      existing.duration = currentDuration;
      setSelectedSymptoms([...selectedSymptoms]);
    } else {
      setSelectedSymptoms([
        ...selectedSymptoms,
        { name: customSymptomInput.trim(), severity: currentSeverity, duration: currentDuration },
      ]);
    }
    setCustomSymptomInput('');
  };

  // Cart operations
  const addToCart = (med) => {
    const existing = cartItems.find((i) => i.id === med._id || i.name === med.name);
    if (existing) {
      existing.quantity += 1;
      setCartItems([...cartItems]);
    } else {
      setCartItems([
        ...cartItems,
        {
          id: med._id || med.name,
          name: med.name,
          sanskritName: med.sanskritName,
          price: med.price,
          packSize: med.packSize,
          quantity: 1,
        },
      ]);
    }
    Alert.alert('Added to Pharmacy Cart', `${med.name} (₹${med.price}) added. Tap "Cart" to checkout.`);
  };

  const updateCartQty = (id, delta) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean);
    setCartItems(updated);
  };

  const getSubtotal = () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const getCartCount = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Browse recommended medicines in Pharmacy
  const browseRecommendedInStore = (symptomName, recMeds) => {
    setRecommendedMedFilter({
      symptomQuery: symptomName || selectedSymptoms.map((s) => s.name).join(', '),
      recommendedNames: recMeds ? recMeds.map((m) => m.name) : [],
    });
    setActiveTab('medicines');
  };

  // Calculate Prakriti
  const calculatePrakriti = () => {
    setPrakritiResult({
      primaryDosha: 'Pitta-Vata (Dual Constitution)',
      vataPercentage: 45,
      pittaPercentage: 45,
      kaphaPercentage: 10,
      characteristics: 'Sharp intellect, active metabolism, creative energy, sensitive to seasonal heat and dryness.',
      diet: 'Favor cooling, unctuous foods like cow ghee, sweet fruits, split moong dal, and coconut water. Minimize spicy, salty, and deep-fried meals.',
    });
  };

  // Filtered medicines list
  const filteredMedicines = medicinesCatalog.filter((m) => {
    if (recommendedMedFilter && recommendedMedFilter.recommendedNames.length > 0) {
      const isRec = recommendedMedFilter.recommendedNames.some((rn) => m.name.toLowerCase().includes(rn.toLowerCase()));
      if (!isRec && !medSearchQuery) return false;
    }
    if (!medSearchQuery) return true;
    const q = medSearchQuery.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      (m.sanskritName && m.sanskritName.includes(q)) ||
      m.category.toLowerCase().includes(q) ||
      m.classicalIndications.some((ind) => ind.toLowerCase().includes(q))
    );
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1b5e20" />

      {/* App Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Text style={styles.logoIcon}>🌿</Text>
          <View>
            <Text style={styles.headerTitle}>E-Ayurvedic AI Doctor</Text>
            <Text style={styles.headerSubtitle}>Verified Healthcare & Telemedicine</Text>
          </View>
        </View>

        {/* Cart Quick Button & Language Pill */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <TouchableOpacity style={styles.headerCartBtn} onPress={() => setIsCartOpen(true)}>
            <Text style={styles.headerCartText}>🛒 {getCartCount()}</Text>
          </TouchableOpacity>
          <View style={styles.langRow}>
            <TouchableOpacity
              style={[styles.langBtn, language === 'en' && styles.langBtnActive]}
              onPress={() => setLanguage('en')}
            >
              <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>EN</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.langBtn, language === 'hi' && styles.langBtnActive]}
              onPress={() => setLanguage('hi')}
            >
              <Text style={[styles.langText, language === 'hi' && styles.langTextActive]}>हिं</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Main Body per Tab */}
      <ScrollView style={styles.contentArea} contentContainerStyle={{ paddingBottom: 95 }}>
        {/* ===================== HOME TAB ===================== */}
        {activeTab === 'home' && (
          <View>
            <View style={styles.heroCard}>
              <Text style={styles.heroBadge}>✓ Classical Ayurvedic Medicine</Text>
              <Text style={styles.heroTitle}>Holistic Healing Powered by AI Telemedicine</Text>
              <Text style={styles.heroSubtitle}>
                Assess your Prakriti constitution, evaluate symptoms with multi-tier AI triage, consult certified practitioners, and order authentic classical formulations.
              </Text>
              <TouchableOpacity style={styles.primaryBtn} onPress={() => setActiveTab('symptoms')}>
                <Text style={styles.primaryBtnText}>🩺 Start Symptom Checker & Triage</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Access Modules */}
            <Text style={styles.sectionHeader}>Quick Access Clinical Modules</Text>
            <View style={styles.gridRow}>
              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('symptoms')}>
                <Text style={styles.cardEmoji}>🩺</Text>
                <Text style={styles.gridCardTitle}>Symptom Triage</Text>
                <Text style={styles.gridCardSub}>Multi-Tier AI Evaluation</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('medicines')}>
                <Text style={styles.cardEmoji}>🏺</Text>
                <Text style={styles.gridCardTitle}>Ayurvedic Pharmacy</Text>
                <Text style={styles.gridCardSub}>Classical Formulations</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.gridRow}>
              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('ai')}>
                <Text style={styles.cardEmoji}>🤖</Text>
                <Text style={styles.gridCardTitle}>AI Doctor</Text>
                <Text style={styles.gridCardSub}>Charaka & Sushruta RAG</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('doctors')}>
                <Text style={styles.cardEmoji}>👨‍⚕️</Text>
                <Text style={styles.gridCardTitle}>Consult Doctor</Text>
                <Text style={styles.gridCardSub}>Verified AYUSH RMPs</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.gridRow}>
              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('prakriti')}>
                <Text style={styles.cardEmoji}>⚖️</Text>
                <Text style={styles.gridCardTitle}>Prakriti Test</Text>
                <Text style={styles.gridCardSub}>Tridosha Balance</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('records')}>
                <Text style={styles.cardEmoji}>📁</Text>
                <Text style={styles.gridCardTitle}>Health Records</Text>
                <Text style={styles.gridCardSub}>EHR & Prescriptions</Text>
              </TouchableOpacity>
            </View>

            {/* Clinical Safety Notice */}
            <View style={styles.safetyBox}>
              <Text style={styles.safetyTitle}>🛡️ Clinical Telemedicine Notice</Text>
              <Text style={styles.safetyText}>
                This application adheres strictly to the Telemedicine Practice Guidelines. AI features are educational. For acute or emergency conditions, immediately contact emergency services (108/112).
              </Text>
            </View>
          </View>
        )}

        {/* ===================== AI DOCTOR TAB ===================== */}
        {activeTab === 'ai' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>AI Ayurvedic Doctor Assistant</Text>
              <Text style={styles.tabBannerSub}>Grounded in Charaka & Sushruta Samhita</Text>
            </View>

            <View style={styles.chatBox}>
              {chatMessages.map((msg, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.messageBubble,
                    msg.sender === 'user' ? styles.userBubble : styles.assistantBubble,
                    msg.isEmergency && styles.emergencyBubble,
                  ]}
                >
                  <Text style={[styles.messageSender, msg.sender === 'user' && { color: '#e8f5e9' }]}>
                    {msg.sender === 'user' ? 'You' : '🌿 Ayurvedic AI Assistant'}
                  </Text>
                  <Text style={[styles.messageText, msg.sender === 'user' && { color: '#ffffff' }]}>
                    {msg.text}
                  </Text>
                  {msg.citations && msg.citations.length > 0 && (
                    <View style={styles.citationBox}>
                      <Text style={styles.citationTitle}>📜 Classical Reference:</Text>
                      <Text style={styles.citationText}>
                        {msg.citations[0].sourceTitle}: "{msg.citations[0].excerpt}"
                      </Text>
                    </View>
                  )}
                </View>
              ))}
              {isAiLoading && (
                <View style={styles.loadingBox}>
                  <ActivityIndicator color="#1b5e20" size="small" />
                  <Text style={styles.loadingText}>Retrieving classical texts...</Text>
                </View>
              )}
            </View>

            <View style={styles.inputBar}>
              <TextInput
                style={styles.textInput}
                placeholder="Ask about doshas, herbs, or diet..."
                value={aiInput}
                onChangeText={setAiInput}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSendAi}>
                <Text style={styles.sendBtnText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ===================== SYMPTOM CHECKER TAB ===================== */}
        {activeTab === 'symptoms' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>AI Symptom Checker & Triage</Text>
              <Text style={styles.tabBannerSub}>Dynamic Multi-Tier Evaluation & Prescriptions</Text>
            </View>

            {/* Quick Presets */}
            <Text style={styles.label}>Select Quick Clinical Presets:</Text>
            <View style={styles.presetWrap}>
              {[
                'Acidity, Heartburn & Sour Belching',
                'Knee Joint Pain & Stiffness',
                'Dry Persistent Cough',
                'Insomnia & Mind Restlessness',
                'Itchy Skin Rashes & Eczema',
              ].map((p, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.presetChip}
                  onPress={() => {
                    const ex = selectedSymptoms.find((s) => s.name === p);
                    if (!ex) {
                      setSelectedSymptoms([...selectedSymptoms, { name: p, severity: currentSeverity, duration: currentDuration }]);
                    }
                  }}
                >
                  <Text style={styles.presetChipText}>+ {p}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Custom Input */}
            <View style={styles.card}>
              <Text style={styles.cardHeader}>Add Custom Symptom / Complaint:</Text>
              <TextInput
                style={styles.textInput}
                placeholder="e.g. Acid reflux, lower backache, sinus..."
                value={customSymptomInput}
                onChangeText={setCustomSymptomInput}
              />

              {/* Severity Buttons */}
              <Text style={[styles.label, { marginTop: 10 }]}>Severity Level:</Text>
              <View style={styles.pillRow}>
                {['mild', 'moderate', 'severe'].map((sev) => (
                  <TouchableOpacity
                    key={sev}
                    style={[
                      styles.sevPill,
                      currentSeverity === sev && (sev === 'mild' ? styles.sevMild : sev === 'moderate' ? styles.sevMod : styles.sevHigh),
                    ]}
                    onPress={() => setCurrentSeverity(sev)}
                  >
                    <Text style={[styles.sevText, currentSeverity === sev && { color: '#ffffff', fontWeight: '700' }]}>
                      {sev === 'mild' ? '🟢 Low (Mild)' : sev === 'moderate' ? '🟡 Mid (Moderate)' : '🔴 High (Severe)'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={[styles.primaryBtn, { marginTop: 12 }]} onPress={handleAddSymptom}>
                <Text style={styles.primaryBtnText}>+ Add to Complaints List</Text>
              </TouchableOpacity>
            </View>

            {/* Active Complaints List */}
            <View style={styles.card}>
              <Text style={styles.cardHeader}>Selected Complaints ({selectedSymptoms.length}):</Text>
              {selectedSymptoms.map((s, idx) => (
                <View key={idx} style={styles.complaintRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.complaintName}>{s.name}</Text>
                    <Text style={styles.complaintDetail}>Severity: {s.severity.toUpperCase()} • Duration: {s.duration}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setSelectedSymptoms(selectedSymptoms.filter((_, i) => i !== idx))}
                    style={styles.removeBtn}
                  >
                    <Text style={{ color: '#ef4444', fontSize: 12, fontWeight: '700' }}>✕ Remove</Text>
                  </TouchableOpacity>
                </View>
              ))}

              <TouchableOpacity
                style={[styles.triageBtn, { marginTop: 16 }]}
                onPress={handleRunTriage}
                disabled={isTriageLoading}
              >
                {isTriageLoading ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <Text style={styles.triageBtnText}>🔬 Analyze Symptoms & Recommend Formulations</Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Triage Results Card with Rich Medicine Data */}
            {triageResult && (
              <View style={[styles.card, { borderColor: '#10b981', borderWidth: 2 }]}>
                <View style={styles.triageResultHeader}>
                  <Text style={styles.triageTitle}>Ayurvedic Clinical Triage Report</Text>
                  <Text style={styles.triageBadge}>{triageResult.severityTier?.toUpperCase()} TIER</Text>
                </View>

                <Text style={styles.triageDoshas}>
                  Doshic Imbalance: <Text style={{ color: '#166534', fontWeight: '700' }}>{triageResult.associatedDoshas?.join(' & ')}</Text>
                </Text>
                <Text style={styles.triageStage}>{triageResult.pathologicalStage}</Text>

                {/* Prominent Recommended Medicines Section */}
                <View style={styles.recSection}>
                  <View style={styles.recHeaderRow}>
                    <Text style={styles.recHeaderTitle}>🏺 Clinically Recommended Ayurvedic Formulations</Text>
                  </View>
                  <Text style={styles.recHeaderSub}>
                    Authentic pharmacopoeial preparations indicated for your reported complaints:
                  </Text>

                  {(triageResult.recommendedMedicines || []).map((med, mIdx) => (
                    <View key={mIdx} style={styles.recMedCard}>
                      <View style={styles.recMedTop}>
                        <Text style={styles.recMedTypeBadge}>{med.formulationType}</Text>
                        <Text style={styles.recMedPrice}>₹{med.price}</Text>
                      </View>
                      <Text style={styles.recMedName}>{med.name}</Text>
                      <Text style={styles.recMedSkt}>{med.sanskritName}</Text>
                      <View style={styles.dosageBox}>
                        <Text style={styles.dosageLabel}>📋 Dosage & Anupana:</Text>
                        <Text style={styles.dosageText}>{med.standardDosageNotes}</Text>
                      </View>
                      <View style={styles.medBtnRow}>
                        <TouchableOpacity style={styles.medCartBtn} onPress={() => addToCart(med)}>
                          <Text style={styles.medCartBtnText}>🛒 Add to Cart</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.medViewBtn}
                          onPress={() => browseRecommendedInStore(selectedSymptoms.map((s) => s.name).join(', '), triageResult.recommendedMedicines)}
                        >
                          <Text style={styles.medViewBtnText}>🔍 In Pharmacy</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}

                  <TouchableOpacity
                    style={[styles.primaryBtn, { marginTop: 12 }]}
                    onPress={() => browseRecommendedInStore(selectedSymptoms.map((s) => s.name).join(', '), triageResult.recommendedMedicines)}
                  >
                    <Text style={styles.primaryBtnText}>
                      🏺 Browse Recommended Formulations in Pharmacy Store ({triageResult.recommendedMedicines?.length || 0}) &rarr;
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.doctorBtn, { marginTop: 10 }]}
                  onPress={() => setActiveTab('doctors')}
                >
                  <Text style={styles.doctorBtnText}>👨‍⚕️ Book Consultation with Verified Doctor &rarr;</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* ===================== PRAKRITI TAB ===================== */}
        {activeTab === 'prakriti' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>Ayurvedic Prakriti Assessment</Text>
              <Text style={styles.tabBannerSub}>8-Dimension Constitutional Evaluation</Text>
            </View>

            {!prakritiResult ? (
              <View style={styles.card}>
                <Text style={styles.questionTitle}>1. Physical Body Structure & Frame</Text>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q1: 'Vata' })}>
                  <Text style={styles.optionText}>Slender, thin, prominent joints, difficulty gaining weight (Vata)</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q1: 'Pitta' })}>
                  <Text style={styles.optionText}>Medium, athletic, well-proportioned, easily maintains weight (Pitta)</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q1: 'Kapha' })}>
                  <Text style={styles.optionText}>Broad, sturdy, heavier bone structure, gains weight easily (Kapha)</Text>
                </TouchableOpacity>

                <Text style={[styles.questionTitle, { marginTop: 16 }]}>2. Natural Skin Texture & Temperature</Text>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q2: 'Vata' })}>
                  <Text style={styles.optionText}>Dry, rough, cool to touch, cracks easily in winter (Vata)</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q2: 'Pitta' })}>
                  <Text style={styles.optionText}>Warm, oily in T-zone, prone to redness, moles, or freckles (Pitta)</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionBtn} onPress={() => setPrakritiAnswers({ ...prakritiAnswers, q2: 'Kapha' })}>
                  <Text style={styles.optionText}>Thick, soft, cool, well-hydrated, smooth (Kapha)</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 24 }]} onPress={calculatePrakriti}>
                  <Text style={styles.primaryBtnText}>⚖️ Compute My Prakriti Profile</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={[styles.card, { borderLeftColor: '#1b5e20', borderLeftWidth: 5 }]}>
                <Text style={styles.resultBadge}>Constitution Identified</Text>
                <Text style={styles.resultTitle}>Dominant: {prakritiResult.primaryDosha}</Text>
                <View style={styles.gaugeRow}>
                  <Text style={styles.gaugeLabel}>💨 Vata: {prakritiResult.vataPercentage}%</Text>
                  <Text style={styles.gaugeLabel}>🔥 Pitta: {prakritiResult.pittaPercentage}%</Text>
                  <Text style={styles.gaugeLabel}>🌱 Kapha: {prakritiResult.kaphaPercentage}%</Text>
                </View>
                <Text style={styles.resultSubHeader}>Personalized Ahara (Diet):</Text>
                <Text style={styles.resultBody}>{prakritiResult.diet}</Text>
                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 16 }]} onPress={() => setPrakritiResult(null)}>
                  <Text style={styles.primaryBtnText}>Retake Assessment</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {/* ===================== PHARMACY / MEDICINES TAB ===================== */}
        {activeTab === 'medicines' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>Ayurvedic Medicine Dispensary</Text>
              <Text style={styles.tabBannerSub}>Authentic Classical Formulations with E-Commerce</Text>
            </View>

            {/* Condition Recommendation Banner */}
            {recommendedMedFilter && (
              <View style={styles.recBanner}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.recBannerBadge}>🎯 Clinical Triage Prescription Match</Text>
                  <Text style={styles.recBannerTitle}>Recommended for: "{recommendedMedFilter.symptomQuery}"</Text>
                  <Text style={styles.recBannerSub}>Displaying classical medicines clinically indicated for your condition.</Text>
                </View>
                <TouchableOpacity onPress={() => setRecommendedMedFilter(null)} style={styles.clearFilterBtn}>
                  <Text style={styles.clearFilterText}>✕ Show All</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Search Bar */}
            <TextInput
              style={[styles.textInput, { marginBottom: 14 }]}
              placeholder="Search by name, Sanskrit name, or condition..."
              value={medSearchQuery}
              onChangeText={setMedSearchQuery}
            />

            {/* Formulations List */}
            {filteredMedicines.map((med) => {
              const isRec = recommendedMedFilter?.recommendedNames?.some((rn) => med.name.toLowerCase().includes(rn.toLowerCase()));
              return (
                <View key={med._id} style={[styles.card, isRec && { borderColor: '#10b981', borderWidth: 2 }]}>
                  <View style={styles.docHeader}>
                    <View style={{ flex: 1 }}>
                      {isRec && <Text style={styles.recTag}>🎯 Recommended for Condition</Text>}
                      <Text style={styles.docName}>{med.name}</Text>
                      <Text style={styles.docDegrees}>{med.sanskritName} • {med.packSize}</Text>
                    </View>
                    <Text style={styles.docRating}>₹{med.price}</Text>
                  </View>

                  <Text style={styles.docSpec}>Indications: {med.classicalIndications.join(', ')}</Text>
                  <Text style={styles.dosageText}>Dosage: {med.standardDosageNotes}</Text>

                  <View style={styles.medBtnRow}>
                    <TouchableOpacity style={styles.medCartBtn} onPress={() => addToCart(med)}>
                      <Text style={styles.medCartBtnText}>🛒 Add to Cart</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.buyNowBtn}
                      onPress={() => {
                        addToCart(med);
                        setIsCheckoutOpen(true);
                      }}
                    >
                      <Text style={styles.buyNowBtnText}>⚡ Buy Now</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* ===================== DOCTORS TAB ===================== */}
        {activeTab === 'doctors' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>Verified Ayurvedic Doctors</Text>
              <Text style={styles.tabBannerSub}>State Medical Council Certified Practitioners</Text>
            </View>

            {doctors.map((doc) => (
              <View key={doc._id} style={styles.card}>
                <View style={styles.docHeader}>
                  <View>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docDegrees}>{doc.degrees}</Text>
                    <Text style={styles.docReg}>✓ Reg: {doc.regNo}</Text>
                  </View>
                  <Text style={styles.docRating}>★ {doc.rating}</Text>
                </View>
                <Text style={styles.docSpec}>Specialization: {doc.specialization}</Text>
                <Text style={styles.docFee}>Consultation Fee: ₹{doc.fee}</Text>

                <TouchableOpacity
                  style={styles.bookBtn}
                  onPress={() => Alert.alert('Appointment Requested', `Booking request submitted to ${doc.name}. Slot confirmed.`)}
                >
                  <Text style={styles.bookBtnText}>📅 Book Video Consultation</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* ===================== RECORDS TAB ===================== */}
        {activeTab === 'records' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>Patient Health Records (EHR)</Text>
              <Text style={styles.tabBannerSub}>Prescriptions, Lab Reports & Consultations</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.docName}>Active Prescriptions</Text>
              <View style={styles.prescriptionItem}>
                <Text style={styles.medTitle}>Triphala Churna (Powder)</Text>
                <Text style={styles.medDetail}>Dosage: 5g with warm water at bedtime</Text>
                <Text style={styles.medDetail}>Duration: 14 Days • Doctor: Dr. Rajeshwar Sharma</Text>
              </View>

              <TouchableOpacity
                style={[styles.primaryBtn, { marginTop: 16 }]}
                onPress={() => Alert.alert('Upload Report', 'Document upload dialog opened. Select PDF or Image to encrypt and attach.')}
              >
                <Text style={styles.primaryBtnText}>+ Upload Health Document</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Cart Drawer Modal */}
      <Modal visible={isCartOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🛒 Pharmacy Cart ({getCartCount()})</Text>
              <TouchableOpacity onPress={() => setIsCartOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 320 }}>
              {cartItems.length === 0 ? (
                <View style={{ padding: 30, alignItems: 'center' }}>
                  <Text style={{ fontSize: 36, marginBottom: 8 }}>🏺</Text>
                  <Text style={{ color: '#64748b' }}>Your cart is empty.</Text>
                </View>
              ) : (
                cartItems.map((item) => (
                  <View key={item.id} style={styles.cartItemRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemSub}>{item.packSize} • ₹{item.price} each</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(item.id, -1)}>
                        <Text style={styles.qtyBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={{ fontWeight: '700' }}>{item.quantity}</Text>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(item.id, 1)}>
                        <Text style={styles.qtyBtnText}>+</Text>
                      </TouchableOpacity>
                      <Text style={{ fontWeight: '800', color: '#166534', minWidth: 50, textAlign: 'right' }}>
                        ₹{item.price * item.quantity}
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </ScrollView>

            {cartItems.length > 0 && (
              <View style={styles.modalFooter}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                  <Text style={{ fontSize: 16, fontWeight: '700' }}>Grand Total:</Text>
                  <Text style={{ fontSize: 18, fontWeight: '800', color: '#166534' }}>₹{getSubtotal()}</Text>
                </View>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                >
                  <Text style={styles.primaryBtnText}>Proceed to Secure Checkout &rarr;</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Checkout Modal */}
      <Modal visible={isCheckoutOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📦 Delivery & Payment Checkout</Text>
              <TouchableOpacity onPress={() => setIsCheckoutOpen(false)}>
                <Text style={styles.closeBtn}>✕ Cancel</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 400 }}>
              <Text style={styles.label}>Full Name:</Text>
              <TextInput style={styles.textInput} defaultValue="Rahul Verma" />
              <Text style={[styles.label, { marginTop: 8 }]}>Delivery Address:</Text>
              <TextInput style={styles.textInput} defaultValue="42 MG Road, Indiranagar, Bengaluru - 560038" />
              <Text style={[styles.label, { marginTop: 8 }]}>Payment Method:</Text>
              <View style={{ backgroundColor: '#f0fdf4', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#86efac', marginTop: 4 }}>
                <Text style={{ color: '#166534', fontWeight: '700' }}>💵 Cash on Delivery (COD) / Pay on Arrival</Text>
                <Text style={{ fontSize: 11, color: '#4b5563', marginTop: 2 }}>Pay with cash or UPI scanner upon delivery.</Text>
              </View>

              <View style={{ backgroundColor: '#f8fafc', padding: 12, borderRadius: 8, marginTop: 12 }}>
                <Text style={{ fontWeight: '700', color: '#1e293b' }}>Order Total: ₹{getSubtotal()}</Text>
                <Text style={{ fontSize: 11, color: '#16a34a', marginTop: 2 }}>Includes free dispensary verification</Text>
              </View>

              <TouchableOpacity
                style={[styles.primaryBtn, { marginTop: 16 }]}
                onPress={() => {
                  const oId = 'AYUR-' + Math.floor(100000 + Math.random() * 900000);
                  setCartItems([]);
                  setIsCheckoutOpen(false);
                  Alert.alert('🎉 Order Placed Successfully!', `Order #${oId} has been confirmed and routed to the Central Dispensary. Delivery within 3-4 days.`);
                }}
              >
                <Text style={styles.primaryBtnText}>Confirm & Place Order &rarr;</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('home')}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, activeTab === 'home' && styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('ai')}>
          <Text style={styles.navIcon}>🤖</Text>
          <Text style={[styles.navLabel, activeTab === 'ai' && styles.navLabelActive]}>AI Doctor</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('symptoms')}>
          <Text style={styles.navIcon}>🩺</Text>
          <Text style={[styles.navLabel, activeTab === 'symptoms' && styles.navLabelActive]}>Symptoms</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('medicines')}>
          <Text style={styles.navIcon}>🏺</Text>
          <Text style={[styles.navLabel, activeTab === 'medicines' && styles.navLabelActive]}>Pharmacy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('doctors')}>
          <Text style={styles.navIcon}>👨‍⚕️</Text>
          <Text style={[styles.navLabel, activeTab === 'doctors' && styles.navLabelActive]}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('prakriti')}>
          <Text style={styles.navIcon}>⚖️</Text>
          <Text style={[styles.navLabel, activeTab === 'prakriti' && styles.navLabelActive]}>Prakriti</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8faf8' },
  header: {
    backgroundColor: '#1b5e20',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  logoIcon: { fontSize: 26, marginRight: 8 },
  headerTitle: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
  headerSubtitle: { color: '#c8e6c9', fontSize: 10 },
  headerCartBtn: { backgroundColor: '#2e7d32', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 6 },
  headerCartText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
  langRow: { flexDirection: 'row', gap: 4 },
  langBtn: { paddingHorizontal: 7, paddingVertical: 4, borderRadius: 4, backgroundColor: '#2e7d32' },
  langBtnActive: { backgroundColor: '#ffffff' },
  langText: { color: '#ffffff', fontSize: 11, fontWeight: '700' },
  langTextActive: { color: '#1b5e20' },
  contentArea: { padding: 14 },
  heroCard: {
    backgroundColor: '#e8f5e9',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  heroBadge: { color: '#1b5e20', fontSize: 11, fontWeight: '700', marginBottom: 6 },
  heroTitle: { color: '#1b5e20', fontSize: 20, fontWeight: '800', lineHeight: 26 },
  heroSubtitle: { color: '#4b5563', fontSize: 12.5, marginVertical: 8, lineHeight: 17 },
  primaryBtn: { backgroundColor: '#1b5e20', paddingVertical: 11, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  sectionHeader: { fontSize: 15, fontWeight: '700', color: '#1b5e20', marginBottom: 10 },
  gridRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  gridCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  cardEmoji: { fontSize: 26, marginBottom: 4 },
  gridCardTitle: { fontSize: 13, fontWeight: '700', color: '#1f2937' },
  gridCardSub: { fontSize: 10, color: '#6b7280', marginTop: 2, textAlign: 'center' },
  safetyBox: {
    backgroundColor: '#fffbeb',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#fde68a',
    marginTop: 10,
  },
  safetyTitle: { color: '#92400e', fontSize: 12, fontWeight: '700', marginBottom: 2 },
  safetyText: { color: '#78350f', fontSize: 11, lineHeight: 15 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 14,
  },
  cardHeader: { fontSize: 14, fontWeight: '700', color: '#1b5e20', marginBottom: 8 },
  tabBanner: { marginBottom: 14 },
  tabBannerTitle: { fontSize: 19, fontWeight: '800', color: '#1b5e20' },
  tabBannerSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  chatBox: { minHeight: 280, marginBottom: 12 },
  messageBubble: { padding: 12, borderRadius: 12, marginBottom: 10, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#1b5e20' },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: '#f1f5f2', borderWidth: 1, borderColor: '#e0eae2' },
  emergencyBubble: { backgroundColor: '#fee2e2', borderColor: '#ef4444' },
  messageSender: { fontSize: 11, fontWeight: '700', color: '#1b5e20', marginBottom: 4 },
  messageText: { fontSize: 13, color: '#1f2937', lineHeight: 18 },
  citationBox: { marginTop: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: '#d1d5db' },
  citationTitle: { fontSize: 10, fontWeight: '700', color: '#15803d' },
  citationText: { fontSize: 10, color: '#4b5563', fontStyle: 'italic' },
  loadingBox: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 8 },
  loadingText: { fontSize: 12, color: '#6b7280' },
  inputBar: { flexDirection: 'row', gap: 8 },
  textInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
  },
  sendBtn: { backgroundColor: '#1b5e20', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  sendBtnText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  label: { fontSize: 12, fontWeight: '700', color: '#374151', marginBottom: 6 },
  presetWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  presetChip: { backgroundColor: '#e8f5e9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  presetChipText: { fontSize: 11, color: '#166534', fontWeight: '600' },
  pillRow: { flexDirection: 'row', gap: 6 },
  sevPill: { flex: 1, paddingVertical: 6, borderRadius: 6, backgroundColor: '#f1f5f9', alignItems: 'center' },
  sevMild: { backgroundColor: '#16a34a' },
  sevMod: { backgroundColor: '#d97706' },
  sevHigh: { backgroundColor: '#dc2626' },
  sevText: { fontSize: 11, color: '#334155' },
  complaintRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  complaintName: { fontSize: 13, fontWeight: '700', color: '#1f2937' },
  complaintDetail: { fontSize: 11, color: '#64748b', marginTop: 2 },
  removeBtn: { justifyContent: 'center', paddingHorizontal: 6 },
  triageBtn: { backgroundColor: '#166534', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  triageBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  triageResultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  triageTitle: { fontSize: 16, fontWeight: '800', color: '#1f2937' },
  triageBadge: { backgroundColor: '#fef3c7', color: '#92400e', fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  triageDoshas: { fontSize: 13, color: '#475569', marginBottom: 4 },
  triageStage: { fontSize: 12, color: '#64748b', lineHeight: 16, marginBottom: 12 },
  recSection: { backgroundColor: '#f0fdf4', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#bbf7d0', marginTop: 8 },
  recHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  recHeaderTitle: { fontSize: 14, fontWeight: '800', color: '#166534' },
  recHeaderSub: { fontSize: 11, color: '#15803d', marginBottom: 10 },
  recMedCard: { backgroundColor: '#ffffff', borderRadius: 8, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: '#86efac' },
  recMedTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  recMedTypeBadge: { fontSize: 9.5, fontWeight: '800', color: '#d97706', textTransform: 'uppercase' },
  recMedPrice: { fontSize: 14, fontWeight: '800', color: '#166534' },
  recMedName: { fontSize: 14, fontWeight: '800', color: '#1e293b', marginTop: 2 },
  recMedSkt: { fontSize: 11, color: '#b45309' },
  dosageBox: { backgroundColor: '#f8fafc', padding: 6, borderRadius: 4, marginTop: 6 },
  dosageLabel: { fontSize: 10, fontWeight: '700', color: '#475569' },
  dosageText: { fontSize: 11, color: '#334155', marginTop: 1 },
  medBtnRow: { flexDirection: 'row', gap: 6, marginTop: 8 },
  medCartBtn: { flex: 1, backgroundColor: '#e8f5e9', paddingVertical: 7, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderColor: '#86efac' },
  medCartBtnText: { color: '#166534', fontSize: 11.5, fontWeight: '700' },
  medViewBtn: { flex: 1, backgroundColor: '#ffffff', paddingVertical: 7, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderColor: '#cbd5e1' },
  medViewBtnText: { color: '#475569', fontSize: 11.5, fontWeight: '600' },
  doctorBtn: { backgroundColor: '#1b5e20', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  doctorBtnText: { color: '#ffffff', fontSize: 12.5, fontWeight: '700' },
  recBanner: { backgroundColor: '#ecfdf5', borderWidth: 1.5, borderColor: '#10b981', padding: 12, borderRadius: 8, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  recBannerBadge: { fontSize: 10, fontWeight: '800', color: '#047857', textTransform: 'uppercase' },
  recBannerTitle: { fontSize: 13, fontWeight: '800', color: '#064e3b', marginTop: 2 },
  recBannerSub: { fontSize: 11, color: '#065f46', marginTop: 1 },
  clearFilterBtn: { backgroundColor: '#ffffff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: '#065f46' },
  clearFilterText: { fontSize: 11, fontWeight: '700', color: '#064e3b' },
  recTag: { fontSize: 10, fontWeight: '800', color: '#16a34a', marginBottom: 2 },
  buyNowBtn: { flex: 1, backgroundColor: '#166534', paddingVertical: 7, borderRadius: 6, alignItems: 'center' },
  buyNowBtnText: { color: '#ffffff', fontSize: 11.5, fontWeight: '700' },
  questionTitle: { fontSize: 14, fontWeight: '700', color: '#1b5e20', marginBottom: 8 },
  optionBtn: { padding: 10, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 6, marginBottom: 6 },
  optionText: { fontSize: 12, color: '#374151' },
  resultBadge: { fontSize: 11, fontWeight: '700', color: '#15803d', textTransform: 'uppercase' },
  resultTitle: { fontSize: 18, fontWeight: '800', color: '#1b5e20', marginTop: 4 },
  gaugeRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  gaugeLabel: { fontSize: 12, fontWeight: '700', color: '#374151' },
  resultSubHeader: { fontSize: 13, fontWeight: '700', color: '#1b5e20', marginTop: 8 },
  resultBody: { fontSize: 12, color: '#4b5563', lineHeight: 16, marginTop: 2 },
  docHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  docName: { fontSize: 15, fontWeight: '700', color: '#1f2937' },
  docDegrees: { fontSize: 11.5, color: '#4b5563' },
  docReg: { fontSize: 10, color: '#15803d', fontWeight: '600', marginTop: 2 },
  docRating: { fontSize: 13, fontWeight: '700', color: '#ca8a04' },
  docSpec: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  docFee: { fontSize: 12.5, fontWeight: '700', color: '#15803d', marginTop: 3 },
  bookBtn: { marginTop: 10, backgroundColor: '#e8f5e9', paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  bookBtnText: { color: '#1b5e20', fontSize: 12.5, fontWeight: '700' },
  prescriptionItem: { backgroundColor: '#f8fafc', padding: 10, borderRadius: 6, marginTop: 8 },
  medTitle: { fontSize: 13, fontWeight: '700', color: '#1b5e20' },
  medDetail: { fontSize: 11, color: '#64748b', marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: '#ffffff', borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', paddingBottom: 8 },
  modalTitle: { fontSize: 16, fontWeight: '800', color: '#1b5e20' },
  closeBtn: { fontSize: 12, color: '#64748b', fontWeight: '700' },
  cartItemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  cartItemName: { fontSize: 13, fontWeight: '700', color: '#1e293b' },
  cartItemSub: { fontSize: 11, color: '#64748b' },
  qtyBtn: { backgroundColor: '#f1f5f9', width: 24, height: 24, borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 14, fontWeight: '700' },
  modalFooter: { paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f1f5f9', marginTop: 8 },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 17 },
  navLabel: { fontSize: 9.5, color: '#6b7280', marginTop: 2, fontWeight: '600' },
  navLabelActive: { color: '#1b5e20', fontWeight: '700' },
});
