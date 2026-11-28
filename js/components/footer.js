// Footer Component
window.Footer = {
  render() {
    return `
      <footer style="background: #1c2520; color: #a4b3a7; padding: 50px 0 24px; margin-top: auto; border-top: 1px solid #2d3b33;">
        <div class="container grid grid-cols-4 gap-8 mb-8" style="font-size: 14px;">
          <!-- Col 1: Brand & Purpose -->
          <div>
            <div class="flex items-center gap-2 mb-3">
              <img src="assets/logo.svg" alt="E-Ayurveda Logo" style="width: 32px; height: 32px; border-radius: 8px;" />
              <strong style="color: #ffffff; font-size: 18px;">E-Ayurvedic AI Doctor</strong>
            </div>
            <p style="font-size: 13px; line-height: 1.6; color: #8a9c8e;">
              CSE Final-Year Major Project. A clinical-grade telemedicine and RAG artificial intelligence platform bringing authentic classical Ayurveda into modern healthcare.
            </p>
          </div>

          <!-- Col 2: Core Patient Modules -->
          <div>
            <strong style="color: #ffffff; display: block; margin-bottom: 12px;">Clinical Modules</strong>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px;">
              <li><a onclick="Router.navigate('prakriti')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Prakriti Assessment</a></li>
              <li><a onclick="Router.navigate('ai-doctor')" class="cursor-pointer" style="color: inherit; text-decoration: none;">AI Medical Assistant</a></li>
              <li><a onclick="Router.navigate('symptoms')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Symptom Checker & Triage</a></li>
              <li><a onclick="Router.navigate('doctors')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Verified Doctor Directory</a></li>
            </ul>
          </div>

          <!-- Col 3: Classical Knowledge -->
          <div>
            <strong style="color: #ffffff; display: block; margin-bottom: 12px;">Ayurvedic Knowledge</strong>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px;">
              <li><a onclick="Router.navigate('medicines')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Medicinal Formulations</a></li>
              <li><a onclick="Router.navigate('plants')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Medicinal Plants (Dravyaguna)</a></li>
              <li><a onclick="Router.navigate('articles')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Dinacharya & Daily Regimen</a></li>
              <li><a onclick="Router.navigate('articles')" class="cursor-pointer" style="color: inherit; text-decoration: none;">Ritucharya (Seasonal Routine)</a></li>
            </ul>
          </div>

          <!-- Col 4: Telemedicine & Regulatory Compliance -->
          <div>
            <strong style="color: #ffffff; display: block; margin-bottom: 12px;">Compliance & Safety</strong>
            <p style="font-size: 12px; line-height: 1.6; color: #8a9c8e;">
              Operated in compliance with India's Telemedicine Practice Guidelines and DPDP 2023 regulations.
            </p>
            <div style="margin-top: 10px; font-size: 11px; color: #6ee7b7; background: #064e3b; padding: 6px 10px; border-radius: 4px; display: inline-block;">
              ✓ Encrypted Health Records &bull; RBAC Protected
            </div>
          </div>
        </div>

        <div class="container flex justify-between items-center pt-6 border-t flex-wrap gap-4" style="border-color: #2d3b33; font-size: 12px; color: #728275;">
          <div>&copy; 2026 E-Ayurvedic AI Doctor System. All Rights Reserved.</div>
          <div>Classical References: Charaka Samhita &bull; Sushruta Samhita &bull; Ashtanga Hridaya</div>
        </div>
      </footer>
    `;
  },
};
