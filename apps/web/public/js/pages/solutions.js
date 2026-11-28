// Universal Ayurvedic Ailment & Wellness Solutions Directory Page
window.SolutionsPage = {
  activeCategory: 'all',
  searchQuery: '',

  // Master Comprehensive Clinical & Lifestyle Protocols Data
  protocols: [
    {
      id: 'joint-pain',
      category: 'pains',
      nameEn: 'Joint Pains, Knee Stiffness & Arthritis (Sandhivata)',
      nameHi: 'जोड़ों का दर्द, घुटनों की अकड़न एवं गठिया (संधिवात)',
      nameKn: 'ಕೀಲು ನೋವು, ಮೊಣಕಾಲು ಬಿಗಿತ ಮತ್ತು ಸಂಧಿವಾತ (ಸಂಧಿವಾತ)',
      badge: 'Vata Aggravation • Asthivaha Srotas',
      pathologyEn: 'Aggravated, cold, dry Vata dosha settles into bone junctions (Asthi-Sandhi), depleting natural lubricating fluid (Shleshaka Kapha) and creating joint friction, morning stiffness, and chronic cartilage wear.',
      pathologyHi: 'कुपित, शीतल और रूखा वात दोष अस्थि-संधियों में जाकर श्लेषक कफ को सुखा देता है, जिससे जोड़ों में घर्षण, अकड़न और पीड़ा उत्पन्न होती है।',
      pathologyKn: 'ಪ್ರಕೋಪಗೊಂಡ ತಂಪಾದ ಮತ್ತು ಒಣ ವಾತ ದೋಷವು ಕೀಲುಗಳಲ್ಲಿ ಸೇರಿಕೊಂಡು ಶ್ಲೇಷಕ ಕಫವನ್ನು ಒಣಗಿಸಿ ಕೀಲು ನೋವು ಮತ್ತು ಬಿಗಿತವನ್ನುಂಟುಮಾಡುತ್ತದೆ.',
      foodsEn: 'Warm moong dal soup cooked with cow ghee; cooked whole grains (old wheat, oats, brown rice); garlic-infused warm milk; roasted sesame seeds; cooked ginger, cumin, and turmeric; warm bone broths or light vegetable stews.',
      foodsHi: 'देशी गाय के घी में बनी मूंग दाल; पके हुए साबुत अनाज (गेहूं, दलिया); लहसुन युक्त गुनगुना दूध; भुने हुए तिल; सौंठ, जीरा और हल्दी युक्त गर्म भोजन।',
      foodsKn: 'ಹಸುವಿನ ತುಪ್ಪದಲ್ಲಿ ತಯಾರಿಸಿದ ಹೆಸರುಬೇಳೆ ಸೂಪ್; ಬೆಳ್ಳುಳ್ಳಿ ಬೇಯಿಸಿದ ಬಿಸಿ ಹಾಲು; ಹುರಿದ ಎಳ್ಳು; ಶುಂಠಿ, ಜೀರಿಗೆ ಮತ್ತು ಅರಿಶಿನಯುಕ್ತ ಬಿಸಿ ಆಹಾರ.',
      fruitsEn: '• Pomegranate (Dadima): High in punicalagins; powerful antioxidant suppressing joint cartilage erosion.\n• Papaya (Erandakarkati): Rich in papain & chymopapain reducing systemic joint inflammation.\n• Black Grapes & Munakka (Draksha): Nourishes synovial fluid and calms bone heat.\n• Cherries & Berries: Naturally lowers circulating uric acid crystals.',
      fruitsHi: '• अनार (दाड़िम): एंटी-ऑक्सीडेंट गुणों से भरपूर, जोड़ों के कार्टिलेज क्षय को रोकता है।\n• पपीता: पपेन एंजाइम सूजन कम करता है।\n• मुनक्का / काली द्राक्षा: जोड़ों के तरल पदार्थ को पोषण देता है।\n• चेरी एवं जामुन: यूरिक एसिड क्रिस्टल को बाहर निकालते हैं।',
      fruitsKn: '• ದಾಳಿಂಬೆ: ಪ್ರಬಲ ರೋಗನಿರೋಧಕ, ಕೀಲುಗಳ ಸವೆತವನ್ನು ತಡೆಯುತ್ತದೆ.\n• ಪರಂಗಿ ಹಣ್ಣು (ಪಪ್ಪಾಯಿ): ಕೀಲು ಊತವನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಒಣದ್ರಾಕ್ಷಿ (ಮುನಕ್ಕಾ): ಕೀಲುಗಳಿಗೆ ನೈಸರ್ಗಿಕ ತೇವಾಂಶ ನೀಡುತ್ತದೆ.\n• ಚೆರ್ರಿ ಮತ್ತು ನೇರಳೆ: ಯೂರಿಕ್ ಆಮ್ಲವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      avoidEn: 'Raw cold salads; deep-fried snacks; excess rajma/black gram; cold refrigerated water; air-conditioned drafts; fermented curd at night; suppressing the urge to pass urine or stool.',
      avoidHi: 'कच्चे ठंडे सलाद; ज्यादा राजमा/उड़द; फ्रिज का ठंडा पानी; एसी की सीधी ठंडी हवा; रात में खट्टा दही; प्राकृतिक वेगों को रोकना।',
      avoidKn: 'ಹಸಿ ತಂಪಾದ ಸಲಾಡ್; ಕರಿದ ತಿಂಡಿಗಳು; ಫ್ರಿಡ್ಜ್‌ನ ತಣ್ಣೀರು; ರಾತ್ರಿ ಮೊಸರು; ಮಲಮೂತ್ರ ವಿಸರ್ಜನೆ ತಡೆಯುವುದು.',
      medicines: [
        { name: 'Yograj Guggulu', dose: '2 tablets twice daily with warm water after meals', price: 225 },
        { name: 'Maharasnadi Kwath', dose: '20 ml with 20 ml warm water twice daily before meals', price: 250 },
        { name: 'Mahanarayan Thailam', dose: 'Warm gentle massage over affected joints twice daily', price: 265 },
      ],
      reductionProcessEn: '1. Agni Deepana (Day 1-3): Chew fresh ginger with rock salt before meals to burn digestive toxins (Ama).\n2. Snehana & Swedana (Day 4-14): Daily warm Mahanarayan oil massage followed by hot towel or salt fomentation.\n3. Shamana Therapy (Day 14-45): Take Yograj Guggulu & Maharasnadi Kwath to dissolve deep-seated Vata blockages.\n4. Rasayana (Day 45+): Ashwagandha powder with warm milk at bedtime for permanent joint & bone strength.',
      reductionProcessHi: '१. अग्नि दीपन (दिन १-३): भोजन से पूर्व सौंठ-सेंधा नमक चबाएं ताकि आम दोष पच सके।\n२. स्नेहन-स्वेदन (दिन ४-१४): महानारायण तैल की मालिश व गर्म सेंक।\n३. शमन चिकित्सा (दिन १४-४५): योगराज गुग्गुलु व महारास्नादि क्वाथ का नियमित सेवन।\n४. रसायन (दिन ४೫+): रात्रि में अश्वगंधा व दूध का सेवन कर अस्थि धातु को मजबूत बनाएं।',
      reductionProcessKn: '೧. ಅಗ್ನಿ ದೀಪನ (ದಿನ ೧-೩): ಊಟಕ್ಕೆ ಮುನ್ನ ಹಸಿಶುಂಠಿ-ಉಪ್ಪು ಸೇವಿಸಿ ಆಮದೋಷ ನಿವಾರಿಸಿ.\n೨. ಸ್ನೇಹನ-ಸ್ವೇದನ (ದಿನ ೪-೧೪): ಮಹಾನಾರಾಯಣ ತೈಲದಿಂದ ಮಸಾಜ್ ಮತ್ತು ಬಿಸಿ ಶಾಖ.\n೩. ಶಮನ ಚಿಕಿತ್ಸೆ (ದಿನ ೧೪-೪೫): ಯೋಗರಾಜ ಗುಗ್ಗುಲು ಮತ್ತು ಮಹಾರಾಸ್ನಾದಿ ಕ್ವಾಥ ಸೇವನೆ.\n೪. ರಸಾಯನ (ದಿನ ೪೫+): ರಾತ್ರಿ ಬಿಸಿ ಹಾಲಿನೊಂದಿಗೆ ಅಶ್ವಗಂಧ ಸೇವಿಸಿ ಕೀಲುಗಳನ್ನು ಬಲಪಡಿಸಿ.',
      lifestyleEn: 'Daily 15-minute gentle warm sesame oil massage (Abhyanga); avoid prolonged standing on cold tile floors; practice gentle Pawanmuktasana and Sukshma Vyayama.',
      lifestyleHi: 'प्रतिदिन १५ मिनट गुनगुने तिल के तेल से मालिश; ठंडे फर्श पर नंगे पैर न चलें; सूक्ष्म व्यायाम व पवनमुक्तासन करें।',
      lifestyleKn: 'ದಿನವೂ ೧೫ ನಿಮಿಷ ಬಿಸಿ ಎಳ್ಳೆಣ್ಣೆ ಮಸಾಜ್; ತಣ್ಣನೆಯ ನೆಲದ ಮೇಲೆ ಬರಿಗಾಲಲ್ಲಿ ನಡೆಯಬೇಡಿ; ಸರಳ ಯೋಗಾಸನ ಮಾಡಿ.',
    },
    {
      id: 'body-ache',
      category: 'pains',
      nameEn: 'Whole Body Aches, Muscle Fatigue & Weakness (Sarvanga Shoola)',
      nameHi: 'पूरे शरीर का दर्द, मांसपेशियों में थकावट एवं कमजोरी (सर्वांग शूल)',
      nameKn: 'ಮೈಕೈ ನೋವು, ಮಾಂಸಖಂಡಗಳ ಆಯಾಸ ಮತ್ತು ನಿಶ್ಯಕ್ತಿ (ಸರ್ವಾಂಗ ಶೂಲ)',
      badge: 'Vata-Kapha Imbalance • Mamsavaha Srotas',
      pathologyEn: 'Impaired digestion leads to metabolic toxin (Ama) accumulation in muscle fibers and micro-capillaries (Rasavaha/Mamsavaha Srotas), blocking nutrient absorption and causing generalized heaviness and muscular soreness.',
      pathologyHi: 'मंदाग्नि से उत्पन्न आम दोष मांसपेशियों और सूक्ष्म वाहिकाओं में अवरोध पैदा करता है, जिससे पूरे शरीर में भारीपन, सुस्ती और दर्द होता है।',
      pathologyKn: 'ಜೀರ್ಣಾಗ್ನಿಯ ಕೊರತೆಯಿಂದ ಉಂಟಾದ ಆಮವು ಮಾಂಸಖಂಡಗಳಲ್ಲಿ ರಕ್ತ ಸಂಚಾರ ತಡೆದು ಇಡೀ ಮೈಕೈ ನೋವು ಮತ್ತು ಆಯಾಸ ಉಂಟುಮಾಡುತ್ತದೆ.',
      foodsEn: 'Warm moong dal Khichdi with cumin and ghee; barley soup; ginger-turmeric tea; garlic rasam; vegetable soups seasoned with black pepper; warm water sipping.',
      foodsHi: 'हल्की मूंग दाल की खिचड़ी जीरा व घी के साथ; जौ का सूप; अदरक-हल्दी की चाय; काली मिर्च युक्त लहसुन की रसम; गुनगुना पानी।',
      foodsKn: 'ಜೀರಿಗೆ-ತುಪ್ಪ ಬೆರೆಸಿದ ಹೆಸರುಬೇಳೆ ಕಿಚಡಿ; ಬಾರ್ಲಿ ಸೂಪ್; ಶುಂಠಿ-ಅರಿಶಿನ ಕಷಾಯ; ಕರಿಮೆಣಸಿನ ಬೆಳ್ಳುಳ್ಳಿ ತಿಳಿಸಾರು; ಸದಾ ಬಿಸಿನೀರು.',
      fruitsEn: '• Fresh Figs (Anjeer): Packed with natural bio-available iron and magnesium relieving muscle cramps.\n• Ripe Bananas (Kadali): Excellent potassium to restore intracellular electrolyte equilibrium.\n• Dates (Kharjura): Nourishes Mamsa (muscle) and Majja (nerve) tissues, boosting Ojas.\n• Sweet Oranges: Natural bioflavonoids reducing systemic inflammation.',
      fruitsHi: '• अंजीर: प्राकृतिक मैग्नीशियम व आयरन से भरपूर, मांसपेशियों की ऐंठन मिटाता है।\n• पका केला: पोटेशियम का श्रेष्ठ स्रोत, ऊर्जा बहाल करता है।\n• खजूर: मांसपेशियों को बल प्रदान करता है और ओज बढ़ाता है।\n• मीठा संतरा: सूजन कम करता है और ताजगी देता है।',
      fruitsKn: '• ಅಂಜೂರ: ನೈಸರ್ಗಿಕ ಮೆಗ್ನೀಸಿಯಮ್ ಮತ್ತು ಕಬ್ಬಿಣಾಂಶ, ಸ್ನಾಯು ಸೆಳೆತ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.\n• ಬಾಳೆಹಣ್ಣು: ಪೊಟ್ಯಾಸಿಯಮ್‌ನಿಂದ ದೈಹಿಕ ಶಕ್ತಿ ಮರುಸ್ಥಾಪಿಸುತ್ತದೆ.\n• ಖರ್ಜೂರ: ಮಾಂಸಖಂಡಗಳಿಗೆ ಬಲ ನೀಡಿ ಓಜಸ್ಸನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.\n• ಕಿತ್ತಳೆ ಹಣ್ಣು: ವಿಟಮಿನ್ ಸಿ ಶಕ್ತಿಯನ್ನು ವೃದ್ಧಿಸುತ್ತದೆ.',
      avoidEn: 'Heavy non-vegetarian curries; cold ice cream; sleeping during daytime (Divaswapna); processed packaged bakery items; leftover stale foods.',
      avoidHi: 'भारी व बासी भोजन; दिन में सोना (दिवास्वप्न); बेकरी के मैदा उत्पाद; अत्यधिक ठंडा पानी।',
      avoidKn: 'ಭಾರವಾದ ಮಾಂಸಾಹಾರ; ಹಗಲು ನಿದ್ರೆ; ಪ್ಯಾಕೇಜ್ ಮಾಡಿದ ಬೇಕರಿ ತಿನಿಸುಗಳು; ತಂಗಳನ್ನ.',
      medicines: [
        { name: 'Dashamularishta', dose: '20 ml with equal warm water after meals twice daily', price: 215 },
        { name: 'Ashwagandharishta', dose: '15 ml twice daily after food', price: 210 },
        { name: 'Triphala Churna', dose: '3g with warm water at bedtime', price: 155 },
      ],
      reductionProcessEn: '1. Fasting / Light Diet (Day 1-2): Take light ginger broth to clear circulating Ama toxins.\n2. Tissue Hydration (Day 3-7): Drink warm cumin-coriander water throughout the day.\n3. Restorative Tonification (Day 7-30): Dashamularishta & Ashwagandharishta to nourish depleted Mamsa Dhatu.',
      reductionProcessHi: '१. लंघन / हल्का आहार (दिन १-२): अदरक युक्त हल्का सूप पिएं ताकि आम दोष निकल सके।\n२. जल चिकित्सा (दिन ३-७): दिनभर जीरा-धनिया का गुनगुना पानी पिएं।\n३. धातु पोषण (दिन ७-३०): दशमूलारिष्ट व अश्वगंधारिष्ट से मांसपेशियों को पुनः शक्तिशाली बनाएं।',
      reductionProcessKn: '೧. ಲಂಘನ (ದಿನ ೧-೨): ಶುಂಠಿ ತಿಳಿಸಾರು ಸೇವಿಸಿ ಆಮದೋಷ ನಿವಾರಿಸಿ.\n೨. ಜಲ ಚಿಕಿತ್ಸೆ (ದಿನ ೩-೭): ದಿನವಿಡೀ ಜೀರಿಗೆ-ಕೊತ್ತಂಬರಿ ಬಿಸಿನೀರು ಕುಡಿಯಿರಿ.\n೩. ಧಾತು ಪೋಷಣೆ (ದಿನ ೭-೩೦): ದಶಮೂಲಾರಿಷ್ಟ ಮತ್ತು ಅಶ್ವಗಂಧಾರಿಷ್ಟ ಸೇವಿಸಿ ಶಕ್ತಿ ಹೆಚ್ಚಿಸಿ.',
      lifestyleEn: 'Ensure 7-8 hours of sound nighttime sleep; gentle warm water bath with Epsom salt; morning 10-minute Surya Namaskar.',
      lifestyleHi: 'रात में ७-८ घंटे की पूरी नींद; गुनगुने पानी से स्नान; सुबह १० मिनट सूर्य नमस्कार।',
      lifestyleKn: 'ರಾತ್ರಿ ೭-೮ ಗಂಟೆಗಳ ನಿದ್ರೆ; ಬಿಸಿ ನೀರಿನ ಸ್ನಾನ; ಪ್ರತಿದಿನ ಸೂರ್ಯ ನಮಸ್ಕಾರ.',
    },
    {
      id: 'headache',
      category: 'head',
      nameEn: 'Headaches, Migraines & Mental Tension (Shirashoola / Suryavarta)',
      nameHi: 'सिरदर्द, आधासीसी (माइग्रेन) एवं मानसिक तनाव (शिरःशूल)',
      nameKn: 'ತಲೆನೋವು, ಮೈಗ್ರೇನ್ ಮತ್ತು ಮಾನಸಿಕ ಒತ್ತಡ (ಶಿರಃಶೂಲ)',
      badge: 'Pitta-Vata Vitiation • Majjavaha Srotas',
      pathologyEn: 'Mental stress, lack of sleep, or digestive acidity causes aggravated Pitta and Vata to rise up to the head (Urdhvaga Pitta), triggering pulsating vascular dilation, cranial burning, or sharp temporal aches.',
      pathologyHi: 'तनाव, अधूरी नींद या पेट की गैस के कारण कुपित पित्त और वात ऊपर सिर की ओर चढ़ जाते हैं, जिससे नसों में खिंचाव, जलन और तीव्र सिरदर्द होता है।',
      pathologyKn: 'ಮಾನಸಿಕ ಒತ್ತಡ, ನಿದ್ರಾಹೀನತೆ ಅಥವಾ ಅಸಿಡಿಟಿಯಿಂದ ಪಿತ್ತ ಮತ್ತು ವಾತ ದೋಷಗಳು ನೆತ್ತಿಗೆ ಏರಿ ನರಗಳ ಸೆಳೆತ ಹಾಗೂ ತೀವ್ರ ತಲೆನೋವನ್ನುಂಟುಮಾಡುತ್ತವೆ.',
      foodsEn: 'Cow milk boiled with cardamom; sweet cooling drinks; soaked almonds; coriander tea; sweet cucumber; ghee in cooking; mint leaves infusion; coconut water.',
      foodsHi: 'इलायची युक्त गाय का दूध; ठंडाई; भीगे हुए बादाम; धनिए का पानी; खीरा; भोजन में शुद्ध घी; नारियल पानी।',
      foodsKn: 'ಏಲಕ್ಕಿ ಬೆರೆಸಿದ ಹಸುವಿನ ಹಾಲು; ನೆನೆಸಿದ ಬಾದಾಮಿ; ಕೊತ್ತಂಬರಿ ಬೀಜದ ಕಷಾಯ; ಸೌತೆಕಾಯಿ; ಅಡುಗೆಯಲ್ಲಿ ಹಸುವಿನ ತುಪ್ಪ; ಎಳನೀರು.',
      fruitsEn: '• Sweet Pomegranate: Unmatched Pitta neutralizer that calms intracranial inflammation.\n• Watermelon: Superb cooling hydration easing tension headaches and vascular constriction.\n• Sweet Red Apples: Eaten on empty stomach with rock salt relieves migraine spikes.\n• Sweet Grapes: Flushes hepatic heat and calms ocular strain.',
      fruitsHi: '• मीठा अनार: पित्त शामक, सिर के अंदर की गर्मी व जलन को शांत करता है।\n• तरबूज: भरपूर जलयोजन प्रदान कर नसों के तनाव को कम करता है।\n• मीठा सेब: सुबह खाली पेट थोड़ा सेंधा नमक लगाकर खाने से माइग्रेन में चमत्कारी लाभ।\n• मीठे अंगूर: आंखों की थकान और सिर का भारीपन दूर करते हैं।',
      fruitsKn: '• ಸಿಹಿ ದಾಳಿಂಬೆ: ಪಿತ್ತವನ್ನು ತಂಪುಗೊಳಿಸಿ ತಲೆನೋವನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಕಲ್ಲಂಗಡಿ: ದೇಹವನ್ನು ತಂಪಾಗಿಸಿ ನರಗಳ ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.\n• ಸಿಹಿ ಸೇಬು: ಬೆಳಿಗ್ಗೆ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ಸೈಂಧವ ಉಪ್ಪು ಹಾಕಿ ತಿಂದರೆ ಮೈಗ್ರೇನ್ ಶಮನ.\n• ದ್ರಾಕ್ಷಿ: ಕಣ್ಣಿನ ಆಯಾಸ ಮತ್ತು ತಲೆಯ ಉಷ್ಣತೆಯನ್ನು ನಿವಾರಿಸುತ್ತದೆ.',
      avoidEn: 'Direct midday sun exposure; skipping meals; fermented foods (curd, vinegar); green chilies; excess coffee/tea; loud noise and blue-screen glare late at night.',
      avoidHi: 'तेज धूप; भूखे पेट रहना; खट्टा सिरका, दही; तेज हरी मिर्च; अत्यधिक चाय/कॉफ़ी; देर रात मोबाइल स्क्रीन देखना।',
      avoidKn: 'ಬಿಸಿಲಿನಲ್ಲಿ ಅಲೆಯುವುದು; ಉಪವಾಸ ಇರುವುದು; ಹುಳಿ, ಉಪ್ಪಿನಕಾಯಿ, ಮೊಸರು; ಅತಿಯಾದ ಕಾಫಿ-ಟೀ; ರಾತ್ರಿ ಮೊಬೈಲ್ ಬಳಕೆ.',
      medicines: [
        { name: 'Anu Thailam (Nasal Drops)', dose: '2 drops in each nostril every morning (Nasya therapy)', price: 135 },
        { name: 'Brahmi Vati (Medhya Rasayana)', dose: '1 tablet twice daily with warm milk', price: 285 },
        { name: 'Shankhapushpi Syrup', dose: '15 ml twice daily with water', price: 160 },
      ],
      reductionProcessEn: '1. Nasya Therapy (Daily Morning): Instill 2 drops of lukewarm Anu Thailam in each nostril to clear cranial sinuses.\n2. Pitta Pacification: Take Brahmi Vati and sip coriander-cumin infusion to cool intracranial blood pressure.\n3. Foot Massage (Padabhyanga): Massage cow ghee or sesame oil on soles of feet before bedtime to draw heat downwards.',
      reductionProcessHi: '१. नस्य चिकित्सा (सुबह): दोनों नथुनों में २-२ बूंद अणु तैल डालें ताकि सिर के सूक्ष्म छिद्र खुलें।\n२. पित्त शमन: ब्राह्मी वटी लें और धनिया-जीरे का पानी पिएं।\n३. पादाभ्यंग: रात को सोने से पहले पैरों के तलवों पर गाय के घी से मालिश करें ताकि सिर की गर्मी नीचे उतरे।',
      reductionProcessKn: '೧. ನಸ್ಯ ಚಿಕಿತ್ಸೆ: ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಎರಡೂ ಮೂಗಿನ ಹೊಳ್ಳೆಗಳಿಗೆ ೨ ಹನಿ ಅಣು ತೈಲ ಹಾಕಿ.\n೨. ಪಿತ್ತ ಶಮನ: ಬ್ರಾಹ್ಮೀ ವಟಿ ಸೇವಿಸಿ ಕೊತ್ತಂಬರಿ ಕಷಾಯ ಕುಡಿಯಿರಿ.\n೩. ಪಾದಾಭ್ಯಂಗ: ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ ಅಂಗಾಲುಗಳಿಗೆ ಹಸುವಿನ ತುಪ್ಪದಿಂದ ಮಸಾಜ್ ಮಾಡಿ.',
      lifestyleEn: 'Practice Sheetali & Anulom Vilom Pranayama for 10 minutes; apply sandalwood paste on forehead during acute episodes; avoid late night screen glare.',
      lifestyleHi: 'प्रतिदिन १० मिनट अनुलोम-विलोम व शीतली प्राणायाम; माथे पर चंदन का लेप लगाएं; अंधेरे शांत कमरे में विश्राम करें।',
      lifestyleKn: 'ದಿನವೂ ೧೦ ನಿಮಿಷ ಅನುಲೋಮ-ವಿಲೋಮ ಮತ್ತು ಶೀತಲೀ ಪ್ರಾಣಾಯಾಮ; ಹಣೆಗೆ ಶ್ರೀಗಂಧ ಲೇಪನ; ಶಾಂತ ವಾತಾವರಣದಲ್ಲಿ ವಿಶ್ರಾಂತಿ.',
    },
    {
      id: 'stomach-ache',
      category: 'stomach',
      nameEn: 'Stomach Ache, Acidity, Heartburn & Bloating (Udarashoola / Amlapitta)',
      nameHi: 'पेट दर्द, एसिडिटी, सीने में जलन एवं गैस (उदरशूल / अम्लपित्त)',
      nameKn: 'ಹೊಟ್ಟೆ ನೋವು, ಅಸಿಡಿಟಿ, ಎದೆಯುರಿ ಮತ್ತು ಗ್ಯಾಸ್ಟ್ರಿಕ್ (ಉದರಶೂಲ / ಆಮ್ಲಪಿತ್ತ)',
      badge: 'Pachaka Pitta & Samana Vata • Annavaha Srotas',
      pathologyEn: 'Excessive spicy, fried, or irregular meals aggravate Pachaka Pitta (acidic secretion) while disturbing Samana Vata, leading to mucosal burning, stomach cramps, sour burps, and trapped intestinal gas.',
      pathologyHi: 'अधिक तीखा, तला हुआ व असमय भोजन पाचक पित्त में अम्लीयता बढ़ाता है और समान वात को बिगाड़ता है, जिससे पेट में ऐंठन, सीने में जलन और खट्टी डकारें आती हैं।',
      pathologyKn: 'ಅತಿಯಾದ ಖಾರ, ಎಣ್ಣೆ ಪದಾರ್ಥಗಳು ಪಾಚಕ ಪಿತ್ತವನ್ನು ಹೆಚ್ಚಿಸಿ ಸಮಾನ ವಾತವನ್ನು ಕೆಡಿಸುತ್ತವೆ. ಇದರಿಂದ ಹೊಟ್ಟೆ ಸೆಳೆತ, ಎದೆಯುರಿ ಮತ್ತು ಹುಳಿತೇಗು ಉಂಟಾಗುತ್ತದೆ.',
      foodsEn: 'Cold cow milk with crushed fennel; tender coconut water; boiled moong dal; cooling cucumber; barley water; bottle gourd (lauki) soup; freshly cooked warm rice with ghee.',
      foodsHi: 'सौंफ युक्त ठंडा दूध; नारियल पानी; उबली मूंग दाल; लौकी की सब्जी; जौ का पानी; हल्का पल्का भोजन व देशी घी।',
      foodsKn: 'ಸೋಂಪು ಬೆರೆಸಿದ ತಂಪಾದ ಹಾಲು; ಎಳನೀರು; ಹೆಸರುಬೇಳೆ ಸಾರು; ಸೋರೆಕಾಯಿ ಪಲ್ಯ; ಬಾರ್ಲಿ ನೀರು; ತುಪ್ಪದ ಅನ್ನ.',
      fruitsEn: '• Indian Gooseberry (Amalaki): The supreme Pitta pacifier; regenerates gastric mucosa without altering pH balance.\n• Bael Fruit (Bilva): Classical remedy for intestinal spasms, IBS, and gut lining inflammation.\n• Tender Coconut Pulp: Soothes ulcerated mucosal lining and neutralizes active acidity.\n• Soaked Munakka (Raisins): Mild cooling laxative clearing accumulated bile.',
      fruitsHi: '• आंवला: सर्वश्रेष्ठ पित्त शामक, आमाशय की दीवारों को ठंडक पहुंचाता है।\n• बेल का फल (बिल्व): आंतों की ऐंठन व मरोड़ का रामबाण इलाज।\n• नारियल की मलाई: आमाशय के छालों को ठीक करती है और एसिड शांत करती है।\n• मुनक्का: पित्त को शरीर से बाहर निकालता है और पेट साफ करता है।',
      fruitsKn: '• ನೆಲ್ಲಿಕಾಯಿ (ಆಮ್ಲ): ಶ್ರೇಷ್ಠ ಪಿತ್ತ ಶಾಮಕ, ಜಠರದ ಆಮ್ಲೀಯತೆಯನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಬೇಲದ ಹಣ್ಣು: ಹೊಟ್ಟೆ ಸೆಳೆತ ಮತ್ತು ಕರುಳಿನ ಉರಿಯೂತಕ್ಕೆ ರಾಮಬಾಣ.\n• ಎಳನೀರಿನ ಗಂಜಿ: ಜಠರದ ಒಳಪದರವನ್ನು ರಕ್ಷಿಸಿ ತಂಪಾಗಿಸುತ್ತದೆ.\n• ನೆನೆಸಿದ ಒಣದ್ರಾಕ್ಷಿ: ಪಿತ್ತವನ್ನು ನಿವಾರಿಸಿ ಮಲಬದ್ಧತೆ ಹೋಗಲಾಡಿಸುತ್ತದೆ.',
      avoidEn: 'Deep-fried samosas/pakoras; green/red chili powders; vinegar, pickles and fermented batter; carbonated soda; citrus juices on empty stomach; smoking and alcohol.',
      avoidHi: 'समोसा, पकोड़े, तली चीजें; लाल-हरी मिर्च; सिरका, अचार; कोल्ड ड्रिंक्स; खाली पेट खट्टे फल; शराब व धूम्रपान।',
      avoidKn: 'ಕರಿದ ತಿಂಡಿಗಳು; ಖಾರದ ಪುಡಿ; ಉಪ್ಪಿನಕಾಯಿ, ಹುಳಿ ಪದಾರ್ಥಗಳು; ಸೋಡಾ, ಕೋಲ್ಡ್ ಡ್ರಿಂಕ್ಸ್; ಮದ್ಯಪಾನ, ಧೂಮಪಾನ.',
      medicines: [
        { name: 'Avipattikar Churna', dose: '3g to 5g with lukewarm water before meals twice daily', price: 165 },
        { name: 'Kamadudha Ras (Moti Yukta)', dose: '1 tablet twice daily with cold milk or water', price: 295 },
        { name: 'Triphala Churna', dose: '3g with warm water at bedtime', price: 155 },
      ],
      reductionProcessEn: '1. Neutralize Burning (Immediate): Drink half cup cold milk with 1 tsp soaked crushed fennel seeds.\n2. Restore Stomach Mucosa: Take Avipattikar Churna before lunch and dinner to neutralize excess hydrochloric acid.\n3. Clear Constipation (Ama Nashana): Take Triphala at night to prevent bile accumulation in the liver.',
      reductionProcessHi: '१. जलन को शांत करें (तुरंत): आधा कप ठंडा दूध व १ चम्मच भीगी सौंफ का पानी पिएं।\n२. एसिड शांत करें: भोजन से पहले अविपत्तिकर चूर्ण गुनगुने पानी के साथ लें।\n३. आंतों की सफाई: रात को त्रिफला चूर्ण लें ताकि आंतों में जमा पित्त साफ हो सके।',
      reductionProcessKn: '೧. ತಕ್ಷಣದ ಉರಿ ಶಮನ: ಅರ್ಧ ಲೋಟ ತಣ್ಣನೆಯ ಹಾಲಿಗೆ ೧ ಚಮಚ ಸೋಂಪು ಪುಡಿ ಬೆರೆಸಿ ಕುಡಿಯಿರಿ.\n೨. ಆಮ್ಲ ನಿಯಂತ್ರಣ: ಊಟಕ್ಕೆ ಮುನ್ನ ಅವಿಪತ್ತಿಕರ ಚೂರ್ಣ ಸೇವಿಸಿ.\n೩. ಕರುಳಿನ ಶುದ್ಧೀಕರಣ: ರಾತ್ರಿ ತ್ರಿಫಲಾ ಚೂರ್ಣ ಸೇವಿಸಿ ಪಿತ್ತ ಹೊರಹಾಕಿ.',
      lifestyleEn: 'Eat meals at fixed clock hours; avoid lying down for 2 hours after food (Vajrasana for 10 minutes after lunch); avoid tight belts around waist.',
      lifestyleHi: 'नियत समय पर भोजन करें; खाने के तुरंत बाद न लेटें (भोजनोपरांत १० मिनट वज्रासन में बैठें); ढीले वस्त्र पहनें।',
      lifestyleKn: 'ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಊಟ ಮಾಡಿ; ಊಟವಾದ ತಕ್ಷಣ ಮಲಗಬೇಡಿ (೧೦ ನಿಮಿಷ ವಜ್ರಾಸನದಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಿ); ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಧರಿಸಬೇಡಿ.',
    },
    {
      id: 'diabetes',
      category: 'diabetes',
      nameEn: 'Diabetic Wellness, High Blood Sugar & Metabolic Sluggishness (Prameha / Madhumeha)',
      nameHi: 'मधुमेह, उच्च रक्त शर्करा एवं चयापचय विकार (प्रमेह / मधुमेह)',
      nameKn: 'ಮಧುಮೇಹ, ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ ನಿಯಂತ್ರಣ ಮತ್ತು ಚಯಾಪಚಯ ದೋಷ (ಪ್ರಮೇಹ / ಮಧುಮೇಹ)',
      badge: 'Kapha-Vata Dominance • Medovaha & Mutravaha Srotas',
      pathologyEn: 'Excessive sweet, heavy, sedentary living vitiates Kapha and Medas (adipose fat), obstructing the channels of insulin and glucose metabolism. Over time, it weakens Ojas (vital immunity) causing diabetic debility (Dhatukshaya).',
      pathologyHi: 'अत्यधिक मीठा, कफवर्धक व निष्क्रिय जीवनशैली कफ और मेद (चर्बी) को दूषित कर देती है, जिससे मूत्रवाहिनियों में शर्करा का क्षरण होता है और ओज का ह्रास होता है।',
      pathologyKn: 'ಅತಿಯಾದ ಸಿಹಿ ಮತ್ತು ಜಡ ಜೀವನಶೈಲಿಯು ಕಫ ಮತ್ತು ಮೇದಸ್ಸನ್ನು ಹೆಚ್ಚಿಸಿ ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆ ಮಟ್ಟವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ ಹಾಗೂ ಓಜಸ್ಸನ್ನು ಕ್ಷೀಣಿಸುತ್ತದೆ.',
      foodsEn: 'Barley (Yava) roti and porridge; roasted horsegram soup (Kulattha); bitter gourd (Karela); fenugreek (Methi) seeds soaked overnight; drumstick (Moringa) leaves; Indian millet (Ragi, Jowar); turmeric in all cooking.',
      foodsHi: 'जौ की रोटी व दलिया; कुलथी की दाल; करेले की सब्जी; रातभर भीगी मेथी का पानी; सहजन (मोरिंगा) की पत्तियां; रागी व ज्वार; हल्दी का भरपूर उपयोग।',
      foodsKn: 'ಬಾರ್ಲಿ ರೊಟ್ಟಿ ಮತ್ತು ಗಂಜಿ; ಹುರುಳಿ ಕಾಳಿನ ಸೂಪ್; ಹಾಗಲಕಾಯಿ ಪಲ್ಯ; ರಾತ್ರಿ ನೆನೆಸಿದ ಮೆಂತ್ಯೆ ನೀರು; ನುಗ್ಗೆ ಸೊಪ್ಪು; ರಾಗಿ ಮತ್ತು ಜೋಳ; ಅರಿಶಿನ.',
      fruitsEn: '• Jamun / Black Plum (Jambu): The premier anti-diabetic fruit; jamboline glycoside inhibits starch-to-sugar conversion.\n• Indian Gooseberry (Amalaki): Powerful chromium content stimulates beta cells and regulates HbA1c.\n• Guava (Amritphala): High pectin fiber and low glycemic index slow down postprandial glucose surges.\n• Green Apples: Rich in quercetin and fiber without spiking blood sugar.',
      fruitsHi: '• जामुन: सर्वश्रेष्ठ मधुमेह शामक फल; इसका जम्बोलिन तत्व स्टार्च को शुगर में बदलने से रोकता है।\n• आंवला: प्राकृतिक क्रोमियम अग्न्याशय को सक्रिय कर इंसुलिन बढ़ाता है।\n• अमरूद: उच्च पेक्टिन फाइबर भोजन के बाद शुगर स्पाइक को रोकता है।\n• हरा सेब: कम ग्लाइसेमिक इंडेक्स और समृद्ध फाइबर युक्त।',
      fruitsKn: '• ನೇರಳೆ ಹಣ್ಣು (ಜಾಂಬೂ): ಮಧುಮೇಹಕ್ಕೆ ಸರ್ವಶ್ರೇಷ್ಠ ಹಣ್ಣು; ಪಿಷ್ಟವನ್ನು ಸಕ್ಕರೆಯಾಗಿ ಪರಿವರ್ತಿಸುವುದನ್ನು ತಡೆಯುತ್ತದೆ.\n• ಬೆಟ್ಟದ ನೆಲ್ಲಿಕಾಯಿ: ಮೇದೋಜೀರಕ ಗ್ರಂಥಿಯನ್ನು ಉತ್ತೇಜಿಸಿ ಇನ್ಸುಲಿನ್ ಉತ್ಪಾದಿಸುತ್ತದೆ.\n• ಸೀಬೆಹಣ್ಣು (ಪೇರಲ): ಅಧಿಕ ನಾರಿನಂಶ, ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆ ಹೆಚ್ಚಾಗದಂತೆ ತಡೆಯುತ್ತದೆ.\n• ಹಸಿರು ಸೇಬು: ಕಡಿಮೆ ಸಕ್ಕರೆ ಅಂಶ ಮತ್ತು ಅಧಿಕ ರೋಗನಿರೋಧಕ ಶಕ್ತಿ.',
      avoidEn: 'White refined sugar, jaggery, bakery sweets; white rice; potatoes, sweet potatoes; sweet bananas and mangoes; sleeping during daytime; sedentary couch sitting.',
      avoidHi: 'सफेद चीनी, गुड़, मिठाइयां; पॉलिश किया हुआ सफेद चावल; आलू, शकरकंद; आम व चीकू; दिन में सोना; बिना व्यायाम के बैठे रहना।',
      avoidKn: 'ಬಿಳಿ ಸಕ್ಕರೆ, ಬೆಲ್ಲ, ಸಿಹಿತಿಂಡಿ; ಪಾಲಿಶ್ ಮಾಡಿದ ಅನ್ನ; ಆಲೂಗಡ್ಡೆ; ಮಾವಿನಹಣ್ಣು, ಬಾಳೆಹಣ್ಣು; ಹಗಲು ನಿದ್ರೆ; ವ್ಯಾಯಾಮವಿಲ್ಲದ ಜಡತ್ವ.',
      medicines: [
        { name: 'Triphala Churna', dose: '5g with warm water at bedtime', price: 155 },
        { name: 'Chitrakadi Vati', dose: '1 tablet after meals to restore Medas metabolism', price: 195 },
        { name: 'Kaishore Guggulu', dose: '2 tablets twice daily to prevent diabetic neuropathy', price: 235 },
      ],
      reductionProcessEn: '1. Glycemic Detox (Week 1): Drink 1 glass warm water with 1 tsp fenugreek powder and 1 tsp amla juice on empty stomach.\n2. Metabolic Ignition: Replace white wheat and white rice with pure barley (Yava) and millet.\n3. Pancreatic Vitality (Month 1-3): Take classical anti-glycemic formulations to regenerate insulin sensitivity and protect kidney channels.',
      reductionProcessHi: '१. डिटॉक्स (सप्ताह १): सुबह खाली पेट १ गिलास गुनगुने पानी में १ चम्मच मेथी दाना पाउडर व आंवला रस लें।\n२. आहार परिवर्तन: सफेद चावल-गेहूं त्यागकर जौ व मोटे अनाज (बाजरा, ज्वार) अपनाएं।\n३. अग्न्याशय सुरक्षा (माह १-३): शास्त्रीय औषधियों से इंसुलिन संवेदनशीलता बढ़ाएं और गुर्दे की रक्षा करें।',
      reductionProcessKn: '೧. ಸಕ್ಕರೆ ಡಿಟಾಕ್ಸ್: ಬೆಳಿಗ್ಗೆ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ೧ ಚಮಚ ಮೆಂತ್ಯೆ ಪುಡಿ ಮತ್ತು ನೆಲ್ಲಿಕಾಯಿ ರಸ ಬಿಸಿನೀರಿನಲ್ಲಿ ಕುಡಿಯಿರಿ.\n೨. ಧಾನ್ಯ ಬದಲಾವಣೆ: ಬಿಳಿ ಅಕ್ಕಿ ಬದಲು ಬಾರ್ಲಿ ಮತ್ತು ಸಿರಿಧಾನ್ಯಗಳನ್ನು ಸೇವಿಸಿ.\n೩. ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ರಕ್ಷಣೆ: ಆಯುರ್ವೇದ ಔಷಧಿಗಳಿಂದ ಇನ್ಸುಲಿನ್ ದಕ್ಷತೆಯನ್ನು ಹೆಚ್ಚಿಸಿ.',
      lifestyleEn: 'Brisk 45-minute morning walk (Kapha reduction); practice Kapalbhati (5 minutes) and Mandukasana (frog pose) daily; never sleep after lunch.',
      lifestyleHi: 'प्रतिदिन सुबह ४೫ मिनट तेज चाल (कफ का नाश); कपालभाति व मंडूकासन का अभ्यास; दिन में सोने से बचें।',
      lifestyleKn: 'ದಿನವೂ ಬೆಳಿಗ್ಗೆ ೪೫ ನಿಮಿಷಗಳ ಬಿರುಸಿನ ನಡಿಗೆ; ಕಪಾಲಭಾತಿ ಮತ್ತು ಮಂಡೂಕಾಸನ ಪ್ರಾಣಾಯಾಮ; ಮಧ್ಯಾಹ್ನ ನಿದ್ರೆ ಮಾಡಬೇಡಿ.',
    },
    {
      id: 'hypertension-heart',
      category: 'lifestyle',
      nameEn: 'High Blood Pressure & Cardiac Wellness (Rakta Chap / Hridaya Swasthya)',
      nameHi: 'उच्च रक्तचाप एवं हृदय स्वास्थ्य (रक्त चाप / हृदय स्वास्थ्य)',
      nameKn: 'ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಹೃದಯದ ಆರೋಗ್ಯ (ರಕ್ತ ಚಾಪ / ಹೃದಯ ಸ್ವಾಸ್ಥ್ಯ)',
      badge: 'Vyana Vata & Sadhaka Pitta • Raktavaha Srotas',
      pathologyEn: 'Excessive mental pressure, anger, salty food, and arterial stiffness disrupt Vyana Vata (pumping circulation) and Sadhaka Pitta, forcing the heart to pump against high peripheral vascular resistance.',
      pathologyHi: 'मानसिक तनाव, क्रोध, अत्यधिक नमक और धमनियों में रुकावट व्यान वात और साधक पित्त को असंतुलित कर हृदय पर अतिरिक्त दबाव डालती है।',
      pathologyKn: 'ಮಾನಸಿಕ ಒತ್ತಡ, ಅತಿಯಾದ ಉಪ್ಪು ಮತ್ತು ರಕ್ತನಾಳಗಳ ಸಂಕೋಚನದಿಂದ ವ್ಯಾನ ವಾತ ಕೆಟ್ಟು ರಕ್ತದೊತ್ತಡ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
      foodsEn: 'Boiled garlic in milk; cooked bottle gourd (lauki) juice; tender coconut water; flaxseed powder (Linseed); oats porridge; fresh coriander and mint.',
      foodsHi: 'लहसुन युक्त दूध; लौकी का ताजा सूप; नारियल पानी; अलसी (फ्लेक्ससीड) का चूर्ण; दलिया; हरा धनिया व पुदीना।',
      foodsKn: 'ಬೆಳ್ಳುಳ್ಳಿ ಬೇಯಿಸಿದ ಹಾಲು; ಸೋರೆಕಾಯಿ ಸೂಪ್; ಎಳನೀರು; ಅಗಸೆ ಬೀಜದ ಪುಡಿ; ಓಟ್ಸ್ ಗಂಜಿ; ಕೊತ್ತಂಬರಿ-ಪುದೀನ.',
      fruitsEn: '• Watermelon: Rich in L-citrulline, an amino acid that dilates blood vessels and drops arterial tension.\n• Pomegranate: Acts as a natural ACE-inhibitor, improving arterial elasticity and lowering systolic pressure.\n• Blueberries & Blackberries: Anthocyanins strengthen vascular endothelial lining.\n• Sweet Oranges: Abundant potassium flushing out excess bodily sodium.',
      fruitsHi: '• तरबूज: एल-सिट्रूलिन से भरपूर, रक्त वाहिकाओं को फैलाकर बीपी तुरंत घटाता है।\n• अनार: धमनियों के लचीलेपन को सुधारता है और सिस्टोलिक दबाव कम करता है।\n• जामुन / ब्लूबेरी: नसों की आंतरिक दीवारों को मजबूत बनाती हैं।\n• मीठा संतरा: पोटेशियम से भरपूर जो शरीर से अतिरिक्त नमक बाहर फेंकता है।',
      fruitsKn: '• ಕಲ್ಲಂಗಡಿ: ರಕ್ತನಾಳಗಳನ್ನು ವಿಸ್ತರಿಸಿ ರಕ್ತದೊತ್ತಡವನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ದಾಳಿಂಬೆ: ಅಪಧಮನಿಗಳ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವವನ್ನು ಕಾಪಾಡುತ್ತದೆ.\n• ನೇರಳೆ ಹಣ್ಣು: ರಕ್ತನಾಳಗಳ ಒಳಗೋಡೆಯನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.\n• ಕಿತ್ತಳೆ: ಹೆಚ್ಚುವರಿ ಸೋಡಿಯಂ ಹೊರಹಾಕಿ ಹೃದಯವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.',
      avoidEn: 'Table salt; papad, pickles, processed salted snacks; deep-fried foods; alcohol, smoking; anger outbursts; red meat.',
      avoidHi: 'सफेद नमक; पापड़, अचार, नमकीन भुजिया; तली हुई चीजें; शराब, सिगरेट; अत्यधिक गुस्सा व चिंता।',
      avoidKn: 'ಹೆಚ್ಚುವರಿ ಉಪ್ಪು; ಹಪ್ಪಳ, ಉಪ್ಪಿನಕಾಯಿ, ಚಿಪ್ಸ್; ಎಣ್ಣೆಯಲ್ಲಿ ಕರಿದ ತಿನಿಸುಗಳು; ಕೋಪ, ಧೂಮಪಾನ.',
      medicines: [
        { name: 'Brahmi Vati (Medhya Rasayana)', dose: '1 tablet twice daily to calm arterial tension', price: 285 },
        { name: 'Ashwagandharishta', dose: '15 ml with equal warm water after meals', price: 210 },
        { name: 'Shankhapushpi Syrup', dose: '10 ml twice daily for nervous tranquility', price: 160 },
      ],
      reductionProcessEn: '1. Sodium Clearance: Eliminate added white salt; substitute with trace rock salt (Saindhava Lavana).\n2. Vasodilatory Herbal Protocol: Take Brahmi & Arjuna preparations to ease peripheral vascular load.\n3. Nervous Cooling: Practice 15 minutes of slow Nadi Shodhana (Alternate Nostril) pranayama twice daily.',
      reductionProcessHi: '१. नमक का त्याग: सफेद नमक बंद कर सेंधा नमक का सीमित प्रयोग करें।\n२. अर्जुन व ब्राह्मी चिकित्सा: धमनियों की रुकावट दूर कर हृदय को बल प्रदान करें।\n३. नाड़ी शोधन प्राणायाम: प्रतिदिन सुबह-शाम १५ मिनट अनुलोम-विलोम करें।',
      reductionProcessKn: '೧. ಉಪ್ಪು ತ್ಯಾಗ: ಬಿಳಿ ಉಪ್ಪು ಬಿಟ್ಟು ಸೈಂಧವ ಲವಣ ಬಳಸಿ.\n೨. ಅರ್ಜುನ-ಬ್ರಾಹ್ಮೀ ಚಿಕಿತ್ಸೆ: ರಕ್ತನಾಳಗಳ ಸಂಕೋಚನ ನಿವಾರಿಸಿ ಹೃದಯವನ್ನು ಬಲಪಡಿಸಿ.\n೩. ಪ್ರಾಣಾಯಾಮ: ದಿನವೂ ೧೫ ನಿಮಿಷ ನಿಧಾನವಾದ ಅನುಲೋಮ-ವಿಲೋಮ ಮಾಡಿ.',
      lifestyleEn: 'Daily 20-minute meditation in a quiet room; avoid watching aggressive news/screens late at night; sleep by 10:00 PM.',
      lifestyleHi: 'प्रतिदिन २० मिनट शांत ध्यान; रात में उत्तेजक टीवी/मोबाइल से दूर रहें; रात १० बजे तक सो जाएं।',
      lifestyleKn: 'ದಿನವೂ ೨೦ ನಿಮಿಷ ಧ್ಯಾನ; ರಾತ್ರಿ ಮೊಬೈಲ್ ನೋಡಬೇಡಿ; ರಾತ್ರಿ ೧೦ ಗಂಟೆಗೆ ಮಲಗಿ.',
    },
    {
      id: 'insomnia-stress',
      category: 'head',
      nameEn: 'Insomnia, Stress, Worry & Anxiety (Anidra / Chitta Udvega)',
      nameHi: 'अनिद्रा, तनाव, चिंता एवं घबराहट (अनिद्रा / चित्त उद्वेग)',
      nameKn: 'ನಿದ್ರಾಹೀನತೆ, ಆತಂಕ, ಅತಿಯಾದ ಯೋಚನೆ ಮತ್ತು ನರಗಳ ದೌರ್ಬಲ್ಯ (ಅನಿದ್ರಾ)',
      badge: 'Prana Vata & Tarpaka Kapha Depletion • Manovaha Srotas',
      pathologyEn: 'Excessive mental multitasking, artificial blue light, and nervous exhaustion deplete Tarpaka Kapha in the brain, causing hyperactive Prana Vata to keep the mind racing and preventing restorative delta sleep.',
      pathologyHi: 'अत्यधिक मानसिक तनाव, मोबाइल की नीली रोशनी और चिंता मस्तिष्क के तर्पक कफ को सुखा देती है, जिससे प्राण वात अतिसक्रिय होकर नींद नहीं आने देता।',
      pathologyKn: 'ಅತಿಯಾದ ಆಲೋಚನೆ ಮತ್ತು ಮಾನಸಿಕ ಆಯಾಸವು ಮೆದುಳಿನ ತರ್ಪಕ ಕಫವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ವಾತವನ್ನು ಹೆಚ್ಚಿಸಿ ಗಾಢ ನಿದ್ರೆಯನ್ನು ತಡೆಯುತ್ತದೆ.',
      foodsEn: 'Warm cow milk with a pinch of nutmeg and cardamom; soaked almonds (peeled); pumpkin seeds; chamomile infusion; whole cooked oats; pure cow ghee.',
      foodsHi: 'जायफल व इलायची युक्त गुनगुना गाय का दूध; भीगे छिले बादाम; कद्दू के बीज; कैमोमाइल चाय; दलिया; शुद्ध गाय का घी।',
      foodsKn: 'ಜಾಯಿಕಾಯಿ ಮತ್ತು ಏಲಕ್ಕಿ ಬೆರೆಸಿದ ಬಿಸಿ ಹಾಲು; ನೆನೆಸಿ ಸಿಪ್ಪೆ ತೆಗೆದ ಬಾದಾಮಿ; ಕುಂಬಳಕಾಯಿ ಬೀಜ; ಹಸುವಿನ ತುಪ್ಪ.',
      fruitsEn: '• Stewed Sweet Apples: Grounding, tryptophan-rich digestion calmer that initiates melatonin synthesis.\n• Sweet Ripe Figs (Anjeer): Packed with natural tranquilizing minerals that relax skeletal muscles.\n• Soaked Raisins (Munakka): Calms Pitta liver heat allowing the brain to cool down.\n• Sweet Bananas: Natural serotonin pre-cursor that promotes deep sleep.',
      fruitsHi: '• पका हुआ मीठा सेब: मेलाटोनिन हार्मोन को बढ़ाकर शांत नींद लाता है।\n• ताजा मीठा अंजीर: मांसपेशियों के तनाव को शांत करता है।\n• मुनक्का: यकृत (लिवर) की गर्मी को शांत कर सिर को ठंडक देता है।\n• केला: सेरोटोनिन को बढ़ावा देता है।',
      fruitsKn: '• ಬೇಯಿಸಿದ ಸೇಬು: ನೈಸರ್ಗಿಕ ಮೆಲಟೋನಿನ್ ಹೆಚ್ಚಿಸಿ ಗಾಢ ನಿದ್ರೆ ನೀಡುತ್ತದೆ.\n• ಸಿಹಿ ಅಂಜೂರ: ಸ್ನಾಯುಗಳ ಆಯಾಸವನ್ನು ಕಡಿಮೆ ಮಾಡಿ ನಿದ್ರೆಗೆ ಪ್ರೇರೇಪಿಸುತ್ತದೆ.\n• ನೆನೆಸಿದ ಮುನಕ್ಕಾ: ಪಿತ್ತ ತಣಿಸಿ ಮೆದುಳನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ.\n• ಬಾಳೆಹಣ್ಣು: ನರಮಂಡಲವನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ.',
      avoidEn: 'Caffeine, coffee, or energy drinks after 2:00 PM; blue-light screen exposure in bed; arguing or solving work problems right before sleep; heavy dinners after 8:30 PM.',
      avoidHi: 'दोपहर २ बजे के बाद चाय/कॉफ़ी; बिस्तर पर लेटकर मोबाइल चलाना; सोने से ठीक पहले काम का तनाव; रात में भारी व गरिष्ठ भोजन।',
      avoidKn: 'ಮಧ್ಯಾಹ್ನದ ನಂತರ ಕಾಫಿ-ಟೀ; ಹಾಸಿಗೆಯ ಮೇಲೆ ಮೊಬೈಲ್ ಬಳಕೆ; ರಾತ್ರಿ ತಡವಾಗಿ ಊಟ ಮಾಡುವುದು.',
      medicines: [
        { name: 'Brahmi Vati (Medhya Rasayana)', dose: '1 to 2 tablets with warm milk 30 min before bed', price: 285 },
        { name: 'Ashwagandharishta', dose: '20 ml with equal warm water after dinner', price: 210 },
        { name: 'Shankhapushpi Syrup', dose: '15 ml twice daily for memory and calmness', price: 160 },
      ],
      reductionProcessEn: '1. Evening Digital Detox: Turn off screens 60 minutes before bedtime.\n2. Padabhyanga (Foot Massage): Rub warm sesame oil or cow ghee on the soles of feet for 5 minutes.\n3. Medhya Rasayana Therapy: Take Brahmi Vati with warm nutmeg milk to induce natural neuro-transmitters.',
      reductionProcessHi: '१. डिजिटल डिटॉक्स: सोने से १ घंटा पहले मोबाइल व स्क्रीन बंद कर दें।\n२. पादाभ्यंग: सोने से पहले ५ मिनट पैरों के तलवों पर गुनगुने तिल के तेल या घी की मालिश करें।\n३. मेध्य रसायन: जायफल मिले दूध के साथ ब्राह्मी वटी लें।',
      reductionProcessKn: '೧. ಡಿಜಿಟಲ್ ಡಿಟಾಕ್ಸ್: ಮಲಗುವ ೧ ಗಂಟೆ ಮುನ್ನ ಮೊಬೈಲ್ ಆಫ್ ಮಾಡಿ.\n೨. ಪಾದಾಭ್ಯಂಗ: ಅಂಗಾಲುಗಳಿಗೆ ಬಿಸಿ ತುಪ್ಪ ಅಥವಾ ಎಳ್ಳೆಣ್ಣೆಯಿಂದ ೫ ನಿಮಿಷ ಮಸಾಜ್ ಮಾಡಿ.\n೩. ಮೇಧ್ಯ ರಸಾಯನ: ಜಾಯಿಕಾಯಿ ಹಾಲಿನೊಂದಿಗೆ ಬ್ರಾಹ್ಮೀ ವಟಿ ಸೇವಿಸಿ.',
      lifestyleEn: 'Practice 10 minutes of Bhramari Pranayama (humming bee breath) in bed; maintain pitch-dark, quiet room; maintain identical wake-up time daily.',
      lifestyleHi: 'बिस्तर पर १० मिनट भ्रामरी प्राणायाम करें; शयनकक्ष में पूर्ण अंधेरा व शांति रखें; प्रतिदिन एक ही समय पर उठें।',
      lifestyleKn: 'ಮಲಗುವ ಮುನ್ನ ೧೦ ನಿಮಿಷ ಭ್ರಾಮರೀ ಪ್ರಾಣಾಯಾಮ; ಕತ್ತಲೆಯ ಶಾಂತ ಕೋಣೆಯಲ್ಲಿ ಮಲಗಿ.',
    },
    {
      id: 'respiratory-cough',
      category: 'skin-resp',
      nameEn: 'Respiratory Congestion, Chronic Cough & Sinusitis (Kasa / Pratishyaya)',
      nameHi: 'खांसी, कफ, जुकाम एवं साइनस की समस्या (कास / प्रतिश्याय)',
      nameKn: 'ಕೆಮ್ಮು, ಕಫ, ಶೀತ ಮತ್ತು ಸೈನಸ್ ತೊಂದರೆ (ಕಾಸ / ಪ್ರತಿಶ್ಯಾಯ)',
      badge: 'Kapha-Vata Vitiation • Pranavaha Srotas',
      pathologyEn: 'Cold weather or allergens trigger excess sticky Kapha in bronchial tubes, while obstructed Vata forces coughing spasms, nasal blockage, and heavy chest congestion.',
      pathologyHi: 'ठंडी हवा या एलर्जी के कारण श्वासनलियों में कफ जमा हो जाता है और वात अवरुद्ध होकर खांसी, सीने में जकड़न और छींकें पैदा करता है।',
      pathologyKn: 'ತಂಪಾದ ವಾತಾವರಣದಿಂದ ಶ್ವಾಸನಾಳಗಳಲ್ಲಿ ಕಫ ತುಂಬಿಕೊಂಡು ವಾತಕ್ಕೆ ಅಡ್ಡಿಯಾಗಿ ಕೆಮ್ಮು, ಕಫ ಮತ್ತು ಉಸಿರಾಟದ ಬಿಗಿತ ಉಂಟಾಗುತ್ತದೆ.',
      foodsEn: 'Warm barley and vegetable soups; pepper rasam; garlic-infused broth; warm ginger tea with raw honey; roasted cumin seeds; turmeric warm water.',
      foodsHi: 'काली मिर्च की रसम; अदरक-शहद की चाय; लहसुन का गर्म सूप; भुना जीरा; गुनगुना पानी।',
      foodsKn: 'ಕರಿಮೆಣಸಿನ ತಿಳಿಸಾರು; ಬಿಸಿ ಶುಂಠಿ-ಜೇನುತುಪ್ಪದ ಕಷಾಯ; ಬೆಳ್ಳುಳ್ಳಿ ಸೂಪ್; ಸದಾ ಬಿಸಿನೀರು.',
      fruitsEn: '• Steamed Apples with Clove: Liquefies bronchial mucus and calms throat irritation.\n• Fresh Pomegranate: Astringent taste cleanses oral cavity and contracts inflamed mucous membranes.\n• Ripe Papaya: Digestive enzymes thin mucus secretions without chilling the body.\n• Raisins (Draksha): Nourishes pulmonary lung parenchyma.',
      fruitsHi: '• लौंग के साथ पकाया हुआ सेब: गले की खराश और जमे हुए कफ को तुरंत पिघलाता है।\n• अनार: कषाय रस से गले की सूजन व कफ को सुखाता है।\n• पका पपीता: कफ को पतला कर बाहर निकालता है।\n• द्राक्षा (किशमिश): फेफड़ों को ताकत देती है।',
      fruitsKn: '• ಲವಂಗದೊಂದಿಗೆ ಬೇಯಿಸಿದ ಸೇಬು: ಶ್ವಾಸನಾಳದ ಕಫವನ್ನು ಕರಗಿಸುತ್ತದೆ.\n• ದಾಳಿಂಬೆ: ಗಂಟಲಿನ ಊತ ಮತ್ತು ಕಫವನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಪರಂಗಿ ಹಣ್ಣು: ಕಫವನ್ನು ಕರಗಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.\n• ಒಣದ್ರಾಕ್ಷಿ: ಶ್ವಾಸಕೋಶಕ್ಕೆ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.',
      avoidEn: 'Cold water; ice creams, milkshakes; curd/yogurt at night; bananas at night; deep-fried foods; air-conditioned cold rooms; dust exposure.',
      avoidHi: 'ठंडा पानी, आइसक्रीम; रात में दही व केला; तली-भुनी चीजें; धूल-मिट्टी और एसी की सीधी हवा।',
      avoidKn: 'ತಣ್ಣೀರು, ಐಸ್ ಕ್ರೀಮ್; ರಾತ್ರಿ ಮೊಸರು ಮತ್ತು ಬಾಳೆಹಣ್ಣು; ಕರಿದ ತಿನಿಸುಗಳು; ಧೂಳು.',
      medicines: [
        { name: 'Sitopaladi Churna', dose: '3g with pure honey twice daily after food', price: 180 },
        { name: 'Chyawanprash Avaleha Special', dose: '1 teaspoon twice daily followed by warm water', price: 340 },
        { name: 'Anu Thailam (Nasal Drops)', dose: '2 drops in each nostril in the morning', price: 135 },
      ],
      reductionProcessEn: '1. Steam Inhalation: Inhale steam with a pinch of carom seeds (Ajwain) or eucalyptus oil for 10 minutes.\n2. Expectorant Action: Take Sitopaladi Churna mixed with raw honey twice daily to expel phlegm.\n3. Lung Rejuvenation: Chyawanprash to build pulmonary Ojas and prevent recurrent infections.',
      reductionProcessHi: '१. भाप लें: अजवायन या नीलगिरी तेल की १० मिनट भाप लें।\n२. कफ निष्कासन: सीतोपलादि चूर्ण को शुद्ध शहद के साथ दिन में दो बार चाटें।\n३. फेफड़ों का बल: च्यवनप्राश का सेवन करें ताकि बार-बार संक्रमण न हो।',
      reductionProcessKn: '೧. ಹಬೆ ತೆಗೆದುಕೊಳ್ಳಿ: ಓಮಕಾಳು ಬೆರೆಸಿ ೧೦ ನಿಮಿಷ ಹಬೆ ತೆಗೆದುಕೊಳ್ಳಿ.\n೨. ಕಫ ನಿವಾರಣೆ: ಸೀತೋಪಲಾದಿ ಚೂರ್ಣವನ್ನು ಜೇನುತುಪ್ಪದೊಂದಿಗೆ ನೆಕ್ಕಿ.\n೩. ರೋಗನಿರೋಧಕ ಶಕ್ತಿ: ದಿನವೂ ಚ್ಯವನಪ್ರಾಶ ಸೇವಿಸಿ.',
      lifestyleEn: 'Wear warm scarf around neck; gargle with warm salt-turmeric water; practice Kapalbhati and Surya Bhedana Pranayama.',
      lifestyleHi: 'गले को ढककर रखें; गर्म पानी में नमक-हल्दी डालकर गरारे करें; कपालभाति करें।',
      lifestyleKn: 'ಕುತ್ತಿಗೆಗೆ ಬೆಚ್ಚನೆಯ ಬಟ್ಟೆ ಧರಿಸಿ; ಉಪ್ಪು-ಅರಿಶಿನ ಬೆರೆಸಿದ ಬಿಸಿನೀರಿನಲ್ಲಿ ಗಂಟಲು ಮುಕ್ಕಳಿಸಿ.',
    },
    {
      id: 'skin-allergy',
      category: 'skin-resp',
      nameEn: 'Skin Allergies, Rashes, Itching & Eczema (Twak Roga / Vicharchika)',
      nameHi: 'त्वचा की एलर्जी, खुजली, दाद एवं एक्जिमा (त्वक रोग / विचर्चिका)',
      nameKn: 'ಚರ್ಮದ ಅಲರ್ಜಿ, ತುರಿಕೆ, ಕಜ್ಜಿ ಮತ್ತು ಸೋರಿಯಾಸಿಸ್ (ತ್ವಕ್ ರೋಗ)',
      badge: 'Pitta-Rakta & Kapha Imbalance • Raktavaha Srotas',
      pathologyEn: 'Ingestion of incompatible foods (Viruddha Ahara like fish with milk, or sour curd) overheats Rakta Dhatu (blood tissue), which surfaces through the skin epidermis causing burning, erythema, and weeping rashes.',
      pathologyHi: 'दूषित खानपान (दूध के साथ खट्टे फल, मछली) से रक्त धातु में पित्त की गर्मी बढ़ती है, जो त्वचा पर खुजली, दाने और एक्जिमा के रूप में फूटती है।',
      pathologyKn: 'ವಿರುದ್ಧ ಆಹಾರಗಳ ಸೇವನೆಯಿಂದ ರಕ್ತ ಧಾತು ಕೆಟ್ಟು, ಚರ್ಮದಲ್ಲಿ ಉರಿ, ಕೆಂಪಾಗುವಿಕೆ ಮತ್ತು ತುರಿಕೆಯನ್ನುಂಟುಮಾಡುತ್ತದೆ.',
      foodsEn: 'Boiled bitter gourd (Karela); ridge gourd (Turai); green moong dal; fresh cucumber; barley water; coconut water; coriander and cumin water.',
      foodsHi: 'करेला; तोरी, परवल; हरी मूंग दाल; ताजा खीरा; जौ का पानी; नारियल पानी; धनिया-जीरे का जल।',
      foodsKn: 'ಹಾಗಲಕಾಯಿ; ಹೀರೇಕಾಯಿ; ಹೆಸರುಬೇಳೆ; ಸೌತೆಕಾಯಿ; ಬಾರ್ಲಿ ಗಂಜಿ; ಎಳನೀರು; ಕೊತ್ತಂಬರಿ ನೀರು.',
      fruitsEn: '• Sweet Red Apples: Lowers histamine reactions and cleanses gut toxins without heating the blood.\n• Papaya: Supports liver clearance of skin-irritating metabolic byproducts.\n• Pomegranate: Natural astringent that cools inflamed capillaries and purifies blood.\n• Tender Coconut Water: The premier systemic Pitta coolant.',
      fruitsHi: '• मीठा सेब: हिस्टामाइन कम करता है और रक्त को शुद्ध करता है।\n• पपीता: लिवर से विषाक्त पदार्थों को साफ कर त्वचा में चमक लाता है।\n• अनार: रक्त शुद्ध करता है और त्वचा की लाली मिटाता है।\n• नारियल पानी: शरीर की आंतरिक गर्मी को तुरंत शांत करता है।',
      fruitsKn: '• ಸಿಹಿ ಸೇಬು: ರಕ್ತವನ್ನು ಶುದ್ಧೀಕರಿಸಿ ಅಲರ್ಜಿಯನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಪಪ್ಪಾಯಿ: ಯಕೃತ್ತಿನ ಕಲ್ಮಷಗಳನ್ನು ಹೊರಹಾಕಿ ಚರ್ಮವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.\n• ದಾಳಿಂಬೆ: ರಕ್ತಶುದ್ಧಿ ಮಾಡಿ ತುರಿಕೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.\n• ಎಳನೀರು: ದೇಹದ ಪಿತ್ತ ಮತ್ತು ಉಷ್ಣತೆಯನ್ನು ತಣಿಸುತ್ತದೆ.',
      avoidEn: 'Incompatible foods (milk + sour fruits / fish); sour pickles, vinegar, tomatoes; seafood; deep-fried oily foods; harsh chemical soaps; excessive sweating in direct midday sun.',
      avoidHi: 'दूध के साथ खट्टा फल या मछली; अचार, सिरका, टमाटर; समुद्री भोजन; अधिक तेल-मसाले; तेज केमिकल वाले साबुन; तेज धूप में पसीना।',
      avoidKn: 'ಹಾಲು ಮತ್ತು ಹುಳಿ ಹಣ್ಣುಗಳ ಒಟ್ಟಿಗೆ ಸೇವನೆ; ಉಪ್ಪಿನಕಾಯಿ, ಹುಳಿ; ಸಮುದ್ರಾಹಾರ; ಕರಿದ ತಿಂಡಿಗಳು; ಕಠಿಣ ಸೋಪುಗಳು.',
      medicines: [
        { name: 'Kaishore Guggulu', dose: '2 tablets twice daily after meals with water', price: 235 },
        { name: 'Khadirarishta', dose: '20 ml with equal warm water after food', price: 195 },
        { name: 'Triphala Churna', dose: '3g at bedtime for internal toxin drainage', price: 155 },
      ],
      reductionProcessEn: '1. Blood Purification (Rakta Shodhana): Take Khadirarishta & Kaishore Guggulu to clear toxins from bloodstream.\n2. External Soothing: Wash skin with cooled boiled Neem leaf water and apply pure fresh Aloe vera gel.\n3. Dietary Cleansing: Strictly eliminate sour, spicy, and fermented triggers for 30 days.',
      reductionProcessHi: '१. रक्त शोधन: खदिरारिष्ट व कैशोर गुग्गुलु का सेवन कर खून से टॉक्सिन्स बाहर निकालें।\n२. बाहरी लेप: नीम के उबले पानी से धोएं और ताजा एलोवेरा जेल लगाएं।\n३. आहार परहेज: ३० दिन तक खट्टा, तीखा और तला हुआ भोजन पूरी तरह बंद रखें।',
      reductionProcessKn: '೧. ರಕ್ತ ಶುದ್ಧೀಕರಣ: ಖದಿರಾರಿಷ್ಟ ಮತ್ತು ಕೈಶೋರ ಗುಗ್ಗುಲು ಸೇವಿಸಿ ರಕ್ತ ಶುದ್ಧಿ ಮಾಡಿ.\n೨. ಬಾಹ್ಯ ಲೇಪನ: ಬೇವಿನ ನೀರಿನಿಂದ ತೊಳೆದು ಶುದ್ಧ ಲೋಳೆಸರ (ಅಲೋವೆರಾ) ಹಚ್ಚಿ.\n೩. ಪಥ್ಯ: ೩೦ ದಿನಗಳ ಕಾಲ ಹುಳಿ, ಖಾರ ಮತ್ತು ಮಸಾಲೆಯನ್ನು ಸಂಪೂರ್ಣ ತ್ಯಜಿಸಿ.',
      lifestyleEn: 'Wear loose breathable 100% cotton garments; bathe in lukewarm (never hot) water; avoid chemical perfumes.',
      lifestyleHi: 'ढीले सूती वस्त्र पहनें; कभी भी अत्यधिक गर्म पानी से न नहाएं; केमिकल युक्त परफ्यूम से बचें।',
      lifestyleKn: 'ಹತ್ತಿ ಬಟ್ಟೆಗಳನ್ನು ಧರಿಸಿ; ಅತಿಯಾದ ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಸ್ನಾನ ಮಾಡಬೇಡಿ; ರಾಸಾಯನಿಕ ಸುಗಂಧ ದ್ರವ್ಯ ಬಳಸಬೇಡಿ.',
    },
    {
      id: 'weight-management',
      category: 'lifestyle',
      nameEn: 'Weight Management, Belly Fat & Sluggish Metabolism (Medoroga / Sthaulya)',
      nameHi: 'मोटापा, पेट की चर्बी एवं धीमा मेटाबॉलिज्म (मेदोरोग / स्थौल्य)',
      nameKn: 'ತೂಕ ಇಳಿಕೆ, ಹೊಟ್ಟೆಯ ಕೊಬ್ಬು ಮತ್ತು ನಿಧಾನ ಚಯಾಪಚಯ (ಸ್ಥೌಲ್ಯ / ಮೇದೋರೋಗ)',
      badge: 'Manda Agni & Excess Kapha-Medas • Medovaha Srotas',
      pathologyEn: 'Sluggish digestive fire transforms food into dense adipose fat rather than healthy tissues. The excess Medas blocks channels, trapping energy and causing constant lethargy, breathlessness, and central obesity.',
      pathologyHi: 'मंदाग्नि के कारण भोजन सही धातुओं में बदलने के बजाय केवल चर्बी (मेद) में बदल जाता है, जिससे सूक्ष्म छिद्र बंद होकर मोटापा व सुस्ती बढ़ती है।',
      pathologyKn: 'ಮಂದ ಜೀರ್ಣಾಗ್ನಿಯಿಂದ ಆಹಾರವು ಕೊಬ್ಬಾಗಿ ಶೇಖರಣೆಗೊಂಡು ರಕ್ತನಾಳಗಳನ್ನು ಕಿರಿದುಗೊಳಿಸಿ ತೂಕ ಹೆಚ್ಚಳ ಮತ್ತು ಸುಸ್ತನ್ನುಂಟುಮಾಡುತ್ತದೆ.',
      foodsEn: 'Barley (Yava) preparations; roasted chickpeas (Chana); horsegram (Kulattha) soup; hot water with half lemon; green gram dal; warm vegetable clear soups; fenugreek tea.',
      foodsHi: 'जौ की रोटी व दलिया; भुने हुए चने; कुलथी की दाल का सूप; गुनगुने पानी में नींबू; मूंग दाल; मेथी की चाय।',
      foodsKn: 'ಬಾರ್ಲಿ ಗಂಜಿ; ಹುರಿದ ಕಡಲೆ; ಹುರುಳಿ ಕಾಳಿನ ಸೂಪ್; ಬಿಸಿನೀರು ಮತ್ತು ನಿಂಬೆರಸ; ಹೆಸರುಬೇಳೆ; ಮೆಂತ್ಯೆ ಚಹಾ.',
      fruitsEn: '• Papaya: Rich in papain which breaks down heavy proteins and clears trapped digestive sludge.\n• Pomegranate: Natural astringent that scrapes visceral abdominal fat (Medo-hara).\n• Watermelon: High volume, low calorie, acts as a gentle metabolic diuretic.\n• Guava: Packed with dietary fiber that stabilizes hunger hormones.',
      fruitsHi: '• पपीता: पपेन एंजाइम चर्बी को पिघलाने और पाचन तेज करने में सहायक।\n• अनार: पेट की जिद्दी चर्बी को खुरचकर (लेखन कर्म) बाहर निकालता है।\n• तरबूज: कम कैलोरी, शरीर से अतिरिक्त जल-जमाव को बाहर निकालता है।\n• अमरूद: उच्च फाइबर जो लंबे समय तक तृप्ति देता है।',
      fruitsKn: '• ಪಪ್ಪಾಯಿ: ಕೊಬ್ಬನ್ನು ಕರಗಿಸಿ ಜೀರ್ಣಕ್ರಿಯೆಯನ್ನು ಚುರುಕುಗೊಳಿಸುತ್ತದೆ.\n• ದಾಳಿಂಬೆ: ಹೊಟ್ಟೆಯ ಬೊಜ್ಜನ್ನು ಕರಗಿಸಲು ಅತ್ಯುತ್ತಮ ಹಣ್ಣು.\n• ಕಲ್ಲಂಗಡಿ: ಕಡಿಮೆ ಕ್ಯಾಲೋರಿ, ದೇಹದ ಊತವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.\n• ಸೀಬೆಹಣ್ಣು: ನಾರಿನಂಶದಿಂದ ತುಂಬಿದ್ದು ಹಸಿವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.',
      avoidEn: 'Sugar sweets, ice creams, bakery cakes; sleeping during daytime; cold refrigerated water; heavy dairy cheese and butter; late-night heavy dinners; sweet sodas.',
      avoidHi: 'सफेद चीनी, मिठाइयां, केक; दिन में सोना; ठंडा पानी; पनीर व मक्खन; रात १० बजे के बाद भोजन।',
      avoidKn: 'ಸಿಹಿತಿಂಡಿ, ಕೇಕ್; ಹಗಲು ನಿದ್ರೆ; ತಂಪು ಪಾನೀಯಗಳು; ಚೀಸ್ ಮತ್ತು ಬೆಣ್ಣೆ; ರಾತ್ರಿ ತಡವಾಗಿ ಊಟ ಮಾಡುವುದು.',
      medicines: [
        { name: 'Triphala Churna', dose: '5g with warm water at bedtime (clears gut fat)', price: 155 },
        { name: 'Chitrakadi Vati', dose: '1 tablet before meals to rekindle fat metabolism', price: 195 },
        { name: 'Kaishore Guggulu', dose: '2 tablets twice daily for systemic detox', price: 235 },
      ],
      reductionProcessEn: '1. Fasting on Warm Water (Ushnodaka): Sip hot water throughout the day to scrape toxic Ama.\n2. Langhana Protocol: Replace dinner with a single bowl of warm horsegram soup or steamed vegetables.\n3. Metabolic Ignition: Take Chitrakadi Vati before lunch to increase thermogenesis.',
      reductionProcessHi: '१. उष्णोदक (गर्म पानी सेवन): दिनभर गर्म पानी की चुस्कियां लें जो चर्बी को पिघलाता है।\n२. लंघन: रात का भोजन हल्का रखें (केवल कुलथी का सूप या उबली सब्जियां)।\n३. दीपन चिकित्सा: चित्रकादि वटी से पेट की अग्नि को तेज करें।',
      reductionProcessKn: '೧. ಉಷ್ಣೋದಕ: ದಿನವಿಡೀ ಬಿಸಿನೀರನ್ನು ಕುಡಿಯುತ್ತಾ ಕೊಬ್ಬನ್ನು ಕರಗಿಸಿ.\n೨. ಲಂಘನ: ರಾತ್ರಿಯ ಊಟದಲ್ಲಿ ಕೇವಲ ಹುರುಳಿ ಸೂಪ್ ಅಥವಾ ತರಕಾರಿ ಸೇವಿಸಿ.\n೩. ಚಯಾಪಚಯ ಚುರುಕು: ಚಿತ್ರಕಾದಿ ವಟಿ ಸೇವಿಸಿ ಕೊಬ್ಬು ಕರಗುವಂತೆ ಮಾಡಿ.',
      lifestyleEn: 'Daily 45-minute brisk aerobic walking or Surya Namaskar; practice Kapalbhati 100 strokes daily; strictly avoid eating while watching TV.',
      lifestyleHi: 'प्रतिदिन ४५ मिनट तेज चलना या सूर्य नमस्कार; १०० बार कपालभाति; टीवी देखते हुए खाना न खाएं।',
      lifestyleKn: 'ದಿನವೂ ೪೫ ನಿಮಿಷಗಳ ನಡಿಗೆ ಅಥವಾ ಸೂರ್ಯ ನಮಸ್ಕಾರ; ಕಪಾಲಭಾತಿ ಪ್ರಾಣಾಯಾಮ; ಟಿವಿ ನೋಡುತ್ತಾ ಊಟ ಮಾಡಬೇಡಿ.',
    },
    {
      id: 'womens-hormones',
      category: 'women',
      nameEn: 'Women Health, Menstrual Pain & Hormonal Balance (Stri Roga / Kashtartava / PCOS)',
      nameHi: 'महिला स्वास्थ्य, मासिक धर्म में दर्द एवं हार्मोनल असंतुलन (स्त्री रोग / कष्टार्तವ / पीसीओएस)',
      nameKn: 'ಮಹಿಳೆಯರ ಆರೋಗ್ಯ, ಮುಟ್ಟಿನ ನೋವು ಮತ್ತು ಹಾರ್ಮೋನ್ ಸಮತೋಲನ (ಸ್ತ್ರೀ ರೋಗ / ಪಿಸಿಒಎಸ್)',
      badge: 'Apana Vata & Pitta-Kapha Vitiation • Artavavaha Srotas',
      pathologyEn: 'Mental stress, lack of physical movement, and junk food disrupt Apana Vata (downward pelvic flow), creating ovarian cysts, irregular painful periods, cramping, and hormonal mood swings.',
      pathologyHi: 'मानसिक तनाव व अनुचित खानपान से अपान वात दूषित होकर पेल्विक क्षेत्र में रक्त प्रवाह को बाधित करता है, जिससे अनियमित मासिक, दर्द और पीसीओएस होता है।',
      pathologyKn: 'ಮಾನಸಿಕ ಒತ್ತಡ ಮತ್ತು ಜಂಕ್ ಫುಡ್ ಸೇವನೆಯಿಂದ ಅಪಾನ ವಾತ ಕೆಟ್ಟು ಋತುಚಕ್ರದ ಏರುಪೇರು, ಹೊಟ್ಟೆ ಸೆಳೆತ ಮತ್ತು ಪಿಸಿಒಎಸ್ ಸಮಸ್ಯೆಗಳುಂಟಾಗುತ್ತವೆ.',
      foodsEn: 'Warm sesame seeds with jaggery (Tila-Guda); soaked raisins and figs; cooked fenugreek seeds; cumin-fennel tea; warm cow ghee; cooked spinach and beetroot.',
      foodsHi: 'तिल और गुड़ का सेवन; भीगे मुनक्का व अंजीर; मेथी दाना; जीरा-सौंफ की चाय; गाय का शुद्ध घी; पालक व चुकंदर।',
      foodsKn: 'ಎಳ್ಳು ಮತ್ತು ಬೆಲ್ಲದ ಸೇವನೆ; ನೆನೆಸಿದ ಒಣದ್ರಾಕ್ಷಿ ಮತ್ತು ಅಂಜೂರ; ಮೆಂತ್ಯೆ; ಜೀರಿಗೆ-ಸೋಂಪು ಕಷಾಯ; ಬೀಟ್‌ರೂಟ್.',
      fruitsEn: '• Pomegranate: Nourishes the endometrium and rich in plant phytoestrogens that balance hormones.\n• Papaya (Ripe): Natural emmenagogue that encourages smooth, pain-free menstrual shedding.\n• Dried Figs (Anjeer): Replenishes lost iron and prevents post-menstrual fatigue.\n• Dates (Kharjura): Rebuilds Rakta Dhatu and ovarian vitality.',
      fruitsHi: '• अनार: गर्भाशय की दीवारों को पोषण देता है और प्राकृतिक रूप से हार्मोन संतुलित करता है।\n• पका पपीता: माहवारी के दर्द और ऐंठन को दूर कर रक्तप्रवाह सुगम बनाता है।\n• अंजीर: मासिक धर्म के बाद की कमजोरी और खून की कमी को दूर करता है।\n• खजूर: गर्भाशय को शक्ति देता है और ओज बढ़ाता है।',
      fruitsKn: '• ದಾಳಿಂಬೆ: ಗರ್ಭಾಶಯವನ್ನು ಬಲಪಡಿಸಿ ಹಾರ್ಮೋನ್ ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ.\n• ಪಪ್ಪಾಯಿ: ಮುಟ್ಟಿನ ನೋವು ಮತ್ತು ಸೆಳೆತವನ್ನು ಶಮನಗೊಳಿಸುತ್ತದೆ.\n• ಅಂಜೂರ: ರಕ್ತಹೀನತೆ ಮತ್ತು ಮುಟ್ಟಿನ ನಂತರದ ಸುಸ್ತನ್ನು ನಿವಾರಿಸುತ್ತದೆ.\n• ಖರ್ಜೂರ: ರಕ್ತ ಧಾತುವನ್ನು ಪುನಶ್ಚೇತನಗೊಳಿಸುತ್ತದೆ.',
      avoidEn: 'Cold ice creams during cycle; excess junk refined flour (Maida); sour vinegar and pickles; skipping breakfast; lifting heavy weights during active period.',
      avoidHi: 'माहवारी के दिनों में ठंडा पानी या आइसक्रीम; मैदा व जंक फूड; अधिक खटाई व मिर्च; नाश्ता छोड़ना।',
      avoidKn: 'ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ತಂಪು ಪದಾರ್ಥಗಳು; ಮೈದಾ, ಜಂಕ್ ಫುಡ್; ಅತಿಯಾದ ಹುಳಿ; ತಿಂಡಿ ಬಿಡುವುದು.',
      medicines: [
        { name: 'Dashamularishta', dose: '15 ml with warm water twice daily after food', price: 215 },
        { name: 'Ashwagandharishta', dose: '15 ml twice daily after meals', price: 210 },
        { name: 'Triphala Churna', dose: '3g with warm water at bedtime', price: 155 },
      ],
      reductionProcessEn: '1. Pelvic Decongestion: Drink warm cumin-carom seed (Ajwain) water during periods to relieve uterine spasms.\n2. Hormonal Harmonization: Take Dashamularishta after lunch and dinner to regulate cycle flow.\n3. Ovarian Support: Papaya and pomegranate therapy for natural hormonal alignment.',
      reductionProcessHi: '१. गर्भाशय ऐंठन मुक्ति: अजवायन व जीरे का गुनगुना काढ़ा पिएं जो दर्द को तुरंत दूर करता है।\n२. हार्मोन संतुलन: दशमूलारिष्ट का नियमित सेवन करें जिससे माहवारी नियमित हो।\n३. फल चिकित्सा: अनार व पपीते का सेवन कर डिम्बग्रंथि (ओवरी) को स्वस्थ बनाएं।',
      reductionProcessKn: '೧. ಹೊಟ್ಟೆ ಸೆಳೆತ ನಿವಾರಣೆ: ಓಮಕಾಳು ಮತ್ತು ಜೀರಿಗೆ ಕಷಾಯ ಕುಡಿಯಿರಿ.\n೨. ಹಾರ್ಮೋನ್ ಸರಿದೂಗಿಸುವಿಕೆ: ದಶಮೂಲಾರಿಷ್ಟ ಸೇವಿಸಿ ಮುಟ್ಟಿನ ದಿನಗಳನ್ನು ಸರಿಪಡಿಸಿ.\n೩. ಹಣ್ಣುಗಳ ಚಿಕಿತ್ಸೆ: ದಾಳಿಂಬೆ ಮತ್ತು ಪಪ್ಪಾಯಿ ಸೇವಿಸಿ ಗರ್ಭಾಶಯವನ್ನು ಆರೋಗ್ಯವಾಗಿರಿಸಿ.',
      lifestyleEn: 'Rest adequately during the first 3 days of cycle; practice gentle Baddha Konasana (Butterfly Pose); apply warm castor oil pack on lower abdomen.',
      lifestyleHi: 'माहवारी के पहले ३ दिन पर्याप्त विश्राम; बद्धकोणासन (तितली आसन); नाभि के नीचे अरंडी के तेल की मालिश व गर्म सेंक।',
      lifestyleKn: 'ಮುಟ್ಟಿನ ಮೊದಲ ೩ ದಿನ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ; ಭದ್ರಾಸನ/ಬಟರ್‌ಫ್ಲೈ ಆಸನ ಮಾಡಿ; ಹೊಟ್ಟೆಗೆ ಹರಳೆಣ್ಣೆ ಹಚ್ಚಿ ಬಿಸಿ ಶಾಖ ಕೊಡಿ.',
    },
  ],

  render() {
    const t = (k) => window.I18n.t(k);
    const lang = window.I18n.getLanguage();

    return `
      <div class="container" style="padding: 40px 20px;">
        <!-- Header Banner -->
        <div class="card mb-6" style="border-left: 5px solid #16a34a; background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span style="font-size: 32px;">🌿</span>
                <h1 style="font-size: 28px; font-weight: 800; color: #166534;">${t('solutions.title')}</h1>
              </div>
              <p style="color: #475569; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                ${t('solutions.subtitle')}
              </p>
            </div>
            <div class="flex gap-2">
              <span class="badge badge-success" style="padding: 6px 12px; font-size: 12px;">🍎 Specialized Healing Fruits</span>
              <span class="badge badge-info" style="padding: 6px 12px; font-size: 12px;">🔄 Step-by-Step Reduction</span>
            </div>
          </div>
        </div>

        <!-- Search & Category Filters -->
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div class="flex gap-3 flex-wrap" style="flex: 1;">
            <input
              type="text"
              id="sol-search-input"
              class="input"
              placeholder="${t('solutions.searchPlaceholder')}"
              style="min-width: 320px; flex: 1;"
              oninput="SolutionsPage.handleSearch(this.value)"
            />
            <div class="flex gap-1 flex-wrap">
              <button class="btn btn-sm btn-secondary" onclick="SolutionsPage.filterCat('all', this)">${t('solutions.allCategories')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('pains', this)">${t('solutions.catPains')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('stomach', this)">${t('solutions.catStomach')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('diabetes', this)">${t('solutions.catDiabetes')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('head', this)">${t('solutions.catHeadMind')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('skin-resp', this)">${t('solutions.catSkinResp')}</button>
              <button class="btn btn-sm btn-outline" onclick="SolutionsPage.filterCat('women', this)">${t('solutions.catWomen')}</button>
            </div>
          </div>
        </div>

        <!-- Protocols List Container -->
        <div id="solutions-list-container" class="flex flex-col gap-8">
          ${this.renderProtocols()}
        </div>
      </div>
    `;
  },

  filterCat(cat, btn) {
    this.activeCategory = cat;
    document.querySelectorAll('.btn-sm').forEach((b) => b.classList.replace('btn-secondary', 'btn-outline'));
    btn.classList.replace('btn-outline', 'btn-secondary');
    document.getElementById('solutions-list-container').innerHTML = this.renderProtocols();
  },

  handleSearch(val) {
    this.searchQuery = val.toLowerCase().trim();
    document.getElementById('solutions-list-container').innerHTML = this.renderProtocols();
  },

  renderProtocols() {
    const lang = window.I18n.getLanguage();
    const t = (k) => window.I18n.t(k);

    const filtered = this.protocols.filter((p) => {
      const matchesCat = this.activeCategory === 'all' || p.category === this.activeCategory;
      const q = this.searchQuery;
      const matchesQ =
        !q ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.nameKn.toLowerCase().includes(q) ||
        p.foodsEn.toLowerCase().includes(q) ||
        p.fruitsEn.toLowerCase().includes(q) ||
        p.medicines.some((m) => m.name.toLowerCase().includes(q));

      return matchesCat && matchesQ;
    });

    if (filtered.length === 0) {
      return `
        <div class="card text-center" style="padding: 60px;">
          <span style="font-size: 36px; display: block; margin-bottom: 8px;">🔍</span>
          <p style="color: #64748b; font-size: 15px;">No health conditions found matching your search.</p>
        </div>
      `;
    }

    return filtered
      .map((p) => {
        const title = lang === 'hi' ? p.nameHi : lang === 'kn' ? p.nameKn : p.nameEn;
        const pathology = lang === 'hi' ? p.pathologyHi : lang === 'kn' ? p.pathologyKn : p.pathologyEn;
        const foods = lang === 'hi' ? p.foodsHi : lang === 'kn' ? p.foodsKn : p.foodsEn;
        const fruits = lang === 'hi' ? p.fruitsHi : lang === 'kn' ? p.fruitsKn : p.fruitsEn;
        const avoid = lang === 'hi' ? p.avoidHi : lang === 'kn' ? p.avoidKn : p.avoidEn;
        const reduction = lang === 'hi' ? p.reductionProcessHi : lang === 'kn' ? p.reductionProcessKn : p.reductionProcessEn;
        const lifestyle = lang === 'hi' ? p.lifestyleHi : lang === 'kn' ? p.lifestyleKn : p.lifestyleEn;

        return `
          <div class="card" style="border: 1px solid #e2e8e3; box-shadow: 0 4px 20px rgba(0,0,0,0.04); border-top: 5px solid #16a34a; border-radius: 12px; padding: 24px;">
            <!-- Condition Header -->
            <div class="flex justify-between items-start flex-wrap gap-2 mb-3">
              <div>
                <span class="badge badge-success" style="font-size: 11px; margin-bottom: 4px;">${p.badge}</span>
                <h2 style="font-size: 22px; font-weight: 800; color: #166534; margin-top: 2px;">
                  ${title}
                </h2>
              </div>
              <button class="btn btn-sm btn-outline" onclick="Router.navigate('doctors')">
                👨‍⚕️ Consult Specialist for This
              </button>
            </div>

            <!-- Pathology Section -->
            <div style="background: #f8fafc; border-radius: 8px; padding: 14px 18px; margin-bottom: 18px; border: 1px solid #e2e8f0; font-size: 13.5px; line-height: 1.6; color: #334155;">
              <strong style="color: #1e293b; display: block; margin-bottom: 4px;">🔬 ${t('solutions.pathology')}:</strong>
              ${pathology}
            </div>

            <!-- 2-Column: Foods vs Healing Fruits -->
            <div class="grid grid-cols-2 gap-6 mb-4">
              <!-- Required Foods -->
              <div style="background: #f0fdf4; border-radius: 8px; padding: 16px; border: 1px solid #bbf7d0;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🍲</span>
                  <h4 style="font-weight: 700; color: #166534; font-size: 15px;">${t('solutions.foods')}</h4>
                </div>
                <p style="font-size: 13px; color: #14532d; line-height: 1.6;">
                  ${foods}
                </p>
              </div>

              <!-- Specialized Healing Fruits -->
              <div style="background: #fffbeb; border-radius: 8px; padding: 16px; border: 1px solid #fde68a;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🍎</span>
                  <h4 style="font-weight: 700; color: #92400e; font-size: 15px;">${t('solutions.fruits')}</h4>
                </div>
                <div style="font-size: 13px; color: #78350f; line-height: 1.6; white-space: pre-wrap;">
                  ${fruits}
                </div>
              </div>
            </div>

            <!-- 2-Column: Avoid Foods vs Reduction Process -->
            <div class="grid grid-cols-2 gap-6 mb-4">
              <!-- Foods to Avoid -->
              <div style="background: #fef2f2; border-radius: 8px; padding: 16px; border: 1px solid #fecaca;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🚫</span>
                  <h4 style="font-weight: 700; color: #991b1b; font-size: 15px;">${t('solutions.avoid')}</h4>
                </div>
                <p style="font-size: 13px; color: #7f1d1d; line-height: 1.6;">
                  ${avoid}
                </p>
              </div>

              <!-- Step by Step Reduction Process -->
              <div style="background: #eff6ff; border-radius: 8px; padding: 16px; border: 1px solid #bfdbfe;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🔄</span>
                  <h4 style="font-weight: 700; color: #1e40af; font-size: 15px;">${t('solutions.reduction')}</h4>
                </div>
                <div style="font-size: 13px; color: #1e3a8a; line-height: 1.6; white-space: pre-wrap;">
                  ${reduction}
                </div>
              </div>
            </div>

            <!-- Classical Medicines Cards -->
            <div style="background: #f8fafc; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0; margin-bottom: 16px;">
              <strong style="color: #1e293b; font-size: 14px; display: block; margin-bottom: 8px;">
                🏺 ${t('solutions.medicines')}:
              </strong>
              <div class="grid grid-cols-3 gap-3">
                ${p.medicines
                  .map(
                    (med) => `
                  <div style="background: #ffffff; padding: 10px 14px; border-radius: 6px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                      <strong style="color: #1b5e20; font-size: 13.5px; display: block;">${med.name}</strong>
                      <span style="font-size: 11.5px; color: #64748b; line-height: 1.4; display: block; margin-top: 2px;">${med.dose}</span>
                    </div>
                    <div class="flex justify-between items-center mt-3 pt-2 border-t" style="border-color: #f1f5f9;">
                      <strong style="color: #1b5e20; font-size: 14px;">₹${med.price}</strong>
                      <button class="btn btn-sm btn-secondary" style="padding: 2px 8px; font-size: 11px;" onclick="SolutionsPage.quickBuy('${med.name}', ${med.price})">
                        🛒 ${t('solutions.addToCart')}
                      </button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Daily Lifestyle & Routine -->
            <div style="font-size: 12.5px; color: #475569; background: #fafafa; padding: 10px 14px; border-radius: 6px; border: 1px solid #e5e7eb;">
              <strong>🧘 ${t('solutions.lifestyle')}:</strong> ${lifestyle}
            </div>
          </div>
        `;
      })
      .join('');
  },

  quickBuy(name, price) {
    if (window.Cart) {
      window.Cart.addItem(
        {
          _id: name.toLowerCase().replace(/\s+/g, '-'),
          name,
          discountPrice: price,
          price: price + 40,
          packSize: 'Prescription Unit',
        },
        1
      );
    }
  },
};
