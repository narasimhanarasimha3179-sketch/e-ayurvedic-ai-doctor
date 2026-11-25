// Dinacharya, Ritucharya & Lifestyle Articles Page
window.ArticlesPage = {
  articlesList: [],

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #d97706;">
          <h1 style="font-size: 28px; font-weight: 800; color: #b45309;">Ayurvedic Lifestyle, Dinacharya & Ritucharya</h1>
          <p style="color: #526356; font-size: 15px; margin-top: 4px; line-height: 1.6;">
            Evidence-grounded education in circadian alignment (Dinacharya), seasonal adaptations (Ritucharya), and preventative health regimens.
          </p>
        </div>

        <div id="articles-container" class="grid grid-cols-2 gap-6">
          <div class="card text-center" style="grid-column: span 2; padding: 40px;">
            <em>Loading wellness articles...</em>
          </div>
        </div>
      </div>
    `;
  },

  async afterRender() {
    try {
      const res = await window.ApiClient.getArticles();
      this.articlesList = res.data || [];
      this.renderArticles(this.articlesList);
    } catch (err) {
      document.getElementById('articles-container').innerHTML = `
        <div class="card" style="grid-column: span 2; border-color: #ef4444; color: #b91c1c;">
          Failed to load articles: ${err.message}
        </div>
      `;
    }
  },

  renderArticles(list) {
    const container = document.getElementById('articles-container');
    if (!container) return;

    container.innerHTML = list
      .map(
        (art) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3;">
        <div>
          <img
            src="${art.coverImageUrl || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600'}"
            alt="${art.title}"
            style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 12px;"
          />
          <div class="flex gap-2 mb-2">
            <span class="badge badge-warning" style="text-transform: uppercase;">${art.category}</span>
          </div>
          <h3 style="font-size: 19px; font-weight: 700; color: #1b5e20;">${art.title}</h3>
          <p style="color: #4b5563; font-size: 14px; margin-top: 8px; line-height: 1.6;">${art.excerpt}</p>
        </div>

        <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
          <div class="flex flex-wrap gap-1">
            ${art.tags?.map((t) => `<span class="badge" style="background: #f1f5f9; color: #475569; font-size: 11px;">#${t}</span>`).join('')}
          </div>
          <button class="btn btn-sm btn-outline" onclick="ArticlesPage.readArticle('${art.slug}')">
            Read Full Guide &rarr;
          </button>
        </div>
      </div>
    `
      )
      .join('');
  },

  readArticle(slug) {
    const art = this.articlesList.find((a) => a.slug === slug);
    if (!art) return;

    const modalArea = document.createElement('div');
    modalArea.className = 'modal-overlay';
    modalArea.onclick = (e) => { if (e.target === modalArea) modalArea.remove(); };
    modalArea.innerHTML = `
      <div class="modal-content" style="max-width: 720px;">
        <div class="flex justify-between items-start mb-4">
          <div>
            <span class="badge badge-warning" style="text-transform: uppercase;">${art.category}</span>
            <h2 style="font-size: 22px; font-weight: 800; color: #1b5e20; margin-top: 6px;">${art.title}</h2>
          </div>
          <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
        </div>

        <div style="font-size: 15px; color: #334155; line-height: 1.8; white-space: pre-wrap;">
          ${art.content}
        </div>

        <div class="flex justify-end mt-6">
          <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">Done Reading</button>
        </div>
      </div>
    `;
    document.body.appendChild(modalArea);
  },
};
