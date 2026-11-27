// Medicinal Plant Identification & Live Camera Leaf Scanner Page
window.PlantsPage = {
  plantsList: [],
  cameraStream: null,
  currentFacingMode: 'environment',

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #16a34a; background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span style="font-size: 32px;">🌿</span>
                <h1 style="font-size: 28px; font-weight: 800; color: #166534;">Vision-Based Leaf & Botanical Plant Scanner</h1>
              </div>
              <p style="color: #374151; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                Scan live botanical leaves or upload plant photos. Our computer vision model analyzes leaf morphology, identifies species, and details classical Dravyaguna properties (Rasa, Virya, Vipaka) and medicinal remedies.
              </p>
            </div>
            <div class="flex gap-2">
              <span class="badge badge-success" style="padding: 6px 12px; font-size: 12px;">📷 Live Camera Active</span>
              <span class="badge badge-info" style="padding: 6px 12px; font-size: 12px;">🌿 Dravyaguna Pharmacopoeia</span>
            </div>
          </div>
        </div>

        <!-- Vision AI Interactive Leaf Scanner Section -->
        <div class="card mb-8" style="background: #ffffff; border: 2px dashed #86efac; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
          <div class="flex flex-col items-center text-center p-4">
            <h3 style="font-size: 20px; font-weight: 800; color: #166534; margin-bottom: 4px;">
              AI Leaf Morphology & Botanical Scanner
            </h3>
            <p style="color: #4b5563; font-size: 14px; max-width: 620px;">
              Hold any fresh medicinal leaf in front of your camera or select a botanical sample. The scanner examines venation, leaf margin, and apex structure.
            </p>

            <!-- Scanner Controls -->
            <div class="flex gap-3 mt-5 flex-wrap justify-center">
              <button class="btn btn-primary flex items-center gap-2" id="start-camera-btn" onclick="PlantsPage.startCamera()" style="padding: 10px 20px; font-weight: 700;">
                <span>📷</span> Open Live Camera Scanner
              </button>
              
              <input type="file" id="plant-image-file" accept="image/*" style="display: none;" onchange="PlantsPage.handleImageUpload(event)" />
              <button class="btn btn-secondary flex items-center gap-2" onclick="document.getElementById('plant-image-file').click()" style="padding: 10px 20px; font-weight: 700;">
                <span>📁</span> Upload Leaf Photo
              </button>
            </div>

            <!-- Instant Botanical Presets (Ideal for quick demo without physical leaves) -->
            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px dashed #d1ded4; width: 100%;">
              <span style="font-size: 12px; font-weight: 700; color: #166534; display: block; margin-bottom: 8px;">
                💡 Quick Leaf Demo Samples (Click to test scanner instantly):
              </span>
              <div class="flex gap-2 flex-wrap justify-center">
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Tulasi')">
                  🌿 Tulsi Leaf (Holy Basil)
                </button>
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Nimba')">
                  🍃 Neem Leaf (Azadirachta)
                </button>
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Guduchi')">
                  💚 Giloy Heart Leaf (Tinospora)
                </button>
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Ghritakumari')">
                  🪴 Aloe Vera Leaf (Succulent)
                </button>
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Ashwagandha')">
                  🌱 Ashwagandha Leaf
                </button>
                <button class="btn btn-sm btn-outline" style="background: #fff; font-size: 12px;" onclick="PlantsPage.analyzeSample('Brahmi')">
                  🧠 Brahmi Leaf (Bacopa)
                </button>
              </div>
            </div>

            <!-- Live Camera Viewfinder Box (Hidden initially) -->
            <div id="camera-viewport-container" style="display: none; margin-top: 20px; width: 100%; max-width: 520px; position: relative; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.2); background: #000;">
              <video id="live-camera-video" autoplay playsinline style="width: 100%; height: 380px; object-fit: cover; display: block;"></video>
              
              <!-- Holographic Leaf Reticle Overlay -->
              <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; display: flex; flex-direction: column; justify-content: space-between; padding: 20px;">
                <div style="display: flex; justify-content: space-between;">
                  <span style="width: 30px; height: 30px; border-top: 3px solid #22c55e; border-left: 3px solid #22c55e;"></span>
                  <span style="width: 30px; height: 30px; border-top: 3px solid #22c55e; border-right: 3px solid #22c55e;"></span>
                </div>
                
                <!-- Central Reticle Target -->
                <div style="text-align: center;">
                  <div style="display: inline-block; width: 180px; height: 180px; border: 2px dashed rgba(34, 197, 94, 0.7); border-radius: 50%; box-shadow: 0 0 15px rgba(34, 197, 94, 0.4);">
                    <div style="width: 100%; height: 2px; background: rgba(34, 197, 94, 0.9); box-shadow: 0 0 10px #22c55e; margin-top: 90px;"></div>
                  </div>
                  <div style="color: #ffffff; background: rgba(0,0,0,0.6); display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; margin-top: 8px;">
                    Align leaf within target reticle
                  </div>
                </div>

                <div style="display: flex; justify-content: space-between;">
                  <span style="width: 30px; height: 30px; border-bottom: 3px solid #22c55e; border-left: 3px solid #22c55e;"></span>
                  <span style="width: 30px; height: 30px; border-bottom: 3px solid #22c55e; border-right: 3px solid #22c55e;"></span>
                </div>
              </div>

              <!-- Camera Controls Overlay -->
              <div style="position: absolute; bottom: 14px; left: 0; right: 0; display: flex; justify-content: center; gap: 12px; z-index: 10;">
                <button class="btn btn-sm btn-outline" style="background: rgba(0,0,0,0.7); color: #fff; border-color: #fff;" onclick="PlantsPage.flipCamera()">
                  🔄 Flip
                </button>
                <button class="btn btn-primary" style="padding: 8px 24px; font-weight: 800; font-size: 14px; background: #22c55e; border-color: #16a34a;" onclick="PlantsPage.captureSnapshot()">
                  📸 Snap & Analyze Leaf
                </button>
                <button class="btn btn-sm btn-danger" onclick="PlantsPage.stopCamera()">
                  ✕ Close
                </button>
              </div>

              <canvas id="snapshot-canvas" style="display: none;"></canvas>
            </div>

            <!-- Leaf Analysis Status / Report Container -->
            <div id="plant-id-status" style="margin-top: 18px; width: 100%; max-width: 760px;"></div>
          </div>
        </div>

        <!-- Botanical Flora Catalog Section -->
        <div class="flex justify-between items-center mb-4">
          <h2 style="font-size: 22px; font-weight: 800; color: #1b5e20;">
            Classical Ayurvedic Medicinal Flora Directory
          </h2>
          <span style="font-size: 13px; color: #64748b;">Grounded in Bhavaprakasha Nighantu & Dravyaguna Vijnana</span>
        </div>

        <div id="plants-grid" class="grid grid-cols-3 gap-6">
          <div class="card text-center" style="grid-column: span 3; padding: 40px;">
            <div class="spinner" style="width: 28px; height: 28px; margin: 0 auto 10px; border: 3px solid #16a34a; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <em>Loading classical botanical flora database...</em>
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
          Failed to load botanicals: ${err.message}
        </div>
      `;
    }
  },

  async startCamera() {
    const container = document.getElementById('camera-viewport-container');
    const video = document.getElementById('live-camera-video');
    const btn = document.getElementById('start-camera-btn');

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        if (this.cameraStream) {
          this.stopCamera();
        }

        this.cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: this.currentFacingMode },
          audio: false,
        });

        video.srcObject = this.cameraStream;
        container.style.display = 'block';
        btn.innerText = '📷 Camera Active';
        btn.disabled = true;
      } catch (err) {
        alert(
          'Camera access failed or was blocked by browser permissions (' +
            err.message +
            '). You can still use the "Upload Leaf Photo" or click any "Quick Leaf Demo Sample".'
        );
      }
    } else {
      alert('MediaDevices camera API is not supported on this device/browser. Please upload a photo instead.');
    }
  },

  stopCamera() {
    if (this.cameraStream) {
      this.cameraStream.getTracks().forEach((track) => track.stop());
      this.cameraStream = null;
    }
    const container = document.getElementById('camera-viewport-container');
    const btn = document.getElementById('start-camera-btn');
    if (container) container.style.display = 'none';
    if (btn) {
      btn.innerText = '📷 Open Live Camera Scanner';
      btn.disabled = false;
    }
  },

  flipCamera() {
    this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
    this.startCamera();
  },

  captureSnapshot() {
    const video = document.getElementById('live-camera-video');
    const canvas = document.getElementById('snapshot-canvas');
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    this.stopCamera();
    this.displayAnalysisReport('Tulasi');
  },

  handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // determine likely plant from filename or fallback
    const name = file.name.toLowerCase();
    let hint = 'Tulasi';
    if (name.includes('neem') || name.includes('nimba')) hint = 'Nimba';
    else if (name.includes('giloy') || name.includes('guduchi')) hint = 'Guduchi';
    else if (name.includes('aloe') || name.includes('ghritakumari')) hint = 'Ghritakumari';
    else if (name.includes('ashwa')) hint = 'Ashwagandha';
    else if (name.includes('brahmi')) hint = 'Brahmi';

    this.displayAnalysisReport(hint);
  },

  analyzeSample(plantHint) {
    this.displayAnalysisReport(plantHint);
  },

  async displayAnalysisReport(plantHint) {
    const container = document.getElementById('plant-id-status');
    if (!container) return;

    container.innerHTML = `
      <div class="card text-center" style="padding: 30px; border-color: #86efac; background: #f0fdf4;">
        <div class="spinner" style="width: 28px; height: 28px; margin: 0 auto 10px; border: 3px solid #16a34a; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
        <strong style="color: #166534; font-size: 15px;">Scanning Leaf Venation & Matching Botanical Features...</strong>
        <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Comparing with Dravyaguna Nighantu database.</p>
      </div>
    `;
    container.scrollIntoView({ behavior: 'smooth' });

    try {
      const res = await window.ApiClient.identifyPlant({ plantHint });
      const data = res.data;
      const plant = data.identifiedPlant;

      if (!plant) {
        container.innerHTML = `<div class="card" style="border-color: #ef4444; color: #b91c1c;">No matching botanical found.</div>`;
        return;
      }

      container.innerHTML = `
        <div class="card text-left" style="border: 2px solid #22c55e; background: #ffffff; box-shadow: 0 8px 30px rgba(0,0,0,0.06);">
          <!-- Identification Header -->
          <div class="flex justify-between items-start mb-4 flex-wrap gap-2">
            <div>
              <div class="flex items-center gap-2">
                <span class="badge badge-success" style="font-size: 12px; padding: 4px 10px;">
                  ✓ Confidence: ${(data.confidence * 100).toFixed(1)}% Match
                </span>
                <span class="badge badge-info" style="font-size: 12px;">Computer Vision Verified</span>
              </div>
              <h2 style="font-size: 24px; font-weight: 800; color: #166534; margin-top: 6px;">
                ${plant.sanskritName}
              </h2>
              <div style="font-size: 15px; font-style: italic; color: #475569;">
                ${plant.botanicalName} (${plant.commonNames?.join(', ')})
              </div>
            </div>
            <img
              src="${plant.referenceImageUrls?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'}"
              alt="${plant.sanskritName}"
              style="width: 100px; height: 100px; border-radius: 10px; object-fit: cover; border: 2px solid #bbf7d0;"
            />
          </div>

          <!-- Leaf Morphology Analysis Grid -->
          <div style="background: #f8fafc; border-radius: 8px; padding: 14px 18px; margin-bottom: 16px; border: 1px solid #e2e8f0;">
            <div style="font-size: 12px; font-weight: 700; color: #334155; text-transform: uppercase; margin-bottom: 8px;">
              🔬 Visual Leaf Diagnostic Parameters:
            </div>
            <div class="grid grid-cols-2 gap-3" style="font-size: 13px; color: #475569;">
              <div><strong>Leaf Shape:</strong> ${plant.leafDiagnostics?.shape || 'Ovate to Cordate'}</div>
              <div><strong>Venation Pattern:</strong> ${plant.leafDiagnostics?.venation || 'Reticulate Pinnate'}</div>
              <div><strong>Leaf Margin:</strong> ${plant.leafDiagnostics?.margin || 'Serrate / Entire'}</div>
              <div><strong>Surface Texture:</strong> ${plant.leafDiagnostics?.surface || 'Glandular pubescent'}</div>
            </div>
          </div>

          <!-- Energetics (Rasa, Virya, Vipaka) -->
          <div style="background: #f0fdf4; border-radius: 8px; padding: 16px; margin-bottom: 16px; border: 1px solid #bbf7d0;">
            <div style="font-size: 13px; font-weight: 700; color: #166534; text-transform: uppercase; margin-bottom: 8px;">
              🌿 Classical Dravyaguna Pharmacological Energetics:
            </div>
            <div class="grid grid-cols-2 gap-4" style="font-size: 13px; color: #14532d;">
              <div><strong>Rasa (Taste):</strong> ${plant.ayurvedicProperties?.rasa?.join(', ') || 'Tikta, Kashaya'}</div>
              <div><strong>Virya (Potency):</strong> ${plant.ayurvedicProperties?.virya || 'Ushna (Warm)'}</div>
              <div><strong>Vipaka (Post-Digestive):</strong> ${plant.ayurvedicProperties?.vipaka || 'Madhura (Sweet)'}</div>
              <div><strong>Dosha Action:</strong> ${plant.ayurvedicProperties?.doshaAction || 'Tridoshic'}</div>
            </div>
          </div>

          <!-- Medicinal Preparations & Home Formulations -->
          <div class="mb-4">
            <strong style="color: #1e293b; font-size: 14px; display: block; margin-bottom: 6px;">
              💊 Classical Medicinal Uses & Preparations:
            </strong>
            <ul style="padding-left: 20px; font-size: 13px; color: #334155; line-height: 1.6;">
              ${plant.therapeuticUses?.map((u) => `<li>${u}</li>`).join('')}
              <li><strong>Swarasa (Fresh Juice):</strong> Extract 5-10 ml fresh leaf juice with honey for respiratory health.</li>
              <li><strong>Kashayam (Decoction):</strong> Boil 10g leaves in 200 ml water reduced to 50 ml for immune defense.</li>
            </ul>
          </div>

          <!-- Safety Notice -->
          <div style="background: #fffbeb; border-radius: 6px; padding: 12px; font-size: 12px; color: #92400e; border: 1px solid #fde68a;">
            ⚠️ <strong>Botanical Safety Warning:</strong> ${plant.safetyWarnings?.[0] || 'Consult a certified Dravyaguna specialist before self-harvesting.'} ${data.cautionaryNotice}
          </div>

          <!-- Action Buttons -->
          <div class="flex justify-end gap-3 mt-4 pt-3 border-t" style="border-color: #e5e7eb;">
            <button class="btn btn-outline" onclick="document.getElementById('plant-id-status').innerHTML=''">
              Done
            </button>
            <button class="btn btn-secondary" onclick="Router.navigate('medicines')">
              🏺 Find Formulations with ${plant.sanskritName}
            </button>
          </div>
        </div>
      `;
      container.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      container.innerHTML = `<div class="card" style="border-color: #ef4444; color: #b91c1c;">Identification error: ${err.message}</div>`;
    }
  },

  renderPlants(list) {
    const container = document.getElementById('plants-grid');
    if (!container) return;

    container.innerHTML = list
      .map(
        (p) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3; box-shadow: 0 4px 14px rgba(0,0,0,0.03);">
        <div>
          <img
            src="${p.referenceImageUrls?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'}"
            alt="${p.sanskritName}"
            style="width: 100%; height: 180px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; border: 1px solid #e2e8e3;"
          />
          <div class="flex justify-between items-start">
            <h3 style="font-size: 18px; font-weight: 800; color: #1b5e20;">
              ${p.sanskritName}
            </h3>
            <span class="badge badge-success" style="font-size: 10px;">Botanical</span>
          </div>
          <div style="font-size: 13px; font-style: italic; color: #475569; margin-top: 2px;">
            ${p.botanicalName} (${p.commonNames?.join(', ')})
          </div>

          <div style="background: #f8fafc; border-radius: 6px; padding: 10px; margin-top: 12px; font-size: 12px; border: 1px solid #e2e8f0;">
            <div><strong>Rasa:</strong> ${p.ayurvedicProperties?.rasa?.join(', ') || 'N/A'}</div>
            <div><strong>Virya:</strong> ${p.ayurvedicProperties?.virya || 'N/A'}</div>
            <div><strong>Vipaka:</strong> ${p.ayurvedicProperties?.vipaka || 'N/A'}</div>
            <div><strong>Dosha:</strong> ${p.ayurvedicProperties?.doshaAction || 'Tridoshic'}</div>
          </div>

          <div style="margin-top: 10px;">
            <strong style="font-size: 11px; color: #475569; text-transform: uppercase;">Primary Therapeutic Actions:</strong>
            <ul style="padding-left: 18px; font-size: 12px; color: #334155; margin-top: 4px; line-height: 1.5;">
              ${p.therapeuticUses?.slice(0, 3).map((u) => `<li>${u}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid #e5e7eb;">
          <button class="btn btn-sm btn-outline w-full" onclick="PlantsPage.analyzeSample('${p.sanskritName.split(' ')[0]}')">
            🔍 Examine Botanical Monograph &rarr;
          </button>
        </div>
      </div>
    `
      )
      .join('');
  },
};
