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
            <button class="btn btn-outline" style="background: #e8f5e9; color: #1b5e20; border-color: #2e7d32;" onclick="Router.navigate('solutions')">
              🌿 ${t('hero.ctaSolutions')}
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
          <h2 style="font-size: 28px; font-weight: 700; color: #1b5e20;">${t('home.featuresTitle')}</h2>
          <p style="color: #667085; margin-top: 8px;">${t('home.featuresSubtitle')}</p>
        </div>

        <div class="grid grid-cols-3 gap-6">
          <div class="card cursor-pointer" onclick="Router.navigate('prakriti')">
            <div style="font-size: 32px; margin-bottom: 12px;">⚖️</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.prakritiCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.prakritiCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('hero.ctaAssess')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('ai-doctor')">
            <div style="font-size: 32px; margin-bottom: 12px;">🧠</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.aiCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.aiCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('hero.ctaAiDoctor')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('doctors')">
            <div style="font-size: 32px; margin-bottom: 12px;">👨‍⚕️</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.doctorsCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.doctorsCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('hero.ctaFindDoctor')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('solutions')" style="border: 2px solid #a5d6a7; background: #fbfdfa;">
            <div style="font-size: 32px; margin-bottom: 12px;">🌿</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.solutionsCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.solutionsCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('hero.ctaSolutions')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('symptoms')">
            <div style="font-size: 32px; margin-bottom: 12px;">🩺</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.symptomsCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.symptomsCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('nav.symptoms')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('plants')">
            <div style="font-size: 32px; margin-bottom: 12px;">🌱</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.plantsCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.plantsCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('nav.plants')} &rarr;</div>
          </div>

          <div class="card cursor-pointer" onclick="Router.navigate('medicines')">
            <div style="font-size: 32px; margin-bottom: 12px;">🏺</div>
            <h3 style="font-size: 18px; font-weight: 700; color: #1b5e20;">${t('home.medicinesCardTitle')}</h3>
            <p style="color: #526356; font-size: 14px; margin-top: 8px; line-height: 1.5;">
              ${t('home.medicinesCardDesc')}
            </p>
            <div style="margin-top: 16px; font-size: 13px; font-weight: 600; color: #2e7d32;">${t('nav.medicines')} &rarr;</div>
          </div>
        </div>
      </section>

      <!-- Classical Grounding & Safety Disclaimer -->
      <section style="background: #e8f5e9; padding: 40px 0; border-top: 1px solid #c8e6c9;">
        <div class="container text-center">
          <h3 style="color: #1b5e20; font-weight: 700; font-size: 20px;">🛡️ ${t('home.safetyTitle')}</h3>
          <p style="color: #33691e; max-width: 820px; margin: 12px auto 0; font-size: 14px; line-height: 1.6;">
            ${t('home.safetyDesc')}
          </p>
        </div>
      </section>
    `;
  },
};
