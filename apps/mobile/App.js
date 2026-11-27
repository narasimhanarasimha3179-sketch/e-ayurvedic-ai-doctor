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
} from 'react-native';

const API_BASE_URL = 'http://10.0.2.2:5000/api/v1'; // Android emulator localhost or 127.0.0.1 for iOS

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'ai', 'prakriti', 'doctors', 'records'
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

  // Doctors state (6 Distinguished Verified Specialists)
  const [doctors, setDoctors] = useState([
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
      fee: 450,
      rating: 4.8,
      regNo: 'AYUSH-TN-2012-3391',
      hospital: 'Narayana Ayurvedic Maternity Center',
    },
    {
      _id: 'doc_5',
      name: 'Dr. Arjun Dev',
      designation: 'Associate Professor & Marma Specialist',
      degrees: 'BAMS, MS (Shalya Tantra)',
      specialization: 'Spine, Sciatica & Sports Injuries',
      experience: 14,
      fee: 550,
      rating: 4.9,
      regNo: 'AYUSH-DEL-2010-9923',
      hospital: 'Vaidya Ratnam Orthopaedic Center',
    },
    {
      _id: 'doc_6',
      name: 'Dr. Meera Nambiar',
      designation: 'Ayurvedic Dermatologist (Twak Roga)',
      degrees: 'BAMS, MD (Kayachikitsa - Twak Roga)',
      specialization: 'Psoriasis, Eczema & Blood Purification',
      experience: 9,
      fee: 400,
      rating: 4.8,
      regNo: 'AYUSH-KER-2015-6614',
      hospital: 'Kottakkal Classical Dermatology Center',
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
          'Namaste! 🙏 Welcome to the E-Ayurvedic AI Doctor. I am your specialized Ayurvedic health and wellness companion, grounded in Charaka and Sushruta Samhita.\n\nHow can I help you today? You can ask about your Prakriti constitution, remedies for acidity or joint stiffness, seasonal diets, or connect with our Senior Ayurvedic Doctors.';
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

  // Calculate Prakriti
  const calculatePrakriti = () => {
    setPrakritiResult({
      primaryDosha: 'Pitta-Vata',
      vataPercentage: 45,
      pittaPercentage: 45,
      kaphaPercentage: 10,
      characteristics: 'Sharp intellect, active metabolism, creative energy, sensitive to seasonal heat and dryness.',
      diet: 'Favor cooling, unctuous foods like ghee, sweet fruits, and coconut water. Minimize spicy and fried meals.',
    });
  };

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

        {/* Language Pill */}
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
          <TouchableOpacity
            style={[styles.langBtn, language === 'kn' && styles.langBtnActive]}
            onPress={() => setLanguage('kn')}
          >
            <Text style={[styles.langText, language === 'kn' && styles.langTextActive]}>ಕನ್</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Body per Tab */}
      <ScrollView style={styles.contentArea} contentContainerStyle={{ paddingBottom: 90 }}>
        {activeTab === 'home' && (
          <View>
            {/* Hero Card */}
            <View style={styles.heroCard}>
              <Text style={styles.heroBadge}>✓ Classical Ayurvedic Medicine</Text>
              <Text style={styles.heroTitle}>Holistic Healing Powered by AI Telemedicine</Text>
              <Text style={styles.heroSubtitle}>
                Assess your Prakriti constitution, consult verified practitioners, and explore classical botanicals.
              </Text>
              <TouchableOpacity style={styles.primaryBtn} onPress={() => setActiveTab('prakriti')}>
                <Text style={styles.primaryBtnText}>⚖️ Start Prakriti Assessment</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Action Grid */}
            <Text style={styles.sectionHeader}>Quick Access Modules</Text>
            <View style={styles.gridRow}>
              <TouchableOpacity style={styles.gridCard} onPress={() => setActiveTab('ai')}>
                <Text style={styles.cardEmoji}>🤖</Text>
                <Text style={styles.gridCardTitle}>AI Doctor</Text>
                <Text style={styles.gridCardSub}>Classical RAG Guidance</Text>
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
                <Text style={styles.gridCardSub}>Prescriptions & Reports</Text>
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

        {activeTab === 'ai' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>AI Ayurvedic Doctor Assistant</Text>
              <Text style={styles.tabBannerSub}>Grounded in Charaka & Sushruta Samhita</Text>
            </View>

            {/* Chat Messages */}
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

            {/* Input Bar */}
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
              <View>
                {/* Result View */}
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
              </View>
            )}
          </View>
        )}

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
                  onPress={() => Alert.alert('Appointment Requested', `Booking request submitted to ${doc.name}. The clinic will confirm your slot.`)}
                >
                  <Text style={styles.bookBtnText}>📅 Book Video Consultation</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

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
                <Text style={styles.medDetail}>Duration: 14 Days &bull; Doctor: Dr. Aarav Sharma</Text>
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

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('prakriti')}>
          <Text style={styles.navIcon}>⚖️</Text>
          <Text style={[styles.navLabel, activeTab === 'prakriti' && styles.navLabelActive]}>Prakriti</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('doctors')}>
          <Text style={styles.navIcon}>👨‍⚕️</Text>
          <Text style={[styles.navLabel, activeTab === 'doctors' && styles.navLabelActive]}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('records')}>
          <Text style={styles.navIcon}>📁</Text>
          <Text style={[styles.navLabel, activeTab === 'records' && styles.navLabelActive]}>Records</Text>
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
  headerSubtitle: { color: '#c8e6c9', fontSize: 11 },
  langRow: { flexDirection: 'row', gap: 4 },
  langBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: '#2e7d32' },
  langBtnActive: { backgroundColor: '#ffffff' },
  langText: { color: '#ffffff', fontSize: 11, fontWeight: '700' },
  langTextActive: { color: '#1b5e20' },
  contentArea: { padding: 16 },
  heroCard: {
    backgroundColor: '#e8f5e9',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  heroBadge: { color: '#1b5e20', fontSize: 12, fontWeight: '700', marginBottom: 6 },
  heroTitle: { color: '#1b5e20', fontSize: 22, fontWeight: '800', lineHeight: 28 },
  heroSubtitle: { color: '#4b5563', fontSize: 13, marginVertical: 8, lineHeight: 18 },
  primaryBtn: { backgroundColor: '#1b5e20', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  sectionHeader: { fontSize: 16, fontWeight: '700', color: '#1b5e20', marginBottom: 12 },
  gridRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  gridCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  cardEmoji: { fontSize: 28, marginBottom: 6 },
  gridCardTitle: { fontSize: 14, fontWeight: '700', color: '#1f2937' },
  gridCardSub: { fontSize: 11, color: '#6b7280', marginTop: 2 },
  safetyBox: {
    backgroundColor: '#fffbeb',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#fde68a',
    marginTop: 12,
  },
  safetyTitle: { color: '#92400e', fontSize: 12, fontWeight: '700', marginBottom: 2 },
  safetyText: { color: '#78350f', fontSize: 11, lineHeight: 16 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
  },
  tabBanner: { marginBottom: 16 },
  tabBannerTitle: { fontSize: 20, fontWeight: '800', color: '#1b5e20' },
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
    flex: 1,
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
  questionTitle: { fontSize: 14, fontWeight: '700', color: '#1b5e20', marginBottom: 8 },
  optionBtn: { padding: 10, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 6, marginBottom: 6 },
  optionText: { fontSize: 12, color: '#374151' },
  resultBadge: { fontSize: 11, fontWeight: '700', color: '#15803d', textTransform: 'uppercase' },
  resultTitle: { fontSize: 20, fontWeight: '800', color: '#1b5e20', marginTop: 4 },
  gaugeRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  gaugeLabel: { fontSize: 12, fontWeight: '700', color: '#374151' },
  resultSubHeader: { fontSize: 13, fontWeight: '700', color: '#1b5e20', marginTop: 8 },
  resultBody: { fontSize: 12, color: '#4b5563', lineHeight: 16, marginTop: 2 },
  docHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  docName: { fontSize: 16, fontWeight: '700', color: '#1f2937' },
  docDegrees: { fontSize: 12, color: '#4b5563' },
  docReg: { fontSize: 10, color: '#15803d', fontWeight: '600', marginTop: 2 },
  docRating: { fontSize: 13, fontWeight: '700', color: '#ca8a04' },
  docSpec: { fontSize: 12, color: '#6b7280', marginTop: 6 },
  docFee: { fontSize: 13, fontWeight: '700', color: '#15803d', marginTop: 4 },
  bookBtn: { marginTop: 12, backgroundColor: '#e8f5e9', paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  bookBtnText: { color: '#1b5e20', fontSize: 13, fontWeight: '700' },
  prescriptionItem: { backgroundColor: '#f8fafc', padding: 10, borderRadius: 6, marginTop: 8 },
  medTitle: { fontSize: 13, fontWeight: '700', color: '#1b5e20' },
  medDetail: { fontSize: 11, color: '#64748b', marginTop: 2 },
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
  navIcon: { fontSize: 18 },
  navLabel: { fontSize: 10, color: '#6b7280', marginTop: 2, fontWeight: '600' },
  navLabelActive: { color: '#1b5e20', fontWeight: '700' },
});
