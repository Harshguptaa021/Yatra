window.YatraaWeather = (function () {
  async function renderWeatherWidget(containerId, dest) {
    const box = document.getElementById(containerId);
    if (!box) return;

    box.innerHTML = `<p style="color: var(--text-secondary); font-size: 0.9rem;">Fetching live Open-Meteo forecast for ${dest.name}...</p>`;
    const result = await YatraaAPI.fetchWeather(dest.lat, dest.lon);

    if (result.source === 'LIVE' && result.data && result.data.daily) {
      const d = result.data.daily;
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <strong>5-Day Forecast · ${dest.name}</strong>
          <span class="data-tag live">LIVE · Open-Meteo</span>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap:10px;">
          ${d.time.map((dateStr, i) => `
            <div style="padding:10px; border-radius:10px; background:rgba(255,255,255,0.04); font-size:0.82rem;">
              <div style="color:var(--text-secondary);">${dateStr.slice(5)}</div>
              <div style="font-weight:600; margin:4px 0;">${Math.round(d.temperature_2m_min[i])}° – ${Math.round(d.temperature_2m_max[i])}°C</div>
              <div style="color:var(--accent-secondary);">Rain: ${d.precipitation_probability_max[i] ?? 0}%</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong>Seasonal Climate Guidance · ${dest.name}</strong>
          <span class="data-tag cur">CURATED</span>
        </div>
        <p style="font-size:0.88rem; color:var(--text-secondary);">
          Live Open-Meteo feed is currently unreachable. Best visiting window for ${dest.name}: <strong>${dest.bestSeason}</strong>. Check live weather 48 hours before departure.
        </p>
      `;
    }
  }

  return {
    renderWeatherWidget
  };
})();
