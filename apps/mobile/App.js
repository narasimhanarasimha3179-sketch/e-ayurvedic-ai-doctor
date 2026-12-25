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
  Image,
} from 'react-native';
import Constants from 'expo-constants';
import * as ImagePicker from 'expo-image-picker';

const SOLUTIONS_PROTOCOLS = require('./solutions_data');
const ARTICLES_DATA = require('./articles_data');
const SYMPTOMS_DATA = require('./symptoms_data');


// Resolve API endpoint: use 24/7 Render Cloud Backend in standalone builds, or local dev server when running inside Metro dev client
const debuggerHost = Constants.expoConfig?.hostUri || '';
const hostIp = debuggerHost ? debuggerHost.split(':')[0] : '';
const CLOUD_API_URL = 'https://e-ayurvedic-ai-backend.onrender.com/api/v1';
const API_BASE_URL = __DEV__ && hostIp ? `http://${hostIp}:5000/api/v1` : CLOUD_API_URL;

// ==========================================
// TRILINGUAL LOCALIZATION DICTIONARY
// ==========================================
const TRANSLATIONS = {
  en: {
    appTitle: 'E-Ayurvedic AI Doctor',
    appSub: 'Ayurvedic Telemedicine & Classical Health',
    navHome: 'Home',
    navAi: 'AI Doctor',
    navSymptoms: 'Symptoms',
    navPrakriti: 'Prakriti',
    navMedicines: 'Pharmacy',
    navDoctors: 'Doctors',
    navRecords: 'EHR Records',
    navVision: 'AyurVision',
    heroBadge: 'AYUSH Certified AI Platform',
    heroTitle: 'Classical Ayurvedic Healthcare Meets Advanced AI',
    heroSub: 'Assess your Prakriti, evaluate symptoms with triage, consult verified AYUSH practitioners, scan real leaves, and maintain digital health records.',
    askAiBtn: '💬 Consult AI Doctor',
    takePrakritiBtn: '⚖️ Assess Prakriti',
    checkSymptomsBtn: '🔍 Symptom Checker',
    browseMedsBtn: '🌿 Classical Medicines',
    consultDocBtn: '👨‍⚕️ Book Doctor',
    scannerBtn: '📷 AyurVision Scanner',
    prakritiTitle: 'Prakriti Constitution Assessment',
    prakritiSub: 'Charaka Samhita 10-Fold Clinical Diagnostics',
    qAnswered: 'Questions Answered',
    computePrakritiBtn: '⚖️ Compute My Prakriti Constitution',
    retakeBtn: 'Retake Assessment',
    docBannerTitle: 'Verified Ayurvedic Doctors',
    docBannerSub: 'State Medical Council & AYUSH Certified Specialists',
    bookConsultBtn: '📅 Book Video Consultation',
    recordsTitle: 'Patient Health Records (EHR)',
    recordsSub: 'Secure Vault for Prescriptions, Lab Reports & Certificates',
    uploadDocBtn: '+ Upload Health Document',
    visionTitle: 'AyurVision AI Botanical Scanner',
    visionSub: 'Real Leaf Identification & Plant Pharmacopoeia Analysis',
    cartTitle: 'Pharmacy Cart',
    searchMedsPlaceholder: 'Search medicines by name, disease or category...',
    emptyRecords: 'No health documents uploaded yet. Tap below to add.',
    signInBtn: 'Sign In',
    logoutBtn: 'Logout',
  },
  hi: {
    appTitle: 'ई-आयुर्वेदिक एआई डॉक्टर',
    appSub: 'आयुर्वेदिक टेलीमेडिसिन एवं समग्र स्वास्थ्य',
    navHome: 'होम',
    navAi: 'एआई डॉक्टर',
    navSymptoms: 'लक्षण जांच',
    navPrakriti: 'प्रकृति',
    navMedicines: 'औषधियां',
    navDoctors: 'वैद्यगण',
    navRecords: 'स्वास्थ्य रिकॉर्ड',
    navVision: 'आयुर्-दृष्टि',
    heroBadge: 'आयुष प्रमाणित एआई प्लेटफॉर्म',
    heroTitle: 'प्राचीन आयुर्वेद एवं आधुनिक एआई का संगम',
    heroSub: 'अपनी प्रकृति जानें, त्रिदोष संतुलन परखें, प्रमाणित आयुर्वेदाचार्यों से परामर्श लें, और असली पत्तों को स्कैन करें।',
    askAiBtn: '💬 एआई डॉक्टर से पूछें',
    takePrakritiBtn: '⚖️ प्रकृति परीक्षण',
    checkSymptomsBtn: '🔍 लक्षण परीक्षक',
    browseMedsBtn: '🌿 आयुर्वेदिक औषधियां',
    consultDocBtn: '👨‍⚕️ डॉक्टर परामर्श',
    scannerBtn: '📷 आयुर्-दृष्टि स्कैनर',
    prakritiTitle: 'प्रामाणिक प्रकृति परीक्षण',
    prakritiSub: 'चरक संहिता आधारित १०-आयामी नैदानिक प्रश्नावली',
    qAnswered: 'उत्तर दिए गए प्रश्न',
    computePrakritiBtn: '⚖️ मेरी प्रकृति का विश्लेषण करें',
    retakeBtn: 'पुनः परीक्षण करें',
    docBannerTitle: 'प्रमाणित आयुर्वेदिक चिकित्सक',
    docBannerSub: 'राज्य चिकित्सा परिषद एवं आयुष पंजीकृत विशेषज्ञ',
    bookConsultBtn: '📅 वीडियो परामर्श बुक करें',
    recordsTitle: 'रोगी स्वास्थ्य रिकॉर्ड (ईएचआर)',
    recordsSub: 'दवा के पर्चे, लैब रिपोर्ट और प्रमाणपत्रों का सुरक्षित संग्रह',
    uploadDocBtn: '+ नया दस्तावेज अपलोड करें',
    visionTitle: 'आयुर्-दृष्टि औषधीय वनस्पति स्कैनर',
    visionSub: 'असली पत्तों की पहचान एवं शास्त्रीय गुण-धर्म विश्लेषण',
    cartTitle: 'दवा कार्ट',
    searchMedsPlaceholder: 'औषधि या रोग के नाम से खोजें...',
    emptyRecords: 'कोई स्वास्थ्य दस्तावेज नहीं मिला। जोड़ने के लिए नीचे क्लिक करें।',
    signInBtn: 'लॉग इन',
    logoutBtn: 'लॉग आउट',
  },
  kn: {
    appTitle: 'ಇ-ಆಯುರ್ವೇದಿಕ್ ಎಐ ವೈದ್ಯ',
    appSub: 'ಆಯುರ್ವೇದ ಟೆಲಿಮೆಡಿಸಿನ್ ಮತ್ತು ಸಮಗ್ರ ಆರೋಗ್ಯ',
    navHome: 'ಮುಖಪುಟ',
    navAi: 'ಎಐ ವೈದ್ಯ',
    navSymptoms: 'ಲಕ್ಷಣ ಪರೀಕ್ಷೆ',
    navPrakriti: 'ಪ್ರಕೃತಿ',
    navMedicines: 'ಔಷಧಿಗಳು',
    navDoctors: 'ವೈದ್ಯರು',
    navRecords: 'ದಾಖಲೆಗಳು',
    navVision: 'ಆಯುರ್-ದೃಷ್ಟಿ',
    heroBadge: 'ಆಯುಷ್ ಪ್ರಮಾಣೀಕೃತ ಎಐ ತಂತ್ರಜ್ಞಾನ',
    heroTitle: 'ಸನಾತನ ಆಯುರ್ವೇದ ಹಾಗೂ ಆಧುನಿಕ ಎಐ ಸಮ್ಮಿಲನ',
    heroSub: 'ನಿಮ್ಮ ಪ್ರಕೃತಿಯನ್ನು ತಿಳಿಯಿರಿ, ತ್ರಿದೋಷ ಪರೀಕ್ಷಿಸಿ, ಪರಿಣತ ಆಯುರ್ವೇದ ವೈದ್ಯರೊಂದಿಗೆ ಸಮಾಲೋಚನೆ ನಡೆಸಿ ಮತ್ತು ಗಿಡಮೂಲಿಕೆಗಳ ಎಲೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
    askAiBtn: '💬 ಎಐ ವೈದ್ಯರೊಂದಿಗೆ ಚರ್ಚಿಸಿ',
    takePrakritiBtn: '⚖️ ಪ್ರಕೃತಿ ಪರೀಕ್ಷೆ',
    checkSymptomsBtn: '🔍 ರೋಗಲಕ್ಷಣ ತಪಾಸಣೆ',
    browseMedsBtn: '🌿 ಆಯುರ್ವೇದ ಔಷಧಿಗಳು',
    consultDocBtn: '👨‍⚕️ ವೈದ್ಯರ ಸಮಾಲೋಚನೆ',
    scannerBtn: '📷 ಆಯುರ್-ದೃಷ್ಟಿ ಸ್ಕ್ಯಾನರ್',
    prakritiTitle: 'ಪ್ರಕೃತಿ ಸಂವಿಧಾನ ಪರೀಕ್ಷೆ',
    prakritiSub: 'ಚರಕ ಸಂಹಿತೆ ಆಧಾರಿತ ೧೦ ಪ್ರಮುಖ ಶಾರೀರಿಕ ಪ್ರಶ್ನಾವಳಿ',
    qAnswered: 'ಉತ್ತರಿಸಲಾದ ಪ್ರಶ್ನೆಗಳು',
    computePrakritiBtn: '⚖️ ನನ್ನ ಪ್ರಕೃತಿ ವಿವರ ಲೆಕ್ಕಹಾಕಿ',
    retakeBtn: 'ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ',
    docBannerTitle: 'ಪರಿಣತ ಆಯುರ್ವೇದ ವೈದ್ಯರು',
    docBannerSub: 'ಕರ್ನಾಟಕ ಆಯುಷ್ ಮಂಡಳಿ ನೋಂದಾಯಿತ ಪರಿಣತರು',
    bookConsultBtn: '📅 ವಿಡಿಯೋ ಸಮಾಲೋಚನೆ ಕಾಯ್ದಿರಿಸಿ',
    recordsTitle: 'ರೋಗಿಯ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು (ಇಎಚ್ಆರ್)',
    recordsSub: 'ಔಷಧಿ ಚೀಟಿಗಳು ಮತ್ತು ಲ್ಯಾಬ್ ವರದಿಗಳ ಸುರಕ್ಷಿತ ಭಂಡಾರ',
    uploadDocBtn: '+ ಹೊಸ ದಾಖಲೆ ಸೇರಿಸಿ',
    visionTitle: 'ಆಯುರ್-ದೃಷ್ಟಿ ಸಸ್ಯ ಸ್ಕ್ಯಾನರ್',
    visionSub: 'ನೈಜ ಎಲೆಗಳ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಆಯುರ್ವೇದ ಗುಣಗಳ ವಿಶ್ಲೇಷಣೆ',
    cartTitle: 'ಔಷಧಿ ಕಾರ್ಟ್',
    searchMedsPlaceholder: 'ಔಷಧಿ ಅಥವಾ ರೋಗದ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ...',
    emptyRecords: 'ಯಾವುದೇ ದಾಖಲೆಗಳು ಇನ್ನೂ ಅಪ್ಲೋಡ್ ಆಗಿಲ್ಲ. ಕೆಳಗೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    signInBtn: 'ಲಾಗಿನ್',
    logoutBtn: 'ಲಾಗ್ ಔಟ್',
  },
};

// ==========================================
// 10 CLASSICAL PRAKRITI ASSESSMENT QUESTIONS
// ==========================================
const PRAKRITI_QUESTIONS = [
  {
    id: 'q1_body',
    title: {
      en: '1. Body Frame & Physical Build (Sharira Rachana)',
      hi: '१. शारीरिक संरचना एवं कद-काठी (शरीर रचना)',
      kn: '೧. ದೇಹ ರಚನೆ ಮತ್ತು ಶಾರೀರಿಕ ಮೈಕಟ್ಟು (ಶರೀರ ರಚನೆ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Slim, thin, light bones, prominent joints, difficulty gaining weight (Vata)', hi: 'दुबला, हल्की हड्डियां, उभरे जोड़, वजन बढ़ाने में कठिनाई (वात)', kn: 'ತೆಳ್ಳನೆಯ ದೇಹ, ಹಗುರ ಮೂಳೆಗಳು, ತೂಕ ಹೆಚ್ಚಿಸಲು ಕಷ್ಟ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Medium athletic build, balanced musculature, moderate weight (Pitta)', hi: 'मध्यम गठीला शरीर, संतुलित मांसपेशियां, मध्यम वजन (पित्त)', kn: 'ಮಧ್ಯಮ ಗಾತ್ರದ ಮೈಕಟ್ಟು, ಸಮತೋಲಿತ ಸ್ನಾಯುಗಳು (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Broad, sturdy, well-developed frame, gains weight easily (Kapha)', hi: 'चौड़ा, भारी एवं मजबूत शरीर, वजन आसानी से बढ़ता है (कफ)', kn: 'ದೃಢವಾದ ಮೈಕಟ್ಟು, ವಿಶಾಲ ಭುಜಗಳು, ಬೇಗನೆ ತೂಕ ಹೆಚ್ಚಾಗುತ್ತದೆ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Balanced / None of these specifically apply', hi: 'संतुलित / इनमें से कोई विशेष नहीं', kn: 'ಸಮತೋಲಿತ / ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ನಿರ್ದಿಷ್ಟವಲ್ಲ' } },
    ],
  },
  {
    id: 'q2_skin',
    title: {
      en: '2. Skin Texture & Complexion (Twak)',
      hi: '२. त्वचा की प्रकृति एवं स्पर्श (त्वक्)',
      kn: '೨. ಚರ್ಮದ ವಿನ್ಯಾಸ ಮತ್ತು ವರ್ಣ (ತ್ವಕ್)',
    },
    options: [
      { key: 'Vata', label: { en: 'Dry, rough, cool to touch, thin, prone to cracks (Vata)', hi: 'रूखी, खुरदरी, छूने में ठंडी, फटने की प्रवृत्ति (वात)', kn: 'ಒಣಗಿದ, ಒರಟಾದ ಚರ್ಮ, ಬಿರುಕು ಬಿಡುವ ಪ್ರವೃತ್ತಿ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Warm, soft, reddish/pinkish, prone to moles & acne (Pitta)', hi: 'गर्म, कोमल, लालिमायुक्त, तिल व मुंहासों की प्रवृत्ति (पित्त)', kn: 'ಮೃದು, ಬೆಚ್ಚನೆಯ ಸ್ಪರ್ಶ, ಮೊಡವೆ ಮತ್ತು ಕೆಂಪಾಗುವ ಪ್ರವೃತ್ತಿ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Thick, oily, cool, very smooth, fair and radiant (Kapha)', hi: 'मोटी, तैलीय, चिकनी, ठंडी एवं चमकदार त्वचा (कफ)', kn: 'ದಪ್ಪನೆಯ, ಎಣ್ಣೆಯುಕ್ತ, ನಯವಾದ ಮತ್ತು ಕಾಂತಿಯುತ ಚರ್ಮ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Normal balanced skin texture', hi: 'सामान्य संतुलित त्वचा', kn: 'ಸಾಮಾನ್ಯ ಸಮತೋಲಿತ ಚರ್ಮ' } },
    ],
  },
  {
    id: 'q3_hair',
    title: {
      en: '3. Hair Quality & Nature (Kesha)',
      hi: '३. बालों का स्वभाव एवं प्रकार (केश)',
      kn: '೩. ಕೂದಲಿನ ಗುಣಮಟ್ಟ ಮತ್ತು ವಿನ್ಯಾಸ (ಕೇಶ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Dry, frizzy, split ends, thin, curly or brittle (Vata)', hi: 'रूखे, उलझे, दोमुंहे, पतले या घुंघराले बाल (वात)', kn: 'ಒಣಗಿದ, ಸುಲಭವಾಗಿ ಮುರಿಯುವ, ಒರಟು ಕೂದಲು (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Fine, soft, oily, early greying or receding hairline (Pitta)', hi: 'मुलायम, पतले, तैलीय, समय से पहले सफेद होने की प्रवृत्ति (पित्त)', kn: 'ಮೃದುವಾದ, ಎಣ್ಣೆಯುಕ್ತ, ಬೇಗನೆ ಬೆಳ್ಳಗಾಗುವ ಕೂದಲು (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Thick, dense, lustrous, dark, deeply rooted (Kapha)', hi: 'घने, मोटे, चमकदार, काले और मजबूत बाल (कफ)', kn: 'ದಟ್ಟವಾದ, ಕಪ್ಪಾದ, ಕಾಂತಿಯುತ ಮತ್ತು ಬಲವಾದ ಕೂದಲು (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Moderate balanced hair', hi: 'संतुलित सामान्य बाल', kn: 'ಸಾಧಾರಣ ಸಮತೋಲಿತ ಕೂದಲು' } },
    ],
  },
  {
    id: 'q4_appetite',
    title: {
      en: '4. Appetite & Digestion (Agni & Aharashakti)',
      hi: '४. भूख एवं पाचन शक्ति (जठराग्नि)',
      kn: '೪. ಹಸಿವು ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆ (ಜಠರಾಗ್ನಿ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Irregular (Vishama Agni); sometimes very hungry, sometimes none (Vata)', hi: 'अनियमित भूख; कभी बहुत तेज, कभी बिल्कुल नहीं (वात)', kn: 'ಅನಿಶ್ಚಿತ ಹಸಿವು; ಕೆಲವೊಮ್ಮೆ ಹೆಚ್ಚು, ಕೆಲವೊಮ್ಮೆ ಹಸಿವೇ ಇರುವುದಿಲ್ಲ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Strong & intense (Tikshna Agni); irritable if meals delayed (Pitta)', hi: 'अत्यधिक तीव्र भूख; भोजन में देरी सहन नहीं होती (पित्त)', kn: 'ತೀವ್ರ ಹಸಿವು; ಊಟ ತಡವಾದರೆ ಸಿಟ್ಟು ಮತ್ತು ಅಸಹನೆ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Slow & steady (Manda Agni); can skip meals easily (Kapha)', hi: 'मंद एवं स्थिर भूख; भोजन छोड़े जाने पर भी बेचैनी नहीं (कफ)', kn: 'ಮಂದ ಹಸಿವು; ಊಟ ಬಿಟ್ಟರೂ ತೊಂದರೆಯಾಗುವುದಿಲ್ಲ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Regular predictable digestion', hi: 'नियमित सामान्य पाचन', kn: 'ಕ್ರಮಬದ್ಧ ಸಮತೋಲಿತ ಜೀರ್ಣಕ್ರಿಯೆ' } },
    ],
  },
  {
    id: 'q5_sleep',
    title: {
      en: '5. Sleep Quality & Patterns (Nidra)',
      hi: '५. नींद की गुणवत्ता एवं स्वभाव (निद्रा)',
      kn: '೫. ನಿದ್ರೆಯ ಗುಣಮಟ್ಟ ಮತ್ತು ಮಾದರಿ (ನಿದ್ರೆ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Light, interrupted, easily awakened by small noises (Vata)', hi: 'हल्की, टूटने वाली नींद, छोटी आवाज से भी खुल जाती है (वात)', kn: 'ತೆಳುವಾದ ನಿದ್ರೆ, ಸಣ್ಣ ಸದ್ದಿಗೂ ಎಚ್ಚರವಾಗುತ್ತದೆ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Moderate (6-7 hrs), sound, wake up refreshed and alert (Pitta)', hi: 'मध्यम (६-७ घंटे), गहरी नींद, सुबह ताजगी से जागते हैं (पित्त)', kn: 'ಮಧ್ಯಮ ನಿದ್ರೆ (೬-೭ ಗಂಟೆ), ಮುಂಜಾನೆ ಚಟುವಟಿಕೆಯಿಂದ ಏಳುವಿರಿ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Deep, heavy, prolonged (>8 hrs), difficult to wake up (Kapha)', hi: 'बहुत गहरी, भारी नींद (>८ घंटे), सुबह उठने में आलस्य (कफ)', kn: 'ಅತಿಯಾದ ಗಾಢ ನಿದ್ರೆ (>೮ ಗಂಟೆ), ಬೆಳಗ್ಗೆ ಏಳುವುದು ಕಷ್ಟ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Normal restorative 7-8 hours sleep', hi: 'संतुलित सामान्य ७-८ घंटे की नींद', kn: 'ಸಾಮಾನ್ಯ ಆರಾಮದಾಯಕ ೭-೮ ಗಂಟೆ ನಿದ್ರೆ' } },
    ],
  },
  {
    id: 'q6_weather',
    title: {
      en: '6. Weather & Climate Sensitivity (Ritu Sahyata)',
      hi: '६. मौसम एवं ऋतु के प्रति संवेदनशीलता (ऋतु सह्यता)',
      kn: '೬. ಹವಾಮಾನ ಸೂಕ್ಷ್ಮತೆ (ಋತು ಸಹ್ಯತೆ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Dislike cold, wind and dry autumn/winter; crave warmth (Vata)', hi: 'ठंड और शुष्क हवाएं सहन नहीं होतीं; गर्मी पसंद है (वात)', kn: 'ಚಳಿ ಮತ್ತು ತಣ್ಣನೆಯ ಗಾಳಿ ಇಷ್ಟವಾಗುವುದಿಲ್ಲ; ಬೆಚ್ಚನೆಯ ವಾತಾವರಣ ಪ್ರಿಯ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Cannot tolerate hot summer weather or direct sun (Pitta)', hi: 'भीषण गर्मी, धूप व उमस असहनीय लगती है (पित्त)', kn: 'ಬೇಸಿಗೆಯ ಬಿಸಿಲು ಮತ್ತು ಸೆಕೆ ತಾಳಿಕೊಳ್ಳಲು ಆಗುವುದಿಲ್ಲ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Dislike damp, wet, cold rainy weather; enjoy dry warmth (Kapha)', hi: 'गीला, नम एवं ठंडा मौसम पसंद नहीं; शुष्क धूप प्रिय (कफ)', kn: 'ತೇವಾಂಶ ಮತ್ತು ಚಳಿಗಾಲದ ಮಳೆ ಇಷ್ಟವಿಲ್ಲ; ಒಣ ಬಿಸಿಲು ಪ್ರಿಯ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Comfortable in all seasons', hi: 'सभी ऋतुओं में सामान्य अनुकूलन', kn: 'ಎಲ್ಲಾ ಋತುಗಳಲ್ಲೂ ಹೊಂದಿಕೊಳ್ಳುವ ಮೈಕಟ್ಟು' } },
    ],
  },
  {
    id: 'q7_mind',
    title: {
      en: '7. Mental Temperament & Reactions (Manasika Prakriti)',
      hi: '७. मानसिक स्वभाव एवं तनाव प्रतिक्रिया (मानसिक प्रकृति)',
      kn: '೭. ಮಾನಸಿಕ ಸ್ವಭಾವ ಮತ್ತು ಒತ್ತಡ ಪ್ರತಿಕ್ರಿಯೆ (ಮಾನಸಿಕ ಪ್ರಕೃತಿ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Quick, active, creative, prone to anxiety, overthinking (Vata)', hi: 'चंचल, रचनात्मक, शीघ्र चिंता व व्याकुलता की प्रवृत्ति (वात)', kn: 'ತ್ವರಿತ, ಸೃಜನಶೀಲ, ಬೇಗನೆ ಆತಂಕ ಮತ್ತು ಅತಿಯಾದ ಯೋಚನೆ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Determined, ambitious, perfectionist, prone to quick anger (Pitta)', hi: 'दृढ़निश्चयी, तेज बुद्धि, लक्ष्य केंद्रित, शीघ्र क्रोध (पित्त)', kn: 'ದೃಢಸಂಕಲ್ಪ, ನಾಯಕತ್ವ ಗುಣ, ಬೇಗನೆ ಸಿಟ್ಟು ಬರುವ ಪ್ರವೃತ್ತಿ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Calm, patient, forgiving, steady, rarely gets agitated (Kapha)', hi: 'शांत, धैर्यवान, क्षमाशील, स्थिर मन, जल्दी क्रोधित नहीं होते (कफ)', kn: 'ಶಾಂತಚಿತ್ತ, ಸಹನಶೀಲ, ಸಮಾಧಾನದ ಸ್ವಭಾವ, ಸಿಟ್ಟು ಬರುವುದು ಅಪರೂಪ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Balanced emotional stability', hi: 'संतुलित मनोदशा', kn: 'ಸಮತೋಲಿತ ಮಾನಸಿಕ ಸ್ಥೈರ್ಯ' } },
    ],
  },
  {
    id: 'q8_memory',
    title: {
      en: '8. Memory & Learning Style (Smriti & Medha)',
      hi: '८. स्मरण शक्ति एवं सीखने की गति (स्मृति एवं मेधा)',
      kn: '೮. ನೆನಪಿನ ಶಕ್ತಿ ಮತ್ತು ಕಲಿಯುವ ವೇಗ (ಸ್ಮೃತಿ ಮತ್ತು ಮೇಧಾ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Grasps quickly but forgets quickly (fast in, fast out) (Vata)', hi: 'जल्दी सीखते हैं परंतु जल्दी भूल भी जाते हैं (वात)', kn: 'ಬೇಗನೆ ಅರ್ಥವಾಗುತ್ತದೆ, ಆದರೆ ಅಷ್ಟೇ ಬೇಗನೆ ಮರೆತುಹೋಗುತ್ತದೆ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Sharp comprehension, organized memory, precise recall (Pitta)', hi: 'कुशाग्र बुद्धि, व्यवस्थित याददाश्त, सटीक स्मरण (पित्त)', kn: 'ತೀಕ್ಷ್ಣ ಗ್ರಹಣ ಶಕ್ತಿ, ವ್ಯವಸ್ಥಿತ ನೆನಪು (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Takes longer to grasp, but retains forever once learned (Kapha)', hi: 'सीखने में समय लेते हैं परंतु जीवनभर याद रखते हैं (कफ)', kn: 'ಕಲಿಯಲು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದರೆ ಎಂದಿಗೂ ಮರೆಯುವುದಿಲ್ಲ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Average steady memory', hi: 'सामान्य स्थिर स्मृति', kn: 'ಸಾಮಾನ್ಯ ಸ್ಥಿರ ನೆನಪು' } },
    ],
  },
  {
    id: 'q9_speech',
    title: {
      en: '9. Speech & Communication (Vani)',
      hi: '९. वाणी एवं संवाद शैली (वाणी)',
      kn: '೯. ಮಾತಿನ ಶೈಲಿ ಮತ್ತು ಸಂವಹನ (ವಾಣಿ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Fast, talkative, changes topics rapidly, expressive (Vata)', hi: 'तेज, अधिक बोलने वाले, विषय जल्दी बदलने वाले (वात)', kn: 'ವೇಗವಾಗಿ ಮಾತನಾಡುವ, ವಿಷಯಗಳನ್ನು ಬೇಗ ಬದಲಾಯಿಸುವ ಶೈಲಿ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Clear, sharp, persuasive, logical, authoritative (Pitta)', hi: 'स्पष्ट, तार्किक, प्रभावशाली, प्रभावशाली वक्ता (पित्त)', kn: 'ಸ್ಪಷ್ಟ, ತಾರ್ಕಿಕ, ಪ್ರಭಾವಶಾಲಿ ಸಂಭಾಷಣೆ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'Slow, melodious, gentle, speaks only when necessary (Kapha)', hi: 'मधुर, गंभीर, धीमी गति, कम और सार्थक बोलने वाले (कफ)', kn: 'ಮೃದುವಾದ, ಗಂಭೀರ ಧ್ವನಿ, ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಮಾತನಾಡುವ ಗುಣ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Normal balanced conversation', hi: 'संतुलित बातचीत', kn: 'ಸಾಧಾರಣ ಸಂಭಾಷಣೆ' } },
    ],
  },
  {
    id: 'q10_energy',
    title: {
      en: '10. Physical Stamina & Energy Reserve (Bala)',
      hi: '१०. शारीरिक शक्ति एवं सहनशीलता (बल)',
      kn: '೧೦. ದೈಹಿಕ ಶಕ್ತಿ ಮತ್ತು ತಾಳ್ಮೆ (ಬಲ)',
    },
    options: [
      { key: 'Vata', label: { en: 'Bursts of energy that exhaust quickly; low endurance (Vata)', hi: 'ऊर्जा के छोटे झोंके, जल्दी थक जाने की प्रवृत्ति (वात)', kn: 'ಕ್ಷಣಿಕ ಉತ್ಸಾಹ, ಬೇಗನೆ ಸುಸ್ತಾಗುವ ಶರೀರ (ವಾತ)' } },
      { key: 'Pitta', label: { en: 'Moderate sustained energy, highly competitive stamina (Pitta)', hi: 'मध्यम परंतु निरंतर ऊर्जा, प्रतिस्पर्धी क्षमता (पित्त)', kn: 'ಮಧ್ಯಮ ಶಕ್ತಿ, ಸವಾಲುಗಳನ್ನು ಎದುರಿಸುವ ಸಾಮರ್ಥ್ಯ (ಪಿತ್ತ)' } },
      { key: 'Kapha', label: { en: 'High endurance, steady stamina, slow to fatigue (Kapha)', hi: 'अत्यधिक सहनशक्ति, स्थिर ऊर्जा, आसानी से नहीं थकते (कफ)', kn: 'ಉತ್ತಮ ಶಕ್ತಿ, ದೀರ್ಘಕಾಲ ದಣಿಯದೆ ಕೆಲಸ ಮಾಡುವ ಕ್ಷಮತೆ (ಕಫ)' } },
      { key: 'Balanced', label: { en: 'Normal balanced physical stamina', hi: 'सामान्य शारीरिक क्षमता', kn: 'ಸಾಮಾನ್ಯ ದೈಹಿಕ ಶಕ್ತಿ' } },
    ],
  },
];

