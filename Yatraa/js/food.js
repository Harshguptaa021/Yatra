window.YatraaFood = (function () {
  function renderFoodPanel(containerId, dest, vegOnly = false) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const links = YatraaAPI.buildBookingLinks('', dest.name, '');
    const list = (dest.food || []).filter((f) => !vegOnly || f.veg);

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
        <div>
          <h3>Local Food &amp; Restaurant Explorer · ${dest.name}</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary);">Curated dishes and dining spots with indicative price ranges.</p>
        </div>
        <label class="scope-option" style="display:inline-flex; align-items:center; gap:8px;">
          <input type="checkbox" id="vegFilterToggle" ${vegOnly ? 'checked' : ''} style="position:static; opacity:1;">
          <span style="padding:6px 14px;">Vegetarian-Friendly Only</span>
        </label>
      </div>
      <div class="grid-2">
        ${list.map((f) => `
          <div class="selectable-card">
            <div class="dest-top">
              <strong>${f.name}</strong>
              <span class="data-tag cur">${f.meal}</span>
            </div>
            <p style="color:var(--accent-warm); font-size:0.92rem;">Must try: ${f.dish}</p>
            <div class="dest-meta" style="margin-bottom:0; border-bottom:0; padding-bottom:0;">
              <span><i data-lucide="map-pin"></i>${f.area}</span>
              <span><i data-lucide="wallet"></i>${f.priceRange} <b class="data-tag est">EST</b></span>
              <span>${f.veg ? 'Veg-Friendly' : 'Veg & Non-Veg'}</span>
            </div>
            <a href="${links.mapSearchUrl(f.name + ' ' + dest.name)}" target="_blank" rel="noopener noreferrer" class="card-action" style="font-size:0.84rem;">
              Open on OpenStreetMap <i data-lucide="external-link"></i>
            </a>
          </div>
        `).join('')}
      </div>
    `;

    YatraaUI.refreshIcons();
    const toggle = document.getElementById('vegFilterToggle');
    if (toggle) {
      toggle.addEventListener('change', () => renderFoodPanel(containerId, dest, toggle.checked));
    }
  }

  return {
    renderFoodPanel
  };
})();
