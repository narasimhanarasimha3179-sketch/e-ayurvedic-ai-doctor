// Interactive Ayurvedic Prakriti Assessment Page with Neutral/Normal Option & Custom Complaints
window.PrakritiPage = {
  questions: [],
  selectedAnswers: {},
  customHealthNotes: '',

  async render() {
    const t = (k) => window.I18n.t(k);

    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #2e7d32; background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);">
          <div class="flex items-center gap-3">
            <span style="font-size: 32px;">⚖️</span>
            <div>
              <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">${t('prakriti.title')}</h1>
              <p style="color: #4b6350; font-size: 15px; margin-top: 4px; line-height: 1.6;">
                ${t('prakriti.subtitle')}
              </p>
            </div>
          </div>
        </div>

        <div id="prakriti-content-area">
          <div class="text-center" style="padding: 40px;">
            <div class="spinner" style="width: 28px; height: 28px; margin: 0 auto 10px; border: 3px solid #2e7d32; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <em>Loading Ayurvedic constitutional assessment...</em>
          </div>
        </div>
      </div>
    `;
  },

  async afterRender() {
    try {
      const res = await window.ApiClient.getPrakritiQuestions();
      this.questions = res.data || [];
      this.selectedAnswers = {};
      this.customHealthNotes = '';
      this.renderQuestionnaire();
    } catch (err) {
      document.getElementById('prakriti-content-area').innerHTML = `
        <div class="card" style="border-color: #ef5350;">
          <p style="color: #c62828;">Failed to load questions. Please verify backend connection. (${err.message})</p>
        </div>
      `;
    }
  },

  renderQuestionnaire() {
    const container = document.getElementById('prakriti-content-area');
    if (!container) return;

    const t = (k) => window.I18n.t(k);
    const lang = window.I18n.getLanguage();

    // Standardized localized question and option labels
    const qData = [
      {
        id: 'body_frame',
        category: lang === 'hi' ? 'शारीरिक ढांचा' : lang === 'kn' ? 'ಶಾರೀರಿಕ ರಚನೆ' : 'Physical Frame',
        qText: t('prakriti.q1'),
        options: [
          { optId: 'v1', text: t('prakriti.q1_v'), dosha: 'Vata' },
          { optId: 'p1', text: t('prakriti.q1_p'), dosha: 'Pitta' },
          { optId: 'k1', text: t('prakriti.q1_k'), dosha: 'Kapha' },
          { optId: 's1', text: t('prakriti.q1_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'skin_texture',
        category: lang === 'hi' ? 'त्वचा' : lang === 'kn' ? 'ಚರ್ಮ' : 'Skin Texture',
        qText: t('prakriti.q2'),
        options: [
          { optId: 'v2', text: t('prakriti.q2_v'), dosha: 'Vata' },
          { optId: 'p2', text: t('prakriti.q2_p'), dosha: 'Pitta' },
          { optId: 'k2', text: t('prakriti.q2_k'), dosha: 'Kapha' },
          { optId: 's2', text: t('prakriti.q2_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'hair_type',
        category: lang === 'hi' ? 'बाल' : lang === 'kn' ? 'ಕೂದಲು' : 'Hair Characteristics',
        qText: t('prakriti.q3'),
        options: [
          { optId: 'v3', text: t('prakriti.q3_v'), dosha: 'Vata' },
          { optId: 'p3', text: t('prakriti.q3_p'), dosha: 'Pitta' },
          { optId: 'k3', text: t('prakriti.q3_k'), dosha: 'Kapha' },
          { optId: 's3', text: t('prakriti.q3_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'appetite_digestion',
        category: lang === 'hi' ? 'पाचन अग्नि' : lang === 'kn' ? 'ಜೀರ್ಣಾಗ್ನಿ' : 'Digestion & Agni',
        qText: t('prakriti.q4'),
        options: [
          { optId: 'v4', text: t('prakriti.q4_v'), dosha: 'Vata' },
          { optId: 'p4', text: t('prakriti.q4_p'), dosha: 'Pitta' },
          { optId: 'k4', text: t('prakriti.q4_k'), dosha: 'Kapha' },
          { optId: 's4', text: t('prakriti.q4_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'weather_preference',
        category: lang === 'hi' ? 'मौसम अनुकूलता' : lang === 'kn' ? 'ಹವಾಮಾನ' : 'Climate Preference',
        qText: t('prakriti.q5'),
        options: [
          { optId: 'v5', text: t('prakriti.q5_v'), dosha: 'Vata' },
          { optId: 'p5', text: t('prakriti.q5_p'), dosha: 'Pitta' },
          { optId: 'k5', text: t('prakriti.q5_k'), dosha: 'Kapha' },
          { optId: 's5', text: t('prakriti.q5_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'sleep_pattern',
        category: lang === 'hi' ? 'नींद का स्वरूप' : lang === 'kn' ? 'ನಿದ್ರೆಯ ಮಾದರಿ' : 'Sleep Pattern',
        qText: t('prakriti.q6'),
        options: [
          { optId: 'v6', text: t('prakriti.q6_v'), dosha: 'Vata' },
          { optId: 'p6', text: t('prakriti.q6_p'), dosha: 'Pitta' },
          { optId: 'k6', text: t('prakriti.q6_k'), dosha: 'Kapha' },
          { optId: 's6', text: t('prakriti.q6_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'mental_temperament',
        category: lang === 'hi' ? 'मानसिक स्वभाव' : lang === 'kn' ? 'ಮನಸ್ಥಿತಿ' : 'Mental Temperament',
        qText: t('prakriti.q7'),
        options: [
          { optId: 'v7', text: t('prakriti.q7_v'), dosha: 'Vata' },
          { optId: 'p7', text: t('prakriti.q7_p'), dosha: 'Pitta' },
          { optId: 'k7', text: t('prakriti.q7_k'), dosha: 'Kapha' },
          { optId: 's7', text: t('prakriti.q7_s'), dosha: 'Sama' },
        ],
      },
      {
        id: 'memory_learning',
        category: lang === 'hi' ? 'स्मरण शक्ति' : lang === 'kn' ? 'ನೆನಪಿನ ಶಕ್ತಿ' : 'Memory & Learning',
        qText: t('prakriti.q8'),
        options: [
          { optId: 'v8', text: t('prakriti.q8_v'), dosha: 'Vata' },
          { optId: 'p8', text: t('prakriti.q8_p'), dosha: 'Pitta' },
          { optId: 'k8', text: t('prakriti.q8_k'), dosha: 'Kapha' },
          { optId: 's8', text: t('prakriti.q8_s'), dosha: 'Sama' },
        ],
      },
    ];

    let html = `
      <form id="prakriti-form" onsubmit="PrakritiPage.handleSubmit(event)">
        <div class="flex flex-col gap-6">
    `;

    qData.forEach((q, idx) => {
      html += `
        <div class="card" style="box-shadow: 0 2px 12px rgba(0,0,0,0.03); border: 1px solid #e2e8e3;">
          <div class="flex items-center gap-2 mb-3">
            <span class="badge badge-info">${q.category}</span>
            <span style="font-size: 13px; color: #839688;">
              ${lang === 'hi' ? `प्रश्न ${idx + 1} / ${qData.length}` : lang === 'kn' ? `ಪ್ರಶ್ನೆ ${idx + 1} / ${qData.length}` : `Question ${idx + 1} of ${qData.length}`}
            </span>
          </div>
          <h3 style="font-size: 17px; font-weight: 700; color: #1b5e20; margin-bottom: 14px;">
            ${q.qText}
          </h3>
          <div class="flex flex-col gap-2">
            ${q.options
              .map(
                (opt) => `
              <label class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer" style="border: 1px solid #e0eae2; border-radius: 8px; padding: 12px; transition: all 0.2s;" onmouseover="this.style.background='#f1f8f3'" onmouseout="this.style.background='transparent'">
                <input
                  type="radio"
                  name="${q.id}"
                  value="${opt.optId}"
                  data-dosha="${opt.dosha}"
                  onchange="PrakritiPage.selectOption('${q.id}', '${opt.optId}', '${opt.dosha}')"
                />
                <span style="font-size: 14px; color: #2c3e2d; line-height: 1.4;">${opt.text}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    });

    // Custom Observations / Missing Problems Input Slot
    html += `
          <div class="card" style="border: 2px dashed #86efac; background: #fbfdfb;">
            <div class="flex items-center gap-2 mb-2">
              <span style="font-size: 22px;">📝</span>
              <h3 style="font-size: 17px; font-weight: 700; color: #166534;">
                ${t('prakriti.missingNotesLabel')}
              </h3>
            </div>
            <p style="font-size: 13px; color: #64748b; margin-bottom: 8px;">
              ${lang === 'hi' ? 'यदि आपकी कोई शारीरिक समस्या, पाचन परेशानी या विशिष्ट लक्षण ऊपर के 8 प्रश्नों में नहीं आया है, तो कृपया यहाँ विस्तार से लिखें:' : lang === 'kn' ? 'ನಿಮ್ಮ ಯಾವುದೇ ಸಮಸ್ಯೆ ಮೇಲಿನ 8 ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಳಗೊಂಡಿಲ್ಲದಿದ್ದರೆ, ದಯವಿಟ್ಟು ಇಲ್ಲಿ ಬರೆಯಿರಿ:' : 'If you experience specific discomforts, allergies, body pains, or symptoms not covered above, describe them here for custom guidance:'}
            </p>
            <textarea
              id="custom-health-notes"
              class="input"
              rows="3"
              placeholder="${t('prakriti.missingNotesPlaceholder')}"
              style="width: 100%; resize: vertical;"
              oninput="PrakritiPage.customHealthNotes = this.value"
            ></textarea>
          </div>

          <div class="flex justify-center" style="margin-top: 10px;">
            <button type="submit" class="btn btn-primary" id="calc-prakriti-btn" style="padding: 14px 40px; font-size: 16px; font-weight: 700;">
              ${t('prakriti.calculate')} &rarr;
            </button>
          </div>
        </div>
      </form>
    `;

    container.innerHTML = html;
  },

  selectOption(qId, optId, dosha) {
    this.selectedAnswers[qId] = {
      questionId: qId,
      selectedOption: optId,
      doshaImpact: dosha,
    };
  },

  async handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();

    const answeredCount = Object.keys(this.selectedAnswers).length;
    if (answeredCount === 0) {
      alert(window.I18n.getLanguage() === 'hi' ? 'कृपया कम से कम एक प्रश्न का उत्तर दें।' : window.I18n.getLanguage() === 'kn' ? 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ.' : 'Please answer at least one question to evaluate your Prakriti.');
      return;
    }

    const container = document.getElementById('prakriti-content-area');
    container.innerHTML = `
      <div class="card text-center" style="padding: 50px;">
        <div class="spinner" style="width: 32px; height: 32px; margin: 0 auto 12px; border: 3px solid #2e7d32; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
        <strong style="color: #1b5e20; font-size: 17px;">Evaluating Tridosha Constitution & Generating Personalized Guidance...</strong>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Computing constitutional ratios across physical and physiological parameters.</p>
      </div>
    `;
    container.scrollIntoView({ behavior: 'smooth' });

    try {
      // Build answers array
      const answersArray = Object.values(this.selectedAnswers);

      const res = await window.ApiClient.calculatePrakriti(answersArray);
      const result = res.data.result;

      this.renderResult(result);
    } catch (err) {
      container.innerHTML = `
        <div class="card" style="border-color: #ef4444; color: #b91c1c;">
          Assessment error: ${err.message}
        </div>
      `;
    }
  },

  renderResult(res) {
    const container = document.getElementById('prakriti-content-area');
    if (!container) return;

    const t = (k) => window.I18n.t(k);
    const lang = window.I18n.getLanguage();

    const vata = res.vataPercentage || 33;
    const pitta = res.pittaPercentage || 33;
    const kapha = res.kaphaPercentage || 34;

    let primaryDesc = '';
    if (res.primaryDosha?.includes('Vata')) {
      primaryDesc = 'Characterized by Air & Ether elements: quick, creative, agile, adaptable, sensitive to cold and dry conditions.';
    } else if (res.primaryDosha?.includes('Pitta')) {
      primaryDesc = 'Characterized by Fire & Water elements: sharp intellect, intense digestion (Tikshnagni), articulate, sensitive to excess heat.';
    } else if (res.primaryDosha?.includes('Kapha')) {
      primaryDesc = 'Characterized by Earth & Water elements: steady, calm, strong physical endurance, patient, prone to sluggishness if inactive.';
    } else {
      primaryDesc = 'Tridoshic Harmony (Sama Dosha): All three biological energies are evenly proportioned, representing optimal physiological equilibrium.';
    }

    // Custom notes guidance block if user entered any missing symptoms
    let customNotesHtml = '';
    const userNotes = (this.customHealthNotes || '').trim();
    if (userNotes) {
      customNotesHtml = `
        <div style="background: #eff6ff; border-radius: 8px; padding: 18px; border: 1.5px solid #bfdbfe; margin-top: 20px;">
          <div class="flex items-center gap-2 mb-2">
            <span style="font-size: 20px;">🌿</span>
            <strong style="color: #1e40af; font-size: 15px;">
              ${lang === 'hi' ? 'आपकी अतिरिक्त स्वास्थ्य टिप्पणी पर विशेष मार्गदर्शन:' : lang === 'kn' ? 'ನಿಮ್ಮ ಹೆಚ್ಚುವರಿ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗೆ ವಿಶೇಷ ಮಾರ್ಗದರ್ಶನ:' : 'Personalized Ayurvedic Guidance for Your Reported Observation:'}
            </strong>
          </div>
          <div style="font-size: 13px; color: #1e3a8a; font-style: italic; margin-bottom: 8px;">
            "${userNotes}"
          </div>
          <p style="font-size: 13px; color: #1e293b; line-height: 1.6;">
            ${lang === 'hi'
              ? 'आपकी टिप्पणी के अनुसार यह समस्या वात-पित्त के अस्थाई असंतुलन से जुड़ी हो सकती है। भोजन के उपरांत गुनगुने पानी का सेवन करें और अपनी प्रकृति के अनुरूप औषधियों के लिए हमारे "रोग समाधान एवं उपचार" स्लॉट को देखें या वरिष्ठ चिकित्सक से परामर्श लें।'
              : lang === 'kn'
              ? 'ನಿಮ್ಮ ವರದಿಯ ಪ್ರಕಾರ ಈ ಲಕ್ಷಣವು ಜೀರ್ಣಾಗ್ನಿ ಅಥವಾ ವಾತ ದೋಷಕ್ಕೆ ಸಂಬಂಧಿಸಿರಬಹುದು. ಬಿಸಿನೀರು ಮತ್ತು ನಿಯಮಿತ ಪಥ್ಯ ಆಹಾರವನ್ನು ಪಾಲಿಸಿ. ನಮ್ಮ "ರೋಗ ಪರಿಹಾರಗಳು" ವಿಭಾಗದಲ್ಲಿ ಸೂಕ್ತ ಔಷಧಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.'
              : 'Based on your specific observation, this may indicate an associated sub-doshic imbalance affecting your digestive Agni or localized tissues. Maintain regular meal hours, avoid contradictory foods, and review our "Solutions & Remedies" directory for condition-specific protocols.'}
          </p>
          <div class="mt-2">
            <button class="btn btn-sm btn-primary" onclick="Router.navigate('solutions')">
              🌿 ${lang === 'hi' ? 'इस समस्या के विशिष्ट आयुर्वेदिक उपाय देखें' : lang === 'kn' ? 'ಇದಕ್ಕೆ ನಿರ್ದಿಷ್ಟ ಆಯುರ್ವೇದ ಪರಿಹಾರಗಳನ್ನು ನೋಡಿ' : 'View Targeted Solutions & Healing Fruits for This'} &rarr;
            </button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card" style="box-shadow: 0 4px 25px rgba(0,0,0,0.06); border-top: 5px solid #16a34a;">
        <div class="flex justify-between items-center mb-6 flex-wrap gap-3">
          <div>
            <span class="badge badge-success" style="font-size: 12px;">${res.constitutionType || 'Ayurvedic Constitution'}</span>
            <h2 style="font-size: 26px; font-weight: 800; color: #1b5e20; margin-top: 4px;">
              ${t('prakriti.yourResult')}: ${res.primaryDosha}
            </h2>
            ${res.secondaryDosha ? `<div style="font-size: 14px; color: #b45309; font-weight: 600;">Secondary Influencing Dosha: ${res.secondaryDosha}</div>` : ''}
          </div>
          <button class="btn btn-sm btn-outline" onclick="PrakritiPage.renderQuestionnaire()">
            🔄 Retake Assessment
          </button>
        </div>

        <p style="font-size: 15px; color: #374151; line-height: 1.6; margin-bottom: 24px;">
          ${primaryDesc}
        </p>

        <!-- Dosha Percentage Visual Gauges -->
        <div style="background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
          <h4 style="font-weight: 700; color: #1e293b; margin-bottom: 14px; font-size: 15px;">Constitutional Tridosha Matrix:</h4>
          
          <div class="flex flex-col gap-3">
            <!-- Vata Gauge -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <strong style="color: #0284c7;">Vata (Air & Space)</strong>
                <strong style="color: #0284c7;">${vata}%</strong>
              </div>
              <div style="background: #e2e8f0; height: 12px; border-radius: 6px; overflow: hidden;">
                <div style="background: #0284c7; height: 100%; width: ${vata}%; transition: width 0.6s ease;"></div>
              </div>
            </div>

            <!-- Pitta Gauge -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <strong style="color: #ea580c;">Pitta (Fire & Water)</strong>
                <strong style="color: #ea580c;">${pitta}%</strong>
              </div>
              <div style="background: #e2e8f0; height: 12px; border-radius: 6px; overflow: hidden;">
                <div style="background: #ea580c; height: 100%; width: ${pitta}%; transition: width 0.6s ease;"></div>
              </div>
            </div>

            <!-- Kapha Gauge -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <strong style="color: #16a34a;">Kapha (Earth & Water)</strong>
                <strong style="color: #16a34a;">${kapha}%</strong>
              </div>
              <div style="background: #e2e8f0; height: 12px; border-radius: 6px; overflow: hidden;">
                <div style="background: #16a34a; height: 100%; width: ${kapha}%; transition: width 0.6s ease;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Two Column Advice -->
        <div class="grid grid-cols-2 gap-6">
          <div style="background: #f0fdf4; border-radius: 8px; padding: 18px; border: 1px solid #bbf7d0;">
            <div class="flex items-center gap-2 mb-2">
              <span style="font-size: 20px;">🥗</span>
              <h4 style="font-weight: 700; color: #166534; font-size: 16px;">${t('prakriti.dietTips')}</h4>
            </div>
            <p style="font-size: 14px; color: #14532d; line-height: 1.6;">
              ${res.recommendations?.diet || res.dietaryGuidance?.[0] || 'Favor warm, freshly prepared seasonal meals matching your predominant bio-energy.'}
            </p>
          </div>

          <div style="background: #fffbeb; border-radius: 8px; padding: 18px; border: 1px solid #fde68a;">
            <div class="flex items-center gap-2 mb-2">
              <span style="font-size: 20px;">☀️</span>
              <h4 style="font-weight: 700; color: #92400e; font-size: 16px;">${t('prakriti.lifestyleTips')}</h4>
            </div>
            <p style="font-size: 14px; color: #78350f; line-height: 1.6;">
              ${res.recommendations?.lifestyle || res.lifestyleGuidance?.[0] || 'Align your sleep-wake schedule with solar rhythms and perform regular warm oil self-massage (Abhyanga).'}
            </p>
          </div>
        </div>

        <!-- Custom Notes Block -->
        ${customNotesHtml}

        <!-- Next Actions -->
        <div class="flex justify-between items-center mt-6 pt-4 border-t flex-wrap gap-4" style="border-color: #e2e8f0;">
          <button class="btn btn-secondary" onclick="Router.navigate('solutions')">
            🌿 Explore All Disease Solutions & Healing Fruits
          </button>
          <div class="flex gap-3">
            <button class="btn btn-outline" onclick="Router.navigate('ai-doctor')">
              🤖 Ask AI Assistant About My Prakriti
            </button>
            <button class="btn btn-primary" onclick="Router.navigate('doctors')">
              👨‍⚕️ Consult Verified Ayurvedic Doctor &rarr;
            </button>
          </div>
        </div>
      </div>
    `;
    container.scrollIntoView({ behavior: 'smooth' });
  },
};
