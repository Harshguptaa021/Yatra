window.YatraaTripForm = (function () {
  function init() {
    const form = document.getElementById('tripPlannerForm');
    if (!form) return;

    populateDatalists();
    renderPresets();
    restoreExistingDraft(form);
    bindDateConstraints(form);
    bindDestinationHint(form);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSubmit(form);
    });
  }

  function populateDatalists() {
    const cityList = document.getElementById('cityDatalist');
    const destList = document.getElementById('destDatalist');

    if (cityList) {
      cityList.innerHTML = YatraaData.INDIAN_CITIES.map((city) => `<option value="${city}">`).join('');
    }
    if (destList) {
      destList.innerHTML = YatraaData.ALL_DESTINATIONS.map((dest) => `<option value="${dest}">`).join('');
    }
  }

  function renderPresets() {
    const bar = document.getElementById('presetBar');
    if (!bar) return;

    const presets = YatraaData.getSamplePresets();
    bar.innerHTML = `
      <span class="preset-label"><i data-lucide="sparkles"></i>Quick-fill sample trips:</span>
      ${presets.map((p) => `<button type="button" class="preset-pill" data-preset-id="${p.id}"><span>${p.label}</span></button>`).join('')}
    `;

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-id]');
      if (!btn) return;
      const preset = presets.find((item) => item.id === btn.dataset.presetId);
      if (preset) applyPreset(preset);
    });
  }

  function applyPreset(preset) {
    const form = document.getElementById('tripPlannerForm');
    if (!form) return;

    form.origin.value = preset.origin;
    form.destination.value = preset.destination;
    form.departureDate.value = preset.departureDate;
    form.returnDate.value = preset.returnDate;
    form.returnDate.min = preset.departureDate;
    form.travellers.value = preset.travellers;
    form.budgetInput.value = preset.budgetInput;

    const radio = form.querySelector(`input[name="budgetScope"][value="${preset.budgetScope}"]`);
    if (radio) radio.checked = true;

    form.destination.dispatchEvent(new Event('input'));
    YatraaUI.showToast(`Loaded sample trip: ${preset.label}`);
  }

  function restoreExistingDraft(form) {
    const trip = YatraaStorage.getActiveTrip();
    if (!trip) return;

    if (trip.origin) form.origin.value = trip.origin;
    if (trip.destination) form.destination.value = trip.destination;
    if (trip.departureDate) form.departureDate.value = trip.departureDate;
    if (trip.returnDate) form.returnDate.value = trip.returnDate;
    if (trip.travellers) form.travellers.value = trip.travellers;
    if (trip.budgetInput) form.budgetInput.value = trip.budgetInput;

    const radio = form.querySelector(`input[name="budgetScope"][value="${trip.budgetScope || 'group'}"]`);
    if (radio) radio.checked = true;

    form.destination.dispatchEvent(new Event('input'));
    if (trip.origin && trip.destination && trip.groupBudgetTotal > 0) {
      renderDraftSummary(trip, false);
    }
  }

  function bindDateConstraints(form) {
    const todayISO = new Date().toISOString().slice(0, 10);
    form.departureDate.min = todayISO;
    form.returnDate.min = form.departureDate.value || todayISO;

    form.departureDate.addEventListener('change', () => {
      const dep = form.departureDate.value || todayISO;
      form.returnDate.min = dep;
      if (form.returnDate.value && form.returnDate.value <= dep) {
        form.returnDate.value = '';
      }
    });
  }

  function bindDestinationHint(form) {
    const hint = document.getElementById('destinationHint');
    if (!hint) return;

    form.destination.addEventListener('input', () => {
      const query = form.destination.value.trim().toLowerCase();
      if (!query) {
        hint.textContent = '';
        hint.className = 'field-hint';
        return;
      }
      const isFullGuide = YatraaData.ALL_DESTINATIONS.some((d) => d.toLowerCase() === query);
      hint.className = isFullGuide ? 'field-hint supported' : 'field-hint';
      hint.textContent = isFullGuide
        ? 'Full itinerary, stay & local mobility guide available'
        : 'Custom destination: routes, stays & budget planning ready';
    });
  }

  function handleSubmit(form) {
    const todayISO = new Date().toISOString().slice(0, 10);
    const origin = form.origin.value.trim();
    const destination = form.destination.value.trim();
    const departureDate = form.departureDate.value;
    const returnDate = form.returnDate.value;
    const travellers = Number(form.travellers.value);
    const budgetInput = Number(form.budgetInput.value);
    const budgetScope = form.budgetScope.value;

    const errors = [];
    if (!origin) errors.push('Enter your starting city.');
    if (!destination) errors.push('Enter your destination.');
    if (origin && destination && origin.toLowerCase() === destination.toLowerCase()) {
      errors.push('Starting city and destination must be different.');
    }
    if (!departureDate || !returnDate) {
      errors.push('Choose both departure and return dates.');
    } else if (departureDate < todayISO) {
      errors.push('Departure date cannot be in the past.');
    } else if (returnDate <= departureDate) {
      errors.push('Return date must be at least 1 day after departure.');
    }
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > 15) {
      errors.push('Number of travellers must be between 1 and 15.');
    }
    if (!(budgetInput > 0)) {
      errors.push('Enter a valid budget greater than ₹0.');
    }

    const errorBox = document.getElementById('plannerErrors');
    if (errorBox) errorBox.innerHTML = errors.map((msg) => `• ${msg}`).join('<br>');
    if (errors.length) return;

    const nights = Math.round((new Date(returnDate) - new Date(departureDate)) / 86400000);
    const days = nights + 1;
    const groupBudgetTotal = budgetScope === 'per_person' ? budgetInput * travellers : budgetInput;
    const perPersonBudget = groupBudgetTotal / travellers;

    const baseTrip = YatraaStorage.saveActiveTrip({
      id: 'trip_' + Date.now(),
      origin,
      destination,
      destinationSlug: destination.toLowerCase().replace(/\s+/g, '-'),
      departureDate,
      returnDate,
      nights,
      days,
      travellers,
      budgetInput,
      budgetScope,
      groupBudgetTotal,
      perPersonBudget,
      itinerary: [] // regenerate fresh for new trip parameters
    });

    // Run budget-first optimization immediately so the user never gets a broken over-budget plan
    const optimized = YatraaBudget.optimizeForBudget(baseTrip);
    const savedTrip = YatraaStorage.saveActiveTrip({
      ...optimized.trip,
      itinerary: optimized.breakdown.itinerary,
      budgetBreakdown: optimized.breakdown,
      budgetOptimizationNote: optimized.changes.join(' ')
    });

    if (form.dataset.redirect === 'planner') {
      window.location.href = 'planner.html';
      return;
    }

    renderDraftSummary(savedTrip, true);
    YatraaUI.showToast('Complete roadmap generated! Opening workspace...');
    setTimeout(() => {
      window.location.href = 'planner.html';
    }, 650);
  }

  function renderDraftSummary(trip, animateCounter) {
    const banner = document.getElementById('draftBanner');
    if (!banner) return;

    banner.hidden = false;
    banner.innerHTML = `
      <div>
        <div class="eyebrow" style="margin-bottom: 6px;"><i data-lucide="check-circle-2"></i>Active TripState Ready</div>
        <h3>${trip.origin} → ${trip.destination}</h3>
        <div class="draft-stats">
          <span><strong>${trip.days} Days / ${trip.nights} Night${trip.nights > 1 ? 's' : ''}</strong></span>
          <span><strong>${trip.travellers}</strong> Traveller${trip.travellers > 1 ? 's' : ''}</span>
          <span>Group Budget: <strong id="animatedGroupBudget">${YatraaUI.formatINR(animateCounter ? 0 : trip.groupBudgetTotal)}</strong></span>
          <span>Per Person: <strong>${YatraaUI.formatINR(trip.perPersonBudget)}</strong></span>
        </div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="planner.html" class="btn btn-sm">Open Connected Planner <i data-lucide="arrow-right"></i></a>
        <a href="trip-details.html" class="btn btn-secondary btn-sm">View Full Roadmap</a>
      </div>
    `;
    YatraaUI.refreshIcons();
  }

  function prefillDestination(destinationName) {
    const form = document.getElementById('tripPlannerForm');
    if (!form) return;
    form.destination.value = destinationName;
    form.destination.dispatchEvent(new Event('input'));
    const target = document.getElementById('planner-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => form.origin.focus({ preventScroll: true }), 550);
  }

  return {
    init,
    applyPreset,
    prefillDestination
  };
})();
