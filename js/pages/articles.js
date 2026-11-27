// Dinacharya, Ritucharya & Lifestyle Classical Articles Page
window.ArticlesPage = {
  articlesList: [],

  async render() {
    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #d97706; background: linear-gradient(135deg, #fffbeb 0%, #ffffff 100%);">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span style="font-size: 32px;">📰</span>
                <h1 style="font-size: 28px; font-weight: 800; color: #b45309;">Ayurvedic Classical Research & Lifestyle Guides</h1>
              </div>
              <p style="color: #475569; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                Evidence-grounded education in circadian alignment (Dinacharya), seasonal adaptations (Ritucharya), metabolic fire (Agni), and classical Panchakarma detoxification.
              </p>
            </div>
            <span class="badge badge-warning" style="font-size: 13px; padding: 6px 12px;">Charaka & Sushruta Samhita Grounded</span>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div class="flex gap-3 flex-wrap" style="flex: 1;">
            <input
              type="text"
              id="article-search-input"
              class="input"
              placeholder="Search articles by title, keyword, or dosha..."
              style="min-width: 300px; flex: 1;"
              oninput="ArticlesPage.filterArticles()"
            />
            <select id="article-cat-filter" class="select" style="width: 200px;" onchange="ArticlesPage.filterArticles()">
              <option value="">All Categories</option>
              <option value="dinacharya">Dinacharya (Daily Routine)</option>
              <option value="ritucharya">Ritucharya (Seasons)</option>
              <option value="nutrition">Ayurvedic Nutrition & Agni</option>
              <option value="mental-health">Sattvavajaya (Mind & Stress)</option>
              <option value="panchakarma">Panchakarma (Detoxification)</option>
            </select>
          </div>
        </div>

        <div id="articles-container" class="grid grid-cols-3 gap-6">
          <div class="card text-center" style="grid-column: span 3; padding: 50px;">
            <div class="spinner" style="width: 28px; height: 28px; margin: 0 auto 10px; border: 3px solid #d97706; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <em>Loading classical literature articles...</em>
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
        <div class="card" style="grid-column: span 3; border-color: #ef4444; color: #b91c1c;">
          Failed to load articles: ${err.message}
        </div>
      `;
    }
  },

  filterArticles() {
    const q = document.getElementById('article-search-input')?.value.toLowerCase() || '';
    const cat = document.getElementById('article-cat-filter')?.value.toLowerCase() || '';

    const filtered = this.articlesList.filter((art) => {
      const title = (art.title || '').toLowerCase();
      const content = (art.content || '').toLowerCase();
      const tags = (art.tags || []).join(' ').toLowerCase();
      const category = (art.category || '').toLowerCase();

      const matchesQ = !q || title.includes(q) || content.includes(q) || tags.includes(q);
      const matchesCat = !cat || category === cat;

      return matchesQ && matchesCat;
    });

    this.renderArticles(filtered);
  },

  renderArticles(list) {
    const container = document.getElementById('articles-container');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card text-center" style="grid-column: span 3; padding: 50px;">
          <p style="color: #64748b; font-size: 15px;">No articles found matching the search criteria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (art) => `
      <div class="card flex flex-col justify-between" style="border: 1px solid #e2e8e3; box-shadow: 0 4px 16px rgba(0,0,0,0.03);">
        <div>
          <img
            src="${art.coverImageUrl || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600'}"
            alt="${art.title}"
            style="width: 100%; height: 190px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; border: 1px solid #e2e8e3;"
          />
          <div class="flex gap-2 mb-2">
            <span class="badge badge-warning" style="text-transform: uppercase; font-size: 11px;">
              ${art.category}
            </span>
          </div>
          <h3 style="font-size: 18px; font-weight: 800; color: #1b5e20; line-height: 1.4;">
            ${art.title}
          </h3>
          <p style="color: #4b5563; font-size: 13px; margin-top: 8px; line-height: 1.6;">
            ${art.excerpt}
          </p>
        </div>

        <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
          <div class="flex flex-wrap gap-1">
            ${art.tags?.slice(0, 2).map((t) => `<span class="badge" style="background: #f1f5f9; color: #475569; font-size: 10px;">#${t}</span>`).join('')}
          </div>
          <button class="btn btn-sm btn-outline" onclick="ArticlesPage.readArticle('${art.slug}')" style="font-size: 12px;">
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
    modalArea.onclick = (e) => {
      if (e.target === modalArea) modalArea.remove();
    };
    modalArea.innerHTML = `
      <div class="modal-content" style="max-width: 760px; max-height: 90vh; overflow-y: auto;">
        <div class="flex justify-between items-start mb-4">
          <div>
            <span class="badge badge-warning" style="text-transform: uppercase;">${art.category}</span>
            <h2 style="font-size: 24px; font-weight: 800; color: #1b5e20; margin-top: 6px; line-height: 1.3;">
              ${art.title}
            </h2>
          </div>
          <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
        </div>

        <img
          src="${art.coverImageUrl || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600'}"
          alt="${art.title}"
          style="width: 100%; height: 260px; object-fit: cover; border-radius: 10px; margin-bottom: 18px; border: 1px solid #e2e8e3;"
        />

        <div style="font-size: 15px; color: #334155; line-height: 1.8; white-space: pre-wrap;">
          ${art.content}
        </div>

        <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
          <div class="flex flex-wrap gap-1">
            ${art.tags?.map((t) => `<span class="badge" style="background: #f1f5f9; color: #475569; font-size: 11px;">#${t}</span>`).join('')}
          </div>
          <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">
            Finished Reading
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modalArea);
  },
};
