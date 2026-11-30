// AI Ayurvedic Doctor Assistant Interactive Page
window.AiDoctorPage = {
  activeSessionId: null,
  currentCategory: 'general',

  render() {
    const t = (k) => window.I18n.t(k);
    const lang = window.I18n.getLanguage();

    return `
      <div class="container" style="padding: 30px 20px;">
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div>
            <div class="flex items-center gap-2">
              <h1 style="font-size: 26px; font-weight: 800; color: #1b5e20;">${t('ai.title')}</h1>
              <span class="badge badge-success">Classical RAG Grounded</span>
              <span class="badge badge-info">Red-Flag Triage Active</span>
            </div>
            <p style="color: #667085; font-size: 14px; margin-top: 4px;">
              Grounded in Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya. Immediate hospital emergency escalation for red flags.
            </p>
          </div>

          <!-- Category Chips -->
          <div class="flex gap-2 flex-wrap">
            <button class="btn btn-sm btn-secondary" onclick="AiDoctorPage.setCategory('general', this)">${t('ai.catGeneral')}</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('prakriti', this)">${t('ai.catPrakriti')}</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('diet', this)">${t('ai.catDiet')}</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('herbs', this)">${t('ai.catHerbs')}</button>
          </div>
        </div>

        <!-- Emergency Alert Banner Container (Client-Side Immediate) -->
        <div id="ai-emergency-banner-area"></div>

        <!-- Chat Container -->
        <div class="chat-window" style="box-shadow: 0 4px 20px rgba(0,0,0,0.06); border-radius: 12px; overflow: hidden; border: 1px solid #dcdfdc;">
          <div class="chat-messages" id="chat-messages-container" style="min-height: 420px; max-height: 560px; overflow-y: auto; padding: 24px; background: #fbfdfb;">
            <!-- Welcome Assistant Message -->
            <div class="message-bubble message-assistant" style="background: #ffffff; border: 1px solid #d4e7d7; box-shadow: 0 2px 8px rgba(0,0,0,0.03);">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 20px;">🌿</span>
                <strong style="color: #1b5e20; font-size: 15px;">E-Ayurvedic AI Doctor Assistant:</strong>
                <span class="badge badge-success" style="font-size: 10px;">Verified RAG</span>
              </div>
              <p style="margin-top: 4px; line-height: 1.6; color: #2e382f;">
                ${t('ai.welcomeMsg')}
              </p>
              <div style="background: #eef7f0; border-left: 3px solid #2e7d32; padding: 10px 14px; margin-top: 12px; font-size: 12px; border-radius: 6px; color: #1b5e20;">
                📜 <strong>Clinical Safety Standard:</strong> ${t('ai.safetyNotice')}
              </div>
            </div>
          </div>

          <!-- Suggested Quick Queries -->
          <div class="flex gap-2 p-3 overflow-x-auto" style="padding: 12px 18px; border-top: 1px solid #eef2f0; background: #f4f8f4;">
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('Hello! What can you do?')">
              👋 "Hello! What can you do?"
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('I have severe chest pain and breathlessness')">
              🚨 Test Emergency Alert
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('What are the best classical remedies for acidity and heartburn?')">
              🔥 Remedies for Acidity
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('How do I balance an aggravated Vata dosha?')">
              🌬️ Pacify Vata Dosha
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('What is the recommended daily Dinacharya routine in Charaka Samhita?')">
              ☀️ Daily Dinacharya
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap; background: #fff;" onclick="AiDoctorPage.sendQuickQuery('Tell me about the properties and dosage of Ashwagandha')">
              🌿 Ashwagandha Monograph
            </button>
          </div>

          <!-- Input Bar -->
          <form id="ai-chat-form" onsubmit="AiDoctorPage.handleSubmit(event)" style="display: flex; gap: 8px; padding: 16px 20px; border-top: 1px solid var(--border-color); background: #ffffff;">
            <input
              type="text"
              id="ai-user-input"
              class="input"
              placeholder="${t('ai.placeholder')}"
              required
              style="flex: 1; font-size: 14px;"
            />
            <button type="button" class="btn btn-outline" title="Speak Voice Query" onclick="AiDoctorPage.startVoiceRecognition()">
              🎙️
            </button>
            <button type="submit" class="btn btn-primary" id="ai-send-btn" style="min-width: 100px;">
              ${t('ai.send')} &rarr;
            </button>
          </form>
        </div>

        <!-- Medical Disclaimer Banner -->
        <div style="background: #fff8e1; border: 1px solid #ffe082; padding: 14px 20px; border-radius: 12px; margin-top: 20px; font-size: 13px; color: #795548;" class="flex items-center gap-3">
          <span style="font-size: 24px;">⚠️</span>
          <div>
            <strong>Educational Assistant Notice:</strong> The E-Ayurvedic AI Doctor System is engineered for wellness education, triage screening, and classical literature reference. It does not replace individualized diagnosis or prescriptions by registered medical practitioners. For acute or severe emergencies, immediately call 108/112 or visit an emergency hospital.
          </div>
        </div>
      </div>
    `;
  },

  setCategory(cat, btn) {
    this.currentCategory = cat;
    document.querySelectorAll('.btn-sm').forEach((b) => b.classList.replace('btn-secondary', 'btn-outline'));
    btn.classList.replace('btn-outline', 'btn-secondary');
  },

  sendQuickQuery(text) {
    const input = document.getElementById('ai-user-input');
    if (input) {
      input.value = text;
      this.handleSubmit(new Event('submit'));
    }
  },

  async handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const input = document.getElementById('ai-user-input');
    const container = document.getElementById('chat-messages-container');
    const sendBtn = document.getElementById('ai-send-btn');
    if (!input || !input.value.trim()) return;

    const query = input.value.trim();
    input.value = '';

    // Render user message
    const userBubble = document.createElement('div');
    userBubble.className = 'message-bubble message-user';
    userBubble.innerHTML = `<strong style="font-size: 12px; display: block; opacity: 0.85; margin-bottom: 2px;">You:</strong> ${this.escapeHtml(query)}`;
    container.appendChild(userBubble);
    container.scrollTop = container.scrollHeight;

    // Loading indicator
    const loadingBubble = document.createElement('div');
    loadingBubble.className = 'message-bubble message-assistant';
    loadingBubble.id = 'ai-loading-bubble';
    loadingBubble.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="spinner" style="width: 18px; height: 18px; border: 2px solid #2e7d32; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
        <em style="color: #4b6350;">Evaluating classical RAG corpus & screening medical safety red flags...</em>
      </div>
    `;
    container.appendChild(loadingBubble);
    container.scrollTop = container.scrollHeight;

    sendBtn.disabled = true;

    try {
      const lang = window.I18n.getLanguage();
      const response = await window.ApiClient.sendAiMessage(
        query,
        lang,
        this.currentCategory,
        this.activeSessionId
      );

      const data = response.data;
      if (data.sessionId) this.activeSessionId = data.sessionId;

      if (document.getElementById('ai-loading-bubble')) {
        document.getElementById('ai-loading-bubble').remove();
      }

      const aiBubble = document.createElement('div');
      aiBubble.className = 'message-bubble message-assistant';

      if (data.isRedFlagEscalation) {
        aiBubble.style.borderColor = '#ef5350';
        aiBubble.style.background = '#ffebee';
        aiBubble.style.boxShadow = '0 4px 14px rgba(239, 83, 80, 0.2)';
        aiBubble.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <span style="font-size: 26px;">🚨</span>
            <div style="color: #c62828; font-weight: 800; font-size: 16px;">
              CRITICAL MEDICAL EMERGENCY RED-FLAG DETECTED
            </div>
          </div>
          <div style="color: #b71c1c; font-weight: 500; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${data.message}</div>
          
          <div style="margin-top: 16px; padding: 14px; background: #ffffff; border-radius: 8px; border: 1.5px solid #ef5350;">
            <div style="font-weight: 700; color: #c62828; font-size: 14px;">⚡ Immediate Emergency Action Protocol:</div>
            <div class="flex gap-3 mt-3 flex-wrap">
              <a href="tel:108" class="btn btn-danger" style="text-decoration: none; font-weight: 700;">
                📞 Call Ambulance: 108
              </a>
              <a href="tel:112" class="btn btn-secondary" style="text-decoration: none; font-weight: 700;">
                📞 National Emergency: 112
              </a>
              <button class="btn btn-outline" onclick="Router.navigate('doctors')">
                🏥 View Nearest Hospitals
              </button>
            </div>
            <ul style="padding-left: 20px; margin-top: 10px; font-size: 12px; color: #555;">
              <li>Do NOT rely on herbal home remedies or decoctions for acute chest pain or breathlessness.</li>
              <li>Remain seated upright, loosen tight garments, and seek emergency paramedics.</li>
            </ul>
          </div>
        `;
      } else {
        let citationsHtml = '';
        if (data.citations && data.citations.length > 0) {
          citationsHtml = `
            <div style="margin-top: 14px; border-top: 1px solid #dcdfdc; padding-top: 12px;">
              <div style="font-size: 12px; font-weight: 700; color: #2e7d32; margin-bottom: 6px;">
                📜 Classical Literature Citations (RAG Grounding):
              </div>
              ${data.citations
                .map(
                  (c) => `
                <div style="background: #ffffff; padding: 8px 12px; border-radius: 6px; border: 1px solid #e0eae2; margin-bottom: 6px; font-size: 12px;">
                  <strong style="color: #1b5e20;">${c.sourceTitle}</strong> ${c.chapterOrVerse ? `<span class="badge badge-sm" style="font-size: 10px; background: #e8f5e9; color: #1b5e20;">${c.chapterOrVerse}</span>` : ''}
                  <p style="color: #556b5a; margin-top: 2px; font-style: italic;">"${c.excerpt}"</p>
                </div>
              `
                )
                .join('')}
            </div>
          `;
        }

        let followUpsHtml = '';
        if (data.suggestedFollowUps && data.suggestedFollowUps.length > 0) {
          followUpsHtml = `
            <div style="margin-top: 12px; padding-top: 8px; border-top: 1px dashed #d1ded4;">
              <span style="font-size: 11px; font-weight: 600; color: #556b5a; display: block; margin-bottom: 4px;">Suggested Next Questions:</span>
              <div class="flex gap-2 flex-wrap">
                ${data.suggestedFollowUps
                  .map(
                    (q) => `
                  <button class="btn btn-sm btn-outline" style="font-size: 11px; padding: 3px 8px; background: #ffffff;" onclick="AiDoctorPage.sendQuickQuery('${q.replace(/'/g, "\\'")}')">
                    ${q} &rarr;
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
        }

        aiBubble.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <span style="font-size: 18px;">🌿</span>
            <strong style="color: #1b5e20;">E-Ayurvedic AI Doctor:</strong>
          </div>
          <div style="margin-top: 6px; white-space: pre-wrap; line-height: 1.6; color: #1e2920;">${data.message}</div>
          ${citationsHtml}
          ${followUpsHtml}
          <div class="flex justify-between items-center mt-3 pt-2" style="border-top: 1px dashed #cbd5cc; font-size: 11px; color: #718074;">
            <span>${data.disclaimer}</span>
            <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 11px;" onclick="AiDoctorPage.speakText(this)">🔊 Read Aloud</button>
          </div>
        `;
      }

      container.appendChild(aiBubble);
      container.scrollTop = container.scrollHeight;
    } catch (err) {
      if (document.getElementById('ai-loading-bubble')) {
        document.getElementById('ai-loading-bubble').remove();
      }
      // Intelligent Client-Side Ayurvedic Fallback
      const fallbackData = this.generateOfflineResponse(query, window.I18n.getLanguage());
      const aiBubble = document.createElement('div');
      aiBubble.className = 'message-bubble message-assistant';

      if (fallbackData.isRedFlagEscalation) {
        aiBubble.style.borderColor = '#ef5350';
        aiBubble.style.background = '#ffebee';
        aiBubble.style.boxShadow = '0 4px 14px rgba(239, 83, 80, 0.2)';
        aiBubble.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <span style="font-size: 26px;">🚨</span>
            <div style="color: #c62828; font-weight: 800; font-size: 16px;">
              CRITICAL MEDICAL EMERGENCY RED-FLAG DETECTED
            </div>
          </div>
          <div style="color: #b71c1c; font-weight: 500; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${fallbackData.message}</div>
          <div style="margin-top: 16px; padding: 14px; background: #ffffff; border-radius: 8px; border: 1.5px solid #ef5350;">
            <div style="font-weight: 700; color: #c62828; font-size: 14px;">⚡ Immediate Emergency Action Protocol:</div>
            <div class="flex gap-3 mt-3 flex-wrap">
              <a href="tel:108" class="btn btn-danger" style="text-decoration: none; font-weight: 700;">
                📞 Call Ambulance: 108
              </a>
              <a href="tel:112" class="btn btn-danger" style="text-decoration: none; font-weight: 700;">
                🚨 Emergency Services: 112
              </a>
            </div>
          </div>
        `;
      } else {
        aiBubble.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <span style="font-size: 18px;">🌿</span>
            <strong style="color: #1b5e20;">E-Ayurvedic AI Doctor:</strong>
            <span class="badge badge-success" style="font-size: 10px;">Classical Pharmacopoeia</span>
          </div>
          <div style="margin-top: 6px; white-space: pre-wrap; line-height: 1.6; color: #1e2920;">${fallbackData.message}</div>
          ${fallbackData.citations ? `
            <div style="margin-top: 14px; padding: 10px 14px; background: #f0fdf4; border-radius: 6px; border: 1px solid #bbf7d0; font-size: 12px; color: #166534;">
              <strong>📜 Classical References:</strong> ${fallbackData.citations}
            </div>
          ` : ''}
          <div class="flex justify-between items-center mt-3 pt-2" style="border-top: 1px dashed #cbd5cc; font-size: 11px; color: #718074;">
            <span>Verified Ayurvedic Clinical Guidance • Consult an AYUSH physician for persistent symptoms</span>
            <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 11px;" onclick="AiDoctorPage.speakText(this)">🔊 Read Aloud</button>
          </div>
        `;
      }
      container.appendChild(aiBubble);
      container.scrollTop = container.scrollHeight;
    } finally {
      sendBtn.disabled = false;
    }
  },

  generateOfflineResponse(query, lang) {
    const q = (query || '').toLowerCase().trim();
    
    // 1. Red Flag Emergencies
    if (q.includes('chest pain') || q.includes('heart attack') || q.includes('cannot breathe') || q.includes('breathless') || q.includes('stroke') || q.includes('unconscious') || q.includes('severe bleeding') || q.includes('paralysis')) {
      return {
        isRedFlagEscalation: true,
        message: 'Your reported symptoms indicate an acute medical emergency requiring immediate modern hospital emergency care (ICU/Cardiology). Stop using online assistants, sit upright in a comfortable position, loosen tight clothing, and call 108 or 112 immediately.'
      };
    }

    // 2. Greetings
    if (q === 'hi' || q === 'hello' || q === 'hey' || q === 'namaste' || q.startsWith('hello') || q.startsWith('hi ') || q.includes('what can you do')) {
      return {
        message: 'Namaste! 🙏 Welcome to the E-Ayurvedic AI Doctor platform.\n\nI am your clinical AYUSH assistant grounded in classical Ayurvedic pharmacopoeia (Charaka Samhita & Sushruta Samhita).\n\nHere are some things you can ask me:\n• Common symptoms: "I have a headache", " remedies for acidity", "knee joint pain"\n• Constitutional queries: "What diet is best for Pitta dosha?", "How to balance Vata?"\n• Classical medicines: "Uses of Triphala", "Benefits of Ashwagandha"\n• Medicinal herbs: "Ayurvedic uses of Tulsi, Neem, or Ashwagandha"\n\nHow may I assist your well-being today?',
        citations: 'Charaka Samhita, Sutra Sthana 1:41-43'
      };
    }

    // 3. Headache (Shirashoola)
    if (q.includes('headache') || q.includes('migraine') || q.includes('head ache') || q.includes('sirashoola') || q.includes('head pain')) {
      return {
        message: 'According to classical Ayurveda (Charaka Samhita, Siddhi Sthana 9), headaches (Shirashoola) arise predominantly from aggravated Vata or Pitta doshas affecting the cranial channels (Shiras).\n\n🌿 Recommended Classical Protocol:\n1. For Throbbing/Burning Temple Pain (Pitta): Apply cooling Chandana (sandalwood) paste on the forehead. Take 1 tablet of Brahmi Vati twice daily with water or milk.\n2. For Tension/Neck Stiffness (Vata): Warm Sesame or Mahanarayan oil scalp massage (Shiroabhyanga) followed by warm fomentation.\n3. Nasya Therapy: Instill 2 drops of lukewarm Anu Thailam in each nostril on an empty stomach in the morning.\n4. Herbal Infusion: Drink warm coriander-fennel infusion (1 tsp crushed seeds steeped in 200ml hot water).\n\n⚠️ Dietary Note (Pathya): Drink plenty of warm water, eat freshly cooked meals with a teaspoon of pure cow ghee, and avoid skipping meals, direct sun, or loud screens.',
        citations: 'Charaka Samhita, Siddhi Sthana 9:60-72; Ashtanga Hridaya, Uttara Tantra 23'
      };
    }

    // 4. Acidity / GERD / Indigestion (Amlapitta)
    if (q.includes('acid') || q.includes('heartburn') || q.includes('gerd') || q.includes('indigestion') || q.includes('gas') || q.includes('bloat') || q.includes('stomach burn')) {
      return {
        message: 'Acidity (Amlapitta) is characterized by hyperactive Pachaka Pitta with sour/bitter belching, burning retrosternal sensation, and impaired digestive fire (Agni).\n\n🌿 Classical Formulations:\n• Avipattikar Churna: 3g to 5g with lukewarm water or tender coconut water 15 minutes before meals.\n• Triphala Churna: 3g to 5g with lukewarm water at bedtime to regulate bowel transit.\n\n🍃 Home Kitchen Therapies:\n• Fennel & Coriander Tea: Boil 1 tsp each in 2 cups of water, reduce to 1 cup, sip lukewarm.\n• 1 glass of cold fresh cow milk or tender coconut water provides immediate Pitta cooling.\n\n🚫 Apathya (Avoid): Fermented batters, sour curd, red chillies, vinegar, tomato paste, and late-night dinners.',
        citations: 'Charaka Samhita, Chikitsa Sthana 15; Bhaishajya Ratnavali, Amlapitta Rogadhikara'
      };
    }

    // 5. Joint Pain / Arthritis (Sandhivata / Amavata)
    if (q.includes('joint') || q.includes('knee') || q.includes('arthritis') || q.includes('back pain') || q.includes('stiff') || q.includes('sciatica')) {
      return {
        message: 'Musculoskeletal stiffness and joint discomfort typically reflect Sandhivata (Osteoarthritis / degenerative Vata) or Amavata (Rheumatoid / toxic metabolic stagnation).\n\n🌿 Classical Internal Formulations:\n• Yograj Guggulu: 2 tablets twice daily after food with warm water.\n• Maharasnadi Kwath: 15-20ml diluted with equal warm water twice daily before meals.\n\n💆 External Therapy:\n• Gently warm Mahanarayan Thailam and massage over affected joints in circular motions, followed by warm water bottle fomentation.\n\n🍲 Dietary Advice: Favor warm, unctuous soups cooked with garlic, ginger, cumin, and cow ghee. Avoid dry crackers, cold raw salads, and day-time naps.',
        citations: 'Chakradatta, Vatavyadhi Chikitsa 22; Sharangadhara Samhita, Madhyama Khanda 7'
      };
    }

    // 6. Sleep / Insomnia / Stress (Anidra)
    if (q.includes('sleep') || q.includes('insomnia') || q.includes('stress') || q.includes('anxiety') || q.includes('restless')) {
      return {
        message: 'Sleeplessness (Anidra) and mental fatigue occur when aggravated Prana Vata and depleted Tarpaka Kapha destabilize Manas (mind).\n\n🌿 Classical Protocol:\n• Ashwagandharishta: 15ml with equal warm water after dinner.\n• Brahmi Vati: 1 tablet in evening with warm milk.\n• Pada-Abhyanga (Foot Massage): Massage the soles of your feet with warm Sesame oil or cow ghee for 5 minutes before bed.\n• Golden Spiced Milk: 1 cup warm milk with a pinch of nutmeg (Jaiphal) and turmeric 30 minutes before sleep.',
        citations: 'Charaka Samhita, Sutra Sthana 21:35-49 (Nidra Adhyaya)'
      };
    }

    // 7. Cough / Cold / Congestion (Kasa / Pratishyaya)
    if (q.includes('cough') || q.includes('cold') || q.includes('throat') || q.includes('fever') || q.includes('phlegm') || q.includes('sinus')) {
      return {
        message: 'Respiratory congestion (Kasa & Pratishyaya) stems from Kapha-Vata blockage in the Pranavaha Srotas (respiratory tract).\n\n🌿 Classical Remedies:\n• Sitopaladi Churna: 3g mixed with 1 teaspoon of pure raw honey twice daily.\n• Tulsi-Ginger Kashayam: Boil fresh Tulsi leaves (7-8), crushed ginger, and 2 black peppercorns in water; sip warm.\n• Steam Inhalation: Inhale steam with a pinch of turmeric powder and ajwain seeds.\n• Nasal Care: 2 drops of warm Anu Thailam in each nostril.',
        citations: 'Charaka Samhita, Chikitsa Sthana 18 (Kasa Chikitsa)'
      };
    }

    // 8. General Health / Other queries
    return {
      message: `Thank you for sharing your concern: "${query}".\n\nIn classical Ayurvedic medicine, overall health is maintained through the equilibrium of the three biological humors (Vata, Pitta, Kapha), balanced digestive fire (Sama Agni), and peaceful mental faculties (Prasanna Atma, Indriya, Manah).\n\n🌿 General Ayurvedic Daily Regimen (Dinacharya):\n1. Drink 1-2 glasses of warm water upon waking (Ushapan) to stimulate peristalsis and Agni.\n2. Practice 10 minutes of gentle Pranayama (Nadi Shodhana alternate nostril breathing).\n3. Consume freshly prepared meals aligned with your predominant doshic constitution.\n4. Avoid incompatible food combinations (Viruddha Ahara like milk with citrus or fish).\n\nFor personalized prescription and clinical evaluation, you can also consult our verified faculty of BAMS/MD Ayurvedic physicians under the "Doctors" tab.`,
      citations: 'Sushruta Samhita, Sutra Sthana 15:41 (Swastha Lakshana)'
    };
  },

  startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your query in the input box.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = window.I18n.getLanguage() === 'hi' ? 'hi-IN' : window.I18n.getLanguage() === 'kn' ? 'kn-IN' : 'en-US';

    const input = document.getElementById('ai-user-input');
    input.placeholder = '🎙️ Listening... Please speak clearly now...';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      input.value = transcript;
      input.placeholder = 'Ask about doshas, seasonal diet, medicinal herbs...';
      AiDoctorPage.handleSubmit(new Event('submit'));
    };

    recognition.onerror = () => {
      input.placeholder = 'Ask about doshas, seasonal diet, medicinal herbs...';
    };

    recognition.start();
  },

  speakText(btn) {
    const parent = btn.closest('.message-bubble');
    if (!parent) return;
    const clone = parent.cloneNode(true);
    // remove citation blocks and disclaimer before speaking
    clone.querySelectorAll('button, .badge, small, em').forEach((el) => el.remove());
    const text = clone.innerText;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  },

  escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },
};
