// Medicinal Plant Identification & Botanical Catalog Page
window.PlantsPage = {
  plantsList: [],

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #16a34a;">
          <h1 style="font-size: 28px; font-weight: 800; color: #166534;">Medicinal Plant Identification & Dravyaguna</h1>
          <p style="color: #526356; font-size: 15px; margin-top: 4px; line-height: 1.6;">
            Capture or upload images of botanicals to identify species, examine their Ayurvedic energetic attributes (Rasa, Virya, Vipaka), and review clinical safety notes.
          </p>
        </div>

        <!-- Vision AI Upload Section -->
        <div class="card mb-8" style="background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%); border: 2px dashed #86efac;">
          <div class="flex flex-col items-center text-center p-4">
            <div style="font-size: 42px; margin-bottom: 12px;">📷</div>
            <h3 style="font-size: 20px; font-weight: 700; color: #166534;">AI-Powered Botanical Plant Identifier</h3>
            <p style="color: #4b5563; font-size: 14px; max-width: 600px; margin-top: 4px;">
              Upload a clear photo of the leaf, flower, or stem. Our computer vision model maps visual features to classical Ayurvedic medicinal flora.
            </p>

            <div class="flex gap-4 mt-6 flex-wrap justify-center">
              <input type="file" id="plant-image-file" accept="image/*" style="display: none;" onchange="PlantsPage.handleImageSelected(event)" />
              <button class="btn btn-primary" onclick="document.getElementById('plant-image-file').click()">
                📁 Choose Botanical Photo
              </button>
            </div>

            <div id="plant-id-status" style="margin-top: 14px;"></div>
          </div>
        </div>

        <!-- Botanical Catalog Section -->
        <h2 style="font-size: 22px; font-weight: 700; color: #1b5e20; margin-bottom: 16px;">
          Classical Ayurvedic Medicinal Flora Directory
        </h2>

        <div id="plants-grid" class="grid grid-cols-3 gap-6">
          <div class="card text-center" style="grid-column: span 3; padding: 40px;">
            <em>Loading botanical database...</em>
          </div>
        </div>
      </div>
    `;
  },

  async afterRender() {
    try {
      const res = await window.ApiClient.getPlants();
      this.plantsList = res.data || [];
      this.renderPlants(this.plantsList);
    } catch (err) {
      document.getElementById('plants-grid').innerHTML = `
        <div class="card" style="grid-column: span 3; border-color: #ef4444; color: #b91c1c;">
          Failed to load plants: ${err.message}
        </div>
      `;
    }
  },

  renderPlants(list) {
    const container = document.getElementById('plants-grid');
    if (!container) return;

    container.innerHTML = list
      .map(
        (p) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3;">
        <div>
          <img
            src="${p.referenceImageUrls?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'}"
            alt="${p.sanskritName}"
            style="width: 100%; height: 180px; object-fit: cover; border-radius: 8px; margin-bottom: 12px;"
          />
          <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">
            ${p.sanskritName}
          </h3>
          <div style="font-size: 13px; font-style: italic; color: #475569; margin-top: 2px;">
            ${p.botanicalName} (${p.commonNames?.join(', ')})
          </div>

          <div style="background: #f8fafc; border-radius: 6px; padding: 10px; margin-top: 12px; font-size: 12px; border: 1px solid #e2e8f0;">
            <div><strong>Rasa (Taste):</strong> ${p.ayurvedicProperties?.rasa?.join(', ') || 'N/A'}</div>
            <div><strong>Virya (Potency):</strong> ${p.ayurvedicProperties?.virya || 'N/A'}</div>
            <div><strong>Vipaka (Post-Digestive):</strong> ${p.ayurvedicProperties?.vipaka || 'N/A'}</div>
            <div><strong>Dosha Action:</strong> ${p.ayurvedicProperties?.doshaAction || 'Tridoshic'}</div>
          </div>

          <div style="margin-top: 10px;">
            <strong style="font-size: 12px; color: #475569; text-transform: uppercase;">Therapeutic Uses:</strong>
            <ul style="padding-left: 18px; font-size: 13px; color: #334155; margin-top: 4px; line-height: 1.5;">
              ${p.therapeuticUses?.slice(0, 3).map((u) => `<li>${u}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #b45309; background: #fffbeb; padding: 8px; border-radius: 4px;">
          ⚠️ <strong>Safety Warning:</strong> ${p.safetyWarnings?.[0] || 'Consult an Ayurvedic practitioner before self-administration.'}
        </div>
      </div>
    `
      )
      .join('');
  },

  async handleImageSelected(event) {
    const file = event.target.files[0];
    if (!file) return;

    const status = document.getElementById('plant-id-status');
    status.innerHTML = `<span class="badge badge-warning">Analyzing botanical visual features...</span>`;

    try {
      const response = await window.ApiClient.identifyPlant(file.name, file.type);
      const data = response.data;

      status.innerHTML = `
        <div class="card mt-4 text-left" style="background: #ffffff; border: 2px solid #22c55e;">
          <div class="flex justify-between items-center mb-2">
            <span class="badge badge-success">Confidence: ${(data.confidence * 100).toFixed(0)}%</span>
            <span class="badge badge-warning">Botanical Authentication Notice</span>
          </div>
          <h4 style="font-size: 18px; font-weight: 700; color: #15803d;">
            Identified Match: ${data.identifiedPlant?.sanskritName} (${data.identifiedPlant?.botanicalName})
          </h4>
          <p style="font-size: 13px; color: #4b5563; margin-top: 4px;">
            ${data.identifiedPlant?.morphologyDescription || 'Classical Ayurvedic medicinal plant recognized.'}
          </p>

          <div style="background: #fef2f2; border: 1px solid #fecaca; padding: 10px; border-radius: 6px; margin-top: 12px; font-size: 12px; color: #991b1b;">
            ⚠️ <strong>${data.cautionaryNotice}</strong>
          </div>
        </div>
      `;
    } catch (err) {
      status.innerHTML = `<span class="badge badge-danger">Identification error: ${err.message}</span>`;
    }
  },
};
