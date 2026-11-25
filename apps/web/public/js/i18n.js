// Multilingual localization engine (English, Hindi, Kannada)
const TRANSLATIONS = {
  en: {
    appName: 'E-Ayurvedic AI Doctor',
    tagline: 'Classical Ayurvedic Wisdom Powered by Modern AI Telemedicine',
    nav: {
      home: 'Home',
      aiDoctor: 'AI Doctor Assistant',
      prakriti: 'Prakriti Assessment',
      symptoms: 'Symptom Checker',
      doctors: 'Consult Doctors',
      medicines: 'Medicines',
      plants: 'Medicinal Plants',
      articles: 'Articles',
      patientDashboard: 'Patient Dashboard',
      doctorDashboard: 'Doctor Dashboard',
      adminDashboard: 'Admin Control',
      login: 'Sign In',
      register: 'Register',
      logout: 'Logout',
    },
    hero: {
      title: 'Personalized Ayurvedic Healthcare Guided by AI',
      subtitle: 'Analyze your unique Prakriti, consult verified Ayurvedic doctors, explore classical botanical formulations, and chat with an intelligent medical knowledge assistant.',
      ctaAssess: 'Take Prakriti Assessment',
      ctaAiDoctor: 'Chat with AI Assistant',
      ctaFindDoctor: 'Book Doctor Consultation',
    },
    ai: {
      title: 'AI Ayurvedic Doctor Assistant',
      badge: 'RAG Grounded in Charaka & Sushruta Samhita',
      placeholder: 'Ask about doshas, seasonal diet, medicinal herbs, or symptoms...',
      send: 'Send',
      emergencyTitle: 'Red-Flag Medical Alert',
      disclaimer: 'Notice: This AI provides educational wellness information based on classical Ayurvedic texts. It does not replace emergency clinical medical care.',
      citations: 'Classical References & Citations',
    },
    prakriti: {
      title: 'Ayurvedic Constitutional Assessment (Prakriti)',
      subtitle: 'Discover your unique ratio of Vata, Pitta, and Kapha bio-energies through our validated 8-dimensional constitutional questionnaire.',
      calculate: 'Calculate My Prakriti',
      yourResult: 'Your Ayurvedic Prakriti Profile',
      dietTips: 'Dietary Recommendations',
      lifestyleTips: 'Daily Regimen (Dinacharya)',
    },
    doctors: {
      title: 'Verified Ayurvedic Physicians',
      subtitle: 'Schedule virtual or in-person telemedicine consultations with certified AYUSH registered practitioners.',
      bookBtn: 'Book Appointment',
      fee: 'Consultation Fee',
      experience: 'Experience',
      rating: 'Rating',
    },
  },
  hi: {
    appName: 'ई-आयुर्वेदिक एआई डॉक्टर',
    tagline: 'आधुनिक एआई टेलीमेडिसिन द्वारा संचालित शास्त्रीय आयुर्वेदिक ज्ञान',
    nav: {
      home: 'होम',
      aiDoctor: 'एआई डॉक्टर सहायक',
      prakriti: 'प्रकृति परीक्षण',
      symptoms: 'लक्षण जांच',
      doctors: 'चिकित्सक परामर्श',
      medicines: 'आयुर्वेदिक औषधियां',
      plants: 'औषधीय पौधे',
      articles: 'लेख एवं दिनचर्या',
      patientDashboard: 'रोगी डैशबोर्ड',
      doctorDashboard: 'चिकित्सक डैशबोर्ड',
      adminDashboard: 'प्रशासन नियंत्रण',
      login: 'लॉग इन',
      register: 'पंजीकरण',
      logout: 'लॉग आउट',
    },
    hero: {
      title: 'एआई द्वारा निर्देशित व्यक्तिगत आयुर्वेदिक स्वास्थ्य सेवा',
      subtitle: 'अपनी विशिष्ट प्रकृति का विश्लेषण करें, सत्यापित आयुर्वेदिक चिकित्सकों से परामर्श लें, शास्त्रीय औषधीय पादपों को समझें और बुद्धिमान सहायक से संवाद करें।',
      ctaAssess: 'प्रकृति परीक्षण लें',
      ctaAiDoctor: 'एआई सहायक से बात करें',
      ctaFindDoctor: 'चिकित्सक से परामर्श लें',
    },
    ai: {
      title: 'एआई आयुर्वेदिक डॉक्टर सहायक',
      badge: 'चरक एवं सुश्रुत संहिता के आधार पर प्रमाणित ज्ञान',
      placeholder: 'दोष, मौसमी आहार, औषधीय जड़ी-बूटियों या लक्षणों के बारे में पूछें...',
      send: 'पूछें',
      emergencyTitle: 'आपातकालीन चेतावनी',
      disclaimer: 'सूचना: यह एआई केवल शास्त्रीय आयुर्वेदिक साहित्य पर आधारित शैक्षणिक परामर्श प्रदान करता है। यह आपातकालीन चिकित्सा का विकल्प नहीं है।',
      citations: 'शास्त्रीय संदर्भ एवं उद्धरण',
    },
    prakriti: {
      title: 'आयुर्वेदिक प्रकृति परीक्षण',
      subtitle: 'प्रमाणित प्रश्नावली के माध्यम से अपने वात, पित्त और कफ दोषों का सटीक संतुलन जानें।',
      calculate: 'मेरी प्रकृति की गणना करें',
      yourResult: 'आपका आयुर्वेदिक प्रकृति परिणाम',
      dietTips: 'आहार संबंधी मार्गदर्शन',
      lifestyleTips: 'दिनचर्या एवं जीवनशैली परामर्श',
    },
    doctors: {
      title: 'सत्यापित आयुर्वेदिक चिकित्सक',
      subtitle: 'आयुष पंजीकृत विशेषज्ञ चिकित्सकों से ऑनलाइन वीडियो परामर्श प्राप्त करें।',
      bookBtn: 'परामर्श बुक करें',
      fee: 'परामर्श शुल्क',
      experience: 'अनुभव',
      rating: 'रेटिंग',
    },
  },
  kn: {
    appName: 'ಇ-ಆಯುರ್ವೇದಿಕ್ ಎಐ ಡಾಕ್ಟರ್',
    tagline: 'ಆಧುನಿಕ ಎಐ ಟೆಲಿಮೆಡಿಸಿನ್ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಶಾಸ್ತ್ರೀಯ ಆಯುರ್ವೇದ',
    nav: {
      home: 'ಮುಖಪುಟ',
      aiDoctor: 'ಎಐ ವೈದ್ಯ ಸಹಾಯಕ',
      prakriti: 'ಪ್ರಕೃತಿ ಪರೀಕ್ಷೆ',
      symptoms: 'ರೋಗಲಕ್ಷಣ ತಪಾಸಣೆ',
      doctors: 'ವೈದ್ಯರ ಸಮಾಲೋಚನೆ',
      medicines: 'ಔಷಧಿಗಳು',
      plants: 'ಔಷಧೀಯ ಸಸ್ಯಗಳು',
      articles: 'ಲೇಖನಗಳು',
      patientDashboard: 'ರೋಗಿಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      doctorDashboard: 'ವೈದ್ಯರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      adminDashboard: 'ಆಡಳಿತ ಮಂಡಳಿ',
      login: 'ಪ್ರವೇಶಿಸಿ',
      register: 'ನೋಂದಣಿ',
      logout: 'ನಿರ್ಗಮಿಸಿ',
    },
    hero: {
      title: 'ಎಐ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ವೈಯಕ್ತಿಕ ಆಯುರ್ವೇದ ಚಿಕಿತ್ಸೆ',
      subtitle: 'ನಿಮ್ಮ ಪ್ರಕೃತಿಯನ್ನು ತಿಳಿಯಿರಿ, ಅರ್ಹ ಆಯುರ್ವೇದ ವೈದ್ಯರೊಂದಿಗೆ ವೀಡಿಯೊ ಸಮಾಲೋಚನೆ ನಡೆಸಿ ಮತ್ತು ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
      ctaAssess: 'ಪ್ರಕೃತಿ ಪರೀಕ್ಷೆ ಮಾಡಿ',
      ctaAiDoctor: 'ಎಐ ಸಹಾಯಕರೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ',
      ctaFindDoctor: 'ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ',
    },
    ai: {
      title: 'ಎಐ ಆಯುರ್ವೇದಿಕ್ ವೈದ್ಯ ಸಹಾಯಕ',
      badge: 'ಚರಕ ಮತ್ತು ಶುಶ್ರುತ ಸಂಹಿತೆ ಆಧಾರಿತ ತಂತ್ರಜ್ಞಾನ',
      placeholder: 'ತ್ರಿದೋಷಗಳು, ದಿನಚರ್ಯೆ, ಗಿಡಮೂಲಿಕೆಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನಿಸಿ...',
      send: 'ಕಳುಹಿಸಿ',
      emergencyTitle: 'ತುರ್ತು ಚಿಕಿತ್ಸಾ ಎಚ್ಚರಿಕೆ',
      disclaimer: 'ಗಮನಿಸಿ: ಈ ಎಐ ವ್ಯವಸ್ಥೆಯು ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ, ಇದು ತುರ್ತು ಚಿಕಿತ್ಸೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
      citations: 'ಶಾಸ್ತ್ರೀಯ ಆಧಾರ ಗ್ರಂಥಗಳು',
    },
    prakriti: {
      title: 'ಆಯುರ್ವೇದ ಪ್ರಕೃತಿ ವಿಶ್ಲೇಷಣೆ',
      subtitle: 'ವಾತ, ಪಿತ್ತ ಮತ್ತು ಕಫ ದೋಷಗಳ ಸಮತೋಲನವನ್ನು ನಿಖರವಾಗಿ ಪರೀಕ್ಷಿಸಿ.',
      calculate: 'ನನ್ನ ಪ್ರಕೃತಿ ಲೆಕ್ಕಹಾಕಿ',
      yourResult: 'ನಿಮ್ಮ ಪ್ರಕೃತಿ ಫಲಿತಾಂಶ',
      dietTips: 'ಆಹಾರ ಕ್ರಮ',
      lifestyleTips: 'ದಿನಚರ್ಯ ಮಾರ್ಗದರ್ಶನ',
    },
    doctors: {
      title: 'ನೋಂದಾಯಿತ ಆಯುರ್ವೇದ ವೈದ್ಯರು',
      subtitle: 'ಅನುಭವಿ ಆಯುರ್ವೇದ ತಜ್ಞರೊಂದಿಗೆ ಆನ್‌ಲೈನ್ ವೀಡಿಯೊ ಸಮಾಲೋಚನೆ ನಿಗದಿಪಡಿಸಿ.',
      bookBtn: 'ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ',
      fee: 'ಸಮಾಲೋಚನಾ ಶುಲ್ಕ',
      experience: 'ಅನುಭವ',
      rating: 'ರೇಟಿಂಗ್',
    },
  },
};

class I18n {
  static getLanguage() {
    return localStorage.getItem('ayur_lang') || 'en';
  }

  static setLanguage(lang) {
    if (['en', 'hi', 'kn'].includes(lang)) {
      localStorage.setItem('ayur_lang', lang);
      window.dispatchEvent(new CustomEvent('lang:changed', { detail: { lang } }));
    }
  }

  static t(path) {
    const lang = this.getLanguage();
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const parts = path.split('.');
    let curr = dict;
    for (const p of parts) {
      if (curr && curr[p] !== undefined) {
        curr = curr[p];
      } else {
        // Fallback to English
        let fallback = TRANSLATIONS.en;
        for (const fp of parts) {
          fallback = fallback?.[fp];
        }
        return fallback || path;
      }
    }
    return curr;
  }
}

window.I18n = I18n;
