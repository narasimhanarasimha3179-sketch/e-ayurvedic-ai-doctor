// Ayurvedic Medicine Directory Page
window.MedicinesPage = {
  medicinesList: [],
  selectedMedicine: null,

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div>
            <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">Ayurvedic Formulations & Medicines</h1>
            <p style="color: #526356; font-size: 15px; margin-top: 4px;">
              Authoritative classical pharmacopoeia detailing formulations, ingredients, traditional uses, and safety contraindications.
            </p>
          </div>

          <!-- Search & Formulation Filter -->
          <div class="flex gap-3 flex-wrap">
            <input
              type="text"
              id="med-search-input"
              class="input"
              placeholder="Search by name, symptom, or indication..."
              style="width: 280px;"
              oninput="MedicinesPage.filterMedicines()"
            />
            <select id="med-form-filter" class="select" style="width: 180px;" onchange="MedicinesPage.filterMedicines()">
              <option value="">All Formulations</option>
              <option value="Churna">Churna (Powder)</option>
              <option value="Vati">Vati (Tablet)</option>
              <option value="Asava/Arishta">Asava/Arishta (Tonic)</option>
              <option value="Avaleha">Avaleha (Paste/Jam)</option>
            </select>
          </div>
        </div>

        <!-- Medicine Cards Grid -->
        <div id="medicines-grid" class="grid grid-cols-2 gap-6">
          <div class="card text-center" style="grid-column: span 2; padding: 40px;">
            <em>Loading medicines repository...</em>
          </div>
        </div>

        <!-- Monograph Modal -->
        <div id="med-modal-area"></div>
      </div>
    `;
  },

  async afterRender() {
    try {
      const res = await window.ApiClient.getMedicines();
      this.medicinesList = res.data || [];
      this.renderGrid(this.medicinesList);
    } catch (err) {
      document.getElementById('medicines-grid').innerHTML = `
        <div class="card" style="grid-column: span 2; border-color: #ef4444; color: #b91c1c;">
          Failed to load medicines: ${err.message}
        </div>
      `;
    }
  },

  filterMedicines() {
    const q = document.getElementById('med-search-input')?.value.toLowerCase() || '';
    const form = document.getElementById('med-form-filter')?.value || '';

    const filtered = this.medicinesList.filter((m) => {
      const matchesQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.sanskritName?.toLowerCase().includes(q) ||
        m.commonName?.toLowerCase().includes(q) ||
        m.classicalIndications?.some((ci) => ci.toLowerCase().includes(q));

      const matchesForm = !form || m.formulationType === form;
      return matchesQ && matchesForm;
    });

    this.renderGrid(filtered);
  },

  renderGrid(list) {
    const container = document.getElementById('medicines-grid');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card text-center" style="grid-column: span 2; padding: 40px;">
          <p style="color: #6b7280;">No medicines found matching the search criteria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (m) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3;">
        <div>
          <div class="flex justify-between items-start">
            <div>
              <span class="badge badge-info" style="font-size: 11px;">${m.formulationType}</span>
              <h3 style="font-size: 19px; font-weight: 700; color: #1b5e20; margin-top: 4px;">
                ${m.name}
              </h3>
              <div style="font-size: 13px; color: #526356; font-style: italic;">
                ${m.sanskritName} &bull; ${m.commonName}
              </div>
            </div>
            <span style="font-size: 24px;">🏺</span>
          </div>

          <div style="margin-top: 12px;">
            <strong style="font-size: 12px; color: #475569; text-transform: uppercase;">Classical Indications:</strong>
            <div class="flex flex-wrap gap-1 mt-1">
              ${m.classicalIndications
                ?.map((ind) => `<span class="badge badge-success" style="font-size: 11px;">${ind}</span>`)
                .join('')}
            </div>
          </div>

          <div style="margin-top: 12px;">
            <strong style="font-size: 12px; color: #475569; text-transform: uppercase;">Key Ingredients:</strong>
            <p style="font-size: 13px; color: #4b5563; margin-top: 2px;">
              ${m.keyIngredients?.join(', ') || 'Classical herbal blend'}
            </p>
          </div>

          <p style="color: #4b5563; font-size: 13px; margin-top: 10px; line-height: 1.5;">
            ${m.traditionalUses}
          </p>
        </div>

        <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
          <span style="font-size: 12px; color: #15803d; font-weight: 600;">
            📜 ${m.classicalReferenceSource || 'Classical Ayurvedic Text'}
          </span>
          <button class="btn btn-sm btn-outline" onclick="MedicinesPage.openMonograph('${m._id}')">
            View Full Monograph &rarr;
          </button>
        </div>
      </div>
    `
      )
      .join('');
  },

  openMonograph(id) {
    const med = this.medicinesList.find((m) => m._id === id);
    if (!med) return;

    const modalArea = document.getElementById('med-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) MedicinesPage.closeModal()">
        <div class="modal-content">
          <div class="flex justify-between items-start mb-4">
            <div>
              <span class="badge badge-info">${med.formulationType}</span>
              <h2 style="font-size: 22px; font-weight: 800; color: #1b5e20; margin-top: 4px;">${med.name} (${med.sanskritName})</h2>
              <div style="font-size: 13px; color: #64748b;">Classical Source: ${med.classicalReferenceSource}</div>
            </div>
            <button class="btn btn-sm btn-outline" onclick="MedicinesPage.closeModal()">✕</button>
          </div>

          <div class="flex flex-col gap-4" style="font-size: 14px; color: #334155; line-height: 1.6;">
            <div>
              <strong style="color: #1e293b;">Traditional Indications & Therapeutic Purpose:</strong>
              <p style="margin-top: 4px;">${med.traditionalUses}</p>
            </div>

            <div>
              <strong style="color: #1e293b;">Standard Classical Dosage Guidelines:</strong>
              <p style="margin-top: 4px; background: #f8fafc; padding: 10px; border-radius: 6px; border: 1px solid #e2e8f0;">
                ${med.standardDosageNotes}
              </p>
            </div>

            <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px;">
              <strong style="color: #92400e;">Safety Precautions & Contraindications:</strong>
              <ul style="padding-left: 20px; margin-top: 6px; color: #78350f;">
                ${med.safetyPrecautions?.map((sp) => `<li>${sp}</li>`).join('')}
                ${med.contraindications?.map((ci) => `<li style="font-weight: 600;">Contraindication: ${ci}</li>`).join('')}
              </ul>
            </div>
          </div>

          <div class="flex justify-end mt-6">
            <button class="btn btn-primary" onclick="MedicinesPage.closeModal()">Close Monograph</button>
          </div>
        </div>
      </div>
    `;
  },

  closeModal() {
    document.getElementById('med-modal-area').innerHTML = '';
  },
};
