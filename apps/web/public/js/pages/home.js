// Home / Landing Page Renderer
window.HomePage = {
  render() {
    const t = (k) => window.I18n.t(k);

    return `
      <section class="hero-gradient py-16" style="padding: 60px 0;">
        <div class="container flex flex-col items-center text-center gap-6">
          <div class="badge badge-success" style="font-size: 14px; padding: 6px 16px;">
            🌿 Authentic Classical Ayurvedic Medicine &bull; Grounded AI Telemedicine
          </div>
          <h1 style="font-size: 42px; font-weight: 800; line-height: 1.2; color: #1b5e20; max-width: 840px;">
            ${t('hero.title')}
          </h1>
          <p style="font-size: 18px; color: #526356; max-width: 720px; line-height: 1.6;">
            ${t('hero.subtitle')}
          </p>
          <div class="flex gap-4 flex-wrap justify-center mt-4">
            <button class="btn btn-primary" onclick="Router.navigate('prakriti')">
              ✨ ${t('hero.ctaAssess')}
            </button>
            <button class="btn btn-secondary" onclick="Router.navigate('ai-doctor')">
              🤖 ${t('hero.ctaAiDoctor')}
            </button>
            <button class="btn btn-outline" onclick="Router.navigate('doctors')">
              👨‍⚕️ ${t('hero.ctaFindDoctor')}
            </button>
          </div>
        </div>
      </section>

      <!-- Key Pillars Section -->
      <section class="container" style="padding: 60px 20px;">
        <div class="text-center mb-10" style="margin-bottom: 40px;">
          <h2 style="font-size: 28px; font-weight: 700; color: #1b5e20;">Integrated Healthcare Platform Features</h2>
          <p style="color: #667085; margin-top: 8px;">A complete clinical ecosystem connecting patients, verified practitioners, and classical Ayurvedic intelligence.</p>
        </div>

        <div class="grid grid-cols-3 gap-6">
          <div class="card cursor-pointer" onclick="Router.navigate('prakriti')">
            <div style="font-size: 32px; margin-bottom: 12px;">⚖️</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Prakriti Assessment Engine</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Determine your baseline constitutional percentages of Vata, Pitta, and Kapha through our structured, validated 8-dimensional scoring system.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Take Assessment &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('ai-doctor')">
            <div style="font-size: 32px; margin-bottom: 12px;">🧠</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">RAG AI Medical Assistant</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Query an artificial intelligence assistant grounded directly in Charaka Samhita and Sushruta Samhita with verifiable citations and red-flag emergency detection.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Chat with Assistant &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('doctors')">
            <div style="font-size: 32px; margin-bottom: 12px;">👨‍⚕️</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Verified Doctor Consultations</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Book conflict-free time slots and conduct secure WebRTC video calls with state council-verified Ayurvedic Registered Medical Practitioners.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Find Doctors &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('symptoms')">
            <div style="font-size: 32px; margin-bottom: 12px;">🩺</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Symptom Checker & Triage</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Map acute or chronic health symptoms to underlying doshic disturbances while safeguarding against critical cardiovascular and neurological emergencies.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Check Symptoms &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('plants')">
            <div style="font-size: 32px; margin-bottom: 12px;">🌱</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Medicinal Plant Identification</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Upload photographs of botanicals to identify species, learn their Ayurvedic Rasa, Virya, and Vipaka actions, and review critical safety cautions.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Identify Plants &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('medicines')">
            <div style="font-size: 32px; margin-bottom: 12px;">🏺</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">Ayurvedic Formulations Catalog</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              Explore comprehensive monographs on classical Churna, Vati, Asava, and Taila preparations with classical indications and contraindications.
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">Browse Directory &rarr;</div>
          </div>
        </div>
      </section>

      <!-- Classical Grounding & Safety Disclaimer -->
      <section style="background: #e8f5e9; padding: 40px 0; border-top: 1px solid #c8e6c9;">
        <div class="container text-center">
          <h3 style="color: #1b5e20; font-weight: 700; font-size: 20px;">🛡️ Clinical Safety & Classical Integrity</h3>
          <p style="color: #33691e; max-width: 820px; margin: 12px auto 0; font-size: 14px; line-height: 1.6;">
            The E-Ayurvedic AI Doctor System strictly adheres to the Telemedicine Practice Guidelines and DPDP compliance standards. Our AI engine is programmed as an educational assistant and will never prescribe medicines without an authorized, verified doctor's clinical evaluation.
          </p>
        </div>
      </section>
    `;
  },
};