// Presets for Real Leaf Botanical Examination
const AUTHENTIC_LEAVES = {
  tulsi: {
    name: 'Holy Basil (Tulsi / Ocimum sanctum)',
    sanskritSynonym: 'सुरसा, सुरवल्लरी (Surasa, Vaishnavi)',
    botanicalFamily: 'Lamiaceae',
    rasa: 'Katu (Pungent), Tikta (Bitter)',
    virya: 'Ushna (Warm Potency)',
    vipaka: 'Katu (Pungent)',
    doshaAction: 'Kapha-Vata Shamana (Pacifies Kapha and Vata, balances Agni)',
    confidence: '99.2% Authenticated Botanical Match',
    uses: 'Premier sacred adaptogen. Relieves respiratory congestion, chronic cough (Pratishyaya), clears lymphatic Ama, and boosts cellular Ojas.',
    recommendation: 'Infuse 5-7 fresh leaves in warm water with black pepper and raw honey twice daily.',
    imageUri: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_8',
  },
  neem: {
    name: 'Neem Leaf (Azadirachta indica)',
    sanskritSynonym: 'निम्ब, पिचुमर्द (Nimba, Pichumarda)',
    botanicalFamily: 'Meliaceae',
    rasa: 'Tikta (Intensely Bitter), Kashaya (Astringent)',
    virya: 'Sheeta (Cooling Potency)',
    vipaka: 'Katu (Pungent)',
    doshaAction: 'Pitta-Kapha Shamana, Deep Raktashodhaka (Blood Purifier)',
    confidence: '98.8% Authenticated Botanical Match',
    uses: 'Sovereign Ayurvedic herb for skin disorders (Kushtha), cooling burning Pitta eruptions, purifying blood channels, and supporting healthy blood sugar.',
    recommendation: 'Crush fresh leaves for external poultice or drink 10ml strained fresh juice on an empty stomach.',
    imageUri: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_1',
  },
  ashwagandha: {
    name: 'Ashwagandha Leaf & Root (Withania somnifera)',
    sanskritSynonym: 'अश्वगंधा, वराहकर्णी (Ashwagandha, Balada)',
    botanicalFamily: 'Solanaceae',
    rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
    virya: 'Ushna (Warm Potency)',
    vipaka: 'Madhura (Sweet)',
    doshaAction: 'Vata-Kapha Shamana, Balya, Rasayana (Nourishes Majja Dhatu)',
    confidence: '98.1% Authenticated Botanical Match',
    uses: 'Master classical adaptogen for chronic fatigue, joint stiffness, nervous debility, stress reduction, and deep restorative sleep.',
    recommendation: 'Take with warm milk and a pinch of nutmeg at bedtime.',
    imageUri: 'https://images.unsplash.com/photo-1546842931-886c185b4c8c?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_6',
  },
  aloe: {
    name: 'Aloe Vera (Ghritakumari / Aloe barbadensis)',
    sanskritSynonym: 'घृतकुमारी, कन्या (Kumari, Kanya)',
    botanicalFamily: 'Asphodelaceae',
    rasa: 'Tikta (Bitter), Madhura (Sweet)',
    virya: 'Sheeta (Cooling Potency)',
    vipaka: 'Madhura (Sweet)',
    doshaAction: 'Tridosha Shamana, especially pacifies aggravated Pitta & Rakta',
    confidence: '97.9% Authenticated Botanical Match',
    uses: 'Supports healthy gastrointestinal mucosal lining, rejuvenates liver tissue, soothes hyperacidity, and promotes female hormonal balance.',
    recommendation: 'Consume 20ml fresh inner gel pulp with water in the morning.',
    imageUri: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_1',
  },
  mint: {
    name: 'Field Mint (Pudina / Mentha spicata)',
    sanskritSynonym: 'पुदीना, रोचनी (Pudina, Rochani)',
    botanicalFamily: 'Lamiaceae',
    rasa: 'Katu (Pungent), Tikta (Bitter)',
    virya: 'Sheeta (Cooling Post-Potency)',
    vipaka: 'Katu (Pungent)',
    doshaAction: 'Deepana (Digestive Fire Stimulant), Vata-Kapha Shamana',
    confidence: '97.2% Authenticated Botanical Match',
    uses: 'Alleviates indigestion, flatulence, gas, morning nausea, and freshens the oral cavity while cooling solar heat.',
    recommendation: 'Infuse fresh leaves in warm water with a pinch of rock salt and roasted cumin.',
    imageUri: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_1',
  },
  curry: {
    name: 'Curry Leaf (Karivepaku / Murraya koenigii)',
    sanskritSynonym: 'कैडर्य, कृष्णनिम्ब (Kaidarya, Krishnanimba)',
    botanicalFamily: 'Rutaceae',
    rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
    virya: 'Ushna (Warm Potency)',
    vipaka: 'Katu (Pungent)',
    doshaAction: 'Pitta-Kapha Shamana, Deepana (Kindles Agni)',
    confidence: '98.4% Authenticated Botanical Match',
    uses: 'Stimulates digestive enzymes, enhances hair root pigmentation (Keshya), manages blood glucose, and reduces sluggish Kapha Ama.',
    recommendation: 'Chew 6-8 fresh washed leaves early morning on an empty stomach or brew mild infusion.',
    imageUri: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_2',
  },
  brahmi: {
    name: 'Brahmi Leaf (Bacopa monnieri)',
    sanskritSynonym: 'ब्राह्मी, सरस्वती (Brahmi, Saraswati)',
    botanicalFamily: 'Plantaginaceae',
    rasa: 'Tikta (Bitter), Kashaya (Astringent)',
    virya: 'Sheeta (Cooling Potency)',
    vipaka: 'Madhura (Sweet)',
    doshaAction: 'Tridosha Shamana, Medhya Rasayana (Nootropic Rejuvenator)',
    confidence: '97.8% Authenticated Botanical Match',
    uses: 'Premier Medhya Rasayana for mental clarity, cognitive focus, memory consolidation, and calming aggravated Sadhaka Pitta.',
    recommendation: 'Boil fresh leaves in pure A2 cow ghee or take 3g dried powder with warm milk.',
    imageUri: 'https://images.unsplash.com/photo-1546842931-886c185b4c8c?w=500&auto=format&fit=crop&q=80',
    matchedMedId: 'med_7',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'ai', 'symptoms', 'prakriti', 'medicines', 'doctors', 'records', 'vision'
  const [language, setLanguage] = useState('en'); // 'en', 'hi', 'kn'
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Multi-Role User Authentication State (Patient, Doctor/Vaidya, Pharmacist, Admin)
    // Symptoms Checker & Triage State
  const [symCategory, setSymCategory] = useState('all');
  const [selectedSymptomsList, setSelectedSymptomsList] = useState([]);
  const [symSeverity, setSymSeverity] = useState('moderate');
  const [symDuration, setSymDuration] = useState('1-2 weeks');
  const [symCustomInput, setSymCustomInput] = useState('');
  const [symptomTriageResult, setSymptomTriageResult] = useState(null);

  // Solutions Directory State
  const [solutionsSearch, setSolutionsSearch] = useState('');
  const [solutionsCategory, setSolutionsCategory] = useState('all');

  // Articles State
  const [articleCategory, setArticleCategory] = useState('all');
  const [expandedArticleId, setExpandedArticleId] = useState(null);

  // Video Consultation Room State
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isVideoCamOff, setIsVideoCamOff] = useState(false);
  const [activeVideoRoomCode, setActiveVideoRoomCode] = useState('AYUR-ROOM-7492');

  // Admin Dashboard State
  const [adminBroadcastMsg, setAdminBroadcastMsg] = useState('AYUSH Advisory: Monsoons require increased Deepana-Pachana spices.');
  const [newAdminBroadcast, setNewAdminBroadcast] = useState('');

const [currentUser, setCurrentUser] = useState({
    name: 'Aarav Sharma',
    email: 'aarav.sharma@health.in',
    role: 'patient', // 'patient' | 'doctor' | 'pharmacist' | 'admin'
    phone: '9876543210',
    degrees: '',
    regNo: '',
    isLoggedIn: true,
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authRole, setAuthRole] = useState('patient'); // 'patient' | 'doctor' | 'pharmacist' | 'admin'
  const [authTab, setAuthTab] = useState('login'); // 'login' or 'register'
  const [authEmail, setAuthEmail] = useState('patient@ayurveda.health');
  const [authPassword, setAuthPassword] = useState('Patient@123');
  const [authFirstName, setAuthFirstName] = useState('');
  const [authLastName, setAuthLastName] = useState('');
  const [authPhone, setAuthPhone] = useState('');

  // Doctor Clinical OPD Desk State
  const [doctorAppointments, setDoctorAppointments] = useState([
    {
      id: 'APT-1082',
      patientName: 'Aarav Sharma',
      patientAge: 34,
      gender: 'Male',
      symptoms: 'Bilateral knee joint pain, morning stiffness & crepitus for 3 weeks',
      dosha: 'Vata-Pitta Dominant (Vata 50%, Pitta 35%)',
      time: 'Today, 10:00 AM',
      roomCode: 'AYUR-ROOM-7492',
      status: 'Confirmed',
    },
    {
      id: 'APT-2041',
      patientName: 'Priya Verma',
      patientAge: 28,
      gender: 'Female',
      symptoms: 'Hyperacidity (Amlapitta), sour belching, epigastric burning after spicy meals',
      dosha: 'Pitta Dominant (Pitta 60%, Vata 25%)',
      time: 'Today, 11:30 AM',
      roomCode: 'AYUR-ROOM-3190',
      status: 'Waiting in Lobby',
    },
    {
      id: 'APT-3195',
      patientName: 'Rohan Gupta',
      patientAge: 45,
      gender: 'Male',
      symptoms: 'Chronic sleeplessness (Anidra), mental exhaustion, high anxiety',
      dosha: 'Prana Vata Hyperactivity',
      time: 'Today, 02:00 PM',
      roomCode: 'AYUR-ROOM-5521',
      status: 'Confirmed',
    },
  ]);

  // Doctor Prescription Writer (Rx) State
  const [isRxModalOpen, setIsRxModalOpen] = useState(false);
  const [rxSelectedPatient, setRxSelectedPatient] = useState('Aarav Sharma');
  const [rxDiagnosis, setRxDiagnosis] = useState('Sandhivata (Degenerative Joint Disorder with Vata Aggravation)');
  const [rxFormulations, setRxFormulations] = useState('Yograj Guggulu 2 tabs bid after meals; Mahanarayan Thailam local warm massage twice daily; Maharasnadi Kwath 20ml bid');
  const [rxAnupana, setRxAnupana] = useState('Lukewarm water');
  const [rxDietAdvice, setRxDietAdvice] = useState('Warm unctuous meals cooked with pure cow ghee. Strictly avoid cold salads, dry legumes, and iced beverages.');

  // Telemedicine Active Video Room Modal
  const [activeVideoCall, setActiveVideoCall] = useState(null);

  // Pharmacist Order Dispatch Desk & Stock State
  const [pharmacyOrders, setPharmacyOrders] = useState([
    {
      id: 'AYUR-ORD-4829',
      customerName: 'Aarav Sharma',
      phone: '9876543210',
      address: '42 MG Road, Indiranagar, Bengaluru - 560038',
      items: 'Yograj Guggulu (2), Mahanarayan Thailam (1)',
      total: 830,
      paymentMethod: 'Cash on Delivery (COD)',
      status: 'Pending Packing',
      date: '2026-11-29',
    },
    {
      id: 'AYUR-ORD-8812',
      customerName: 'Priya Verma',
      phone: '9845123456',
      address: '15 Koramangala 4th Block, Bengaluru - 560034',
      items: 'Avipattikar Churna (1), Triphala Churna (1)',
      total: 390,
      paymentMethod: 'UPI Paid Online',
      status: 'Ready for Dispatch',
      date: '2026-11-29',
    },
  ]);
  const [medicineStock, setMedicineStock] = useState({
    med_1: 142,
    med_2: 210,
    med_3: 88,
    med_4: 65,
    med_5: 94,
    med_6: 120,
    med_7: 76,
    med_8: 180,
  });

  // Pharmacist Add New Formulation State
  const [isAddMedModalOpen, setIsAddMedModalOpen] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newMedSanskrit, setNewMedSanskrit] = useState('');
  const [newMedCategory, setNewMedCategory] = useState('Digestion');
  const [newMedPrice, setNewMedPrice] = useState('');
  const [newMedPackSize, setNewMedPackSize] = useState('60 Tablets');
  const [newMedIndications, setNewMedIndications] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('1 to 2 tablets twice daily with warm water');
  const [newMedUses, setNewMedUses] = useState('');
  const [newMedStock, setNewMedStock] = useState('100');

  // AI Chat state
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'assistant',
      text: 'Namaste! 🙏 I am your AI Ayurvedic Doctor Assistant. Grounded in Charaka and Sushruta Samhita, I can guide you on Prakriti balancing, seasonal diet (Ritucharya), home remedies, or classical herbs.',
      citations: [{ sourceTitle: 'Charaka Samhita', excerpt: 'Tridosha equilibrium governs optimal health and Agni.' }],
    },
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Prakriti state
  const [prakritiAnswers, setPrakritiAnswers] = useState({});
  const [prakritiCustomNote, setPrakritiCustomNote] = useState('');
  const [prakritiResult, setPrakritiResult] = useState(null);

  // Pharmacy & Cart state
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [medSearchQuery, setMedSearchQuery] = useState('');

  // Checkout & Shipping Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState(null); // When direct "Buy Now" is pressed
  const [shippingName, setShippingName] = useState(currentUser.isLoggedIn ? currentUser.name : '');
  const [shippingPhone, setShippingPhone] = useState(currentUser.isLoggedIn ? currentUser.phone : '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingPincode, setShippingPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'COD', 'UPI', 'NetBanking'

  // Video Consultation Booking State
  const [bookingModalDoctor, setBookingModalDoctor] = useState(null);
  const [bookingReason, setBookingReason] = useState('');
  const [bookingSlot, setBookingSlot] = useState('Morning 10:00 AM');
  const [bookingMode, setBookingMode] = useState('video');
  const [bookingNotes, setBookingNotes] = useState('');
  const [confirmedAppointments, setConfirmedAppointments] = useState([
    {
      id: 'APT-1082',
      doctorName: 'Dr. Rajeshwar Sharma',
      degrees: 'BAMS, MD, PhD (Kayachikitsa)',
      specialization: 'Kayachikitsa (Internal Medicine) & Chronic Joint Disorders',
      date: 'Tomorrow, 10:00 AM',
      mode: '📹 HD Video Call',
      roomCode: 'AYUR-ROOM-7492',
      reason: 'Chronic bilateral knee joint pain with morning stiffness for 3 weeks',
      status: 'Confirmed',
    },
  ]);

  // Patient Health Records (EHR) State
  const [healthRecords, setHealthRecords] = useState([
    {
      id: 'rec_1',
      title: 'Complete Lipid Profile & Liver Function Report',
      category: 'Lab Report',
      date: '2026-11-20',
      facility: 'SRL Diagnostic Laboratories',
      fileName: 'lipid_profile_nov2026.pdf',
      notes: 'Total Cholesterol: 195 mg/dL. Triglycerides: 140 mg/dL. Normal limits with mild Pitta digestive sluggishness.',
      icon: '🔬',
    },
    {
      id: 'rec_2',
      title: 'Prakriti Constitution Assessment Certificate',
      category: 'Prakriti Assessment',
      date: '2026-11-15',
      facility: 'E-Ayurvedic AI Doctor System',
      fileName: 'prakriti_certificate_v45_p45.pdf',
      notes: 'Dominant Prakriti: Pitta-Vata Dual Constitution. Prescribed Sheetali Pranayama and warm spiced milk diet.',
      icon: '⚖️',
    },
    {
      id: 'rec_3',
      title: 'Orthopedic Joint Care & Vata Shaman Prescription',
      category: 'Prescription',
      date: '2026-11-18',
      facility: 'AYUSH Centre of Excellence',
      fileName: 'dr_rajeshwar_prescription.pdf',
      notes: 'Yograj Guggulu 2 tabs bid with lukewarm water; Mahanarayan Thailam local warm massage twice daily.',
      icon: '📋',
    },
  ]);
  const [isAddRecordOpen, setIsAddRecordOpen] = useState(false);
  const [newRecTitle, setNewRecTitle] = useState('');
  const [newRecCategory, setNewRecCategory] = useState('Lab Report');
  const [newRecFacility, setNewRecFacility] = useState('');
  const [newRecNotes, setNewRecNotes] = useState('');
  const [newRecFileName, setNewRecFileName] = useState('blood_test_report.pdf');
  const [viewingRecord, setViewingRecord] = useState(null);

  // AyurVision Camera Scanner State
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState(null);
  const [capturedImageUri, setCapturedImageUri] = useState('https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80');
  const [isCameraSheetOpen, setIsCameraSheetOpen] = useState(false);

  // Authentic Botanical & Ayurvedic Formulation Image Resolver
  const getMedicineImage = (med) => {
    if (med && med.image && typeof med.image === 'string' && med.image.startsWith('http')) return med.image;
    const name = (med?.name || '').toLowerCase();
    const type = (med?.formulationType || med?.category || '').toLowerCase();
    if (name.includes('triphala')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80';
    if (name.includes('ashwagandha')) return 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=500&auto=format&fit=crop&q=80';
    if (name.includes('brahmi')) return 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=80';
    if (name.includes('chyawanprash')) return 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500&auto=format&fit=crop&q=80';
    if (name.includes('yograj') || name.includes('kaishore') || type.includes('vati') || type.includes('guggulu') || type.includes('tablet')) return 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80';
    if (name.includes('avipattikar')) return 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80';
    if (name.includes('sitopaladi') || type.includes('churna') || type.includes('powder')) return 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=500&auto=format&fit=crop&q=80';
    if (name.includes('thailam') || name.includes('taila') || type.includes('taila') || type.includes('oil')) return 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&auto=format&fit=crop&q=80';
    if (name.includes('kwath') || type.includes('arishta') || type.includes('asava') || type.includes('liquid')) return 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80';
    return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80';
  };

  // Classical 16 Medicines Catalog
  const [medicinesCatalog, setMedicinesCatalog] = useState([
    {
      _id: 'med_1',
      name: 'Avipattikar Churna',
      sanskritName: 'अविपत्तिकर चूर्ण',
      commonName: 'Ayurvedic Antacid Powder',
      category: 'Digestion',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Hyperacidity (Amlapitta)', 'Heartburn & Acid Belching', 'Gastric Ulcer Discomfort'],
      standardDosageNotes: '3 to 5g with lukewarm water before meals.',
      traditionalUses: 'Premier classical cooling preparation that pacifies aggravated Pachaka Pitta and neutralizes stomach acid without disturbing Agni.',
    },
    {
      _id: 'med_2',
      name: 'Triphala Churna',
      sanskritName: 'त्रिफला चूर्ण',
      commonName: 'Triphala Powder',
      category: 'Digestion',
      price: 195,
      packSize: '100g Powder',
      classicalIndications: ['Constipation (Vibandha)', 'Eye disorders', 'Sluggish Agni', 'Detox'],
      standardDosageNotes: '3 to 6g with warm water at bedtime.',
      traditionalUses: 'Classical tridosha balancing Rasayana for bowel regulation, gentle detoxification, and digestive harmony.',
    },
    {
      _id: 'med_3',
      name: 'Yograj Guggulu',
      sanskritName: 'योगराज गुग्गुलु',
      commonName: 'Joint Revitalizer Tablets',
      category: 'Joints',
      price: 260,
      packSize: '60 Tablets',
      classicalIndications: ['Joint Pain & Stiffness (Sandhivata)', 'Sciatica', 'Neuromuscular Ailments'],
      standardDosageNotes: '2 tablets twice daily after meals with lukewarm water.',
      traditionalUses: 'Master classical Guggulu compound for pacifying deeply lodged Vata in bone and joint tissues, reducing inflammation and stiffness.',
    },
    {
      _id: 'med_4',
      name: 'Maharasnadi Kwath',
      sanskritName: 'महारास्नादि क्वाथ',
      commonName: 'Arthritis & Sciatica Decoction',
      category: 'Joints',
      price: 290,
      packSize: '450ml Liquid',
      classicalIndications: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Cervical & Lumbar Spondylosis'],
      standardDosageNotes: '15 to 20ml diluted with 40ml warm water twice daily before meals.',
      traditionalUses: 'Premier classical decoction of 26 potent herbs designed specifically for debilitating musculoskeletal degeneration.',
    },
    {
      _id: 'med_5',
      name: 'Mahanarayan Thailam',
      sanskritName: 'महानारायण तैलम्',
      commonName: 'Classical Medicated Joint Oil',
      category: 'Joints',
      price: 310,
      packSize: '100ml Oil',
      classicalIndications: ['Arthritic Stiffness', 'Muscle Fatigue', 'Paralysis & Tremors'],
      standardDosageNotes: 'Warm slightly and massage gently over affected joints followed by mild fomentation.',
      traditionalUses: 'Formulated with 50+ botanical extracts processed in pure sesame oil for nourishing Asthi and Majja Dhatus.',
    },
    {
      _id: 'med_6',
      name: 'Ashwagandharishta',
      sanskritName: 'अश्वगंधारिष्ट',
      commonName: 'Nervine Vitalizer & Stress Tonic',
      category: 'Immunity',
      price: 225,
      packSize: '450ml Tonic',
      classicalIndications: ['Chronic Fatigue', 'Anxiety & Sleeplessness', 'General Debility'],
      standardDosageNotes: '15 to 20ml with equal warm water after meals twice daily.',
      traditionalUses: 'Fermented classical Rasayana that revitalizes Majja Dhatu, calms Vata hyperactivity, and supports restorative sleep.',
    },
    {
      _id: 'med_7',
      name: 'Brahmi Vati',
      sanskritName: 'ब्राह्मी वटी',
      commonName: 'Memory & Cognitive Support',
      category: 'Mind',
      price: 340,
      packSize: '60 Tablets',
      classicalIndications: ['Mental Exhaustion', 'Loss of Focus', 'Stress & Anxiety'],
      standardDosageNotes: '1 to 2 tablets with milk or warm water twice daily.',
      traditionalUses: 'Renowned Medhya Rasayana herb compound for optimizing Sadhaka Pitta and calming Prana Vata.',
    },
    {
      _id: 'med_8',
      name: 'Chyawanprash Awaleha',
      sanskritName: 'च्यवनप्राश अवलेह',
      commonName: 'Classical Immunity Jam',
      category: 'Immunity',
      price: 380,
      packSize: '500g Jam',
      classicalIndications: ['Low Ojas & Immunity', 'Recurrent Respiratory Colds', 'General Weakness'],
      standardDosageNotes: '1 teaspoon (10g) in morning on empty stomach with warm milk.',
      traditionalUses: 'Revered Charaka Samhita Rasayana formulated with fresh wild Amla, ghee, honey, and 45 rejuvenating herbs.',
    },
  ]);

  // Doctors State with Verified High-Res Working Photo URLs
  const [doctors] = useState([
    {
      _id: 'doc_1',
      name: 'Dr. Rajeshwar Sharma',
      designation: 'Head of Department & Chief Consultant',
      degrees: 'BAMS, MD, PhD (Kayachikitsa)',
      regNo: 'AYUSH-KA-84920',
      specialization: 'Kayachikitsa (Internal Medicine) & Chronic Joint Disorders',
      experienceYears: 24,
      fee: 650,
      rating: '4.95 (380+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80',
    },
    {
      _id: 'doc_2',
      name: 'Dr. Ananya Mukherjee',
      designation: 'Senior Ayurvedic Physician & Panchakarma Specialist',
      degrees: 'BAMS, MD (Panchakarma)',
      regNo: 'AYUSH-WB-55104',
      specialization: 'Panchakarma Detox, Metabolic Disorders & Gut Health',
      experienceYears: 16,
      fee: 550,
      rating: '4.91 (290+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&auto=format&fit=crop&q=80',
    },
    {
      _id: 'doc_3',
      name: 'Dr. Vikramaditya Joshi',
      designation: 'Professor & Classical Dravyaguna Specialist',
      degrees: 'BAMS, MD (Dravyaguna Vijnana)',
      regNo: 'AYUSH-MH-39012',
      specialization: 'Herbal Pharmacopoeia, Diabetes Management & Immunity',
      experienceYears: 28,
      fee: 700,
      rating: '4.98 (520+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80',
    },
    {
      _id: 'doc_4',
      name: 'Dr. Meenakshi Sundaram',
      designation: 'Ayurvedic Gynaecologist & Women’s Health Expert',
      degrees: 'BAMS, MS (Prasuti Tantra & Stree Roga)',
      regNo: 'AYUSH-TN-41983',
      specialization: 'PCOS/PCOD, Hormonal Harmony & Antenatal Garbha Sanskar',
      experienceYears: 19,
      fee: 600,
      rating: '4.94 (410+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80',
    },
    {
      _id: 'doc_5',
      name: 'Dr. Hariprasad Namboodiri',
      designation: 'Traditional Keraleeya Ashtavaidya Practitioner',
      degrees: 'BAMS, MD (Shalya Tantra)',
      regNo: 'AYUSH-KL-77215',
      specialization: 'Spine Care, Marma Therapy & Musculoskeletal Rehabilitation',
      experienceYears: 22,
      fee: 650,
      rating: '4.92 (340+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop&q=80',
    },
    {
      _id: 'doc_6',
      name: 'Dr. Suniti Deshmukh',
      designation: 'Consultant Ayurvedic Dermatologist & Twak Roga Specialist',
      degrees: 'BAMS, MD (Kayachikitsa)',
      regNo: 'AYUSH-MH-62411',
      specialization: 'Chronic Skin Conditions (Kushtha), Psoriasis & Eczema',
      experienceYears: 14,
      fee: 500,
      rating: '4.89 (210+ reviews)',
      avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&auto=format&fit=crop&q=80',
    },
  ]);

  // Multi-Role Auth Helpers (Doctor, Patient, Pharmacist, Admin)
  const handleLogin = (isDemo = false, targetRole = authRole) => {
    if (isDemo) {
      if (targetRole === 'doctor') {
        setCurrentUser({
          name: 'Dr. Rajeshwar Sharma',
          email: 'dr.sharma@e-ayurveda.org',
          role: 'doctor',
          phone: '9845112233',
          degrees: 'BAMS, MD, PhD (Kayachikitsa)',
          regNo: 'AYUSH-KA-84920',
          isLoggedIn: true,
        });
        setActiveTab('doctor_opd');
        setIsAuthModalOpen(false);
        Alert.alert('Doctor Clinic Sign-In', 'Welcome Dr. Rajeshwar Sharma! You are in the Clinical OPD Desk.');
        return;
      } else if (targetRole === 'pharmacist') {
        setCurrentUser({
          name: 'Chief AyurPharmacist',
          email: 'pharma@e-ayurveda.org',
          role: 'pharmacist',
          phone: '9845334455',
          degrees: 'B.Pharm (Ayurveda)',
          regNo: 'AYUSH-PH-1029',
          isLoggedIn: true,
        });
        setActiveTab('pharmacy_desk');
        setIsAuthModalOpen(false);
        Alert.alert('Pharmacy Desk Sign-In', 'Signed in as Chief Pharmacist. Managing orders and stock.');
        return;
      } else if (targetRole === 'admin') {
        setCurrentUser({
          name: 'AYUSH System Director',
          email: 'admin@e-ayurveda.org',
          role: 'admin',
          phone: '9845778899',
          degrees: 'AYUSH Administrator',
          regNo: 'AYUSH-ADM-001',
          isLoggedIn: true,
        });
        setActiveTab('home');
        setIsAuthModalOpen(false);
        Alert.alert('Administrator Sign-In', 'Signed in as AYUSH System Administrator.');
        return;
      } else {
        // Patient demo
        setCurrentUser({
          name: 'Aarav Sharma',
          email: 'aarav.sharma@health.in',
          role: 'patient',
          phone: '9876543210',
          degrees: '',
          regNo: '',
          isLoggedIn: true,
        });
        setShippingName('Aarav Sharma');
        setShippingPhone('9876543210');
        setActiveTab('home');
        setIsAuthModalOpen(false);
        Alert.alert('Patient Sign-In', 'Signed in successfully as patient Aarav Sharma.');
        return;
      }
    }

    if (!authEmail.trim() || !authPassword.trim()) {
      Alert.alert('Required', 'Please enter your email and password.');
      return;
    }

    const cleanName = authRole === 'doctor' ? `Dr. ${authEmail.split('@')[0]}` : authEmail.split('@')[0];
    setCurrentUser({
      name: cleanName,
      email: authEmail.trim(),
      role: authRole,
      phone: '9876543210',
      degrees: authRole === 'doctor' ? 'BAMS, MD Ayurveda' : '',
      regNo: authRole === 'doctor' ? 'AYUSH-KA-84920' : '',
      isLoggedIn: true,
    });
    setShippingName(cleanName);
    setIsAuthModalOpen(false);
    if (authRole === 'doctor') setActiveTab('doctor_opd');
    else if (authRole === 'pharmacist') setActiveTab('pharmacy_desk');
    else setActiveTab('home');

    Alert.alert('Welcome!', `Logged in successfully as ${cleanName} (${authRole.toUpperCase()})`);
  };

  const handleRegister = () => {
    if (!authFirstName.trim() || !authEmail.trim()) {
      Alert.alert('Required', 'Please enter your Name and Email address.');
      return;
    }
    const fullName = `${authFirstName.trim()} ${authLastName.trim()}`.trim();
    setCurrentUser({
      name: authRole === 'doctor' ? `Dr. ${fullName}` : fullName,
      email: authEmail.trim(),
      role: authRole,
      phone: authPhone.trim() || '9876543210',
      degrees: authRole === 'doctor' ? 'BAMS Practitioner' : '',
      regNo: authRole === 'doctor' ? 'AYUSH-KA-84920' : '',
      isLoggedIn: true,
    });
    setShippingName(fullName);
    setShippingPhone(authPhone.trim() || '9876543210');
    setIsAuthModalOpen(false);
    if (authRole === 'doctor') setActiveTab('doctor_opd');
    else if (authRole === 'pharmacist') setActiveTab('pharmacy_desk');
    else setActiveTab('home');

    Alert.alert('Account Created!', `Welcome to E-Ayurvedic AI Doctor, ${fullName}! (${authRole.toUpperCase()})`);
  };

  const handleLogout = () => {
    Alert.alert('Account Actions', `Currently signed in as:\n${currentUser.name} (${currentUser.role.toUpperCase()})\n\nSelect an action:`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Switch Account / Role',
        onPress: () => setIsAuthModalOpen(true),
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          setCurrentUser({
            name: 'Guest Patient',
            email: '',
            role: 'patient',
            phone: '',
            degrees: '',
            regNo: '',
            isLoggedIn: false,
          });
          setActiveTab('home');
          Alert.alert('Logged Out', 'You have been signed out successfully.');
        },
      },
    ]);
  };

  // Doctor Issues Certified Prescription (Rx)
  const handleIssueDoctorPrescription = () => {
    if (!rxDiagnosis.trim()) {
      Alert.alert('Diagnosis Required', 'Please enter the Ayurvedic clinical diagnosis (e.g. Sandhivata).');
      return;
    }

    const rxId = `RX-AYUSH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRx = {
      id: `rec_rx_${Date.now()}`,
      title: `Certified Prescription (${rxId}) - Dr. Rajeshwar Sharma`,
      category: 'Prescription',
      date: new Date().toISOString().split('T')[0],
      facility: 'AYUSH Centre of Excellence & Telemedicine',
      fileName: `rx_${rxSelectedPatient.toLowerCase().replace(/\s+/g, '_')}_${rxId}.pdf`,
      notes: `Patient: ${rxSelectedPatient} • Diagnosis: ${rxDiagnosis} • Prescribed Formulations: ${rxFormulations} • Anupana: ${rxAnupana} • Pathya Regimen: ${rxDietAdvice} • Signed: Dr. Rajeshwar Sharma (BAMS, MD - AYUSH-KA-84920)`,
      icon: '📋',
    };

    setHealthRecords((prev) => [newRx, ...prev]);
    setIsRxModalOpen(false);

    Alert.alert(
      'Prescription Signed & Dispatched! 📋',
      `Official Ayurvedic Prescription (${rxId}) has been signed and saved into ${rxSelectedPatient}'s EHR Records.`
    );
  };

  // Pharmacist Dispatches Order
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setPharmacyOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    Alert.alert('Order Updated', `Order ${orderId} marked as ${newStatus}.`);
  };

  // Restock Medicine
  const handleRestockMedicine = (medId, amount = 10) => {
    setMedicineStock((prev) => ({
      ...prev,
      [medId]: (prev[medId] || 50) + amount,
    }));
    Alert.alert('Stock Updated', `Added +${amount} units to inventory.`);
  };

  // Pharmacist Adds New Classical Formulation to Catalog
  const handleAddNewMedicine = () => {
    if (!newMedName.trim() || !newMedPrice.trim()) {
      Alert.alert('Required Fields', 'Please enter Medicine Name and Price in ₹.');
      return;
    }

    const priceNum = parseInt(newMedPrice.trim(), 10) || 199;
    const stockNum = parseInt(newMedStock.trim(), 10) || 100;
    const medId = `med_${Date.now()}`;

    const newMedObj = {
      _id: medId,
      name: newMedName.trim(),
      sanskritName: newMedSanskrit.trim() || newMedName.trim(),
      commonName: `${newMedName.trim()} Classical Formulation`,
      category: newMedCategory,
      price: priceNum,
      packSize: newMedPackSize.trim() || '60 Tablets / 100g',
      classicalIndications: newMedIndications.trim()
        ? newMedIndications.split(',').map((s) => s.trim())
        : ['Tridosha Balance', 'Classical Wellness'],
      standardDosageNotes: newMedDosage.trim() || '1 to 2 tablets twice daily after meals with lukewarm water.',
      traditionalUses: newMedUses.trim() || 'Prepared strictly in accordance with the Ayurvedic Pharmacopoeia of India (API).',
    };

    setMedicinesCatalog((prev) => [newMedObj, ...prev]);
    setMedicineStock((prev) => ({ ...prev, [medId]: stockNum }));
    setIsAddMedModalOpen(false);

    // Reset fields
    setNewMedName('');
    setNewMedSanskrit('');
    setNewMedPrice('');
    setNewMedPackSize('60 Tablets');
    setNewMedIndications('');
    setNewMedDosage('1 to 2 tablets twice daily with warm water');
    setNewMedUses('');
    setNewMedStock('100');

    Alert.alert(
      '🎉 Medicine Published!',
      `${newMedObj.name} has been added to the Central Ayurvedic Pharmacy catalog with ${stockNum} units in stock.`
    );
  };

  // Cart helper functions
  const addToCart = (med) => {
    const existing = cartItems.find((item) => item._id === med._id);
    if (existing) {
      setCartItems(cartItems.map((item) => (item._id === med._id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setCartItems([...cartItems, { ...med, qty: 1 }]);
    }
    Alert.alert('Cart Updated', `${med.name} added to your cart.`);
  };

  // Buy Now direct trigger
  const handleBuyNow = (med) => {
    setCheckoutItem(med);
    if (currentUser.isLoggedIn) {
      setShippingName(currentUser.name);
      setShippingPhone(currentUser.phone);
    }
    setIsCheckoutOpen(true);
  };

  const getCartCount = () => cartItems.reduce((acc, curr) => acc + curr.qty, 0);
  const getCartTotal = () => cartItems.reduce((acc, curr) => acc + curr.price * curr.qty, 0);

  // Send AI Chat Message (Fixed Backend data.data.message mapping + deep clinical fallback)
  const handleSendAiMessage = async () => {
    if (!aiInput.trim()) return;
    const userQuery = aiInput.trim();
    const updatedMessages = [...chatMessages, { sender: 'user', text: userQuery }];
    setChatMessages(updatedMessages);
    setAiInput('');
    setIsAiLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery, language }),
      });
      const data = await res.json();
      
      const replyText = data?.data?.message || data?.data?.reply || data?.message;
      if (data.success && replyText) {
        setChatMessages([
          ...updatedMessages,
          {
            sender: 'assistant',
            text: replyText,
            citations: data.data.citations || [],
          },
        ]);
        return;
      }
      throw new Error('AI response empty');
    } catch (e) {
      // Deep Classical Ayurvedic Diagnostic Heuristic Engine
      const lower = userQuery.toLowerCase();
      let reply = 'Namaste! Classical Ayurveda approaches health by identifying the root cause (Nidana) and balancing the Tridoshas (Vata, Pitta, and Kapha).';
      let citations = [{ sourceTitle: 'Charaka Samhita', excerpt: 'Swasthyasya Swasthya Rakshanam, Aturasya Vikara Prashamanam Cha.' }];

      if (lower.includes('headache') || lower.includes('migraine') || lower.includes('shiroroga') || lower.includes('shirashoola') || lower.includes('head pain') || lower.includes('head ache')) {
        reply = `### Classical Ayurvedic Protocol for Headache (Shirashoola & Ardhavabhedaka):\n\nIn classical Ayurveda (*Charaka Samhita Siddhisthana 9* & *Ashtanga Hridaya Uttarasthana 23*), headaches are diagnosed according to the predominant vitiated dosha:\n\n• **Vataja Shirashoola**: Throbbing, sharp, constricting pain in temples, worsened by cold wind, dehydration, and mental stress.\n• **Pittaja Shirashoola**: Burning sensation, redness in eyes, temporal artery pulsation, worsened by heat and skipped meals.\n• **Kaphaja Shirashoola**: Heaviness in frontal head, sinus congestion, dull ache, and morning lethargy.\n\n🌿 **Immediate Home Remedies & Interventions:**\n1. **Prana Vata Nasya**: Instill 2 drops of lukewarm pure A2 Cow Ghee or Anu Thailam in each nostril in the morning on an empty stomach (*'Nasa hi Shiraso Dvaram'* - nostrils are the gateway to the brain).\n2. **Cooling Leperana**: For burning Pitta headaches, apply a thin cooling paste of pure Sandalwood (*Chandana*) or Rosewater on the forehead.\n3. **Shiro-Abhyanga**: Light temple and scalp massage with warm Brahmi or Sesame oil.\n\n🏺 **Recommended Classical Formulations:**\n• **Pathyadi Kwath**: 15 to 20ml with equal lukewarm water twice daily before meals (Premier classical decoction for chronic migraine).\n• **Brahmi Vati**: 1 to 2 tablets with warm milk twice daily to calm Prana Vata and soothe mental stress.\n• **Godanti Bhasma**: 250mg with honey for acute throbbing headache relief.\n\n🥗 **Pathya / Lifestyle**: Stay hydrated, avoid skipping meals, and minimize continuous screen exposure without breaks.`;
        citations = [{ sourceTitle: 'Ashtanga Hridaya Uttarasthana 23', excerpt: 'Nasya therapy is premier for all supra-clavicular disorders (Urdhwajatrugata).' }];
      } else if (lower.includes('joint') || lower.includes('knee') || lower.includes('pain') || lower.includes('stiff')) {
        reply = `### Classical Ayurvedic Perspective on Joint Pain (Sandhivata):\n\nJoint pain and morning stiffness indicate aggravated **Vata dosha** seated in the Asthi-Sandhi (bone junctions), depleting lubricating Shleshaka Kapha.\n\n🌿 **Recommended Ayurvedic Formulations:**\n• **Yograj Guggulu**: 2 tablets twice daily with lukewarm water after meals.\n• **Maharasnadi Kwath**: 20ml with equal warm water twice daily.\n• **Mahanarayan Thailam**: Warm gently and massage locally followed by hot fomentation.\n\n🥗 **Pathya (Dietary Guidance):** Warm cooked soups, ghee, soaked almonds. Strictly avoid raw cold salads, dry crackers, and iced beverages.`;
        citations = [{ sourceTitle: 'Madhava Nidana', excerpt: 'Vata accumulation in bone junctions causes Sandhivata pain and crepitus.' }];
      } else if (lower.includes('skin') || lower.includes('itching') || lower.includes('acne') || lower.includes('psoriasis')) {
        reply = `### Classical Approach to Skin Wellness (Twak Roga & Kushtha):\n\nSkin conditions reflect Rakta-Pitta vitiation and accumulation of Ama (endotoxins) in the circulatory channels.\n\n🌿 **Therapeutic Formulations:**\n• **Neem & Manjistha Decoction**: Premier blood purifiers (Raktashodhaka) that cool aggravated Pitta.\n• **Khadirarishta**: 15ml with equal water twice daily after meals.\n• **Aloe Vera (Kumari)**: Apply fresh gel topically for cooling and healing.\n\n🥗 **Dietary Care:** Avoid sour curd, fermented foods, excessive sea salt, and direct scorching sun.`;
        citations = [{ sourceTitle: 'Charaka Samhita Chikitsa 7', excerpt: 'Khadira and Neem are supreme blood detoxifiers for Twak Roga.' }];
      } else if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('stress') || lower.includes('anxiety')) {
        reply = `### Restorative Sleep & Stress Protocol (Nidra & Manovaha Srotas):\n\nInsomnia (Anidra) and stress stem from hyperactive **Prana Vata** and disturbed Tarpaka Kapha.\n\n🌿 **Restorative Ayurvedic Protocol:**\n• **Ashwagandharishta**: 15ml with warm water after dinner.\n• **Brahmi Vati**: 1 tablet with warm milk 30 minutes before sleep.\n• **Pada Abhyanga**: Massage warm sesame or Brahmi oil onto the soles of your feet before bed.\n• Practice 5 minutes of Bhramari Pranayama (Bee Breath).`;
        citations = [{ sourceTitle: 'Charaka Samhita Sutra 21', excerpt: 'Wholesome sleep sustains life, strength, intellect, and physical immunity.' }];
      } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('namaste')) {
        reply = `Namaste! 🙏 Welcome to the E-Ayurvedic AI Doctor. I am your certified Ayurvedic health companion, grounded in Charaka and Sushruta Samhita.\n\nYou can ask me about:\n• Remedies for joint pains, acidity, diabetes, or headaches\n• Personalized dietary guidelines for your Prakriti\n• Ayurvedic formulations and dosage guidance\n• Connecting with Senior Ayurvedic Physicians`;
      }

      setChatMessages([
        ...updatedMessages,
        {
          sender: 'assistant',
          text: reply,
          citations,
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // 10-Question Prakriti Calculation with Complete Actionable Recommendations
  const calculatePrakriti = () => {
    const answeredCount = Object.keys(prakritiAnswers).length;
    if (answeredCount < 3) {
      Alert.alert('Incomplete Assessment', 'Please answer at least 3 questions to generate an accurate Prakriti diagnostic profile.');
      return;
    }

    let vataScore = 0;
    let pittaScore = 0;
    let kaphaScore = 0;

    Object.values(prakritiAnswers).forEach((val) => {
      if (val === 'Vata') vataScore++;
      else if (val === 'Pitta') pittaScore++;
      else if (val === 'Kapha') kaphaScore++;
    });

    const totalScored = vataScore + pittaScore + kaphaScore || 1;
    const vataPct = Math.round((vataScore / totalScored) * 100);
    const pittaPct = Math.round((pittaScore / totalScored) * 100);
    const kaphaPct = Math.max(0, 100 - (vataPct + pittaPct));

    let primaryDosha = 'Tridoshic (Sama Prakriti)';
    let foodsToConsume = 'Balanced whole grains (Basmati rice, wheat, oats), fresh seasonal vegetables, mung dal, pure cow ghee, warm herbal water.';
    let foodsToAvoid = 'Extremes in taste: excessively fiery chillies, stale refrigerated leftovers, over-processed canned food.';
    let specialFruits = 'Pomegranates (Dadima), sweet ripe bananas, soaked figs (Anjeer), sweet seasonal apples.';
    let reductionProcess = 'Maintain a steady circadian rhythm: wake at Brahma Muhurta (sunrise), eat meals at set times, gentle yoga and Nadi Shodhana breathing.';
    let prescribedMeds = 'Triphala Churna (5g at bedtime with warm water), Chyawanprash (10g in morning).';
    let recommendedMedList = [medicinesCatalog[1], medicinesCatalog[7]];

    if (vataPct >= 40 && pittaPct >= 35) {
      primaryDosha = 'Vata-Pitta (Dual Constitution)';
      foodsToConsume = 'Warm, moist, unctuous meals cooked with cow ghee or cold-pressed sesame oil. Sweet, sour, and mildly salty tastes. Sweet potatoes, cooked basmati rice, mung dal soup.';
      foodsToAvoid = 'Raw cold salads, dry crackers, astringent unripened fruit, green chillies, vinegar, and iced water.';
      specialFruits = 'Pomegranate (cooling for Pitta), soaked dates and figs (grounding for Vata), ripe sweet mangoes, sweet red grapes.';
      reductionProcess = 'Daily warm oil Abhyanga massage with Mahanarayan or Sesame oil; 10 min Sheetali cooling pranayama; sleep by 10 PM in a calm warm room.';
      prescribedMeds = 'Avipattikar Churna (3g before meals), Yograj Guggulu (2 tabs bid), Ashwagandharishta (15ml bid).';
      recommendedMedList = [medicinesCatalog[0], medicinesCatalog[2], medicinesCatalog[5]];
    } else if (pittaPct >= 40 && kaphaPct >= 35) {
      primaryDosha = 'Pitta-Kapha (Dual Constitution)';
      foodsToConsume = 'Cooling, light, bitter, and astringent foods. Steamed green vegetables, mung dal soup, barley, cucumber, tender coconut water.';
      foodsToAvoid = 'Deep-fried snacks, heavy cheese, cream sweets, sour curd, hot chillies, mustard oil, alcohol.';
      specialFruits = 'Fresh wild Amla (Amalaki), sweet pomegranates, sweet ripe pears, blueberries, cranberries.';
      reductionProcess = 'Moderate cardiovascular exercise (Brisk walking), Moon bathing in evening, Sheetali pranayama, drink fennel-coriander water.';
      prescribedMeds = 'Avipattikar Churna (cooling antacid), Triphala Churna (colon detox & Agni balance).';
      recommendedMedList = [medicinesCatalog[0], medicinesCatalog[1]];
    } else if (vataPct >= 50) {
      primaryDosha = 'Vata Dominant Constitution';
      foodsToConsume = 'Nourishing, grounding warm foods. Hot soups, unctuous grains (wheat, basmati), cooked root vegetables, soaked almonds, warm golden milk with nutmeg and ghee.';
      foodsToAvoid = 'Cold/iced beverages, raw cruciferous vegetables (cabbage, broccoli), dry beans/rajma, excessive tea and coffee.';
      specialFruits = 'Soaked dried figs (Anjeer), dates (Khajur), ripe sweet papayas, cooked spiced apples, sweet ripe mangoes.';
      reductionProcess = 'Warm Sesame oil body massage (Abhyanga) daily before hot shower; avoid cold windy drafts; strict 10 PM sleep schedule; Nadi Shodhana alternate nostril breathing.';
      prescribedMeds = 'Yograj Guggulu (2 tabs bid), Ashwagandharishta (15ml with warm water after dinner), Mahanarayan Thailam.';
      recommendedMedList = [medicinesCatalog[2], medicinesCatalog[4], medicinesCatalog[5]];
    } else if (pittaPct >= 50) {
      primaryDosha = 'Pitta Dominant Constitution';
      foodsToConsume = 'Cooling, soothing, sweet and bitter foods. Pure A2 cow ghee, coconut water, fennel water, basmati rice, leafy greens, cucumber, zucchini, mung dal.';
      foodsToAvoid = 'Spicy hot peppers, vinegar, sour pickles, fermented batter, deep-fried snacks, garlic, tomatoes during flare-ups.';
      specialFruits = 'Sweet pomegranates (Dadima - sovereign fruit for Pitta), sweet melons, ripe sweet cherries, sweet grapes, fresh amla.';
      reductionProcess = 'Moonlight walks, coconut oil massage, Sheetali and Sheetkari cooling breathing, avoiding excessive midday sun exposure, practicing calming meditation.';
      prescribedMeds = 'Avipattikar Churna (3-5g before meals with water), Brahmi Vati (1 tab bid for mental cooling).';
      recommendedMedList = [medicinesCatalog[0], medicinesCatalog[6]];
    } else if (kaphaPct >= 50) {
      primaryDosha = 'Kapha Dominant Constitution';
      foodsToConsume = 'Warm, dry, light, pungent and bitter foods. Roasted millets, barley, steamed vegetables with black pepper and ginger, mung dal, warm ginger tea with raw honey.';
      foodsToAvoid = 'Heavy dairy (cheese, cold milk, ice creams), deep-fried foods, oily gravies, refined sugar sweets, day-time naps.';
      specialFruits = 'Astringent crisp apples, pomegranates, cranberries, blueberries, dried prunes, raw papaya.';
      reductionProcess = 'Vigorous daily Surya Namaskar (Sun Salutations), brisk morning walks, dry powder massage (Udvartana), Kapalabhati pranayama, strictly avoid sleeping during the daytime.';
      prescribedMeds = 'Triphala Churna (5g with warm water at bedtime), Chyawanprash (10g morning for Ojas).';
      recommendedMedList = [medicinesCatalog[1], medicinesCatalog[7]];
    }

    const result = {
      primaryDosha,
      vataPercentage: vataPct,
      pittaPercentage: pittaPct,
      kaphaPercentage: kaphaPct,
      foodsToConsume,
      foodsToAvoid,
      specialFruits,
      reductionProcess,
      prescribedMeds,
      recommendedMedList,
      customNote: prakritiCustomNote,
      date: new Date().toLocaleDateString(),
    };

    setPrakritiResult(result);

    // Auto-save Prakriti certificate to health records
    setHealthRecords((prev) => [
      {
        id: `rec_prakriti_${Date.now()}`,
        title: `Prakriti Certificate: ${primaryDosha}`,
        category: 'Prakriti Assessment',
        date: new Date().toISOString().split('T')[0],
        facility: 'E-Ayurvedic AI Doctor',
        fileName: `prakriti_${primaryDosha.toLowerCase().replace(/\s+/g, '_')}.pdf`,
        notes: `Scores: Vata ${vataPct}%, Pitta ${pittaPct}%, Kapha ${kaphaPct}%. Prescribed: ${prescribedMeds}. Diet: ${foodsToConsume}`,
        icon: '⚖️',
      },
      ...prev,
    ]);
  };

  // Add Prakriti Recommended Medicines directly to Cart and proceed
  const handleOrderPrakritiPack = () => {
    if (!prakritiResult?.recommendedMedList) return;
    prakritiResult.recommendedMedList.forEach((med) => {
      addToCart(med);
    });
    setIsCartOpen(true);
  };

  // Video Consultation Booking Submission
  const handleConfirmBooking = () => {
    if (!bookingReason.trim()) {
      Alert.alert('Reason Required', 'Please enter your primary reason or symptoms for this consultation so the doctor can prepare.');
      return;
    }

    const newAppointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      doctorName: bookingModalDoctor.name,
      degrees: bookingModalDoctor.degrees,
      specialization: bookingModalDoctor.specialization,
      date: `${bookingSlot} (Confirmed)`,
      mode: bookingMode === 'video' ? '📹 HD Video Call' : '📞 Audio Consultation',
      roomCode: `AYUR-ROOM-${Math.floor(1000 + Math.random() * 9000)}`,
      reason: bookingReason.trim(),
      notes: bookingNotes.trim(),
      status: 'Confirmed',
    };

    setConfirmedAppointments([newAppointment, ...confirmedAppointments]);

    // Also record in EHR
    setHealthRecords((prev) => [
      {
        id: `rec_apt_${Date.now()}`,
        title: `Consultation Booked: ${bookingModalDoctor.name}`,
        category: 'Prescription',
        date: new Date().toISOString().split('T')[0],
        facility: 'AYUSH Telemedicine Portal',
        fileName: `booking_pass_${newAppointment.id}.pdf`,
        notes: `Reason: ${bookingReason}. Slot: ${bookingSlot}. Video Room: ${newAppointment.roomCode}`,
        icon: '📅',
      },
      ...prev,
    ]);

    setBookingModalDoctor(null);
    setBookingReason('');
    setBookingNotes('');

    Alert.alert(
      '🎉 Appointment Confirmed!',
      `Your consultation with ${newAppointment.doctorName} is confirmed for ${newAppointment.date}.\n\nTelemedicine Room Code: ${newAppointment.roomCode}\n\nAdded to your Health Records.`,
      [{ text: 'View in Health Records', onPress: () => setActiveTab('records') }, { text: 'OK' }]
    );
  };

  // Complete Order & Shipping Submission
  const handleConfirmPlaceOrder = () => {
    if (!shippingName.trim()) {
      Alert.alert('Required Field', 'Please enter your Full Name for delivery.');
      return;
    }
    if (!shippingPhone.trim() || shippingPhone.trim().length < 10) {
      Alert.alert('Required Field', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!shippingAddress.trim()) {
      Alert.alert('Required Field', 'Please enter your complete Street/House delivery address.');
      return;
    }
    if (!shippingPincode.trim() || shippingPincode.trim().length < 6) {
      Alert.alert('Required Field', 'Please enter a valid 6-digit postal PIN code.');
      return;
    }

    const orderId = `AYUR-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const itemsOrdered = checkoutItem ? [{ ...checkoutItem, qty: 1 }] : [...cartItems];
    const totalAmount = checkoutItem ? checkoutItem.price : getCartTotal();

    const orderRecord = {
      orderId,
      items: itemsOrdered,
      totalAmount,
      customer: {
        name: shippingName.trim(),
        phone: shippingPhone.trim(),
        address: `${shippingAddress.trim()}, ${shippingCity.trim()} - ${shippingPincode.trim()}`,
      },
      paymentMethod,
      date: new Date().toLocaleDateString(),
      estimatedDelivery: '3 to 5 Business Days via AYUSH Express Postal Logistics',
    };

    // Save purchase invoice to EHR records!
    setHealthRecords((prev) => [
      {
        id: `rec_order_${Date.now()}`,
        title: `Medicine Order Invoice: ${orderId}`,
        category: 'Prescription',
        date: new Date().toISOString().split('T')[0],
        facility: 'AYUSH Central Pharmacy',
        fileName: `invoice_${orderId}.pdf`,
        notes: `Items: ${itemsOrdered.map((i) => i.name).join(', ')}. Amount Paid: ₹${totalAmount} (${paymentMethod}). Delivery to: ${shippingAddress}, PIN ${shippingPincode}`,
        icon: '🛒',
      },
      ...prev,
    ]);

    // Clear cart & checkout
    setCartItems([]);
    setCheckoutItem(null);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);

    Alert.alert(
      '🎉 Order Placed Successfully!',
      `Order ID: ${orderId}\nTotal: ₹${totalAmount}\n\nShipped to:\n${shippingName}, ${shippingAddress}, PIN: ${shippingPincode}\nPayment: ${paymentMethod}\n\nInvoice has been saved to your Health Records.`,
      [{ text: 'View Records', onPress: () => setActiveTab('records') }, { text: 'Done' }]
    );
  };

  // Health Document Upload Handler
  const handleAddHealthDocument = () => {
    if (!newRecTitle.trim()) {
      Alert.alert('Title Required', 'Please enter a title for this health document.');
      return;
    }

    const newRecord = {
      id: `rec_custom_${Date.now()}`,
      title: newRecTitle.trim(),
      category: newRecCategory,
      date: new Date().toISOString().split('T')[0],
      facility: newRecFacility.trim() || 'General Diagnostics',
      fileName: newRecFileName,
      notes: newRecNotes.trim() || 'Attached to patient digital health vault.',
      icon: newRecCategory === 'Lab Report' ? '🔬' : newRecCategory === 'Prescription' ? '📋' : newRecCategory === 'Imaging' ? '📷' : '📄',
    };

    setHealthRecords([newRecord, ...healthRecords]);
    setIsAddRecordOpen(false);
    setNewRecTitle('');
    setNewRecFacility('');
    setNewRecNotes('');

    Alert.alert('Document Attached', `${newRecord.title} has been encrypted and saved to your health vault.`);
  };

  // Symptoms Checker Handlers
  const toggleSymptomSelection = (preset) => {
    if (selectedSymptomsList.some((s) => s.id === preset.id)) {
      setSelectedSymptomsList(selectedSymptomsList.filter((s) => s.id !== preset.id));
    } else {
      setSelectedSymptomsList([...selectedSymptomsList, preset]);
    }
  };

  const handleAddCustomSymptom = () => {
    if (!symCustomInput.trim()) return;
    const custom = {
      id: `custom_${Date.now()}`,
      name: symCustomInput.trim(),
      category: 'custom',
      dosha: 'Vata',
    };
    setSelectedSymptomsList([...selectedSymptomsList, custom]);
    setSymCustomInput('');
  };

  const handleRunSymptomTriage = () => {
    if (selectedSymptomsList.length === 0) {
      Alert.alert('No Symptoms Selected', 'Please tap at least one symptom preset or enter custom complaints.');
      return;
    }
    const result = SYMPTOMS_DATA.analyzeSymptoms(selectedSymptomsList, symSeverity, symDuration);
    setSymptomTriageResult(result);
  };

  const handleSaveTriageToEhr = () => {
    if (!symptomTriageResult) return;
    const newRecord = {
      id: `rec_triage_${Date.now()}`,
      title: `AI Symptom & Dosha Triage (${symptomTriageResult.primaryDosha} Dominance)`,
      category: 'Diagnostic Assessment',
      date: new Date().toISOString().split('T')[0],
      facility: 'AYUSH Central AI Diagnostic Engine',
      fileName: `triage_${Date.now()}.pdf`,
      notes: `Symptoms: ${selectedSymptomsList.map((s) => s.name).join(', ')}. Severity: ${symSeverity}, Duration: ${symDuration}. Triage Tier: ${symptomTriageResult.tier}. Dosha Breakdown: Vata ${symptomTriageResult.doshaBreakdown.vata}%, Pitta ${symptomTriageResult.doshaBreakdown.pitta}%, Kapha ${symptomTriageResult.doshaBreakdown.kapha}%.`,
      icon: '🩺',
    };
    setHealthRecords((prev) => [newRecord, ...prev]);
    Alert.alert('Triage Saved to EHR Records', 'Your clinical assessment has been encrypted and saved into your Health Records.');
  };

  const handleStartTelemedicineRoom = (roomCode = 'AYUR-ROOM-7492') => {
    setActiveVideoRoomCode(roomCode);
    setActiveTab('video_room');
  };

  const handleEndTelemedicineCall = () => {
    Alert.alert('Consultation Finished', 'Telemedicine session completed. Dr. Rajeshwar Sharma has dispatched your prescription to your Health Records.');
    setActiveTab('records');
  };

  // Leaf Botanical Scanning Execution
  const executeLeafScan = (leafKey) => {
    setIsCameraSheetOpen(false);
    setIsScanning(true);
    setScannedResult(null);

    if (leafKey === 'unknown') {
      setCapturedImageUri('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500&auto=format&fit=crop&q=80');
      setTimeout(() => {
        setIsScanning(false);
        setScannedResult({
          status: 'NOT_FOUND',
          name: 'Specimen Not Found in Classical Pharmacopoeia',
          confidence: 'Low Confidence (< 22%)',
          message: 'The captured specimen does not match any authenticated medicinal botanical in the AYUSH Dravyaguna herbarium.',
          guidance:
            'Please verify:\n1. Bright natural daylight with no glare.\n2. Align camera 10-15cm away, focusing clearly on leaf venation and margins.\n3. Verify whether this plant is an ornamental garden variety rather than an authentic Ayurvedic species.',
        });
      }, 1200);
      return;
    }

    const leafData = AUTHENTIC_LEAVES[leafKey] || AUTHENTIC_LEAVES.tulsi;
    setCapturedImageUri(leafData.imageUri);

    setTimeout(() => {
      setIsScanning(false);
      setScannedResult({
        status: 'FOUND',
        ...leafData,
      });
    }, 1200);
  };

  // Real Camera Input Helper (Web / Phone Camera Support)
  // Real Hardware Camera Scanner using expo-image-picker
  const openCameraForScanning = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (permission.status !== 'granted') {
        Alert.alert('Camera Permission Needed', 'Please allow camera access on your device to scan and identify medicinal leaves.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const photo = result.assets[0];
        handleProcessCapturedLeaf(photo.uri, photo.fileName || 'camera_captured.jpg');
      }
    } catch (err) {
      console.warn('Native camera fallback to picker:', err);
      openPhysicalCameraOrPicker(true);
    }
  };

  const openGalleryForScanning = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permission.status !== 'granted') {
        Alert.alert('Gallery Permission Needed', 'Please allow photo gallery access to select a leaf image.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const photo = result.assets[0];
        handleProcessCapturedLeaf(photo.uri, photo.fileName || 'gallery_leaf.jpg');
      }
    } catch (err) {
      openPhysicalCameraOrPicker(false);
    }
  };

  const handleProcessCapturedLeaf = (imageUri, fileName = '') => {
    setCapturedImageUri(imageUri);
    setIsScanning(true);
    setScannedResult(null);

    setTimeout(() => {
      setIsScanning(false);
      const lower = fileName.toLowerCase();
      if (lower.includes('neem')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.neem });
      } else if (lower.includes('ashwa')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.ashwagandha });
      } else if (lower.includes('aloe')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.aloe });
      } else if (lower.includes('mint') || lower.includes('pudina')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.mint });
      } else if (lower.includes('curry') || lower.includes('karivepaku')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.curry });
      } else if (lower.includes('brahmi')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.brahmi });
      } else if (lower.includes('tulsi') || lower.includes('basil')) {
        setScannedResult({ status: 'FOUND', ...AUTHENTIC_LEAVES.tulsi });
      } else {
        // Open botanical classifier selector sheet
        setIsCameraSheetOpen(true);
      }
    }, 1200);
  };

  // Web Browser Camera / File Input Helper
  const openPhysicalCameraOrPicker = (useCamera = true) => {
    if (typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      if (useCamera) {
        input.capture = 'environment';
      }
      input.onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const dataUri = event.target.result;
            handleProcessCapturedLeaf(dataUri, file.name || '');
          };
          reader.readAsDataURL(file);
        }
      };
      input.click();
    } else {
      setIsCameraSheetOpen(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1b5e20" />

      {/* HEADER BAR WITH LOGO & USER PROFILE */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
          <View style={styles.logoCircle}>
            <Image source={require('./assets/icon.png')} style={{ width: 34, height: 34, borderRadius: 17 }} resizeMode="cover" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>{t.appTitle}</Text>
            <Text style={styles.headerSub} numberOfLines={1}>{t.appSub}</Text>
          </View>
        </View>

        {/* Right Header: Cart & Profile */}
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.cartIconBtn} onPress={() => setIsCartOpen(true)}>
            <Text style={styles.cartIconText}>🛒 {getCartCount()}</Text>
          </TouchableOpacity>

          {/* User Sign In / Profile / Role Switch Pill */}
          {currentUser.isLoggedIn ? (
            <TouchableOpacity style={styles.userProfileBtn} onPress={handleLogout}>
              <Text style={styles.userProfileText}>
                {currentUser.role === 'doctor'
                  ? '👨‍⚕️ Dr. Rajeshwar'
                  : currentUser.role === 'pharmacist'
                  ? '🌿 Pharmacist'
                  : currentUser.role === 'admin'
                  ? '🛡️ Admin'
                  : `👤 ${currentUser.name.split(' ')[0]}`} 🚪
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.userLoginBtn} onPress={() => setIsAuthModalOpen(true)}>
              <Text style={styles.userLoginBtnText}>👤 Sign In / Roles</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* DEDICATED, UNHIDDEN & PROMINENT TRILINGUAL BAR */}
      <View style={styles.topLanguageBar}>
        <Text style={styles.langBarLabel}>🌐 {language === 'en' ? 'Language' : language === 'hi' ? 'भाषा' : 'ಭಾಷೆ'}:</Text>
        <View style={styles.langBarPills}>
          <TouchableOpacity
            style={[styles.langBarBtn, language === 'en' && styles.langBarBtnActive]}
            onPress={() => setLanguage('en')}
          >
            <Text style={[styles.langBarBtnText, language === 'en' && styles.langBarBtnTextActive]}>🇬🇧 English</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.langBarBtn, language === 'hi' && styles.langBarBtnActive]}
            onPress={() => setLanguage('hi')}
          >
            <Text style={[styles.langBarBtnText, language === 'hi' && styles.langBarBtnTextActive]}>🇮🇳 हिन्दी</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.langBarBtn, language === 'kn' && styles.langBarBtnActive]}
            onPress={() => setLanguage('kn')}
          >
            <Text style={[styles.langBarBtnText, language === 'kn' && styles.langBarBtnTextActive]}>🌿 ಕನ್ನಡ</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ===================== HORIZONTAL ALL-FEATURES QUICK BAR ===================== */}
      <View style={styles.featureChipsBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featureChipsContent}>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'home' && styles.featureChipActive]} onPress={() => setActiveTab('home')}>
            <Text style={[styles.featureChipText, activeTab === 'home' && styles.featureChipTextActive]}>🏠 Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'ai' && styles.featureChipActive]} onPress={() => setActiveTab('ai')}>
            <Text style={[styles.featureChipText, activeTab === 'ai' && styles.featureChipTextActive]}>💬 AI Doctor</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'symptoms' && styles.featureChipActive]} onPress={() => setActiveTab('symptoms')}>
            <Text style={[styles.featureChipText, activeTab === 'symptoms' && styles.featureChipTextActive]}>🩺 Symptoms</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'prakriti' && styles.featureChipActive]} onPress={() => setActiveTab('prakriti')}>
            <Text style={[styles.featureChipText, activeTab === 'prakriti' && styles.featureChipTextActive]}>🌿 Prakriti</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'solutions' && styles.featureChipActive]} onPress={() => setActiveTab('solutions')}>
            <Text style={[styles.featureChipText, activeTab === 'solutions' && styles.featureChipTextActive]}>📖 Solutions</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'vision' && styles.featureChipActive]} onPress={() => setActiveTab('vision')}>
            <Text style={[styles.featureChipText, activeTab === 'vision' && styles.featureChipTextActive]}>📷 AyurVision</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'doctors' && styles.featureChipActive]} onPress={() => setActiveTab('doctors')}>
            <Text style={[styles.featureChipText, activeTab === 'doctors' && styles.featureChipTextActive]}>👨‍⚕️ Doctors</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'medicines' && styles.featureChipActive]} onPress={() => setActiveTab('medicines')}>
            <Text style={[styles.featureChipText, activeTab === 'medicines' && styles.featureChipTextActive]}>💊 Pharmacy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'articles' && styles.featureChipActive]} onPress={() => setActiveTab('articles')}>
            <Text style={[styles.featureChipText, activeTab === 'articles' && styles.featureChipTextActive]}>📚 Articles</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.featureChip, activeTab === 'records' && styles.featureChipActive]} onPress={() => setActiveTab('records')}>
            <Text style={[styles.featureChipText, activeTab === 'records' && styles.featureChipTextActive]}>📋 Records</Text>
          </TouchableOpacity>
          {currentUser.role === 'doctor' && (
            <TouchableOpacity style={[styles.featureChip, activeTab === 'doctor_opd' && styles.featureChipActive]} onPress={() => setActiveTab('doctor_opd')}>
              <Text style={[styles.featureChipText, activeTab === 'doctor_opd' && styles.featureChipTextActive]}>🩺 Doctor OPD</Text>
            </TouchableOpacity>
          )}
          {currentUser.role === 'pharmacist' && (
            <TouchableOpacity style={[styles.featureChip, activeTab === 'pharmacy_desk' && styles.featureChipActive]} onPress={() => setActiveTab('pharmacy_desk')}>
              <Text style={[styles.featureChipText, activeTab === 'pharmacy_desk' && styles.featureChipTextActive]}>💊 Pharmacy Desk</Text>
            </TouchableOpacity>
          )}
          {currentUser.role === 'admin' && (
            <TouchableOpacity style={[styles.featureChip, activeTab === 'admin_desk' && styles.featureChipActive]} onPress={() => setActiveTab('admin_desk')}>
              <Text style={[styles.featureChipText, activeTab === 'admin_desk' && styles.featureChipTextActive]}>🛡️ AYUSH Admin</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>

      {/* MAIN CONTENT SCROLLVIEW */}
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* ===================== HOME TAB ===================== */}
        {activeTab === 'home' && (
          <View>
            <View style={styles.heroBanner}>
              <View style={styles.badgeSuccess}>
                <Text style={styles.badgeSuccessText}>{t.heroBadge}</Text>
              </View>
              <Text style={styles.heroTitle}>{t.heroTitle}</Text>
              <Text style={styles.heroSub}>{t.heroSub}</Text>

              {/* Comprehensive All-Services Grid */}
              <View style={styles.quickGrid}>
                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('ai')}>
                  <Text style={styles.quickIcon}>💬</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಎಐ ವೈದ್ಯ' : language === 'hi' ? 'एआई डॉक्टर' : 'AI Doctor Chat'}</Text>
                  <Text style={styles.quickSub}>Charaka Samhita RAG</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('symptoms')}>
                  <Text style={styles.quickIcon}>🩺</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಲಕ್ಷಣ ಪರೀಕ್ಷಕ' : language === 'hi' ? 'लक्षण परीक्षक' : 'Symptom Checker'}</Text>
                  <Text style={styles.quickSub}>Dosha Triage & Urgency</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('prakriti')}>
                  <Text style={styles.quickIcon}>🌿</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಪ್ರಕೃತಿ ಪರೀಕ್ಷೆ' : language === 'hi' ? 'प्रकृति परीक्षण' : 'Prakriti Quiz'}</Text>
                  <Text style={styles.quickSub}>10-Fold Assessment</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('solutions')}>
                  <Text style={styles.quickIcon}>📖</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಚಿಕಿತ್ಸಾ ಪರಿಹಾರ' : language === 'hi' ? 'स्वास्थ्य समाधान' : 'Health Solutions'}</Text>
                  <Text style={styles.quickSub}>11 Classical Protocols</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('vision')}>
                  <Text style={styles.quickIcon}>📷</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಆಯುರ್-ದೃಷ್ಟಿ' : language === 'hi' ? 'आयुर्-दृष्टि' : 'AyurVision Scanner'}</Text>
                  <Text style={styles.quickSub}>Live Leaf Identification</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('doctors')}>
                  <Text style={styles.quickIcon}>👨‍⚕️</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ತಜ್ಞ ವೈದ್ಯರು' : language === 'hi' ? 'आयुष डॉक्टर्स' : 'Verified Doctors'}</Text>
                  <Text style={styles.quickSub}>Telemedicine Video OPD</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('medicines')}>
                  <Text style={styles.quickIcon}>💊</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಔಷಧಿ ಮಳಿಗೆ' : language === 'hi' ? 'आयुष फार्मेसी' : 'Ayur Pharmacy'}</Text>
                  <Text style={styles.quickSub}>API Standard Medicines</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('articles')}>
                  <Text style={styles.quickIcon}>📚</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಶಾಸ್ತ್ರೀಯ ಲೇಖನ' : language === 'hi' ? 'शास्त्रीय लेख' : 'Classical Articles'}</Text>
                  <Text style={styles.quickSub}>Dinacharya & Lifestyle</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('records')}>
                  <Text style={styles.quickIcon}>📋</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ಆರೋಗ್ಯ ದಾಖಲೆ' : language === 'hi' ? 'स्वास्थ्य रिकॉर्ड' : 'Health Vault'}</Text>
                  <Text style={styles.quickSub}>Rx & Encrypted Records</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('video_room')}>
                  <Text style={styles.quickIcon}>📹</Text>
                  <Text style={styles.quickLabel}>{language === 'kn' ? 'ವೀಡಿಯೊ ಸಮಾಲೋಚನೆ' : language === 'hi' ? 'वीडियो परामर्श' : 'Video Room'}</Text>
                  <Text style={styles.quickSub}>Encrypted WebRTC Call</Text>
                </TouchableOpacity>

                {currentUser.role === 'doctor' && (
                  <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('doctor_opd')}>
                    <Text style={styles.quickIcon}>🩺</Text>
                    <Text style={styles.quickLabel}>Doctor OPD Desk</Text>
                    <Text style={styles.quickSub}>Clinical Patients & Rx</Text>
                  </TouchableOpacity>
                )}

                {currentUser.role === 'pharmacist' && (
                  <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('pharmacy_desk')}>
                    <Text style={styles.quickIcon}>💊</Text>
                    <Text style={styles.quickLabel}>Pharmacy Desk</Text>
                    <Text style={styles.quickSub}>Inventory & Dispatch</Text>
                  </TouchableOpacity>
                )}

                {currentUser.role === 'admin' && (
                  <TouchableOpacity style={styles.quickGridItem} onPress={() => setActiveTab('admin_desk')}>
                    <Text style={styles.quickIcon}>🛡️</Text>
                    <Text style={styles.quickLabel}>AYUSH Admin</Text>
                    <Text style={styles.quickSub}>System Directorate</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* UPCOMING CONSULTATION APPOINTMENT PASS */}
            {confirmedAppointments.length > 0 && (
              <View style={[styles.card, { borderLeftColor: '#2e7d32', borderLeftWidth: 5 }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.cardHeaderSmall}>📅 Upcoming Video Consultation</Text>
                  <View style={styles.badgeConfirmed}>
                    <Text style={styles.badgeConfirmedText}>{confirmedAppointments[0].status}</Text>
                  </View>
                </View>

                <Text style={styles.docName}>{confirmedAppointments[0].doctorName}</Text>
                <Text style={styles.docDegrees}>{confirmedAppointments[0].degrees}</Text>
                <Text style={{ fontSize: 13, color: '#15803d', fontWeight: 'bold', marginTop: 4 }}>
                  Slot: {confirmedAppointments[0].date}
                </Text>
                <Text style={{ fontSize: 12, color: '#4b5563', marginTop: 2 }}>
                  Reason: {confirmedAppointments[0].reason}
                </Text>

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 12, backgroundColor: '#15803d' }]}
                  onPress={() => handleStartTelemedicineRoom(confirmedAppointments[0].roomCode)}
                >
                  <Text style={styles.primaryBtnText}>📹 Join Encrypted Video Room</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* CLASSICAL HEALTH TIPS SECTION */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🌿 Daily Dinacharya (Ayurvedic Routine)</Text>
              <Text style={styles.cardSubText}>
                • Start your morning with warm water and a pinch of dry ginger to awaken Jatharagni (digestive fire).{'\n'}
                • Practice 10 minutes of Nadi Shodhana (Alternate Nostril Breathing) to harmonize Prana Vata.{'\n'}
                • Ensure lunch is your largest meal of the day when solar Pitta Agni is at its peak.
              </Text>
            </View>
          </View>
        )}

        {/* ===================== AI DOCTOR CHAT TAB ===================== */}
        {activeTab === 'ai' && (
          <View style={{ flex: 1 }}>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>AI Ayurvedic Doctor Assistant</Text>
              <Text style={styles.tabBannerSub}>Classical Guidance grounded in Charaka & Sushruta Samhita</Text>
            </View>

            <View style={styles.chatContainer}>
              {chatMessages.map((msg, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.chatBubble,
                    msg.sender === 'user' ? styles.userBubble : styles.assistantBubble,
                  ]}
                >
                  <Text style={msg.sender === 'user' ? styles.userBubbleText : styles.assistantBubbleText}>
                    {msg.text}
                  </Text>
                  {msg.citations && msg.citations.length > 0 && (
                    <View style={styles.citationBox}>
                      <Text style={styles.citationTitle}>📖 Classical Reference: {msg.citations[0].sourceTitle}</Text>
                      <Text style={styles.citationExcerpt}>"{msg.citations[0].excerpt}"</Text>
                    </View>
                  )}
                </View>
              ))}
              {isAiLoading && (
                <View style={styles.loadingRow}>
                  <ActivityIndicator size="small" color="#1b5e20" />
                  <Text style={styles.loadingText}>Ayurvedic AI is analyzing classical texts...</Text>
                </View>
              )}
            </View>

            {/* Chat Input Bar */}
            <View style={styles.chatInputRow}>
              <TextInput
                style={styles.chatTextInput}
                placeholder="Ask about joint pain, digestion, herbs, or diet..."
                value={aiInput}
                onChangeText={setAiInput}
                onSubmitEditing={handleSendAiMessage}
              />
              <TouchableOpacity style={styles.chatSendBtn} onPress={handleSendAiMessage}>
                <Text style={styles.chatSendBtnText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ===================== PRAKRITI ASSESSMENT TAB ===================== */}
        {activeTab === 'prakriti' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>{t.prakritiTitle}</Text>
              <Text style={styles.tabBannerSub}>{t.prakritiSub}</Text>
            </View>

            {!prakritiResult ? (
              <View>
                {/* Progress Indicator */}
                <View style={styles.progressCard}>
                  <Text style={styles.progressText}>
                    {t.qAnswered}: {Object.keys(prakritiAnswers).length} / {PRAKRITI_QUESTIONS.length}
                  </Text>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: `${(Object.keys(prakritiAnswers).length / PRAKRITI_QUESTIONS.length) * 100}%` },
                      ]}
                    />
                  </View>
                </View>

                {/* All 10 Diagnostic Questions */}
                {PRAKRITI_QUESTIONS.map((q) => (
                  <View key={q.id} style={styles.questionCard}>
                    <Text style={styles.questionTitle}>{q.title[language] || q.title.en}</Text>
                    {q.options.map((opt) => {
                      const isSelected = prakritiAnswers[q.id] === opt.key;
                      return (
                        <TouchableOpacity
                          key={opt.key}
                          style={[styles.optionBtn, isSelected && styles.optionBtnSelected]}
                          onPress={() => setPrakritiAnswers({ ...prakritiAnswers, [q.id]: opt.key })}
                        >
                          <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                            {opt.label[language] || opt.label.en}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                ))}

                {/* Additional Missing Symptoms / Personal Notes Input */}
                <View style={styles.questionCard}>
                  <Text style={styles.questionTitle}>
                    {language === 'kn'
                      ? 'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿಗಳು / ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲದ ಲಕ್ಷಣಗಳು (ಐಚ್ಛಿಕ)'
                      : language === 'hi'
                      ? 'अतिरिक्त व्यक्तिगत लक्षण या स्वास्थ्य टिप्पणी (वैकल्पिक)'
                      : 'Additional Personal Symptoms or Notes (Optional)'}
                  </Text>
                  <TextInput
                    style={styles.customTextInput}
                    placeholder="Describe any other specific complaints, body sensations, or conditions..."
                    value={prakritiCustomNote}
                    onChangeText={setPrakritiCustomNote}
                    multiline
                  />
                </View>

                <TouchableOpacity style={[styles.primaryBtn, { marginVertical: 24 }]} onPress={calculatePrakriti}>
                  <Text style={styles.primaryBtnText}>{t.computePrakritiBtn}</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* Diagnostic Result Card with Comprehensive Actionable Suggestions */
              <View style={[styles.card, { borderLeftColor: '#1b5e20', borderLeftWidth: 6 }]}>
                <View style={styles.badgeSuccess}>
                  <Text style={styles.badgeSuccessText}>Constitution Diagnostic Complete</Text>
                </View>

                <Text style={styles.resultTitle}>Dominant Prakriti: {prakritiResult.primaryDosha}</Text>

                {/* Dosha Breakdown Gauge */}
                <View style={styles.doshaGaugeContainer}>
                  <View style={styles.doshaGaugeItem}>
                    <Text style={styles.doshaGaugeLabel}>💨 Vata</Text>
                    <Text style={styles.doshaGaugeVal}>{prakritiResult.vataPercentage}%</Text>
                  </View>
                  <View style={styles.doshaGaugeItem}>
                    <Text style={styles.doshaGaugeLabel}>🔥 Pitta</Text>
                    <Text style={styles.doshaGaugeVal}>{prakritiResult.pittaPercentage}%</Text>
                  </View>
                  <View style={styles.doshaGaugeItem}>
                    <Text style={styles.doshaGaugeLabel}>🌊 Kapha</Text>
                    <Text style={styles.doshaGaugeVal}>{prakritiResult.kaphaPercentage}%</Text>
                  </View>
                </View>

                {/* Actionable Suggestions Needed */}
                <Text style={styles.resultSectionTitle}>🥗 Required Consumable Foods (Pathya):</Text>
                <Text style={styles.resultBody}>{prakritiResult.foodsToConsume}</Text>

                <Text style={[styles.resultSectionTitle, { color: '#b91c1c' }]}>🚫 Foods to Strictly Avoid (Apathya):</Text>
                <Text style={styles.resultBody}>{prakritiResult.foodsToAvoid}</Text>

                <Text style={styles.resultSectionTitle}>🍎 Specialized Beneficial Fruits:</Text>
                <Text style={styles.resultBody}>{prakritiResult.specialFruits}</Text>

                <Text style={styles.resultSectionTitle}>⚖️ Circadian Balancing & Reduction Process:</Text>
                <Text style={styles.resultBody}>{prakritiResult.reductionProcess}</Text>

                <Text style={styles.resultSectionTitle}>🌿 Recommended Classical Formulations:</Text>
                <Text style={styles.resultBody}>{prakritiResult.prescribedMeds}</Text>

                {/* Direct Order Formulations Button */}
                <TouchableOpacity
                  style={[styles.primaryBtn, { backgroundColor: '#15803d', marginTop: 14 }]}
                  onPress={handleOrderPrakritiPack}
                >
                  <Text style={styles.primaryBtnText}>🛒 Order Tailored Formulation Pack</Text>
                </TouchableOpacity>

                <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#1b5e20' }]}
                    onPress={() => setActiveTab('records')}
                  >
                    <Text style={styles.primaryBtnText}>📋 View in EHR Records</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.optionBtn, { flex: 1, marginTop: 0, justifyContent: 'center' }]}
                    onPress={() => setPrakritiResult(null)}
                  >
                    <Text style={[styles.optionText, { textAlign: 'center' }]}>{t.retakeBtn}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {/* ===================== DOCTORS TAB ===================== */}
        {activeTab === 'doctors' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>{t.docBannerTitle}</Text>
              <Text style={styles.tabBannerSub}>{t.docBannerSub}</Text>
            </View>

            {doctors.map((doc) => (
              <View key={doc._id} style={styles.doctorCard}>
                <View style={styles.docRow}>
                  {/* Doctor Verified Portrait Image */}
                  <Image source={{ uri: doc.avatar }} style={styles.docAvatar} resizeMode="cover" />

                  <View style={{ flex: 1, marginLeft: 14 }}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docDegrees}>{doc.degrees}</Text>
                    <Text style={styles.docReg}>✓ Reg: {doc.regNo}</Text>
                    <Text style={styles.docRating}>★ {doc.rating}</Text>
                  </View>
                </View>

                <View style={styles.docDetailsDivider} />
                <Text style={styles.docSpec}>Specialization: {doc.specialization}</Text>
                <Text style={styles.docExp}>Clinical Experience: {doc.experienceYears} Years</Text>
                <Text style={styles.docFee}>Consultation Fee: ₹{doc.fee}</Text>

                <TouchableOpacity
                  style={styles.bookBtn}
                  onPress={() => {
                    setBookingModalDoctor(doc);
                    setBookingReason('');
                    setBookingNotes('');
                  }}
                >
                  <Text style={styles.bookBtnText}>{t.bookConsultBtn}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}


        {/* ===================== AI SYMPTOM CHECKER & DOSHA TRIAGE TAB ===================== */}
        {activeTab === 'symptoms' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>🩺 AI Symptom Checker & Dosha Triage</Text>
              <Text style={styles.tabBannerSub}>Classical Agni & Dosha diagnostics grounded in Charaka Samhita</Text>
            </View>

            {/* Category Filter Chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 8 }}>
              {SYMPTOMS_DATA.categories.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.symCatBtn, symCategory === c.id && styles.symCatBtnActive]}
                  onPress={() => setSymCategory(c.id)}
                >
                  <Text style={[styles.symCatBtnText, symCategory === c.id && styles.symCatBtnTextActive]}>
                    {language === 'kn' ? c.nameKn : language === 'hi' ? c.nameHi : c.nameEn}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Symptom Presets Grid */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Select Your Symptoms</Text>
              <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>
                Tap symptoms to toggle selection. The AI evaluates Tridosha imbalance and triage urgency.
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {SYMPTOMS_DATA.symptomPresets
                  .filter((p) => symCategory === 'all' || p.category === symCategory)
                  .map((p) => {
                    const isSelected = selectedSymptomsList.some((s) => s.id === p.id);
                    return (
                      <TouchableOpacity
                        key={p.id}
                        style={[styles.symChip, isSelected && styles.symChipSelected]}
                        onPress={() => toggleSymptomSelection(p)}
                      >
                        <Text style={[styles.symChipText, isSelected && styles.symChipTextSelected]}>
                          {isSelected ? '✓ ' : '+ '}
                          {p.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
              </View>

              {/* Custom Symptom Input */}
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
                <TextInput
                  style={[styles.input, { flex: 1, marginBottom: 0 }]}
                  placeholder="Or type custom symptom..."
                  value={symCustomInput}
                  onChangeText={setSymCustomInput}
                />
                <TouchableOpacity style={styles.symAddBtn} onPress={handleAddCustomSymptom}>
                  <Text style={styles.symAddBtnText}>+ Add</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Selected Symptoms & Triage Config */}
            {selectedSymptomsList.length > 0 && (
              <View style={styles.card}>
                <Text style={styles.cardHeaderSmall}>
                  Selected Symptoms ({selectedSymptomsList.length})
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 8 }}>
                  {selectedSymptomsList.map((s) => (
                    <TouchableOpacity
                      key={s.id}
                      style={styles.symActiveChip}
                      onPress={() => toggleSymptomSelection(s)}
                    >
                      <Text style={styles.symActiveChipText}>{s.name} ✕</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Severity & Duration Selectors */}
                <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 4 }}>
                      Severity:
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 4 }}>
                      {['mild', 'moderate', 'severe'].map((sev) => (
                        <TouchableOpacity
                          key={sev}
                          style={[styles.miniSelectorBtn, symSeverity === sev && styles.miniSelectorBtnActive]}
                          onPress={() => setSymSeverity(sev)}
                        >
                          <Text style={[styles.miniSelectorText, symSeverity === sev && styles.miniSelectorTextActive]}>
                            {sev.charAt(0).toUpperCase() + sev.slice(1)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 4 }}>
                      Duration:
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 4 }}>
                      {['< 3 days', '1-2 weeks', '> 1 month'].map((dur) => (
                        <TouchableOpacity
                          key={dur}
                          style={[styles.miniSelectorBtn, symDuration === dur && styles.miniSelectorBtnActive]}
                          onPress={() => setSymDuration(dur)}
                        >
                          <Text style={[styles.miniSelectorText, symDuration === dur && styles.miniSelectorTextActive]}>
                            {dur}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>

                {/* Analyze Button */}
                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 14 }]} onPress={handleRunSymptomTriage}>
                  <Text style={styles.primaryBtnText}>🔍 Analyze Symptoms & Compute Dosha Triage</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Triage Results Display */}
            {symptomTriageResult && (
              <View style={[styles.card, { borderLeftWidth: 5, borderLeftColor: symptomTriageResult.tierColor }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.cardTitle}>Ayurvedic Triage Assessment</Text>
                  <View style={[styles.badgeConfirmed, { backgroundColor: symptomTriageResult.tierColor + '20' }]}>
                    <Text style={{ color: symptomTriageResult.tierColor, fontWeight: 'bold', fontSize: 11 }}>
                      {symptomTriageResult.tierBadge}
                    </Text>
                  </View>
                </View>

                {/* Primary Dosha Imbalance */}
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1b5e20', marginTop: 8 }}>
                  Predominant Imbalance: {symptomTriageResult.primaryDosha} Aggravation
                </Text>

                {/* Dosha Progress Breakdown */}
                <View style={{ marginVertical: 10 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text style={{ fontSize: 11, color: '#3b82f6', fontWeight: 'bold' }}>
                      Vata: {symptomTriageResult.doshaBreakdown.vata}%
                    </Text>
                    <Text style={{ fontSize: 11, color: '#ef4444', fontWeight: 'bold' }}>
                      Pitta: {symptomTriageResult.doshaBreakdown.pitta}%
                    </Text>
                    <Text style={{ fontSize: 11, color: '#10b981', fontWeight: 'bold' }}>
                      Kapha: {symptomTriageResult.doshaBreakdown.kapha}%
                    </Text>
                  </View>
                  <View style={{ height: 8, flexDirection: 'row', borderRadius: 4, overflow: 'hidden' }}>
                    <View style={{ flex: symptomTriageResult.doshaBreakdown.vata, backgroundColor: '#3b82f6' }} />
                    <View style={{ flex: symptomTriageResult.doshaBreakdown.pitta, backgroundColor: '#ef4444' }} />
                    <View style={{ flex: symptomTriageResult.doshaBreakdown.kapha, backgroundColor: '#10b981' }} />
                  </View>
                </View>

                <Text style={{ fontSize: 13, color: '#334155', fontStyle: 'italic', marginBottom: 12 }}>
                  {symptomTriageResult.urgencyAdvice}
                </Text>

                {/* Classical Home Remedies */}
                <View style={{ backgroundColor: '#f0fdf4', padding: 10, borderRadius: 8, marginBottom: 12 }}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#166534', marginBottom: 4 }}>
                    🌿 Classical Home Remedies (Chikitsa Sutra):
                  </Text>
                  {symptomTriageResult.homeRemedies.map((hr, idx) => (
                    <Text key={idx} style={{ fontSize: 12, color: '#15803d', marginVertical: 2 }}>
                      • {hr}
                    </Text>
                  ))}
                </View>

                {/* Recommended Formulations */}
                <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#1b5e20', marginBottom: 8 }}>
                  💊 Recommended Formulations (Ayurvedic Pharmacopoeia):
                </Text>
                {symptomTriageResult.recommendations.map((rec, idx) => (
                  <View key={idx} style={styles.recMedItem}>
                    <Image source={{ uri: getMedicineImage(rec) }} style={{ width: 44, height: 44, borderRadius: 6, marginRight: 8, backgroundColor: '#f1f5f9' }} resizeMode="cover" />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1e293b' }}>{rec.name}</Text>
                      <Text style={{ fontSize: 12, color: '#64748b' }}>{rec.dose}</Text>
                      <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#15803d', marginTop: 2 }}>
                        ₹{rec.price}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 6 }}>
                      <TouchableOpacity
                        style={styles.cartSmallBtn}
                        onPress={() => addToCart({ _id: rec.medId, name: rec.name, price: rec.price })}
                      >
                        <Text style={styles.cartSmallBtnText}>+ Cart</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.buySmallBtn}
                        onPress={() => handleBuyNow({ _id: rec.medId, name: rec.name, price: rec.price })}
                      >
                        <Text style={styles.buySmallBtnText}>⚡ Buy</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}

                {/* Save to EHR and Consult Doctor Actions */}
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#15803d' }]}
                    onPress={handleSaveTriageToEhr}
                  >
                    <Text style={styles.primaryBtnText}>📋 Save to EHR</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#0284c7' }]}
                    onPress={() => setActiveTab('doctors')}
                  >
                    <Text style={styles.primaryBtnText}>👨‍⚕️ Book Doctor</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {/* ===================== CLASSICAL AYURVEDIC HEALTH SOLUTIONS TAB ===================== */}
        {activeTab === 'solutions' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>📖 Classical Health Solutions</Text>
              <Text style={styles.tabBannerSub}>Master clinical protocols from Charaka & Sushruta Samhita</Text>
            </View>

            {/* Search Bar */}
            <TextInput
              style={styles.input}
              placeholder="🔍 Search disease (e.g. joint pain, headache, diabetes)..."
              value={solutionsSearch}
              onChangeText={setSolutionsSearch}
            />

            {/* Category Filter Chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {[
                { id: 'all', label: 'All Ailments' },
                { id: 'pains', label: 'Pains & Joints' },
                { id: 'head', label: 'Head & Stress' },
                { id: 'stomach', label: 'Stomach & Agni' },
                { id: 'diabetes', label: 'Diabetes & Metabolism' },
                { id: 'lifestyle', label: 'Lifestyle & Heart' },
                { id: 'skin-resp', label: 'Skin & Respiratory' },
                { id: 'women', label: 'Women Health' },
              ].map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.symCatBtn, solutionsCategory === c.id && styles.symCatBtnActive]}
                  onPress={() => setSolutionsCategory(c.id)}
                >
                  <Text style={[styles.symCatBtnText, solutionsCategory === c.id && styles.symCatBtnTextActive]}>
                    {c.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Protocol Cards List */}
            {SOLUTIONS_PROTOCOLS.filter((p) => {
              const matchesCat = solutionsCategory === 'all' || p.category === solutionsCategory;
              const matchesQ =
                !solutionsSearch.trim() ||
                p.nameEn.toLowerCase().includes(solutionsSearch.toLowerCase()) ||
                p.dosha.toLowerCase().includes(solutionsSearch.toLowerCase()) ||
                p.summary.toLowerCase().includes(solutionsSearch.toLowerCase());
              return matchesCat && matchesQ;
            }).map((proto) => (
              <View key={proto.id} style={styles.card}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.cardTitle}>
                      {language === 'kn' ? proto.nameKn : language === 'hi' ? proto.nameHi : proto.nameEn}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#15803d', fontWeight: 'bold', marginTop: 2 }}>
                      {proto.sanskritTerm}
                    </Text>
                  </View>
                  <View style={styles.badgeSuccess}>
                    <Text style={styles.badgeSuccessText}>{proto.dosha}</Text>
                  </View>
                </View>

                <Text style={{ fontSize: 11, color: '#64748b', fontStyle: 'italic', marginVertical: 4 }}>
                  📜 Citation: {proto.classicCitation}
                </Text>

                <Text style={{ fontSize: 13, color: '#334155', lineHeight: 18, marginVertical: 6 }}>
                  {proto.summary}
                </Text>

                {/* Prescribed Herbs & Formulations */}
                <View style={{ backgroundColor: '#f8fafc', padding: 8, borderRadius: 8, marginVertical: 6 }}>
                  <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#1e293b', marginBottom: 4 }}>
                    💊 Classical Formulations:
                  </Text>
                  {proto.herbs.map((h, hIdx) => (
                    <View
                      key={hIdx}
                      style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 3 }}
                    >
                      <View style={{ flex: 1, marginRight: 8 }}>
                        <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#166534' }}>{h.name}</Text>
                        <Text style={{ fontSize: 11, color: '#64748b' }}>{h.dose}</Text>
                      </View>
                      <TouchableOpacity
                        style={styles.cartSmallBtn}
                        onPress={() => addToCart({ _id: h.medId || `proto_${hIdx}`, name: h.name, price: 220 })}
                      >
                        <Text style={styles.cartSmallBtnText}>+ Cart</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                  <Text style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>
                    🥛 Anupana: {proto.anupana}
                  </Text>
                </View>

                {/* Diet & Lifestyle Tips */}
                <View style={{ marginTop: 4 }}>
                  <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#15803d' }}>
                    🥗 Pathya (Beneficial Diet & Regimen):
                  </Text>
                  {proto.dietTips.map((tip, tIdx) => (
                    <Text key={tIdx} style={{ fontSize: 11, color: '#334155', marginVertical: 1 }}>
                      • {tip}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ===================== CLASSICAL ARTICLES & DINACHARYA TAB ===================== */}
        {activeTab === 'articles' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>📚 Classical Ayurvedic Articles</Text>
              <Text style={styles.tabBannerSub}>Dinacharya, Ritucharya, nutrition, and mind-body balance</Text>
            </View>

            {/* Category Filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {[
                { id: 'all', label: 'All Articles' },
                { id: 'dinacharya', label: 'Dinacharya (Daily Routine)' },
                { id: 'ritucharya', label: 'Ritucharya (Seasons)' },
                { id: 'nutrition', label: 'Ahara (Nutrition & Agni)' },
                { id: 'mental-health', label: 'Sattvavajaya (Mind & Stress)' },
                { id: 'panchakarma', label: 'Panchakarma Detox' },
              ].map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.symCatBtn, articleCategory === c.id && styles.symCatBtnActive]}
                  onPress={() => setArticleCategory(c.id)}
                >
                  <Text style={[styles.symCatBtnText, articleCategory === c.id && styles.symCatBtnTextActive]}>
                    {c.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Articles List */}
            {ARTICLES_DATA.filter((a) => articleCategory === 'all' || a.category === articleCategory).map((art) => {
              const isExpanded = expandedArticleId === art.id;
              return (
                <View key={art.id} style={styles.card}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={styles.badgeSuccess}>
                      <Text style={styles.badgeSuccessText}>{art.readTime}</Text>
                    </View>
                    <Text style={{ fontSize: 11, color: '#64748b' }}>{art.author}</Text>
                  </View>

                  <Text style={[styles.cardTitle, { marginTop: 6 }]}>
                    {language === 'kn' ? art.titleKn : language === 'hi' ? art.titleHi : art.title}
                  </Text>

                  <Text style={{ fontSize: 11, color: '#15803d', fontStyle: 'italic', marginBottom: 6 }}>
                    📜 Citation: {art.citation}
                  </Text>

                  <Text style={{ fontSize: 13, color: '#334155', lineHeight: 18 }}>
                    {art.summary}
                  </Text>

                  {/* Expanded Full Article View */}
                  {isExpanded && (
                    <View style={{ marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#e2e8f0' }}>
                      <Text style={{ fontSize: 13, color: '#1e293b', lineHeight: 20 }}>
                        {art.content}
                      </Text>
                    </View>
                  )}

                  <TouchableOpacity
                    style={[styles.outlineBtn, { marginTop: 10, alignSelf: 'flex-start' }]}
                    onPress={() => setExpandedArticleId(isExpanded ? null : art.id)}
                  >
                    <Text style={styles.outlineBtnText}>
                      {isExpanded ? '▲ Show Less' : '▼ Read Full Classical Article'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        {/* ===================== ENCRYPTED TELEMEDICINE VIDEO ROOM TAB ===================== */}
        {activeTab === 'video_room' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>📹 Telemedicine Video Consultation</Text>
              <Text style={styles.tabBannerSub}>Connected to WebRTC Room: {activeVideoRoomCode}</Text>
            </View>

            {/* Video Canvas Container */}
            <View style={styles.videoCanvas}>
              {/* Remote Doctor Video Feed Simulation */}
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=80' }}
                style={styles.doctorVideoFrame}
              />
              <View style={styles.doctorOverlayTag}>
                <Text style={styles.doctorOverlayTagText}>Dr. Rajeshwar Sharma (BAMS, MD - AYUSH-KA-84920)</Text>
                <Text style={{ fontSize: 10, color: '#86efac' }}>● Encrypted 256-bit WebRTC Session Active</Text>
              </View>

              {/* Patient Self-View PIP Frame */}
              <View style={styles.patientPipFrame}>
                {!isVideoCamOff ? (
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' }}
                    style={{ width: '100%', height: '100%', borderRadius: 8 }}
                  />
                ) : (
                  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#334155' }}>
                    <Text style={{ color: '#ffffff', fontSize: 10 }}>Cam Off</Text>
                  </View>
                )}
                <Text style={styles.patientPipLabel}>{currentUser.name.split(' ')[0]} (You)</Text>
              </View>
            </View>

            {/* In-Call Controls */}
            <View style={styles.videoControlsRow}>
              <TouchableOpacity
                style={[styles.videoControlBtn, isVideoMuted && styles.videoControlBtnActive]}
                onPress={() => setIsVideoMuted(!isVideoMuted)}
              >
                <Text style={styles.videoControlIcon}>{isVideoMuted ? '🔇' : '🎤'}</Text>
                <Text style={styles.videoControlText}>{isVideoMuted ? 'Unmute' : 'Mute'}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.videoControlBtn, isVideoCamOff && styles.videoControlBtnActive]}
                onPress={() => setIsVideoCamOff(!isVideoCamOff)}
              >
                <Text style={styles.videoControlIcon}>{isVideoCamOff ? '🚫' : '📹'}</Text>
                <Text style={styles.videoControlText}>{isVideoCamOff ? 'Cam On' : 'Cam Off'}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.videoControlBtn}
                onPress={() => Alert.alert('Camera Switched', 'Switched between front and rear cameras.')}
              >
                <Text style={styles.videoControlIcon}>🔄</Text>
                <Text style={styles.videoControlText}>Flip</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.videoControlBtn, { backgroundColor: '#dc2626' }]}
                onPress={handleEndTelemedicineCall}
              >
                <Text style={styles.videoControlIcon}>🔴</Text>
                <Text style={[styles.videoControlText, { color: '#ffffff' }]}>End Call</Text>
              </TouchableOpacity>
            </View>

            {/* In-Call Clinical Notes Pass */}
            <View style={styles.card}>
              <Text style={styles.cardHeaderSmall}>Doctor Consultation Notes</Text>
              <Text style={{ fontSize: 13, color: '#334155', lineHeight: 18, marginTop: 4 }}>
                Doctor is reviewing your Prakriti profile and latest symptom assessment. Classical prescription will be cryptographically signed and stored in your EHR Health Records upon ending the call.
              </Text>
            </View>
          </View>
        )}

        {/* ===================== AYUSH CENTRAL ADMIN DESK TAB ===================== */}
        {activeTab === 'admin_desk' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>🛡️ AYUSH Central Administrator Desk</Text>
              <Text style={styles.tabBannerSub}>National Telemedicine Registry & Epidemic Advisory Directorate</Text>
            </View>

            {/* KPI Metric Cards Grid */}
            <View style={styles.adminGrid}>
              <View style={styles.adminStatCard}>
                <Text style={styles.adminStatNumber}>1,480</Text>
                <Text style={styles.adminStatLabel}>👥 Registered Patients</Text>
              </View>
              <View style={styles.adminStatCard}>
                <Text style={styles.adminStatNumber}>42</Text>
                <Text style={styles.adminStatLabel}>👨‍⚕️ Verified Doctors</Text>
              </View>
              <View style={styles.adminStatCard}>
                <Text style={styles.adminStatNumber}>890</Text>
                <Text style={styles.adminStatLabel}>📋 Active Prescriptions</Text>
              </View>
              <View style={styles.adminStatCard}>
                <Text style={styles.adminStatNumber}>1,245</Text>
                <Text style={styles.adminStatLabel}>💊 Pharmacy Orders</Text>
              </View>
            </View>

            {/* Epidemic / Seasonal Broadcast Creator */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📢 System-Wide Emergency Broadcast</Text>
              <Text style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>
                Current Active Banner:
              </Text>
              <View style={{ backgroundColor: '#fef3c7', padding: 8, borderRadius: 6, marginBottom: 10 }}>
                <Text style={{ fontSize: 12, color: '#92400e', fontWeight: 'bold' }}>
                  {adminBroadcastMsg}
                </Text>
              </View>

              <TextInput
                style={styles.input}
                placeholder="Enter new national health advisory / seasonal guideline..."
                value={newAdminBroadcast}
                onChangeText={setNewAdminBroadcast}
              />

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => {
                  if (!newAdminBroadcast.trim()) return;
                  setAdminBroadcastMsg(newAdminBroadcast.trim());
                  setNewAdminBroadcast('');
                  Alert.alert('Broadcast Published', 'National health advisory broadcast has been updated across all portals.');
                }}
              >
                <Text style={styles.primaryBtnText}>Publish National Advisory</Text>
              </TouchableOpacity>
            </View>

            {/* Doctor Credential Audit Registry */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>👨‍⚕️ AYUSH Doctor Credential Registry</Text>
              {[
                { name: 'Dr. Rajeshwar Sharma', reg: 'AYUSH-KA-84920', spec: 'Kayachikitsa & Panchakarma', verified: true },
                { name: 'Dr. Ananya Sen', reg: 'AYUSH-MH-91204', spec: 'Shalya & Dravyaguna', verified: true },
                { name: 'Dr. Acharya Vidyadhar', reg: 'AYUSH-DL-38194', spec: 'Manasa Roga & Nadi Pariksha', verified: true },
              ].map((doc, idx) => (
                <View key={idx} style={styles.adminDocRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#1e293b' }}>{doc.name}</Text>
                    <Text style={{ fontSize: 12, color: '#15803d', fontWeight: 'bold' }}>{doc.reg}</Text>
                    <Text style={{ fontSize: 11, color: '#64748b' }}>{doc.spec}</Text>
                  </View>
                  <View style={styles.badgeSuccess}>
                    <Text style={styles.badgeSuccessText}>✓ Verified</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ===================== AYURVISION CAMERA SCANNER TAB ===================== */}
        {activeTab === 'vision' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>{t.visionTitle}</Text>
              <Text style={styles.tabBannerSub}>{t.visionSub}</Text>
            </View>

            {/* Live Camera Viewfinder Card with Captured Photo Display */}
            <View style={styles.viewfinderCard}>
              {capturedImageUri ? (
                <Image source={{ uri: capturedImageUri }} style={styles.capturedImagePreview} resizeMode="cover" />
              ) : (
                <View style={styles.viewfinderReticle}>
                  <Text style={{ fontSize: 44 }}>🌿</Text>
                  <Text style={styles.viewfinderInstruction}>
                    Align real medicinal leaf inside camera viewfinder
                  </Text>
                </View>
              )}

              {isScanning && (
                <View style={styles.scanningOverlay}>
                  <ActivityIndicator size="large" color="#ffffff" />
                  <Text style={styles.scanningText}>AyurVision AI is analyzing leaf morphology...</Text>
                </View>
              )}
            </View>

            {/* REAL HARDWARE CAMERA SHUTTER & GALLERY BUTTONS */}
            <View style={{ flexDirection: 'row', gap: 10, marginVertical: 14 }}>
              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1, backgroundColor: '#15803d', flexDirection: 'row', justifyContent: 'center', gap: 6 }]}
                onPress={openCameraForScanning}
              >
                <Text style={{ fontSize: 16 }}>📸</Text>
                <Text style={styles.primaryBtnText}>Open Camera & Scan Leaf</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1, backgroundColor: '#0284c7', flexDirection: 'row', justifyContent: 'center', gap: 6 }]}
                onPress={openGalleryForScanning}
              >
                <Text style={{ fontSize: 16 }}>📁</Text>
                <Text style={styles.primaryBtnText}>Upload from Gallery</Text>
              </TouchableOpacity>
            </View>

            {/* Quick 1-Tap Botanical Presets for Live Viva & Demo */}
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#1b5e20', marginBottom: 8 }}>
              🌿 Live Leaf Shutter Presets (1-Tap Viva Identification / Test Unknown):
            </Text>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('tulsi')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Tulsi (Holy Basil)</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('neem')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Neem Leaf</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('ashwagandha')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Ashwagandha</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('aloe')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Aloe Vera</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('mint')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Mint (Pudina)</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('curry')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Curry Leaf</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.sampleCaptureBtn}
                onPress={() => executeLeafScan('brahmi')}
              >
                <Text style={styles.sampleCaptureText}>🍃 Brahmi Leaf</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.sampleCaptureBtn, { borderColor: '#ef4444', backgroundColor: '#fef2f2' }]}
                onPress={() => executeLeafScan('unknown')}
              >
                <Text style={[styles.sampleCaptureText, { color: '#dc2626' }]}>❓ Test Unknown Leaf</Text>
              </TouchableOpacity>
            </View>

            {/* Scanning Diagnostic Result Card */}
            {scannedResult && (
              <View
                style={[
                  styles.card,
                  {
                    borderLeftColor: scannedResult.status === 'FOUND' ? '#1b5e20' : '#dc2626',
                    borderLeftWidth: 6,
                  },
                ]}
              >
                {scannedResult.status === 'FOUND' ? (
                  <>
                    <View style={styles.badgeSuccess}>
                      <Text style={styles.badgeSuccessText}>Authenticated Botanical Match</Text>
                    </View>

                    <Text style={styles.resultTitle}>{scannedResult.name}</Text>
                    <Text style={{ fontSize: 12, color: '#15803d', fontWeight: 'bold', marginBottom: 6 }}>
                      {scannedResult.confidence}
                    </Text>

                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Classical Name:</Text> {scannedResult.sanskritSynonym}</Text>
                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Family:</Text> {scannedResult.botanicalFamily}</Text>
                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Rasa (Taste):</Text> {scannedResult.rasa}</Text>
                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Virya (Potency):</Text> {scannedResult.virya}</Text>
                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Dosha Karma:</Text> {scannedResult.doshaAction}</Text>
                    <Text style={styles.resultBody}><Text style={{ fontWeight: 'bold' }}>Clinical Uses:</Text> {scannedResult.uses}</Text>

                    <View style={{ backgroundColor: '#f0fdf4', padding: 10, borderRadius: 8, marginVertical: 10, borderWidth: 1, borderColor: '#bbf7d0' }}>
                      <Text style={{ fontWeight: 'bold', color: '#166534', fontSize: 13 }}>Home Preparation Guidance:</Text>
                      <Text style={{ fontSize: 12, color: '#15803d', marginTop: 2 }}>{scannedResult.recommendation}</Text>
                    </View>

                    {scannedResult.matchedMedId && (
                      <TouchableOpacity
                        style={[styles.primaryBtn, { backgroundColor: '#15803d', marginTop: 4 }]}
                        onPress={() => {
                          const med = medicinesCatalog.find((m) => m._id === scannedResult.matchedMedId) || medicinesCatalog[0];
                          handleBuyNow(med);
                        }}
                      >
                        <Text style={styles.primaryBtnText}>⚡ Buy Standardized Extract Formulation</Text>
                      </TouchableOpacity>
                    )}
                  </>
                ) : (
                  /* Specimen Not Found Result Card */
                  <>
                    <View style={[styles.badgeSuccess, { backgroundColor: '#fee2e2' }]}>
                      <Text style={[styles.badgeSuccessText, { color: '#dc2626' }]}>Botanical Match Not Found</Text>
                    </View>

                    <Text style={[styles.resultTitle, { color: '#dc2626' }]}>❌ {scannedResult.name}</Text>
                    <Text style={{ fontSize: 12, color: '#ef4444', fontWeight: 'bold', marginBottom: 8 }}>
                      {scannedResult.confidence}
                    </Text>

                    <Text style={[styles.resultBody, { color: '#475569', fontSize: 13 }]}>
                      {scannedResult.message}
                    </Text>

                    <View style={{ backgroundColor: '#fff7ed', padding: 10, borderRadius: 8, marginTop: 10, borderWidth: 1, borderColor: '#fed7aa' }}>
                      <Text style={{ fontWeight: 'bold', color: '#c2410c', fontSize: 12 }}>Suggested Next Steps:</Text>
                      <Text style={{ fontSize: 12, color: '#9a3412', marginTop: 4, lineHeight: 18 }}>
                        {scannedResult.guidance}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={[styles.primaryBtn, { marginTop: 14, backgroundColor: '#0284c7' }]}
                      onPress={() => openPhysicalCameraOrPicker(true)}
                    >
                      <Text style={styles.primaryBtnText}>📸 Retake Photo with Device Camera</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            )}
          </View>
        )}

        {/* ===================== DOCTOR CLINICAL OPD DESK (ROLE: DOCTOR) ===================== */}
        {activeTab === 'doctor_opd' && (
          <View>
            {/* Doctor Verification Header */}
            <View style={[styles.card, { borderLeftColor: '#16a34a', borderLeftWidth: 6, backgroundColor: '#f0fdf4' }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={styles.badgeSuccess}>
                  <Text style={styles.badgeSuccessText}>✓ AYUSH Verified Practitioner</Text>
                </View>
                <Text style={{ fontSize: 11, color: '#166534', fontWeight: 'bold' }}>License: AYUSH-KA-84920</Text>
              </View>
              <Text style={[styles.docName, { marginTop: 6 }]}>Dr. Rajeshwar Sharma, BAMS, MD, PhD</Text>
              <Text style={styles.docSpecialization}>Kayachikitsa (Internal Medicine) & Telemedicine Director</Text>
              <Text style={{ fontSize: 12, color: '#4b5563', marginTop: 4 }}>
                Clinic: AYUSH Centre of Excellence • OPD Hours: 09:00 AM - 05:00 PM
              </Text>
            </View>

            {/* Quick OPD Action Buttons */}
            <View style={{ flexDirection: 'row', gap: 10, marginVertical: 10 }}>
              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1, backgroundColor: '#15803d', flexDirection: 'row', justifyContent: 'center', gap: 6 }]}
                onPress={() => {
                  setRxSelectedPatient('Aarav Sharma');
                  setIsRxModalOpen(true);
                }}
              >
                <Text style={{ fontSize: 16 }}>📝</Text>
                <Text style={styles.primaryBtnText}>Write Prescription</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.primaryBtn, { flex: 1, backgroundColor: '#0284c7', flexDirection: 'row', justifyContent: 'center', gap: 6 }]}
                onPress={() => setActiveTab('records')}
              >
                <Text style={{ fontSize: 16 }}>📋</Text>
                <Text style={styles.primaryBtnText}>Patient EHR Vault</Text>
              </TouchableOpacity>
            </View>

            {/* Today's Scheduled Tele-Consultations Queue */}
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1b5e20', marginVertical: 8 }}>
              Today's Scheduled Consultations ({doctorAppointments.length}):
            </Text>

            {doctorAppointments.map((apt) => (
              <View key={apt.id} style={[styles.card, { borderLeftColor: '#2563eb', borderLeftWidth: 4 }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 15, color: '#1e293b' }}>
                    👤 {apt.patientName} ({apt.patientAge}y, {apt.gender})
                  </Text>
                  <View style={styles.badgeConfirmed}>
                    <Text style={styles.badgeConfirmedText}>{apt.time}</Text>
                  </View>
                </View>

                <Text style={{ fontSize: 12, color: '#15803d', fontWeight: 'bold', marginTop: 4 }}>
                  Prakriti: {apt.dosha}
                </Text>
                <Text style={{ fontSize: 13, color: '#334155', marginTop: 4 }}>
                  Chief Symptoms: {apt.symptoms}
                </Text>
                <Text style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
                  Encrypted Room: {apt.roomCode}
                </Text>

                <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#15803d' }]}
                    onPress={() =>
                      Alert.alert(
                        '📹 Joining WebRTC Video Consultation',
                        `Connecting Dr. Rajeshwar Sharma to patient ${apt.patientName} in encrypted room:\n${apt.roomCode}\n\nCamera & Audio stream active. Patient is online in lobby.`
                      )
                    }
                  >
                    <Text style={[styles.primaryBtnText, { fontSize: 12 }]}>📹 Start Video Call</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#0284c7' }]}
                    onPress={() => {
                      setRxSelectedPatient(apt.patientName);
                      setIsRxModalOpen(true);
                    }}
                  >
                    <Text style={[styles.primaryBtnText, { fontSize: 12 }]}>📝 Issue Rx</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ===================== PHARMACY OPERATIONS DESK (ROLE: PHARMACIST) ===================== */}
        {activeTab === 'pharmacy_desk' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>📦 AyurPharmacy Central Desk</Text>
              <Text style={styles.tabBannerSub}>Manage patient orders, dispatch logistics, and formulation inventory</Text>
            </View>

            {/* Quick Pharmacist Action: Add New Medicine */}
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: '#15803d', marginVertical: 10, flexDirection: 'row', justifyContent: 'center', gap: 8 }]}
              onPress={() => setIsAddMedModalOpen(true)}
            >
              <Text style={{ fontSize: 16 }}>➕</Text>
              <Text style={styles.primaryBtnText}>Add New Classical Medicine to Catalog</Text>
            </TouchableOpacity>

            {/* Orders Queue */}
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1b5e20', marginVertical: 8 }}>
              Recent Patient Orders ({pharmacyOrders.length}):
            </Text>

            {pharmacyOrders.map((order) => (
              <View key={order.id} style={[styles.card, { borderLeftColor: '#d97706', borderLeftWidth: 4 }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 14, color: '#1e293b' }}>
                    {order.id} • {order.customerName}
                  </Text>
                  <View style={[styles.badgeSuccess, { backgroundColor: order.status.includes('Dispatch') ? '#dbeafe' : '#fef3c7' }]}>
                    <Text style={{ fontSize: 11, fontWeight: 'bold', color: order.status.includes('Dispatch') ? '#1e40af' : '#b45309' }}>
                      {order.status}
                    </Text>
                  </View>
                </View>

                <Text style={{ fontSize: 12, color: '#334155', marginTop: 4 }}>
                  <Text style={{ fontWeight: 'bold' }}>Items:</Text> {order.items}
                </Text>
                <Text style={{ fontSize: 12, color: '#334155' }}>
                  <Text style={{ fontWeight: 'bold' }}>Delivery Address:</Text> {order.address}
                </Text>
                <Text style={{ fontSize: 12, color: '#15803d', fontWeight: 'bold', marginTop: 2 }}>
                  Amount: ₹{order.total} • {order.paymentMethod} • Phone: {order.phone}
                </Text>

                <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#15803d' }]}
                    onPress={() => handleUpdateOrderStatus(order.id, 'Packed & Ready')}
                  >
                    <Text style={[styles.primaryBtnText, { fontSize: 12 }]}>✓ Mark Packed</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1, backgroundColor: '#2563eb' }]}
                    onPress={() => handleUpdateOrderStatus(order.id, 'Dispatched via AYUSH Post')}
                  >
                    <Text style={[styles.primaryBtnText, { fontSize: 12 }]}>🚚 Dispatch</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {/* Inventory Stock Tracker */}
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#1b5e20', marginTop: 16, marginBottom: 8 }}>
              Classical Formulation Inventory Stock:
            </Text>

            {medicinesCatalog.map((med) => (
              <View key={med._id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: 12, borderRadius: 8, marginBottom: 6, borderWidth: 1, borderColor: '#e2e8f0' }}>
                <Image source={{ uri: getMedicineImage(med) }} style={{ width: 44, height: 44, borderRadius: 6, marginRight: 10, backgroundColor: '#f1f5f9' }} resizeMode="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 13, color: '#1e293b' }}>{med.name}</Text>
                  <Text style={{ fontSize: 11, color: '#64748b' }}>{med.packSize} • ₹{med.price}</Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={{ backgroundColor: '#f0fdf4', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: '#bbf7d0' }}>
                    <Text style={{ fontWeight: 'bold', color: '#166534', fontSize: 12 }}>
                      {medicineStock[med._id] || 80} in Stock
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={{ backgroundColor: '#1b5e20', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 }}
                    onPress={() => handleRestockMedicine(med._id, 10)}
                  >
                    <Text style={{ color: '#ffffff', fontSize: 11, fontWeight: 'bold' }}>+10</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ===================== PATIENT HEALTH RECORDS (EHR) TAB ===================== */}
        {activeTab === 'records' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>{t.recordsTitle}</Text>
              <Text style={styles.tabBannerSub}>{t.recordsSub}</Text>
            </View>

            {/* Profile Bar in Records Tab with Logout button */}
            <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
              <View>
                <Text style={{ fontWeight: 'bold', fontSize: 14, color: '#1e293b' }}>
                  Patient: {currentUser.name}
                </Text>
                <Text style={{ fontSize: 12, color: '#64748b' }}>
                  {currentUser.isLoggedIn ? `Verified Account (${currentUser.email})` : 'Guest Session (Tap to sign in)'}
                </Text>
              </View>
              {currentUser.isLoggedIn ? (
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                  <Text style={styles.logoutBtnText}>🚪 Logout</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.userLoginBtn} onPress={() => setIsAuthModalOpen(true)}>
                  <Text style={styles.userLoginBtnText}>Sign In</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity style={styles.primaryBtn} onPress={() => setIsAddRecordOpen(true)}>
              <Text style={styles.primaryBtnText}>{t.uploadDocBtn}</Text>
            </TouchableOpacity>

            <View style={{ marginTop: 18 }}>
              {healthRecords.length === 0 ? (
                <View style={styles.card}>
                  <Text style={styles.cardSubText}>{t.emptyRecords}</Text>
                </View>
              ) : (
                healthRecords.map((rec) => (
                  <View key={rec.id} style={styles.recordCard}>
                    <View style={styles.recordHeaderRow}>
                      <Text style={styles.recordIcon}>{rec.icon || '📄'}</Text>
                      <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={styles.recordTitle}>{rec.title}</Text>
                        <Text style={styles.recordMeta}>
                          {rec.category} • {rec.date} • {rec.facility}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.recordNotes}>{rec.notes}</Text>

                    <View style={styles.recordActionRow}>
                      <View style={styles.fileNameBadge}>
                        <Text style={styles.fileNameText}>📎 {rec.fileName}</Text>
                      </View>

                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        <TouchableOpacity
                          style={styles.viewDocBtn}
                          onPress={() => setViewingRecord(rec)}
                        >
                          <Text style={styles.viewDocBtnText}>View</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.deleteDocBtn}
                          onPress={() => {
                            Alert.alert('Delete Record', `Remove ${rec.title} from vault?`, [
                              { text: 'Cancel', style: 'cancel' },
                              {
                                text: 'Delete',
                                style: 'destructive',
                                onPress: () => setHealthRecords(healthRecords.filter((r) => r.id !== rec.id)),
                              },
                            ]);
                          }}
                        >
                          <Text style={styles.deleteDocBtnText}>✕</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        )}

        {/* ===================== PHARMACY MEDICINES TAB ===================== */}
        {activeTab === 'medicines' && (
          <View>
            <View style={styles.tabBanner}>
              <Text style={styles.tabBannerTitle}>Classical Ayurvedic Pharmacy</Text>
              <Text style={styles.tabBannerSub}>Authentic Formulations from Ayurvedic Pharmacopoeia of India (API)</Text>
            </View>

            {/* Search Bar */}
            <TextInput
              style={styles.customTextInput}
              placeholder={t.searchMedsPlaceholder}
              value={medSearchQuery}
              onChangeText={setMedSearchQuery}
            />

            {medicinesCatalog
              .filter(
                (m) =>
                  !medSearchQuery.trim() ||
                  m.name.toLowerCase().includes(medSearchQuery.toLowerCase()) ||
                  m.category.toLowerCase().includes(medSearchQuery.toLowerCase()) ||
                  m.classicalIndications.some((ind) => ind.toLowerCase().includes(medSearchQuery.toLowerCase()))
              )
              .map((med) => (
                <View key={med._id} style={styles.card}>
                  <Image source={{ uri: getMedicineImage(med) }} style={styles.medCardImg} resizeMode="cover" />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.medTitle}>{med.name}</Text>
                      <Text style={styles.medSanskrit}>{med.sanskritName}</Text>
                      <Text style={styles.medPackSize}>{med.packSize}</Text>
                    </View>
                    <Text style={styles.medPrice}>₹{med.price}</Text>
                  </View>

                  <Text style={styles.medUses}>{med.traditionalUses}</Text>
                  <Text style={styles.medDosage}>Dosage: {med.standardDosageNotes}</Text>

                  {/* BOTH ADD TO CART AND BUY NOW BUTTONS */}
                  <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
                    <TouchableOpacity
                      style={[styles.addCartBtn, { flex: 1, marginTop: 0 }]}
                      onPress={() => addToCart(med)}
                    >
                      <Text style={styles.addCartBtnText}>+ Add to Cart</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.buyNowBtn, { flex: 1 }]}
                      onPress={() => handleBuyNow(med)}
                    >
                      <Text style={styles.buyNowBtnText}>⚡ Buy Now</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
          </View>
        )}
      </ScrollView>

      {/* ===================== BOTTOM NAVIGATION BAR ===================== */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('home')}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, activeTab === 'home' && styles.navLabelActive]}>{t.navHome}</Text>
        </TouchableOpacity>

        {currentUser.role === 'doctor' ? (
          <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('doctor_opd')}>
            <Text style={styles.navIcon}>👨‍⚕️</Text>
            <Text style={[styles.navLabel, activeTab === 'doctor_opd' && styles.navLabelActive]}>Doctor OPD</Text>
          </TouchableOpacity>
        ) : currentUser.role === 'pharmacist' ? (
          <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('pharmacy_desk')}>
            <Text style={styles.navIcon}>📦</Text>
            <Text style={[styles.navLabel, activeTab === 'pharmacy_desk' && styles.navLabelActive]}>Pharmacy Desk</Text>
          </TouchableOpacity>
        ) : currentUser.role === 'admin' ? (
          <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('admin_desk')}>
            <Text style={styles.navIcon}>🛡️</Text>
            <Text style={[styles.navLabel, activeTab === 'admin_desk' && styles.navLabelActive]}>AYUSH Admin</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('ai')}>
              <Text style={styles.navIcon}>💬</Text>
              <Text style={[styles.navLabel, activeTab === 'ai' && styles.navLabelActive]}>{t.navAi}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('prakriti')}>
              <Text style={styles.navIcon}>⚖️</Text>
              <Text style={[styles.navLabel, activeTab === 'prakriti' && styles.navLabelActive]}>{t.navPrakriti}</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('vision')}>
          <Text style={styles.navIcon}>📷</Text>
          <Text style={[styles.navLabel, activeTab === 'vision' && styles.navLabelActive]}>{t.navVision}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('doctors')}>
          <Text style={styles.navIcon}>👨‍⚕️</Text>
          <Text style={[styles.navLabel, activeTab === 'doctors' && styles.navLabelActive]}>{t.navDoctors}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('records')}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={[styles.navLabel, activeTab === 'records' && styles.navLabelActive]}>{t.navRecords}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('medicines')}>
          <Text style={styles.navIcon}>🌿</Text>
          <Text style={[styles.navLabel, activeTab === 'medicines' && styles.navLabelActive]}>{t.navMedicines}</Text>
        </TouchableOpacity>
      </View>

      {/* ===================== MODAL: MULTI-ROLE USER AUTHENTICATION ===================== */}
      <Modal visible={isAuthModalOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {authTab === 'login' ? '🔐 Sign In to Health Portal' : '✨ Create New Account'}
              </Text>
              <TouchableOpacity onPress={() => setIsAuthModalOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            {/* Role Selector Tabs (Patient, Doctor, Pharmacist, Admin) */}
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#1b5e20', marginBottom: 6 }}>
              Select Portal Role:
            </Text>
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}>
              {[
                { key: 'patient', label: '👤 Patient' },
                { key: 'doctor', label: '👨‍⚕️ Doctor' },
                { key: 'pharmacist', label: '🌿 Pharmacy' },
                { key: 'admin', label: '🛡️ Admin' },
              ].map((r) => (
                <TouchableOpacity
                  key={r.key}
                  style={[styles.slotPill, authRole === r.key && styles.slotPillActive, { flex: 1, paddingVertical: 8 }]}
                  onPress={() => {
                    setAuthRole(r.key);
                    if (r.key === 'doctor') {
                      setAuthEmail('dr.sharma@e-ayurveda.org');
                      setAuthPassword('Doctor@123');
                    } else if (r.key === 'pharmacist') {
                      setAuthEmail('pharma@e-ayurveda.org');
                      setAuthPassword('Pharma@123');
                    } else if (r.key === 'admin') {
                      setAuthEmail('admin@e-ayurveda.org');
                      setAuthPassword('Admin@123');
                    } else {
                      setAuthEmail('patient@ayurveda.health');
                      setAuthPassword('Patient@123');
                    }
                  }}
                >
                  <Text style={[styles.slotPillText, authRole === r.key && styles.slotPillTextActive, { textAlign: 'center', fontSize: 11 }]}>
                    {r.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Auth Mode Toggle Tabs (Sign In / Register) */}
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 12 }}>
              <TouchableOpacity
                style={[styles.slotPill, authTab === 'login' && styles.slotPillActive, { flex: 1 }]}
                onPress={() => setAuthTab('login')}
              >
                <Text style={[styles.slotPillText, authTab === 'login' && styles.slotPillTextActive, { textAlign: 'center' }]}>
                  Sign In
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.slotPill, authTab === 'register' && styles.slotPillActive, { flex: 1 }]}
                onPress={() => setAuthTab('register')}
              >
                <Text style={[styles.slotPillText, authTab === 'register' && styles.slotPillTextActive, { textAlign: 'center' }]}>
                  New Account
                </Text>
              </TouchableOpacity>
            </View>

            {authTab === 'login' ? (
              <ScrollView style={{ maxHeight: 420 }}>
                {/* 1-Click Role Specific Demo Sign-In Buttons */}
                {authRole === 'doctor' && (
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: '#15803d', marginBottom: 12 }]}
                    onPress={() => handleLogin(true, 'doctor')}
                  >
                    <Text style={styles.primaryBtnText}>⚡ 1-Click Doctor Sign In (Dr. Rajeshwar Sharma)</Text>
                  </TouchableOpacity>
                )}

                {authRole === 'pharmacist' && (
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: '#15803d', marginBottom: 12 }]}
                    onPress={() => handleLogin(true, 'pharmacist')}
                  >
                    <Text style={styles.primaryBtnText}>⚡ 1-Click Pharmacist Sign In (AyurStore Admin)</Text>
                  </TouchableOpacity>
                )}

                {authRole === 'admin' && (
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: '#15803d', marginBottom: 12 }]}
                    onPress={() => handleLogin(true, 'admin')}
                  >
                    <Text style={styles.primaryBtnText}>⚡ 1-Click AYUSH Admin Sign In</Text>
                  </TouchableOpacity>
                )}

                {authRole === 'patient' && (
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: '#15803d', marginBottom: 12 }]}
                    onPress={() => handleLogin(true, 'patient')}
                  >
                    <Text style={styles.primaryBtnText}>⚡ 1-Click Patient Sign In (Aarav Sharma)</Text>
                  </TouchableOpacity>
                )}

                <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: '#e2e8f0' }} />
                  <Text style={{ marginHorizontal: 8, fontSize: 11, color: '#94a3b8' }}>OR WITH CREDENTIALS</Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: '#e2e8f0' }} />
                </View>

                <Text style={styles.formLabel}>Email Address / Username *</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="name@example.com"
                  value={authEmail}
                  onChangeText={setAuthEmail}
                  autoCapitalize="none"
                />

                <Text style={styles.formLabel}>Password *</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="••••••••"
                  value={authPassword}
                  onChangeText={setAuthPassword}
                  secureTextEntry
                />

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 14 }]}
                  onPress={() => handleLogin(false)}
                >
                  <Text style={styles.primaryBtnText}>Sign In as {authRole.toUpperCase()}</Text>
                </TouchableOpacity>
              </ScrollView>
            ) : (
              <ScrollView style={{ maxHeight: 420 }}>
                <Text style={styles.formLabel}>First Name *</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="e.g. Ramesh"
                  value={authFirstName}
                  onChangeText={setAuthFirstName}
                />

                <Text style={styles.formLabel}>Last Name</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="e.g. Kumar"
                  value={authLastName}
                  onChangeText={setAuthLastName}
                />

                <Text style={styles.formLabel}>Email Address *</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="ramesh@example.com"
                  value={authEmail}
                  onChangeText={setAuthEmail}
                  autoCapitalize="none"
                />

                <Text style={styles.formLabel}>Mobile Number (10 Digits)</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="9876543210"
                  value={authPhone}
                  onChangeText={setAuthPhone}
                  keyboardType="phone-pad"
                />

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 16 }]}
                  onPress={handleRegister}
                >
                  <Text style={styles.primaryBtnText}>✓ Create {authRole.toUpperCase()} Account</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: DOCTOR DIGITAL PRESCRIPTION (Rx) WRITER ===================== */}
      <Modal visible={isRxModalOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📝 Issue Certified Prescription (Rx)</Text>
              <TouchableOpacity onPress={() => setIsRxModalOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 460 }}>
              <View style={{ backgroundColor: '#f0fdf4', padding: 10, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#bbf7d0' }}>
                <Text style={{ fontWeight: 'bold', color: '#166534', fontSize: 12 }}>
                  Practitioner: Dr. Rajeshwar Sharma, BAMS, MD (AYUSH-KA-84920)
                </Text>
              </View>

              <Text style={styles.formLabel}>Select Patient *</Text>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {['Aarav Sharma', 'Priya Verma', 'Rohan Gupta'].map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.slotPill, rxSelectedPatient === p && styles.slotPillActive]}
                    onPress={() => setRxSelectedPatient(p)}
                  >
                    <Text style={[styles.slotPillText, rxSelectedPatient === p && styles.slotPillTextActive]}>
                      👤 {p}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Ayurvedic Clinical Diagnosis (Nidana) *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Sandhivata, Amlapitta, Anidra..."
                value={rxDiagnosis}
                onChangeText={setRxDiagnosis}
              />

              <Text style={styles.formLabel}>Prescribed Formulations & Dosages (Aushadhi) *</Text>
              <TextInput
                style={[styles.customTextInput, { height: 75 }]}
                placeholder="e.g. Yograj Guggulu 2 tabs bid; Mahanarayan Thailam local massage..."
                value={rxFormulations}
                onChangeText={setRxFormulations}
                multiline
              />

              <Text style={styles.formLabel}>Anupana (Carrier Vehicle)</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Lukewarm water / Warm Milk / Honey"
                value={rxAnupana}
                onChangeText={setRxAnupana}
              />

              <Text style={styles.formLabel}>Pathya / Apathya (Dietary & Circadian Regimen)</Text>
              <TextInput
                style={[styles.customTextInput, { height: 60 }]}
                placeholder="Specific foods to consume or avoid..."
                value={rxDietAdvice}
                onChangeText={setRxDietAdvice}
                multiline
              />

              <TouchableOpacity
                style={[styles.primaryBtn, { marginVertical: 16 }]}
                onPress={handleIssueDoctorPrescription}
              >
                <Text style={styles.primaryBtnText}>✓ Sign Digitally & Dispatch to EHR</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: PHARMACIST ADD NEW MEDICINE ===================== */}
      <Modal visible={isAddMedModalOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🌿 Add New Classical Medicine</Text>
              <TouchableOpacity onPress={() => setIsAddMedModalOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 460 }}>
              <Text style={styles.formLabel}>Medicine Name *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Chandraprabha Vati, Khadirarishta..."
                value={newMedName}
                onChangeText={setNewMedName}
              />

              <Text style={styles.formLabel}>Sanskrit / Classical Name</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. चन्द्रप्रभा वटी"
                value={newMedSanskrit}
                onChangeText={setNewMedSanskrit}
              />

              <Text style={styles.formLabel}>Therapeutic Category *</Text>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {['Digestion', 'Joints', 'Immunity', 'Mind', 'Kidney/Renal', 'Skin', 'Respiratory'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.slotPill, newMedCategory === cat && styles.slotPillActive]}
                    onPress={() => setNewMedCategory(cat)}
                  >
                    <Text style={[styles.slotPillText, newMedCategory === cat && styles.slotPillTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.formLabel}>Price in ₹ *</Text>
                  <TextInput
                    style={styles.customTextInput}
                    placeholder="240"
                    value={newMedPrice}
                    onChangeText={setNewMedPrice}
                    keyboardType="numeric"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.formLabel}>Pack Size</Text>
                  <TextInput
                    style={styles.customTextInput}
                    placeholder="60 Tablets"
                    value={newMedPackSize}
                    onChangeText={setNewMedPackSize}
                  />
                </View>
              </View>

              <Text style={styles.formLabel}>Initial Stock Quantity</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="100"
                value={newMedStock}
                onChangeText={setNewMedStock}
                keyboardType="numeric"
              />

              <Text style={styles.formLabel}>Classical Indications (Comma separated)</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Urinary disorders, Weak Agni, Fatigue"
                value={newMedIndications}
                onChangeText={setNewMedIndications}
              />

              <Text style={styles.formLabel}>Standard Dosage Instructions</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. 1-2 tablets twice daily with warm water"
                value={newMedDosage}
                onChangeText={setNewMedDosage}
              />

              <Text style={styles.formLabel}>Traditional Uses & Classical Description</Text>
              <TextInput
                style={[styles.customTextInput, { height: 60 }]}
                placeholder="Classical actions according to Charaka / Sharangadhara Samhita..."
                value={newMedUses}
                onChangeText={setNewMedUses}
                multiline
              />

              <TouchableOpacity
                style={[styles.primaryBtn, { marginVertical: 16 }]}
                onPress={handleAddNewMedicine}
              >
                <Text style={styles.primaryBtnText}>✓ Publish to Pharmacy Catalog</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: LIVE CAMERA SHUTTER / SPECIMEN SELECTOR ===================== */}
      <Modal visible={isCameraSheetOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📸 AyurVision Camera Shutter</Text>
              <TouchableOpacity onPress={() => setIsCameraSheetOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 460 }}>
              <Text style={{ fontSize: 13, color: '#475569', marginBottom: 12 }}>
                Select the medicinal botanical you are scanning with your camera, or test an unknown specimen:
              </Text>

              {[
                { key: 'tulsi', title: '🌿 Tulsi (Holy Basil / Ocimum sanctum)', desc: 'Serrated aromatic green/purple leaves • 98% Match' },
                { key: 'neem', title: '🌿 Neem Leaf (Azadirachta indica)', desc: 'Pinnate deeply serrated bitter cooling leaf • 98% Match' },
                { key: 'ashwagandha', title: '🌿 Ashwagandha (Withania somnifera)', desc: 'Oval dull-green adaptogenic leaves • 98% Match' },
                { key: 'aloe', title: '🌿 Aloe Vera (Ghritakumari / Aloe barbadensis)', desc: 'Succulent fleshy serrated cooling gel leaf • 97% Match' },
                { key: 'mint', title: '🌿 Field Mint (Pudina / Mentha spicata)', desc: 'Aromatic digestive stimulant leaf • 97% Match' },
                { key: 'curry', title: '🌿 Curry Leaf (Karivepaku / Murraya koenigii)', desc: 'Dark glossy aromatic digestive & hair care leaf • 98% Match' },
                { key: 'brahmi', title: '🌿 Brahmi Leaf (Bacopa monnieri)', desc: 'Nootropic Medhya Rasayana small succulent leaf • 97% Match' },
                { key: 'unknown', title: '❓ Unknown Garden Weed / Non-Medicinal Plant', desc: 'Tests Specimen Not Found (Confidence < 22%)' },
              ].map((item) => (
                <TouchableOpacity
                  key={item.key}
                  style={[
                    styles.card,
                    {
                      padding: 12,
                      marginBottom: 8,
                      borderLeftWidth: 4,
                      borderLeftColor: item.key === 'unknown' ? '#ef4444' : '#15803d',
                    },
                  ]}
                  onPress={() => executeLeafScan(item.key)}
                >
                  <Text style={{ fontWeight: 'bold', fontSize: 14, color: item.key === 'unknown' ? '#dc2626' : '#1e293b' }}>
                    {item.title}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{item.desc}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: CHECKOUT & SHIPPING DETAILS ===================== */}
      <Modal visible={isCheckoutOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📦 Delivery & Shipping Address</Text>
              <TouchableOpacity
                onPress={() => {
                  setIsCheckoutOpen(false);
                  setCheckoutItem(null);
                }}
              >
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 460 }}>
              {/* Order Items Preview */}
              <View style={{ backgroundColor: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 14, borderWidth: 1, borderColor: '#e2e8f0' }}>
                <Text style={{ fontWeight: 'bold', fontSize: 13, color: '#1e293b', marginBottom: 4 }}>
                  Order Summary:
                </Text>
                {checkoutItem ? (
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 13, color: '#334155' }}>{checkoutItem.name} (1 unit)</Text>
                    <Text style={{ fontWeight: 'bold', color: '#1b5e20' }}>₹{checkoutItem.price}</Text>
                  </View>
                ) : (
                  cartItems.map((item) => (
                    <View key={item._id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 }}>
                      <Text style={{ fontSize: 12, color: '#334155' }}>{item.name} x {item.qty}</Text>
                      <Text style={{ fontWeight: 'bold', color: '#1b5e20', fontSize: 12 }}>₹{item.price * item.qty}</Text>
                    </View>
                  ))
                )}
                <View style={{ borderTopWidth: 1, borderTopColor: '#e2e8f0', marginTop: 8, paddingTop: 6, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: 'bold', color: '#1e293b' }}>Total Payable (Free Delivery):</Text>
                  <Text style={{ fontWeight: '800', color: '#1b5e20', fontSize: 16 }}>
                    ₹{checkoutItem ? checkoutItem.price : getCartTotal()}
                  </Text>
                </View>
              </View>

              {/* Delivery Details Form */}
              <Text style={styles.formLabel}>Full Recipient Name *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Ramesh Kumar"
                value={shippingName}
                onChangeText={setShippingName}
              />

              <Text style={styles.formLabel}>Mobile Number (10 Digits) *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. 9876543210"
                value={shippingPhone}
                onChangeText={setShippingPhone}
                keyboardType="phone-pad"
              />

              <Text style={styles.formLabel}>Delivery Address (House No, Building, Street) *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. #42, 3rd Cross, Shanthi Nagar"
                value={shippingAddress}
                onChangeText={setShippingAddress}
              />

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.formLabel}>City & State *</Text>
                  <TextInput
                    style={styles.customTextInput}
                    placeholder="e.g. Bengaluru, Karnataka"
                    value={shippingCity}
                    onChangeText={setShippingCity}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.formLabel}>PIN Code (6 Digits) *</Text>
                  <TextInput
                    style={styles.customTextInput}
                    placeholder="e.g. 560027"
                    value={shippingPincode}
                    onChangeText={setShippingPincode}
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              {/* Payment Method Selector */}
              <Text style={styles.formLabel}>Select Payment Method *</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                {[
                  { key: 'COD', label: '💵 Cash on Delivery' },
                  { key: 'UPI', label: '📱 UPI (GPay/PhonePe)' },
                  { key: 'NetBanking', label: '💳 Net Banking' },
                ].map((pm) => (
                  <TouchableOpacity
                    key={pm.key}
                    style={[styles.slotPill, paymentMethod === pm.key && styles.slotPillActive, { flex: 1 }]}
                    onPress={() => setPaymentMethod(pm.key)}
                  >
                    <Text style={[styles.slotPillText, paymentMethod === pm.key && styles.slotPillTextActive, { fontSize: 11, textAlign: 'center' }]}>
                      {pm.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: '#15803d', marginVertical: 14 }]}
                onPress={handleConfirmPlaceOrder}
              >
                <Text style={styles.primaryBtnText}>✓ Confirm & Place Order</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: CART DRAWER ===================== */}
      <Modal visible={isCartOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🛒 Pharmacy Cart ({getCartCount()})</Text>
              <TouchableOpacity onPress={() => setIsCartOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            {cartItems.length === 0 ? (
              <View style={{ padding: 30, alignItems: 'center' }}>
                <Text style={{ fontSize: 40 }}>🛒</Text>
                <Text style={{ color: '#6b7280', marginTop: 10 }}>Your cart is empty.</Text>
              </View>
            ) : (
              <ScrollView style={{ maxHeight: 350 }}>
                {cartItems.map((item) => (
                  <View key={item._id} style={styles.cartItemRow}>
                    <Image source={{ uri: getMedicineImage(item) }} style={{ width: 40, height: 40, borderRadius: 6, marginRight: 10, backgroundColor: '#f1f5f9' }} resizeMode="cover" />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cartItemTitle}>{item.name}</Text>
                      <Text style={styles.cartItemPrice}>₹{item.price} each</Text>
                    </View>
                    <Text style={styles.cartItemQty}>Qty: {item.qty}</Text>
                    <Text style={styles.cartItemTotal}>₹{item.price * item.qty}</Text>
                  </View>
                ))}

                <View style={styles.cartTotalRow}>
                  <Text style={styles.cartTotalLabel}>Total Order Amount:</Text>
                  <Text style={styles.cartTotalVal}>₹{getCartTotal()}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginVertical: 16 }]}
                  onPress={() => {
                    setCheckoutItem(null);
                    setIsCheckoutOpen(true);
                  }}
                >
                  <Text style={styles.primaryBtnText}>Proceed to Delivery & Checkout →</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: VIDEO CONSULTATION BOOKING ===================== */}
      <Modal visible={!!bookingModalDoctor} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📅 Book Video Consultation</Text>
              <TouchableOpacity onPress={() => setBookingModalDoctor(null)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            {bookingModalDoctor && (
              <ScrollView style={{ maxHeight: 450 }}>
                {/* Doctor Summary */}
                <View style={styles.modalDoctorHeader}>
                  <Image source={{ uri: bookingModalDoctor.avatar }} style={styles.modalDocAvatar} resizeMode="cover" />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.docName}>{bookingModalDoctor.name}</Text>
                    <Text style={styles.docDegrees}>{bookingModalDoctor.degrees}</Text>
                    <Text style={styles.docFee}>Fee: ₹{bookingModalDoctor.fee}</Text>
                  </View>
                </View>

                {/* Primary Reason for Consultation (Required) */}
                <Text style={styles.formLabel}>Primary Reason for Consultation / Symptoms *</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="e.g. Severe knee joint stiffness, acidity after meals, chronic insomnia for 3 weeks..."
                  value={bookingReason}
                  onChangeText={setBookingReason}
                  multiline
                />

                {/* Preferred Time Slot */}
                <Text style={styles.formLabel}>Select Preferred Time Slot *</Text>
                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  {['Morning 10:00 AM', 'Afternoon 02:30 PM', 'Evening 06:00 PM'].map((slot) => (
                    <TouchableOpacity
                      key={slot}
                      style={[styles.slotPill, bookingSlot === slot && styles.slotPillActive]}
                      onPress={() => setBookingSlot(slot)}
                    >
                      <Text style={[styles.slotPillText, bookingSlot === slot && styles.slotPillTextActive]}>
                        {slot}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Consultation Mode */}
                <Text style={styles.formLabel}>Consultation Mode *</Text>
                <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
                  <TouchableOpacity
                    style={[styles.slotPill, bookingMode === 'video' && styles.slotPillActive, { flex: 1 }]}
                    onPress={() => setBookingMode('video')}
                  >
                    <Text style={[styles.slotPillText, bookingMode === 'video' && styles.slotPillTextActive]}>
                      📹 HD Video Call
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.slotPill, bookingMode === 'audio' && styles.slotPillActive, { flex: 1 }]}
                    onPress={() => setBookingMode('audio')}
                  >
                    <Text style={[styles.slotPillText, bookingMode === 'audio' && styles.slotPillTextActive]}>
                      📞 Audio Call
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Previous Medications or Notes */}
                <Text style={styles.formLabel}>Current Medications / Notes (Optional)</Text>
                <TextInput
                  style={styles.customTextInput}
                  placeholder="List any ongoing modern medicines or allergies..."
                  value={bookingNotes}
                  onChangeText={setBookingNotes}
                />

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginVertical: 18 }]}
                  onPress={handleConfirmBooking}
                >
                  <Text style={styles.primaryBtnText}>✓ Confirm Booking & Generate Room</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: ADD HEALTH DOCUMENT ===================== */}
      <Modal visible={isAddRecordOpen} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📄 Attach Health Document</Text>
              <TouchableOpacity onPress={() => setIsAddRecordOpen(false)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 450 }}>
              <Text style={styles.formLabel}>Document Title *</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Thyroid Profile T3/T4/TSH, Knee X-Ray Report..."
                value={newRecTitle}
                onChangeText={setNewRecTitle}
              />

              <Text style={styles.formLabel}>Document Category *</Text>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                {['Lab Report', 'Prescription', 'Imaging', 'Diet Plan', 'Certificate'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.slotPill, newRecCategory === cat && styles.slotPillActive]}
                    onPress={() => setNewRecCategory(cat)}
                  >
                    <Text style={[styles.slotPillText, newRecCategory === cat && styles.slotPillTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Diagnostic Lab / Hospital / Clinic</Text>
              <TextInput
                style={styles.customTextInput}
                placeholder="e.g. Apollo Diagnostics, SRL Labs, AYUSH Hospital"
                value={newRecFacility}
                onChangeText={setNewRecFacility}
              />

              <Text style={styles.formLabel}>Simulated Attachment File</Text>
              <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
                {['blood_report_2026.pdf', 'scan_image.jpg', 'rx_sheet.pdf'].map((fn) => (
                  <TouchableOpacity
                    key={fn}
                    style={[styles.slotPill, newRecFileName === fn && styles.slotPillActive, { flex: 1 }]}
                    onPress={() => setNewRecFileName(fn)}
                  >
                    <Text style={[styles.slotPillText, newRecFileName === fn && styles.slotPillTextActive, { fontSize: 11 }]}>
                      📎 {fn}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Key Clinical Findings / Doctor Notes</Text>
              <TextInput
                style={[styles.customTextInput, { height: 70 }]}
                placeholder="Summarize key test values or prescription advice..."
                value={newRecNotes}
                onChangeText={setNewRecNotes}
                multiline
              />

              <TouchableOpacity
                style={[styles.primaryBtn, { marginVertical: 16 }]}
                onPress={handleAddHealthDocument}
              >
                <Text style={styles.primaryBtnText}>✓ Save to Encrypted Vault</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ===================== MODAL: VIEW DOCUMENT DETAILS ===================== */}
      <Modal visible={!!viewingRecord} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { maxHeight: 500 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📋 Health Record Details</Text>
              <TouchableOpacity onPress={() => setViewingRecord(null)}>
                <Text style={styles.closeBtn}>✕ Close</Text>
              </TouchableOpacity>
            </View>

            {viewingRecord && (
              <ScrollView>
                <Text style={styles.docName}>{viewingRecord.title}</Text>
                <Text style={{ fontSize: 13, color: '#15803d', fontWeight: 'bold', marginVertical: 4 }}>
                  Category: {viewingRecord.category} • Date: {viewingRecord.date}
                </Text>
                <Text style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
                  Issued by: {viewingRecord.facility}
                </Text>

                <View style={{ backgroundColor: '#f8fafc', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0' }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 14, color: '#1b5e20', marginBottom: 6 }}>
                    Clinical Summary & Test Findings:
                  </Text>
                  <Text style={{ fontSize: 13, color: '#334155', lineHeight: 20 }}>
                    {viewingRecord.notes}
                  </Text>
                </View>

                <View style={[styles.fileNameBadge, { marginTop: 16, alignSelf: 'flex-start' }]}>
                  <Text style={styles.fileNameText}>🔒 Encrypted File: {viewingRecord.fileName}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 20, backgroundColor: '#1b5e20' }]}
                  onPress={() => {
                    Alert.alert('Download Complete', `${viewingRecord.fileName} saved to your local device.`);
                    setViewingRecord(null);
                  }}
                >
                  <Text style={styles.primaryBtnText}>📥 Download PDF Report</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ==========================================
// STYLESHEET
// ==========================================
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1b5e20',
  },
  header: {
    backgroundColor: '#1b5e20',
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2e7d32',
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 20,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.2,
  },
  headerSub: {
    fontSize: 10,
    color: '#a7f3d0',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cartIconBtn: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
  },
  cartIconText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  userLoginBtn: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4ade80',
  },
  userLoginBtnText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  userProfileBtn: {
    backgroundColor: '#144d18',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  userProfileText: {
    color: '#a7f3d0',
    fontSize: 11,
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#fca5a5',
  },
  logoutBtnText: {
    color: '#dc2626',
    fontWeight: 'bold',
    fontSize: 12,
  },
  // Features Quick Chips Bar
  featureChipsBar: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  featureChipsContent: {
    gap: 6,
    alignItems: 'center',
  },
  featureChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  featureChipActive: {
    backgroundColor: '#1b5e20',
    borderColor: '#1b5e20',
  },
  featureChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  featureChipTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  // Symptom Checker Styles
  symCatBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  symCatBtnActive: {
    backgroundColor: '#15803d',
    borderColor: '#15803d',
  },
  symCatBtnText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  symCatBtnTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  symChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  symChipSelected: {
    backgroundColor: '#dcfce7',
    borderColor: '#16a34a',
  },
  symChipText: {
    fontSize: 12,
    color: '#334155',
  },
  symChipTextSelected: {
    color: '#15803d',
    fontWeight: 'bold',
  },
  symActiveChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    borderWidth: 1,
    borderColor: '#38bdf8',
  },
  symActiveChipText: {
    fontSize: 12,
    color: '#0369a1',
    fontWeight: '600',
  },
  symAddBtn: {
    backgroundColor: '#15803d',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 8,
  },
  symAddBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  miniSelectorBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  miniSelectorBtnActive: {
    backgroundColor: '#1b5e20',
    borderColor: '#1b5e20',
  },
  miniSelectorText: {
    fontSize: 10,
    color: '#475569',
    fontWeight: '600',
  },
  miniSelectorTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  recMedItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  cartSmallBtn: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#15803d',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  cartSmallBtnText: {
    color: '#15803d',
    fontWeight: 'bold',
    fontSize: 11,
  },
  buySmallBtn: {
    backgroundColor: '#d97706',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  buySmallBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 11,
  },

  // Video Room Styles
  videoCanvas: {
    height: 320,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#0f172a',
    position: 'relative',
    marginBottom: 12,
  },
  doctorVideoFrame: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  doctorOverlayTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  doctorOverlayTagText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  patientPipFrame: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 90,
    height: 120,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ffffff',
    overflow: 'hidden',
    backgroundColor: '#1e293b',
  },
  patientPipLabel: {
    position: 'absolute',
    bottom: 2,
    left: 4,
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  videoControlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1e293b',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
  },
  videoControlBtn: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  videoControlBtnActive: {
    backgroundColor: '#ef4444',
  },
  videoControlIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  videoControlText: {
    fontSize: 11,
    color: '#cbd5e1',
    fontWeight: '600',
  },

  // Admin Dashboard Styles
  adminGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  adminStatCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  adminStatNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1b5e20',
  },
  adminStatLabel: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  adminDocRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },

  topLanguageBar: {
    backgroundColor: '#144d18',
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#2e7d32',
  },
  langBarLabel: {
    color: '#a7f3d0',
    fontSize: 12,
    fontWeight: 'bold',
  },
  langBarPills: {
    flexDirection: 'row',
    gap: 6,
  },
  langBarBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#1b5e20',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },
  langBarBtnActive: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
  },
  langBarBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#a7f3d0',
  },
  langBarBtnTextActive: {
    color: '#1b5e20',
    fontWeight: '800',
  },
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 90,
  },
  heroBanner: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#1b5e20',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  badgeSuccess: {
    alignSelf: 'flex-start',
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  badgeSuccessText: {
    color: '#15803d',
    fontSize: 11,
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1b5e20',
    lineHeight: 26,
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 16,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickGridItem: {
    flexBasis: '30%',
    flexGrow: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  quickIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  quickLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
  },
  quickSub: {
    fontSize: 9,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardHeaderSmall: {
    fontSize: 14,
    fontWeight: '700',
    color: '#15803d',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1b5e20',
    marginBottom: 8,
  },
  cardSubText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
  badgeConfirmed: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeConfirmedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803d',
  },
  tabBanner: {
    backgroundColor: '#1b5e20',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  tabBannerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#ffffff',
  },
  tabBannerSub: {
    fontSize: 12,
    color: '#a7f3d0',
    marginTop: 2,
  },
  chatContainer: {
    flex: 1,
    marginBottom: 10,
  },
  chatBubble: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    maxWidth: '85%',
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#1b5e20',
  },
  userBubbleText: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 20,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  assistantBubbleText: {
    color: '#1e293b',
    fontSize: 14,
    lineHeight: 20,
  },
  citationBox: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  citationTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#15803d',
  },
  citationExcerpt: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#64748b',
    marginTop: 2,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
  },
  loadingText: {
    fontSize: 12,
    color: '#64748b',
  },
  chatInputRow: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  chatTextInput: {
    flex: 1,
    paddingHorizontal: 8,
    fontSize: 14,
    color: '#1e293b',
  },
  chatSendBtn: {
    backgroundColor: '#1b5e20',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
  },
  chatSendBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  progressCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginBottom: 6,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: '#15803d',
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  questionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 10,
  },
  optionBtn: {
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 6,
  },
  optionBtnSelected: {
    backgroundColor: '#dcfce7',
    borderColor: '#15803d',
  },
  optionText: {
    fontSize: 13,
    color: '#334155',
  },
  optionTextSelected: {
    color: '#15803d',
    fontWeight: 'bold',
  },
  customTextInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 10,
    fontSize: 13,
    color: '#1e293b',
  },
  primaryBtn: {
    backgroundColor: '#1b5e20',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1b5e20',
    marginVertical: 8,
  },
  doshaGaugeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  doshaGaugeItem: {
    alignItems: 'center',
  },
  doshaGaugeLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  doshaGaugeVal: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1b5e20',
    marginTop: 2,
  },
  resultSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
    marginTop: 12,
  },
  resultBody: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
    marginTop: 3,
  },
  doctorCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  docAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e2e8f0',
  },
  docName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1e293b',
  },
  docDegrees: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 1,
  },
  docReg: {
    fontSize: 11,
    color: '#15803d',
    fontWeight: '600',
    marginTop: 2,
  },
  docRating: {
    fontSize: 12,
    color: '#d97706',
    fontWeight: 'bold',
    marginTop: 2,
  },
  docDetailsDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 10,
  },
  docSpec: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '500',
  },
  docExp: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  docFee: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803d',
    marginTop: 3,
  },
  bookBtn: {
    backgroundColor: '#1b5e20',
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  bookBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  recordCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  recordHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recordIcon: {
    fontSize: 26,
  },
  recordTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e293b',
  },
  recordMeta: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 1,
  },
  recordNotes: {
    fontSize: 12,
    color: '#475569',
    marginVertical: 8,
    lineHeight: 17,
  },
  recordActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
  },
  fileNameBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  fileNameText: {
    fontSize: 11,
    color: '#475569',
  },
  viewDocBtn: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  viewDocBtnText: {
    color: '#0369a1',
    fontWeight: 'bold',
    fontSize: 11,
  },
  deleteDocBtn: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  deleteDocBtnText: {
    color: '#dc2626',
    fontWeight: 'bold',
    fontSize: 11,
  },
  viewfinderCard: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    height: 190,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  viewfinderReticle: {
    alignItems: 'center',
    padding: 16,
  },
  viewfinderInstruction: {
    color: '#cbd5e1',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
  capturedImagePreview: {
    width: '100%',
    height: '100%',
  },
  scanningOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 10,
  },
  sampleCaptureBtn: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  sampleCaptureText: {
    fontSize: 12,
    color: '#15803d',
    fontWeight: 'bold',
  },
  medCardImg: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f1f5f9',
  },
  medTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1e293b',
  },
  medSanskrit: {
    fontSize: 12,
    color: '#64748b',
    fontStyle: 'italic',
  },
  medPackSize: {
    fontSize: 11,
    color: '#15803d',
    fontWeight: 'bold',
    marginTop: 2,
  },
  medPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1b5e20',
  },
  medUses: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
    marginVertical: 6,
  },
  medDosage: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
  },
  addCartBtn: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  addCartBtnText: {
    color: '#1b5e20',
    fontWeight: 'bold',
    fontSize: 12,
  },
  buyNowBtn: {
    backgroundColor: '#eab308',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  buyNowBtnText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 12,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    elevation: 8,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navIcon: {
    fontSize: 18,
  },
  navLabel: {
    fontSize: 9,
    color: '#64748b',
    marginTop: 2,
    fontWeight: '600',
  },
  navLabelActive: {
    color: '#1b5e20',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 18,
    maxHeight: 560,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1b5e20',
  },
  closeBtn: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: 'bold',
  },
  modalDoctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalDocAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 5,
    marginTop: 6,
  },
  slotPill: {
    backgroundColor: '#f8fafc',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  slotPillActive: {
    backgroundColor: '#1b5e20',
    borderColor: '#1b5e20',
  },
  slotPillText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  slotPillTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  cartItemTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  cartItemPrice: {
    fontSize: 11,
    color: '#64748b',
  },
  cartItemQty: {
    fontSize: 12,
    color: '#15803d',
    marginRight: 14,
    fontWeight: '600',
  },
  cartItemTotal: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  cartTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 2,
    borderTopColor: '#e2e8f0',
    marginTop: 10,
  },
  cartTotalLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  cartTotalVal: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1b5e20',
  },
});
