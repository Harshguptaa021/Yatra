window.YatraaDestinations = (function () {
  function initExplorePage() {
    const grid = document.getElementById('exploreGrid');
    const chipsBox = document.getElementById('exploreChips');
    const searchInput = document.getElementById('exploreSearch');
    const sortSelect = document.getElementById('exploreSort');
    const countLabel = document.getElementById('exploreCount');
    if (!grid) return;

    const filters = [
      { id: 'all', label: 'All (20)' },
      { id: 'budget', label: 'Budget' },
      { id: 'mountains', label: 'Mountains' },
      { id: 'beaches', label: 'Beaches' },
      { id: 'adventure', label: 'Adventure' },
      { id: 'historical', label: 'Historical' },
      { id: 'nature', label: 'Nature' },
      { id: 'spiritual', label: 'Spiritual' },
      { id: 'relaxation', label: 'Relaxation' }
    ];

    let activeFilter = YatraaUI.getQueryParam('filter') || 'all';
    let query = '';
    let sortBy = 'popular';

    if (chipsBox) {
      chipsBox.innerHTML = filters
        .map((f) => `<button type="button" class="chip ${f.id === activeFilter ? 'active' : ''}" data-filter="${f.id}">${f.label}</button>`)
        .join('');

      chipsBox.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        chipsBox.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortBy = sortSelect.value;
        render();
      });
    }

    function render() {
      let list = YatraaData.DESTINATIONS.filter((d) => {
        const matchTag = activeFilter === 'all' || d.tags.includes(activeFilter);
        const matchQuery = !query || d.name.toLowerCase().includes(query) || d.state.toLowerCase().includes(query) || d.intro.toLowerCase().includes(query);
        return matchTag && matchQuery;
      });

      if (sortBy === 'cost-asc') list = [...list].sort((a, b) => a.dailyEstimate - b.dailyEstimate);
      if (sortBy === 'cost-desc') list = [...list].sort((a, b) => b.dailyEstimate - a.dailyEstimate);
      if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));

      if (countLabel) countLabel.textContent = `Showing ${list.length} of ${YatraaData.DESTINATIONS.length} destinations`;

      if (!list.length) {
        grid.innerHTML = `<div class="panel" style="grid-column:1/-1; text-align:center;"><h3>No matching destinations</h3><p class="section-sub" style="margin:8px auto 16px;">Try clearing your search or switching category filters.</p><button type="button" class="btn btn-sm" id="resetExploreBtn">Reset Filters</button></div>`;
        const resetBtn = document.getElementById('resetExploreBtn');
        if (resetBtn) resetBtn.onclick = () => { activeFilter = 'all'; query = ''; if (searchInput) searchInput.value = ''; render(); };
        return;
      }

      grid.innerHTML = list.map((dest) => {
        const credit = YatraaImages.getCredit(dest.slug);
        return `
          <article class="dest-card">
            <a href="destination.html?dest=${dest.slug}" class="media-frame">
              ${YatraaImages.renderImg(dest.slug, { width: 800 })}
              <span class="media-badge">${dest.tags[0]}</span>
              <span class="media-credit">${credit.label}</span>
            </a>
            <div class="dest-body">
              <div class="dest-top">
                <h3><a href="destination.html?dest=${dest.slug}">${dest.name}</a></h3>
                <span class="dest-state">${dest.state}</span>
              </div>
              <p class="dest-intro">${dest.intro}</p>
              <div class="dest-meta">
                <span><i data-lucide="wallet"></i>${YatraaUI.formatINR(dest.dailyEstimate)}/day <b class="data-tag est">ESTIMATE</b></span>
                <span><i data-lucide="calendar"></i>${dest.bestSeason}</span>
                <span><i data-lucide="clock"></i>${dest.duration}</span>
              </div>
              <div class="card-actions-row">
                <a href="destination.html?dest=${dest.slug}" class="card-action">Explore Guide <i data-lucide="arrow-right"></i></a>
                <button type="button" class="btn btn-xs btn-secondary" data-quick-plan="${dest.name}">Plan Trip</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      YatraaUI.refreshIcons();
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-plan]');
      if (!btn) return;
      const destName = btn.dataset.quickPlan;
      YatraaStorage.saveActiveTrip({ destination: destName, destinationSlug: destName.toLowerCase().replace(/\s+/g, '-') });
      window.location.href = 'planner.html';
    });

    render();
  }

  function initDestinationDetailPage() {
    const root = document.getElementById('destinationDetailRoot');
    if (!root) return;

    const slug = YatraaUI.getQueryParam('dest') || 'jaipur';
    const dest = YatraaData.findDestination(slug);
    const credit = YatraaImages.getCredit(dest.slug);
    document.title = `${dest.name} Travel Guide | Yatraa`;

    root.innerHTML = `
      <div class="detail-cover">
        ${YatraaImages.renderImg(dest.slug, { width: 1600, eager: true })}
        <a class="media-credit" href="${credit.url}" target="_blank" rel="noopener noreferrer">${credit.label}</a>
        <div class="detail-cover-copy">
          <div>
            <p class="eyebrow"><i data-lucide="map-pin"></i>${dest.state}, India</p>
            <h1>${dest.name}</h1>
            <p class="section-sub" style="color:#E2E8F0;">${dest.intro}</p>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn" id="planThisDestBtn">
              <span>Plan Trip to ${dest.name}</span>
              <i data-lucide="arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:28px;">
        <div class="panel">
          <span class="field-label"><i data-lucide="wallet"></i>Indicative Daily Spend</span>
          <h3 style="margin-top:8px;">${YatraaUI.formatINR(dest.dailyEstimate)} / person <span class="data-tag est">ESTIMATE</span></h3>
        </div>
        <div class="panel">
          <span class="field-label"><i data-lucide="sun"></i>Best Visiting Season</span>
          <h3 style="margin-top:8px;">${dest.bestSeason} <span class="data-tag cur">CURATED</span></h3>
        </div>
        <div class="panel">
          <span class="field-label"><i data-lucide="clock"></i>Ideal Trip Duration</span>
          <h3 style="margin-top:8px;">${dest.duration}</h3>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:28px;">
        <div class="panel">
          <h3>Overview &amp; Arrival Hubs</h3>
          <p class="section-sub" style="margin-bottom:16px;">${dest.overview}</p>
          <ul class="footer-links">
            <li><strong>Nearest Railhead:</strong> ${dest.hubs.rail}</li>
            <li><strong>Bus Terminal:</strong> ${dest.hubs.bus}</li>
            <li><strong>Airport:</strong> ${dest.hubs.air}</li>
            <li><strong>Local Transport:</strong> ${dest.localMobilityTips}</li>
          </ul>
        </div>
        <div class="panel" id="detailWeatherBox"></div>
      </div>

      <div class="panel" style="margin-bottom:28px;">
        <div class="section-header" style="margin-bottom:16px;">
          <div>
            <h3>Interactive Location Map</h3>
            <p class="section-sub">Attractions &amp; local food stops mapped via OpenStreetMap.</p>
          </div>
        </div>
        <div class="map-box" id="detailMap"></div>
      </div>

      <div class="grid-2" style="margin-bottom:28px;">
        <div class="panel">
          <h3>Top Attractions (Clustered)</h3>
          <div style="display:grid; gap:12px; margin-top:16px;">
            ${dest.attractions.map((a) => `
              <div class="activity-item">
                <div>
                  <strong>${a.name}</strong>
                  <div style="font-size:0.84rem; color:var(--text-secondary);">${a.cluster} · ${a.duration} · ${a.type}</div>
                </div>
                <span class="pill-tag">Est. ${YatraaUI.formatINR(a.cost)} <b class="data-tag est">EST</b></span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <h3>Local Food &amp; Must-Try Dishes</h3>
          <div style="display:grid; gap:12px; margin-top:16px;">
            ${dest.food.map((f) => `
              <div class="activity-item">
                <div>
                  <strong>${f.name}</strong> · <span style="color:var(--accent-warm);">${f.dish}</span>
                  <div style="font-size:0.84rem; color:var(--text-secondary);">${f.meal} · ${f.area} · ${f.veg ? 'Veg-Friendly' : 'Veg & Non-Veg'}</div>
                </div>
                <span class="pill-tag">${f.priceRange}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="panel">
        <h3>Traveller Tips for ${dest.name}</h3>
        <ul class="footer-links" style="margin-top:12px;">
          ${dest.tips.map((t) => `<li>• ${t}</li>`).join('')}
        </ul>
      </div>
    `;

    YatraaUI.refreshIcons();
    YatraaWeather.renderWeatherWidget('detailWeatherBox', dest);
    YatraaMaps.renderDestinationMap('detailMap', dest);

    document.getElementById('planThisDestBtn').addEventListener('click', () => {
      YatraaStorage.saveActiveTrip({ destination: dest.name, destinationSlug: dest.slug });
      window.location.href = 'planner.html';
    });
  }

  return {
    initExplorePage,
    initDestinationDetailPage
  };
})();
