// AI Symptom Checker & Clinical Triage Page
window.SymptomsPage = {
  selectedSymptoms: [],

  render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #0284c7;">
          <h1 style="font-size: 28px; font-weight: 800; color: #0369a1;">Symptom Information & Ayurvedic Triage</h1>
          <p style="color: #526356; font-size: 15px; margin-top: 6px; line-height: 1.6;">
            Report your symptoms to explore their Ayurvedic physiological context, evaluate dosha imbalances, and screen for critical emergency red flags.
          </p>
        </div>

        <div class="grid grid-cols-3 gap-6">
          <!-- Left Column: Input Form -->
          <div class="card" style="grid-column: span 1;">
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20; margin-bottom: 14px;">Add Symptoms</h3>
            
            <div class="flex flex-col gap-4">
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Symptom Name</label>
                <input type="text" id="symptom-name-input" class="input" placeholder="e.g. Acid reflux, Joint stiffness, Dry cough" />
              </div>

              <!-- Quick Symptom Tags -->
              <div>
                <label style="font-size: 12px; font-weight: 600; color: #6b7280; display: block; margin-bottom: 6px;">Common Symptoms</label>
                <div class="flex flex-wrap gap-1">
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Indigestion & Bloating')">+ Indigestion</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Acidity & Heartburn')">+ Acidity</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Joint Pain & Stiffness')">+ Joint Pain</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Insomnia & Restlessness')">+ Insomnia</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Chronic Fatigue')">+ Fatigue</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Dry Skin & Constipation')">+ Constipation</span>
                </div>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Severity</label>
                <select id="symptom-severity-select" class="select">
                  <option value="mild">Mild (Noticeable but does not disrupt routine)</option>
                  <option value="moderate" selected>Moderate (Disrupts normal activity)</option>
                  <option value="severe">Severe (Intense discomfort)</option>
                </select>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Duration</label>
                <input type="text" id="symptom-duration-input" class="input" placeholder="e.g. 3 days, 2 weeks, 1 month" value="3 days" />
              </div>

              <button type="button" class="btn btn-secondary w-full" onclick="SymptomsPage.addSymptom()">
                + Add to Symptom List
              </button>
            </div>
          </div>

          <!-- Right Column: Current List & Analysis Trigger -->
          <div class="card" style="grid-column: span 2;" id="symptoms-list-area">
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20; margin-bottom: 14px;">
              Selected Symptoms (${this.selectedSymptoms.length})
            </h3>

            <div id="selected-symptoms-container">
              ${this.renderSymptomsList()}
            </div>

            <div class="mt-6 pt-4 border-t flex justify-between items-center flex-wrap gap-4" style="border-color: #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280;">Add all active complaints before running clinical triage.</span>
              <button class="btn btn-primary" onclick="SymptomsPage.runTriage()" id="run-triage-btn">
                🔍 Analyze Symptoms & Triage &rarr;
              </button>
            </div>
          </div>
        </div>

        <!-- Analysis Output Container -->
        <div id="triage-result-container" style="margin-top: 30px;"></div>
      </div>
    `;
  },

  addPreset(name) {
    document.getElementById('symptom-name-input').value = name;
  },

  addSymptom() {
    const nameInput = document.getElementById('symptom-name-input');
    const sevSelect = document.getElementById('symptom-severity-select');
    const durInput = document.getElementById('symptom-duration-input');

    if (!nameInput.value.trim()) {
      alert('Please enter a symptom name.');
      return;
    }

    this.selectedSymptoms.push({
      symptomName: nameInput.value.trim(),
      severity: sevSelect.value,
      duration: durInput.value.trim() || 'Few days',
    });

    nameInput.value = '';
    document.getElementById('selected-symptoms-container').innerHTML = this.renderSymptomsList();
  },

  removeSymptom(idx) {
    this.selectedSymptoms.splice(idx, 1);
    document.getElementById('selected-symptoms-container').innerHTML = this.renderSymptomsList();
  },

  renderSymptomsList() {
    if (this.selectedSymptoms.length === 0) {
      return `
        <div class="text-center" style="padding: 30px; background: #f9fafb; border-radius: 8px; border: 1px dashed #d1d5db;">
          <p style="color: #9ca3af; font-size: 14px;">No symptoms added yet. Use the panel on the left to add your current symptoms.</p>
        </div>
      `;
    }

    return `
      <div class="flex flex-col gap-3">
        ${this.selectedSymptoms
          .map(
            (s, idx) => `
          <div class="flex justify-between items-center p-3 rounded-lg border" style="background: #ffffff; border-color: #e5e7eb;">
            <div>
              <strong style="color: #1f2937; font-size: 15px;">${s.symptomName}</strong>
              <div class="flex gap-2 mt-1">
                <span class="badge ${s.severity === 'severe' ? 'badge-danger' : s.severity === 'moderate' ? 'badge-warning' : 'badge-success'}">
                  ${s.severity.toUpperCase()}
                </span>
                <span style="font-size: 12px; color: #6b7280;">Duration: ${s.duration}</span>
              </div>
            </div>
            <button class="btn btn-sm btn-outline" style="color: #ef4444;" onclick="SymptomsPage.removeSymptom(${idx})">
              ✕ Remove
            </button>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  },

  async runTriage() {
    if (this.selectedSymptoms.length === 0) {
      alert('Please add at least one symptom to analyze.');
      return;
    }

    const resContainer = document.getElementById('triage-result-container');
    resContainer.innerHTML = `
      <div class="card text-center" style="padding: 40px;">
        <em>Evaluating doshic pathology and screening emergency red flags...</em>
      </div>
    `;

    try {
      const response = await window.ApiClient.checkSymptoms(this.selectedSymptoms);
      const data = response.data.analysis;

      if (data.isEmergency) {
        resContainer.innerHTML = `
          <div class="card" style="border: 2px solid #ef4444; background: #fef2f2;">
            <div class="flex items-center gap-3">
              <span style="font-size: 32px;">🚨</span>
              <div>
                <h3 style="font-size: 22px; font-weight: 800; color: #991b1b;">RED-FLAG CLINICAL EMERGENCY DETECTED</h3>
                <p style="color: #b91c1c; font-size: 15px; margin-top: 4px; line-height: 1.5;">${data.emergencyAlert}</p>
              </div>
            </div>
            <div style="background: #ffffff; border-radius: 8px; padding: 16px; margin-top: 16px; border: 1px solid #fecaca;">
              <strong style="color: #991b1b;">Emergency Safety Protocol:</strong>
              <ul style="padding-left: 20px; margin-top: 6px; font-size: 14px; color: #374151; line-height: 1.6;">
                <li>Do NOT rely on herbal formulations or home therapies for acute symptoms.</li>
                <li>Immediately dial 108/112 (India) or 911 (USA) or proceed to the nearest emergency hospital.</li>
              </ul>
            </div>
          </div>
        `;
      } else {
        resContainer.innerHTML = `
          <div class="card" style="border-top: 4px solid #16a34a;">
            <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
              <h3 style="font-size: 20px; font-weight: 700; color: #166534;">Ayurvedic Triage Summary</h3>
              <div class="flex gap-2">
                ${data.associatedDoshas.map((d) => `<span class="badge badge-success">Imbalanced: ${d}</span>`).join('')}
              </div>
            </div>

            <p style="font-size: 15px; color: #374151; line-height: 1.6;">${data.ayurvedicInterpretation}</p>

            <div class="grid grid-cols-2 gap-6 mt-6">
              <div style="background: #f0fdf4; border-radius: 8px; padding: 16px; border: 1px solid #bbf7d0;">
                <h4 style="font-weight: 700; color: #166534; margin-bottom: 8px;">🌿 Classical Supporting Herbs</h4>
                <ul style="padding-left: 20px; font-size: 14px; color: #14532d; line-height: 1.6;">
                  ${data.recommendedHerbs.map((h) => `<li>${h}</li>`).join('')}
                </ul>
              </div>

              <div style="background: #f8fafc; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0;">
                <h4 style="font-weight: 700; color: #1e293b; margin-bottom: 8px;">🧘 Self-Care & Lifestyle Advice</h4>
                <ul style="padding-left: 20px; font-size: 14px; color: #334155; line-height: 1.6;">
                  ${data.lifestyleTips.map((l) => `<li>${l}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
              <span style="font-size: 12px; color: #6b7280;">${data.disclaimer}</span>
              <button class="btn btn-primary" onclick="Router.navigate('doctors')">
                Schedule Online Consultation with Doctor &rarr;
              </button>
            </div>
          </div>
        `;
      }
      resContainer.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      resContainer.innerHTML = `<div class="card" style="border-color: #ef4444; color: #b91c1c;">Triage failed: ${err.message}</div>`;
    }
  },
};
