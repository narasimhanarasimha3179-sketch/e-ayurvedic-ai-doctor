// Interactive Ayurvedic Prakriti Assessment Page
window.PrakritiPage = {
  questions: [],
  selectedAnswers: {},

  async render() {
    const t = (k) => window.I18n.t(k);

    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card" style="margin-bottom: 30px; border-left: 5px solid #2e7d32;">
          <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">${t('prakriti.title')}</h1>
          <p style="color: #526356; font-size: 15px; margin-top: 8px; line-height: 1.6;">
            ${t('prakriti.subtitle')}
          </p>
        </div>

        <div id="prakriti-content-area">
          <div class="text-center" style="padding: 40px;">
            <em>Loading standardized Ayurvedic constitutional questionnaire...</em>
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

    let html = `
      <form id="prakriti-form" onsubmit="PrakritiPage.handleSubmit(event)">
        <div class="flex flex-col gap-6">
    `;

    this.questions.forEach((q, idx) => {
      html += `
        <div class="card">
          <div class="flex items-center gap-2 mb-3">
            <span class="badge badge-info" style="text-transform: capitalize;">${q.category}</span>
            <span style="font-size: 13px; color: #839688;">Question ${idx + 1} of ${this.questions.length}</span>
          </div>
          <h3 style="font-size: 17px; font-weight: 700; color: #1b5e20; margin-bottom: 14px;">
            ${q.question}
          </h3>
          <div class="flex flex-col gap-2">
            ${q.options
              .map(
                (opt) => `
              <label class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer" style="border: 1px solid #e0eae2; border-radius: 8px; padding: 12px; transition: all 0.2s;" onmouseover="this.style.background='#f1f8f3'" onmouseout="this.style.background='transparent'">
                <input
                  type="radio"
                  name="${q.id}"
                  value="${opt.optionId}"
                  data-dosha="${opt.dosha}"
                  required
                  onchange="PrakritiPage.selectOption('${q.id}', '${opt.optionId}', '${opt.dosha}')"
                />
                <span style="font-size: 14px; color: #2c3e2d;">${opt.text}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    });

    html += `
          <div class="flex justify-center" style="margin-top: 10px;">
            <button type="submit" class="btn btn-primary" style="padding: 14px 36px; font-size: 16px;">
              ⚖️ Calculate My Constitutional Prakriti &rarr;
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
    if (e) e.preventDefault();
    const answersList = Object.values(this.selectedAnswers);
    if (answersList.length < this.questions.length) {
      alert('Please answer all constitutional questions for an accurate assessment.');
      return;
    }

    const container = document.getElementById('prakriti-content-area');
    container.innerHTML = `
      <div class="card text-center" style="padding: 60px;">
        <div style="font-size: 36px; margin-bottom: 16px;">⚙️</div>
        <h3 style="font-size: 20px; font-weight: 700; color: #1b5e20;">Analyzing Constitutional Bio-Energies...</h3>
        <p style="color: #667085; margin-top: 6px;">Computing deterministic Tridosha balance (Vata, Pitta, Kapha) based on Charaka Samhita guidelines.</p>
      </div>
    `;

    try {
      const response = await window.ApiClient.calculatePrakriti(answersList);
      const res = response.data.result;
      this.renderResult(res);
    } catch (err) {
      container.innerHTML = `
        <div class="card" style="border-color: #ef5350;">
          <p style="color: #c62828;">Error calculating Prakriti: ${err.message}</p>
          <button class="btn btn-outline mt-4" onclick="PrakritiPage.afterRender()">Try Again</button>
        </div>
      `;
    }
  },

  renderResult(res) {
    const container = document.getElementById('prakriti-content-area');

    container.innerHTML = `
      <div class="flex flex-col gap-6">
        <!-- Main Result Banner -->
        <div class="card" style="background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%); border: 2px solid #a5d6a7;">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="badge badge-success mb-2" style="font-size: 13px;">Constitutional Assessment Result</div>
              <h2 style="font-size: 32px; font-weight: 800; color: #1b5e20;">
                Dominant Dosha: ${res.primaryDosha}
              </h2>
              <p style="color: #4a5c4d; font-size: 15px; margin-top: 4px;">
                ${res.secondaryDosha ? `Secondary Dosha Tendency: <strong>${res.secondaryDosha}</strong> &bull; ` : ''}
                Calculated deterministically from traditional bodily, metabolic, and mental traits.
              </p>
            </div>
            <button class="btn btn-outline" onclick="window.print()">
              🖨️ Save Assessment Report
            </button>
          </div>

          <!-- Dosha Percentage Breakdown Bars -->
          <div class="grid grid-cols-3 gap-6" style="margin-top: 24px;">
            <div class="card" style="background: #ffffff;">
              <div class="flex justify-between items-center">
                <strong style="color: #1e3a8a;">💨 Vata (Air/Ether)</strong>
                <span style="font-weight: 700; color: #1e3a8a;">${res.vataPercentage}%</span>
              </div>
              <div class="dosha-gauge-bar">
                <div class="dosha-gauge-fill fill-vata" style="width: ${res.vataPercentage}%;"></div>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 6px;">Governs nervous impulse, movement, breath.</p>
            </div>

            <div class="card" style="background: #ffffff;">
              <div class="flex justify-between items-center">
                <strong style="color: #b91c1c;">🔥 Pitta (Fire/Water)</strong>
                <span style="font-weight: 700; color: #b91c1c;">${res.pittaPercentage}%</span>
              </div>
              <div class="dosha-gauge-bar">
                <div class="dosha-gauge-fill fill-pitta" style="width: ${res.pittaPercentage}%;"></div>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 6px;">Governs digestion, metabolism, Agni.</p>
            </div>

            <div class="card" style="background: #ffffff;">
              <div class="flex justify-between items-center">
                <strong style="color: #047857;">🌱 Kapha (Earth/Water)</strong>
                <span style="font-weight: 700; color: #047857;">${res.kaphaPercentage}%</span>
              </div>
              <div class="dosha-gauge-bar">
                <div class="dosha-gauge-fill fill-kapha" style="width: ${res.kaphaPercentage}%;"></div>
              </div>
              <p style="font-size: 12px; color: #64748b; margin-top: 6px;">Governs physical stability, lubrication, Ojas.</p>
            </div>
          </div>
        </div>

        <!-- Constitutional Characteristics -->
        <div class="card">
          <h3 style="font-size: 20px; font-weight: 700; color: #1b5e20; margin-bottom: 12px;">
            🌿 Core Physical & Psychological Characteristics
          </h3>
          <ul style="padding-left: 20px; line-height: 1.8; color: #374151;">
            ${res.characteristics.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        <!-- Dietary Guidance & Lifestyle Guidance Grid -->
        <div class="grid grid-cols-2 gap-6">
          <div class="card" style="border-top: 4px solid #16a34a;">
            <h3 style="font-size: 18px; font-weight: 700; color: #15803d; margin-bottom: 12px;">
              🥗 Dietary Recommendations (Ahara)
            </h3>
            <ul style="padding-left: 20px; line-height: 1.8; color: #374151; font-size: 14px;">
              ${res.dietaryGuidance.map((d) => `<li>${d}</li>`).join('')}
            </ul>
          </div>

          <div class="card" style="border-top: 4px solid #0284c7;">
            <h3 style="font-size: 18px; font-weight: 700; color: #0369a1; margin-bottom: 12px;">
              🧘 Daily Routine (Vihara & Dinacharya)
            </h3>
            <ul style="padding-left: 20px; line-height: 1.8; color: #374151; font-size: 14px;">
              ${res.lifestyleGuidance.map((l) => `<li>${l}</li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Next Step CTAs -->
        <div class="card flex justify-between items-center flex-wrap gap-4" style="background: #f8faf8;">
          <div>
            <h4 style="font-weight: 700; color: #1b5e20;">Have specific health concerns?</h4>
            <p style="color: #667085; font-size: 13px;">Discuss your ${res.primaryDosha} profile with an authorized Ayurvedic doctor.</p>
          </div>
          <div class="flex gap-3">
            <button class="btn btn-secondary" onclick="Router.navigate('ai-doctor')">
              Ask AI About My Prakriti &rarr;
            </button>
            <button class="btn btn-primary" onclick="Router.navigate('doctors')">
              Book Doctor Consultation &rarr;
            </button>
          </div>
        </div>
      </div>
    `;
  },
};
