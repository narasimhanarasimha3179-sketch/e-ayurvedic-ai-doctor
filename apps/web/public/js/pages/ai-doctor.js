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
              <span class="badge badge-success">RAG Grounded</span>
            </div>
            <p style="color: #667085; font-size: 14px; margin-top: 4px;">
              Grounded in Charaka Samhita, Sushruta Samhita, and classical Ayurvedic knowledge.
            </p>
          </div>

          <!-- Category Chips -->
          <div class="flex gap-2 flex-wrap">
            <button class="btn btn-sm btn-secondary" onclick="AiDoctorPage.setCategory('general', this)">General Health</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('prakriti', this)">Doshas</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('diet', this)">Diet & Dinacharya</button>
            <button class="btn btn-sm btn-outline" onclick="AiDoctorPage.setCategory('herbs', this)">Herbs & Formulations</button>
          </div>
        </div>

        <!-- Chat Container -->
        <div class="chat-window">
          <div class="chat-messages" id="chat-messages-container">
            <!-- Welcome Assistant Message -->
            <div class="message-bubble message-assistant">
              <strong>🌿 E-Ayurvedic AI Assistant:</strong>
              <p style="margin-top: 6px;">
                Namaste! I am your AI educational guide for classical Ayurvedic wisdom. You can ask me about Tridosha balancing (Vata, Pitta, Kapha), seasonal diet (Ritucharya), daily routines (Dinacharya), or herbal actions.
              </p>
              <div style="background: #e8f5e9; border-left: 3px solid #2e7d32; padding: 8px 12px; margin-top: 10px; font-size: 12px; border-radius: 4px; color: #1b5e20;">
                📜 <strong>Grounding:</strong> Responses are retrieved from classical literature and checked against acute red-flag clinical safety protocols.
              </div>
            </div>
          </div>

          <!-- Suggested Quick Queries -->
          <div class="flex gap-2 p-3 overflow-x-auto" style="padding: 10px 16px; border-top: 1px solid #eef2f0; background: #fafcfa;">
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap;" onclick="AiDoctorPage.sendQuickQuery('What are the symptoms of aggravated Vata and how to pacify it?')">
              🌬️ Pacify Vata
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap;" onclick="AiDoctorPage.sendQuickQuery('What is the recommended daily routine Dinacharya in Charaka Samhita?')">
              ☀️ Daily Dinacharya
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap;" onclick="AiDoctorPage.sendQuickQuery('What are the properties and uses of Ashwagandha?')">
              🌿 Ashwagandha Properties
            </button>
            <button class="btn btn-sm btn-outline" style="font-size: 12px; white-space: nowrap;" onclick="AiDoctorPage.sendQuickQuery('What foods should Pitta Prakriti individuals avoid during summer?')">
              🔥 Pitta Summer Diet
            </button>
          </div>

          <!-- Input Bar -->
          <form id="ai-chat-form" onsubmit="AiDoctorPage.handleSubmit(event)" style="display: flex; gap: 8px; padding: 14px 20px; border-top: 1px solid var(--border-color); background: #ffffff;">
            <input
              type="text"
              id="ai-user-input"
              class="input"
              placeholder="${t('ai.placeholder')}"
              required
              style="flex: 1;"
            />
            <button type="button" class="btn btn-outline" title="Speak" onclick="AiDoctorPage.startVoiceRecognition()">
              🎙️
            </button>
            <button type="submit" class="btn btn-primary" id="ai-send-btn">
              ${t('ai.send')} &rarr;
            </button>
          </form>
        </div>

        <!-- Medical Disclaimer Banner -->
        <div style="background: #fff8e1; border: 1px solid #ffe082; padding: 12px 18px; border-radius: 12px; margin-top: 16px; font-size: 13px; color: #795548;" class="flex items-center gap-3">
          <span style="font-size: 20px;">⚠️</span>
          <div>
            <strong>Educational Assistant Notice:</strong> The E-Ayurvedic AI Doctor System is designed for wellness education and knowledge dissemination. It does not replace individualized diagnosis by a registered medical practitioner. For emergencies, seek immediate emergency medical care.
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
    userBubble.innerText = query;
    container.appendChild(userBubble);
    container.scrollTop = container.scrollHeight;

    // Loading indicator
    const loadingBubble = document.createElement('div');
    loadingBubble.className = 'message-bubble message-assistant';
    loadingBubble.id = 'ai-loading-bubble';
    loadingBubble.innerHTML = '<em>Searching classical knowledge base & analyzing doshic factors...</em>';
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

      loadingBubble.remove();

      const aiBubble = document.createElement('div');
      aiBubble.className = 'message-bubble message-assistant';

      if (data.isRedFlagEscalation) {
        aiBubble.style.borderColor = '#ef5350';
        aiBubble.style.background = '#ffebee';
        aiBubble.innerHTML = `
          <div style="color: #c62828; font-weight: 700; font-size: 15px; margin-bottom: 6px;">
            🚨 URGENT MEDICAL RED-FLAG DETECTED
          </div>
          <p style="color: #b71c1c; font-weight: 500;">${data.message}</p>
          <div style="margin-top: 12px; padding: 10px; background: #ffffff; border-radius: 8px; border: 1px solid #ffcdd2;">
            <div style="font-weight: 600; color: #c62828;">Immediate Actions:</div>
            <ul style="padding-left: 20px; margin-top: 4px; font-size: 13px; color: #424242;">
              <li>Call Emergency Services (108/112 in India, 911 in USA)</li>
              <li>Do NOT rely on herbal remedies or home treatments for acute emergencies</li>
            </ul>
          </div>
        `;
      } else {
        let citationsHtml = '';
        if (data.citations && data.citations.length > 0) {
          citationsHtml = `
            <div style="margin-top: 14px; border-top: 1px solid #dcdfdc; padding-top: 10px;">
              <div style="font-size: 12px; font-weight: 700; color: #2e7d32; margin-bottom: 6px;">
                📜 Classical Literature References:
              </div>
              ${data.citations
                .map(
                  (c) => `
                <div style="background: #ffffff; padding: 8px 12px; border-radius: 6px; border: 1px solid #e0eae2; margin-bottom: 6px; font-size: 12px;">
                  <strong style="color: #1b5e20;">${c.sourceTitle}</strong> ${c.chapterOrVerse ? `(${c.chapterOrVerse})` : ''}
                  <p style="color: #556b5a; margin-top: 2px;">"${c.excerpt}"</p>
                </div>
              `
                )
                .join('')}
            </div>
          `;
        }

        aiBubble.innerHTML = `
          <strong>🌿 E-Ayurvedic AI Doctor:</strong>
          <div style="margin-top: 6px; white-space: pre-wrap; line-height: 1.6;">${data.message}</div>
          ${citationsHtml}
          <div class="flex justify-between items-center mt-3 pt-2" style="border-top: 1px dashed #cbd5cc; font-size: 11px; color: #718074;">
            <span>${data.disclaimer}</span>
            <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 11px;" onclick="AiDoctorPage.speakText(this)">🔊 Listen</button>
          </div>
        `;
      }

      container.appendChild(aiBubble);
      container.scrollTop = container.scrollHeight;
    } catch (err) {
      if (document.getElementById('ai-loading-bubble')) {
        document.getElementById('ai-loading-bubble').remove();
      }
      const errBubble = document.createElement('div');
      errBubble.className = 'message-bubble message-assistant';
      errBubble.style.borderColor = '#e57373';
      errBubble.innerHTML = `<strong>Error:</strong> Failed to fetch response. Please try again. (${err.message})`;
      container.appendChild(errBubble);
    } finally {
      sendBtn.disabled = false;
    }
  },

  startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your query.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = window.I18n.getLanguage() === 'hi' ? 'hi-IN' : window.I18n.getLanguage() === 'kn' ? 'kn-IN' : 'en-US';

    const input = document.getElementById('ai-user-input');
    input.placeholder = 'Listening... Speak now';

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
    const text = parent.innerText;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  },
};
