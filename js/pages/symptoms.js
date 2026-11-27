// AI Symptom Checker & Clinical Triage Page
window.SymptomsPage = {
  selectedSymptoms: [],

  render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #0284c7; background: linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%);">
          <div class="flex items-center gap-3">
            <span style="font-size: 32px;">🩺</span>
            <div>
              <h1 style="font-size: 28px; font-weight: 800; color: #0369a1;">Symptom Information & Ayurvedic Clinical Triage</h1>
              <p style="color: #475569; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                Report your symptoms to explore their classical Ayurvedic pathology (Nidana), evaluate doshic imbalances, screen for emergency red flags, and receive multi-tier remedies based on severity (Low, Mid, Severe).
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-6">
          <!-- Left Column: Input Form -->
          <div class="card" style="grid-column: span 1; border: 1px solid #e2e8f0;">
            <div class="flex items-center gap-2 mb-3">
              <span style="font-size: 20px;">➕</span>
              <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Add Symptom</h3>
            </div>
            
            <div class="flex flex-col gap-4">
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Symptom Name</label>
                <input type="text" id="symptom-name-input" class="input" placeholder="e.g. Acidity & heartburn, Joint stiffness, Dry cough" />
              </div>

              <!-- Quick Symptom Category Presets -->
              <div>
                <label style="font-size: 12px; font-weight: 600; color: #6b7280; display: block; margin-bottom: 6px;">Quick Presets (Click to add)</label>
                <div class="flex flex-wrap gap-1">
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Acidity, Heartburn & Sour Belching', 'mild')">+ Acidity (Mild)</span>
                  <span class="badge badge-warning cursor-pointer" onclick="SymptomsPage.addPreset('Severe Acid Reflux & Gastric Burning', 'severe')">+ Acidity (Severe)</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Indigestion, Gas & Abdominal Bloating', 'mild')">+ Indigestion</span>
                  <span class="badge badge-warning cursor-pointer" onclick="SymptomsPage.addPreset('Knee Joint Pain & Morning Stiffness', 'moderate')">+ Knee Pain (Mid)</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Insomnia, Racing Thoughts & Restlessness', 'moderate')">+ Insomnia</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Dry Persistent Cough & Throat Irritation', 'mild')">+ Dry Cough</span>
                  <span class="badge badge-info cursor-pointer" onclick="SymptomsPage.addPreset('Itchy Red Skin Rashes & Eczema', 'moderate')">+ Skin Rashes</span>
                  <span class="badge badge-danger cursor-pointer" onclick="SymptomsPage.addPreset('Acute Radiating Chest Pain & Heaviness', 'severe')">🚨 Chest Pain (Emergency)</span>
                </div>
              </div>

              <!-- Severity Selector -->
              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">
                  Severity Level <span style="font-weight: 400; color: #6b7280;">(Alters remedies & urgency)</span>
                </label>
                <select id="symptom-severity-select" class="select" onchange="SymptomsPage.onSeverityChanged(this.value)">
                  <option value="mild">🟢 Low / Mild (Noticeable discomfort, does not stop daily work)</option>
                  <option value="moderate" selected>🟡 Mid / Moderate (Disrupts normal activity or sleep)</option>
                  <option value="severe">🔴 High / Severe (Intense pain, severe distress, or disabling)</option>
                </select>
                <div id="severity-explainer" style="font-size: 11px; margin-top: 4px; color: #64748b;">
                  * Mid severity generates classical formulations (Churna, Vati) and recommends scheduled doctor visit.
                </div>
              </div>

              <div>
                <label style="font-size: 13px; font-weight: 600; color: #374151; display: block; margin-bottom: 6px;">Duration of Complaint</label>
                <select id="symptom-duration-select" class="select">
                  <option value="Less than 24 hours">Less than 24 hours (Acute)</option>
                  <option value="2 to 5 days" selected>2 to 5 days (Sub-acute)</option>
                  <option value="1 to 3 weeks">1 to 3 weeks</option>
                  <option value="More than 1 month">More than 1 month (Chronic)</option>
                </select>
              </div>

              <button type="button" class="btn btn-secondary w-full" onclick="SymptomsPage.addSymptom()">
                + Add to Active Complaints List
              </button>
            </div>
          </div>

          <!-- Right Column: Current List & Triage Trigger -->
          <div class="card" style="grid-column: span 2; border: 1px solid #e2e8f0;" id="symptoms-list-area">
            <div class="flex justify-between items-center mb-3">
              <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">
                Reported Complaints (${this.selectedSymptoms.length})
              </h3>
              ${this.selectedSymptoms.length > 0 ? `<button class="btn btn-sm btn-outline" onclick="SymptomsPage.clearAll()">Clear All</button>` : ''}
            </div>

            <div id="selected-symptoms-container">
              ${this.renderSymptomsList()}
            </div>

            <div class="mt-6 pt-4 border-t flex justify-between items-center flex-wrap gap-4" style="border-color: #e2e8f0;">
              <span style="font-size: 13px; color: #64748b;">
                Add all active symptoms. The engine calculates aggregate dosha imbalances and tailors distinct treatment tiers.
              </span>
              <button class="btn btn-primary" onclick="SymptomsPage.runTriage()" id="run-triage-btn" style="padding: 10px 24px; font-size: 15px;">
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

  onSeverityChanged(val) {
    const el = document.getElementById('severity-explainer');
    if (!el) return;
    if (val === 'mild') {
      el.innerHTML = '* Low severity recommends kitchen teas, home herbal decoctions, and dietary adjustments.';
      el.style.color = '#15803d';
    } else if (val === 'moderate') {
      el.innerHTML = '* Mid severity generates classical formulations (Churna, Vati) and recommends scheduled doctor visit.';
      el.style.color = '#b45309';
    } else {
      el.innerHTML = '* High severity highlights urgent clinical alerts, emergency screening, and priority doctor consultation.';
      el.style.color = '#b91c1c';
    }
  },

  addPreset(name, defaultSev) {
    document.getElementById('symptom-name-input').value = name;
    if (defaultSev) {
      document.getElementById('symptom-severity-select').value = defaultSev;
      this.onSeverityChanged(defaultSev);
    }
    this.addSymptom();
  },

  addSymptom() {
    const nameInput = document.getElementById('symptom-name-input');
    const sevSelect = document.getElementById('symptom-severity-select');
    const durSelect = document.getElementById('symptom-duration-select');

    if (!nameInput.value.trim()) {
      alert('Please enter a symptom description or choose a preset.');
      return;
    }

    this.selectedSymptoms.push({
      symptomName: nameInput.value.trim(),
      severity: sevSelect.value,
      duration: durSelect.value,
    });

    nameInput.value = '';
    document.getElementById('selected-symptoms-container').innerHTML = this.renderSymptomsList();
  },

  removeSymptom(idx) {
    this.selectedSymptoms.splice(idx, 1);
    document.getElementById('selected-symptoms-container').innerHTML = this.renderSymptomsList();
  },

  clearAll() {
    this.selectedSymptoms = [];
    document.getElementById('selected-symptoms-container').innerHTML = this.renderSymptomsList();
    document.getElementById('triage-result-container').innerHTML = '';
  },

  renderSymptomsList() {
    if (this.selectedSymptoms.length === 0) {
      return `
        <div class="text-center" style="padding: 40px; background: #f8fafc; border-radius: 8px; border: 1.5px dashed #cbd5e1;">
          <span style="font-size: 32px; display: block; margin-bottom: 8px;">📋</span>
          <p style="color: #64748b; font-size: 14px; font-weight: 500;">No symptoms added yet.</p>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 2px;">Use the left panel or click quick presets to add your complaints.</p>
        </div>
      `;
    }

    return `
      <div class="flex flex-col gap-3">
        ${this.selectedSymptoms
          .map((s, idx) => {
            let badgeClass = 'badge-success';
            let sevLabel = '🟢 Low (Mild)';
            if (s.severity === 'moderate') {
              badgeClass = 'badge-warning';
              sevLabel = '🟡 Mid (Moderate)';
            } else if (s.severity === 'severe') {
              badgeClass = 'badge-danger';
              sevLabel = '🔴 High (Severe)';
            }

            return `
              <div class="flex justify-between items-center p-3 rounded-lg border" style="background: #ffffff; border-color: #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.02);">
                <div>
                  <strong style="color: #1e293b; font-size: 15px;">${s.symptomName}</strong>
                  <div class="flex gap-2 mt-1 items-center">
                    <span class="badge ${badgeClass}" style="font-size: 11px;">
                      ${sevLabel}
                    </span>
                    <span style="font-size: 12px; color: #64748b;">Duration: ${s.duration}</span>
                  </div>
                </div>
                <button class="btn btn-sm btn-outline" style="color: #ef4444; border-color: #fca5a5;" onclick="SymptomsPage.removeSymptom(${idx})">
                  ✕ Remove
                </button>
              </div>
            `;
          })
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
      <div class="card text-center" style="padding: 50px;">
        <div class="spinner" style="width: 32px; height: 32px; margin: 0 auto 12px; border: 3px solid #16a34a; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
        <strong style="color: #166534; font-size: 16px;">Evaluating Doshic Pathology & Calculating Severity Triage...</strong>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Matching against Charaka Samhita Nidanasthana protocols.</p>
      </div>
    `;
    resContainer.scrollIntoView({ behavior: 'smooth' });

    try {
      const response = await window.ApiClient.checkSymptoms(this.selectedSymptoms);
      const data = response.data.analysis;

      if (data.isEmergency) {
        resContainer.innerHTML = `
          <div class="card" style="border: 2px solid #ef4444; background: #fff5f5; box-shadow: 0 8px 30px rgba(239, 68, 68, 0.15);">
            <div class="flex items-center gap-3">
              <span style="font-size: 40px;">🚨</span>
              <div>
                <h3 style="font-size: 22px; font-weight: 800; color: #991b1b;">CRITICAL EMERGENCY RED-FLAG DETECTED</h3>
                <span class="badge badge-danger" style="margin-top: 4px;">IMMEDIATE HOSPITAL EMERGENCY CARE REQUIRED</span>
                <p style="color: #b91c1c; font-size: 15px; margin-top: 8px; line-height: 1.6; font-weight: 500;">${data.emergencyAlert}</p>
              </div>
            </div>

            <div style="background: #ffffff; border-radius: 8px; padding: 18px; margin-top: 18px; border: 1.5px solid #fca5a5;">
              <strong style="color: #991b1b; font-size: 15px;">⚡ Emergency Action Protocol:</strong>
              <div class="flex gap-3 mt-3 flex-wrap">
                <a href="tel:108" class="btn btn-danger" style="text-decoration: none; font-weight: 700; font-size: 14px;">
                  📞 Call Ambulance: 108
                </a>
                <a href="tel:112" class="btn btn-secondary" style="text-decoration: none; font-weight: 700; font-size: 14px;">
                  📞 National Emergency: 112
                </a>
                <button class="btn btn-outline" onclick="Router.navigate('doctors')">
                  🏥 Locate Nearest Hospital
                </button>
              </div>
              <ul style="padding-left: 20px; margin-top: 12px; font-size: 13px; color: #4b5563; line-height: 1.6;">
                <li><strong>Do NOT delay medical intervention:</strong> Acute chest pain or severe breathlessness requires conventional emergency resuscitation.</li>
                <li><strong>Zero home remedies:</strong> Do not ingest herbal powders, oil preparations, or hot drinks during cardiac emergencies.</li>
              </ul>
            </div>
          </div>
        `;
      } else {
        // Multi-tier output based on severity
        let tierBadge = `<span class="badge badge-success" style="font-size: 12px;">🟢 LOW / MILD SEVERITY TIER</span>`;
        let tierColor = '#16a34a';
        let tierBg = '#f0fdf4';

        if (data.severityTier === 'moderate') {
          tierBadge = `<span class="badge badge-warning" style="font-size: 12px;">🟡 MID / MODERATE SEVERITY TIER</span>`;
          tierColor = '#d97706';
          tierBg = '#fffbeb';
        } else if (data.severityTier === 'severe') {
          tierBadge = `<span class="badge badge-danger" style="font-size: 12px;">🔴 HIGH / SEVERE SEVERITY TIER</span>`;
          tierColor = '#dc2626';
          tierBg = '#fef2f2';
        }

        let remediesSection = '';
        if (data.severityTier === 'mild') {
          remediesSection = `
            <div style="background: #f0fdf4; border-radius: 8px; padding: 18px; border: 1px solid #bbf7d0;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">🍵</span>
                <h4 style="font-weight: 700; color: #166534; font-size: 16px;">Kitchen Home Remedies & Herbal Teas (Kashayam)</h4>
              </div>
              <p style="font-size: 12px; color: #14532d; margin-bottom: 8px;">Safe, non-prescription traditional preparations suitable for early-stage doshic pacification:</p>
              <ul style="padding-left: 20px; font-size: 13px; color: #14532d; line-height: 1.7;">
                ${data.homeRemedies?.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `;
        } else if (data.severityTier === 'moderate') {
          remediesSection = `
            <div style="background: #fffbeb; border-radius: 8px; padding: 18px; border: 1px solid #fde68a;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">🏺</span>
                <h4 style="font-weight: 700; color: #92400e; font-size: 16px;">Classical Ayurvedic Formulations (Churna, Vati, Asava)</h4>
              </div>
              <p style="font-size: 12px; color: #78350f; margin-bottom: 8px;">Standardized classical medicines indicated for active doshic aggravation (*Prasara* phase):</p>
              <ul style="padding-left: 20px; font-size: 13px; color: #78350f; line-height: 1.7;">
                ${data.classicalFormulations?.map((f) => `<li><strong>${f}</strong></li>`).join('')}
              </ul>
              <div style="margin-top: 10px; padding: 8px 12px; background: #ffffff; border-radius: 6px; font-size: 12px; color: #92400e; border: 1px solid #fcd34d;">
                💡 <em>You can view and order these authentic formulations from our Ayurvedic Medicine Store.</em>
              </div>
            </div>
          `;
        } else {
          remediesSection = `
            <div style="background: #fef2f2; border-radius: 8px; padding: 18px; border: 1px solid #fecaca;">
              <div class="flex items-center gap-2 mb-2">
                <span style="font-size: 18px;">⚠️</span>
                <h4 style="font-weight: 700; color: #991b1b; font-size: 16px;">Urgent Clinical Evaluation & Formulations</h4>
              </div>
              <p style="font-size: 13px; color: #7f1d1d; line-height: 1.6;">
                Due to the high severity of reported symptoms, standardized self-medication is discouraged. Detailed pulse diagnosis (*Nadi Pariksha*) and personalized clinical evaluation by a Senior Ayurvedic Physician are required.
              </p>
              <ul style="padding-left: 20px; font-size: 13px; color: #7f1d1d; line-height: 1.7; margin-top: 8px;">
                ${data.homeRemedies?.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
          `;
        }

        resContainer.innerHTML = `
          <div class="card" style="border-top: 5px solid ${tierColor}; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
            <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
              <div class="flex items-center gap-3">
                <h3 style="font-size: 22px; font-weight: 800; color: #1e293b;">Ayurvedic Clinical Triage Report</h3>
                ${tierBadge}
              </div>
              <div class="flex gap-2">
                ${data.associatedDoshas.map((d) => `<span class="badge badge-success">Doshic Imbalance: ${d}</span>`).join('')}
              </div>
            </div>

            <!-- Pathological Stage & Affected Srotas -->
            <div style="background: #f8fafc; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
              <div style="font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase;">Ayurvedic Pathology & Affected Srotas (Channels):</div>
              <p style="font-size: 14px; color: #334155; margin-top: 4px; line-height: 1.6;">${data.ayurvedicInterpretation}</p>
              <div style="font-size: 13px; color: #64748b; margin-top: 6px;">
                ${data.pathologicalStage || ''}
              </div>
              <div style="font-size: 12px; color: #0284c7; margin-top: 6px; font-weight: 600;">
                Channel Involved: ${data.affectedSrotas || 'Annavaha & Rasavaha Srotas'}
              </div>
            </div>

            <!-- Two Column Treatment & Pathya/Apathya -->
            <div class="grid grid-cols-2 gap-6">
              <!-- Column 1: Tier Tailored Remedies -->
              ${remediesSection}

              <!-- Column 2: Diet Pathya & Apathya -->
              <div style="background: #f8fafc; border-radius: 8px; padding: 18px; border: 1px solid #e2e8f0;">
                <div class="flex items-center gap-2 mb-2">
                  <span style="font-size: 18px;">🥗</span>
                  <h4 style="font-weight: 700; color: #1e293b; font-size: 16px;">Pathya (Favorable) vs Apathya (Avoid) Diet</h4>
                </div>

                <div style="margin-top: 10px;">
                  <strong style="color: #15803d; font-size: 13px;">✅ Pathya (Foods to Favor):</strong>
                  <ul style="padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.6; margin-top: 4px;">
                    ${data.pathyaDiet?.map((p) => `<li>${p}</li>`).join('') || '<li>Warm, freshly cooked light meals (Khichdi, Moong dal soup)</li>'}
                  </ul>
                </div>

                <div style="margin-top: 12px;">
                  <strong style="color: #b91c1c; font-size: 13px;">🚫 Apathya (Foods & Habits to Avoid):</strong>
                  <ul style="padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.6; margin-top: 4px;">
                    ${data.apathyaAvoid?.map((a) => `<li>${a}</li>`).join('') || '<li>Excessive chili, deep-fried snacks, fermented foods, ice water</li>'}
                  </ul>
                </div>
              </div>
            </div>

            <!-- Urgency & Consultation Recommendation -->
            <div class="mt-6 pt-4 border-t flex justify-between items-center flex-wrap gap-4" style="border-color: #e2e8f0;">
              <div>
                <strong style="display: block; font-size: 13px; color: ${tierColor};">⏱️ Action Urgency:</strong>
                <span style="font-size: 13px; color: #475569;">${data.urgency || 'Monitor for 3-5 days; consult doctor if discomfort persists.'}</span>
              </div>
              <div class="flex gap-3">
                <button class="btn btn-secondary" onclick="Router.navigate('medicines')">
                  🏺 Browse Recommended Formulations
                </button>
                <button class="btn btn-primary" onclick="Router.navigate('doctors')">
                  👨‍⚕️ Book Online Doctor Consultation &rarr;
                </button>
              </div>
            </div>
            <div style="font-size: 11px; color: #94a3b8; margin-top: 12px; text-align: center;">
              ${data.disclaimer}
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
