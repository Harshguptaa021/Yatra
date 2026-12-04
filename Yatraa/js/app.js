(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let budgetChartInstance = null;

  function initHomePage() {
    const heroMedia = document.getElementById('heroMedia');
    if (!heroMedia) return;

    const slideKeys = ['udaipur', 'manali', 'goa'];
    heroMedia.innerHTML = slideKeys
      .map((key, idx) => YatraaImages.renderImg(key, { width: 1920, eager: idx === 0, className: idx === 0 ? 'active' : '' }))
      .join('');

    const slides = [...heroMedia.querySelectorAll('img')];
    let current = 0;
    if (!reducedMotion && slides.length > 1) {
      setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
      }, 6500);
    }

    const rail = document.getElementById('destinationRail');
    const chipsBox = document.getElementById('destinationChips');
    if (rail && chipsBox) {
      const categories = [
        { id: 'all', label: 'All Trending' },
        { id: 'mountains', label: 'Mountains' },
        { id: 'beaches', label: 'Beaches' },
        { id: 'culture', label: 'Cultural' },
        { id: 'nature', label: 'Nature' },
        { id: 'spiritual', label: 'Spiritual' },
        { id: 'budget', label: 'Budget-Friendly' }
      ];
      chipsBox.innerHTML = categories
        .map((c, idx) => `<button type="button" role="tab" class="chip ${idx === 0 ? 'active' : ''}" data-filter="${c.id}">${c.label}</button>`)
        .join('');

      rail.innerHTML = YatraaData.PREVIEW_DESTINATIONS.map((dest) => {
        const credit = YatraaImages.getCredit(dest.slug);
        return `
          <article class="dest-card" data-tags="${dest.tags.join(' ')}">
            <a href="destination.html?dest=${dest.slug}" class="media-frame">
              ${YatraaImages.renderImg(dest.slug, { width: 800 })}
              <span class="media-badge">Full Roadmap Ready</span>
              <span class="media-credit">${credit.label}</span>
            </a>
            <div class="dest-body">
              <div class="dest-top">
                <h3><a href="destination.html?dest=${dest.slug}">${dest.name}</a></h3>
                <span class="dest-state">${dest.state}</span>
              </div>
              <p class="dest-intro">${dest.intro}</p>
              <div class="dest-meta">
                <span><i data-lucide="wallet"></i>${YatraaUI.formatINR(dest.dailyEstimate)}/day <b class="data-tag est">EST</b></span>
                <span><i data-lucide="calendar"></i>${dest.bestSeason}</span>
                <span><i data-lucide="clock"></i>${dest.duration}</span>
              </div>
              <div class="card-actions-row">
                <button type="button" class="card-action" data-plan-dest="${dest.name}">Plan this trip <i data-lucide="arrow-right"></i></button>
                <a href="destination.html?dest=${dest.slug}" style="font-size:0.84rem; color:var(--text-secondary);">Details</a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      chipsBox.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-filter]');
        if (!chip) return;
        const filter = chip.dataset.filter;
        chipsBox.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
        rail.querySelectorAll('.dest-card').forEach((card) => {
          card.hidden = !(filter === 'all' || card.dataset.tags.includes(filter));
        });
      });

      const prevBtn = document.getElementById('railPrev');
      const nextBtn = document.getElementById('railNext');
      if (prevBtn) prevBtn.onclick = () => rail.scrollBy({ left: -380, behavior: 'smooth' });
      if (nextBtn) nextBtn.onclick = () => rail.scrollBy({ left: 380, behavior: 'smooth' });

      rail.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-plan-dest]');
        if (btn) YatraaTripForm.prefillDestination(btn.dataset.planDest);
      });
    }

    const expGrid = document.getElementById('experienceGrid');
    if (expGrid) {
      expGrid.innerHTML = YatraaData.EXPERIENCE_COLLECTIONS.map((item) => `
        <a href="explore.html?filter=${item.filter}" class="experience-tile ${item.featured ? 'featured' : ''}">
          ${YatraaImages.renderImg(item.key, { width: item.featured ? 1100 : 800 })}
          <div class="tile-copy">
            <h3>${item.title}</h3>
            <p>${item.subtitle}</p>
          </div>
        </a>
      `).join('');
    }
  }

  function initPlannerWorkspace() {
    const workspace = document.getElementById('plannerWorkspace');
    if (!workspace) return;

    let trip = YatraaStorage.getActiveTrip();
    if (!trip.origin || !trip.destination || !trip.groupBudgetTotal) {
      const preset = YatraaData.getSamplePresets()[0];
      trip = YatraaStorage.saveActiveTrip({
        id: 'trip_' + Date.now(),
        origin: preset.origin,
        destination: preset.destination,
        destinationSlug: 'jaipur',
        departureDate: preset.departureDate,
        returnDate: preset.returnDate,
        nights: 4,
        days: 5,
        travellers: preset.travellers,
        budgetInput: preset.budgetInput,
        budgetScope: preset.budgetScope,
        groupBudgetTotal: preset.budgetInput,
        perPersonBudget: preset.budgetInput / preset.travellers
      });
    }

    let activeStep = 'transport';

    function renderAll() {
      trip = YatraaStorage.getActiveTrip();
      const dest = YatraaData.findDestination(trip.destination);
      const breakdown = YatraaBudget.calculateBreakdown(trip);
      YatraaStorage.saveActiveTrip({ itinerary: breakdown.itinerary, budgetBreakdown: breakdown });

      const headerSummary = document.getElementById('plannerRouteSummary');
      if (headerSummary) {
        headerSummary.innerHTML = `
          <div>
            <p class="eyebrow"><i data-lucide="route"></i>Connected Trip Roadmap</p>
            <h2>${trip.origin} → ${trip.destination}</h2>
            <p class="section-sub">${trip.days} Days / ${trip.nights} Nights (${trip.departureDate} to ${trip.returnDate}) · ${trip.travellers} Travellers · Budget: ${YatraaUI.formatINR(trip.groupBudgetTotal)} (${trip.budgetScope === 'per_person' ? 'Per-Person Total' : 'Whole Group'})</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="optimizeBudgetBtn"><i data-lucide="wand-2"></i>Auto-Fit Budget</button>
            <button type="button" class="btn btn-sm" id="saveTripBtn"><i data-lucide="bookmark"></i>Save Trip</button>
            <a href="trip-details.html" class="btn btn-accent btn-sm">Full Summary &amp; Print</a>
          </div>
        `;
      }

      const tabs = [
        { id: 'transport', label: '1. Transport & Transfer', icon: 'train-front' },
        { id: 'stays', label: '2. Hotels & Stays', icon: 'hotel' },
        { id: 'mobility', label: '3. Local Bike & Transit', icon: 'bike' },
        { id: 'itinerary', label: '4. Day-Wise Itinerary', icon: 'calendar-days' },
        { id: 'food-map', label: '5. Food, Map & Weather', icon: 'utensils' }
      ];

      const tabsEl = document.getElementById('plannerStepTabs');
      if (tabsEl) {
        tabsEl.innerHTML = tabs
          .map((t) => `<button type="button" class="step-tab ${t.id === activeStep ? 'active' : ''}" data-step="${t.id}"><i data-lucide="${t.icon}"></i>${t.label}</button>`)
          .join('');
      }

      const bodyEl = document.getElementById('plannerStepContent');
      if (bodyEl) {
        if (activeStep === 'transport') {
          const { options, chosen } = YatraaTransport.ensureSelection(trip);
          const transfer = breakdown.transfer;
          bodyEl.innerHTML = `
            <div class="panel" style="margin-bottom:22px;">
              <h3>Intercity Transport Comparison (${trip.origin} ↔ ${trip.destination})</h3>
              <p class="section-sub" style="margin-bottom:18px;">Select your preferred mode. Round-trip group fares update your live budget immediately.</p>
              <div class="grid-3">
                ${options.map((opt) => `
                  <div class="selectable-card ${opt.id === chosen.id ? 'selected' : ''}">
                    <div class="dest-top">
                      <strong><i data-lucide="${opt.icon}"></i> ${opt.mode}</strong>
                      <span class="data-tag est">${opt.badge}</span>
                    </div>
                    <div style="font-weight:600;">${opt.title}</div>
                    <div style="font-size:0.84rem; color:var(--text-secondary);">
                      <div><strong>Board:</strong> ${opt.boardingPoint}</div>
                      <div><strong>Arrive:</strong> ${opt.arrivalPoint}</div>
                      <div><strong>Duration:</strong> ${opt.durationLabel}</div>
                    </div>
                    <div style="font-size:1.08rem; font-weight:700; color:var(--accent-warm);">
                      ${YatraaUI.formatINR(opt.roundTripGroupTotal)} <span style="font-size:0.78rem; font-weight:400; color:var(--text-secondary);">round-trip (${YatraaUI.formatINR(opt.perPersonOneWay)}/person one-way)</span>
                    </div>
                    <p style="font-size:0.78rem; color:var(--text-muted);">${opt.note}</p>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
                      <button type="button" class="btn btn-xs ${opt.id === chosen.id ? '' : 'btn-secondary'}" data-select-transport="${opt.id}">
                        ${opt.id === chosen.id ? 'Selected' : 'Select Option'}
                      </button>
                      <a href="${opt.linkUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-secondary">${opt.linkLabel}</a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="panel">
              <h3>Station / Airport to Hotel Transfer</h3>
              <p class="section-sub" style="margin-bottom:14px;">
                <strong>From:</strong> ${transfer.arrivalHub} → <strong>To:</strong> ${transfer.hotelArea}
                (Approx. <strong>${transfer.distanceKm} km</strong> · ~${transfer.estTimeMins} mins)
              </p>
              <div class="grid-3">
                ${transfer.modes.map((m) => `
                  <div class="activity-item">
                    <div>
                      <strong>${m.name}</strong>
                      <div style="font-size:0.84rem; color:var(--accent-secondary);">${m.range}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
              <div style="margin-top:14px;">
                <a href="${transfer.navUrl}" target="_blank" rel="noopener noreferrer" class="card-action">Open Transfer Route on OpenStreetMap <i data-lucide="external-link"></i></a>
              </div>
            </div>
          `;
        } else if (activeStep === 'stays') {
          const { stays, chosen } = YatraaHotels.ensureSelection(trip);
          bodyEl.innerHTML = `
            <div class="panel">
              <h3>Recommended Stays in ${dest.name} (${trip.nights} Night${trip.nights > 1 ? 's' : ''} · ${chosen.roomsNeeded} Room${chosen.roomsNeeded > 1 ? 's' : ''})</h3>
              <p class="section-sub" style="margin-bottom:18px;">Indicative nightly ranges grouped by Budget, Value-for-Money, and Premium tiers. Selecting a stay recalculates transfers and budget.</p>
              <div class="grid-3">
                ${stays.map((stay) => `
                  <div class="selectable-card ${stay.id === chosen.id ? 'selected' : ''}">
                    <div class="media-frame" style="border-radius:10px;">
                      ${YatraaImages.renderImg(stay.photoKey, { width: 700 })}
                      <span class="media-badge">${stay.tier} Stay</span>
                    </div>
                    <div class="dest-top">
                      <strong>${stay.name}</strong>
                    </div>
                    <div style="font-size:0.84rem; color:var(--text-secondary);">
                      <div><i data-lucide="map-pin"></i> ${stay.area} (${stay.distFromRailKm} km from hub)</div>
                    </div>
                    <div class="pill-list">
                      ${stay.facilities.map((f) => `<span class="pill-tag">${f}</span>`).join('')}
                    </div>
                    <div style="font-size:1.05rem; font-weight:700; color:var(--accent-secondary);">
                      ${YatraaUI.formatINR(stay.totalStayCost)} total <span class="data-tag est">EST</span>
                      <div style="font-size:0.78rem; font-weight:400; color:var(--text-secondary);">${YatraaUI.formatINR(stay.nightly)}/night × ${stay.nights} nights × ${stay.roomsNeeded} room(s)</div>
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
                      <button type="button" class="btn btn-xs ${stay.id === chosen.id ? '' : 'btn-secondary'}" data-select-hotel="${stay.id}">
                        ${stay.id === chosen.id ? 'Selected Stay' : 'Choose Stay'}
                      </button>
                      <a href="${stay.bookingUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-secondary">Search Hotels</a>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        } else if (activeStep === 'mobility') {
          const mob = breakdown.mobility;
          const links = YatraaAPI.buildBookingLinks(trip.origin, trip.destination, trip.departureDate);
          bodyEl.innerHTML = `
            <div class="panel">
              <h3>Local Transport &amp; Bike / Scooter Rental Calculator</h3>
              <p class="section-sub" style="margin-bottom:18px;">${dest.localMobilityTips}</p>
              <div class="grid-2" style="margin-bottom:20px;">
                ${YatraaRentals.MODES.map((m) => `
                  <div class="selectable-card ${m.id === mob.mode.id ? 'selected' : ''}">
                    <div class="dest-top">
                      <strong>${m.label}</strong>
                      <span class="data-tag est">${m.badge}</span>
                    </div>
                    <p style="font-size:0.86rem; color:var(--text-secondary);">${m.details}</p>
                    <div style="font-weight:600; color:var(--accent-warm);">
                      ${m.dailyRate > 0 ? `${YatraaUI.formatINR(m.dailyRate)}/day + ${YatraaUI.formatINR(m.fuelDaily)}/day fuel` : `${YatraaUI.formatINR(m.localTransitDailyPerPerson)}/person/day`}
                    </div>
                    <button type="button" class="btn btn-xs ${m.id === mob.mode.id ? '' : 'btn-secondary'}" data-select-mobility="${m.id}">
                      ${m.id === mob.mode.id ? 'Active Mode' : 'Use This Mode'}
                    </button>
                  </div>
                `).join('')}
              </div>

              ${mob.mode.dailyRate > 0 ? `
                <div class="panel-elevated" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px;">
                  <div>
                    <strong>Rental Duration Calculator (${mob.mode.label})</strong>
                    <p style="font-size:0.86rem; color:var(--text-secondary); margin-top:4px;">
                      ${mob.rentalDays} day(s) × ${YatraaUI.formatINR(mob.mode.dailyRate)} = <strong>${YatraaUI.formatINR(mob.rentalCost)}</strong> rental + <strong>${YatraaUI.formatINR(mob.fuelCost)}</strong> fuel.
                    </p>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <label for="rentalDaysInput" style="font-size:0.85rem;">Days:</label>
                    <input id="rentalDaysInput" type="number" min="1" max="${trip.days}" value="${mob.rentalDays}" style="width:74px; padding:8px 12px; border-radius:10px; background:var(--bg); border:1px solid var(--border-strong);">
                    <a href="${links.rentalSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-secondary">Search Local Rentals</a>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        } else if (activeStep === 'itinerary') {
          bodyEl.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
              <div>
                <h3>Location-Clustered Daily Itinerary</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">Nearby sights and meals grouped together with realistic buffers. Edit, remove, or add activities anytime.</p>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="regenerateItineraryBtn"><i data-lucide="refresh-cw"></i>Regenerate Itinerary</button>
            </div>
            ${breakdown.itinerary.map((day) => `
              <div class="day-block">
                <div class="day-header">
                  <div>
                    <span class="eyebrow" style="margin-bottom:2px;">Day ${day.dayNumber}</span>
                    <h3>${day.heading}</h3>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="pill-tag">Day Est: ${YatraaUI.formatINR(day.dayGroupCost)}</span>
                    <button type="button" class="btn btn-xs btn-secondary" data-add-activity="${day.dayNumber}">+ Add Activity</button>
                  </div>
                </div>
                <div class="activity-list">
                  ${day.items.map((item) => `
                    <div class="activity-item">
                      <div>
                        <div class="activity-time"><i data-lucide="clock"></i>${item.time} · ${item.duration} · ${item.mode}</div>
                        <div style="font-weight:600; margin:4px 0;">${item.title}</div>
                        <div style="font-size:0.82rem; color:var(--text-secondary);">Zone: ${item.location} · Est. ${YatraaUI.formatINR(item.costPerPerson)}/person</div>
                      </div>
                      <div style="display:flex; gap:8px; align-items:center;">
                        <a href="${item.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-secondary">Map</a>
                        <button type="button" class="btn btn-xs btn-secondary" data-remove-activity="${day.dayNumber}:${item.id}" aria-label="Remove activity">Remove</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          `;
        } else if (activeStep === 'food-map') {
          bodyEl.innerHTML = `
            <div id="plannerFoodContainer" class="panel" style="margin-bottom:22px;"></div>
            <div class="panel" style="margin-bottom:22px;" id="plannerWeatherContainer"></div>
            <div class="panel">
              <h3>Interactive Destination Map (${dest.name})</h3>
              <p class="section-sub" style="margin-bottom:14px;">Markers show arrival hub, clustered attractions, and local dining spots.</p>
              <div class="map-box" id="plannerMapBox"></div>
            </div>
          `;
          YatraaFood.renderFoodPanel('plannerFoodContainer', dest, false);
          YatraaWeather.renderWeatherWidget('plannerWeatherContainer', dest);
          YatraaMaps.renderDestinationMap('plannerMapBox', dest);
        }
      }

      renderBudgetSidebar(breakdown);
      YatraaUI.refreshIcons();
      bindPlannerEvents();
    }

    function renderBudgetSidebar(breakdown) {
      const side = document.getElementById('budgetSidebar');
      if (!side) return;

      const statusColor = breakdown.isOverBudget ? 'var(--danger)' : 'var(--success)';
      const statusText = breakdown.isOverBudget
        ? `Over budget by ${YatraaUI.formatINR(Math.abs(breakdown.remaining))}`
        : `${YatraaUI.formatINR(breakdown.remaining)} remaining`;

      side.innerHTML = `
        <div class="panel-elevated">
          <div class="dest-top">
            <h3>Live Budget Engine</h3>
            <span class="data-tag est">ESTIMATE</span>
          </div>
          <div style="margin:14px 0; padding:14px; border-radius:12px; background:rgba(8,11,18,0.6);">
            <div style="display:flex; justify-content:space-between; font-size:0.88rem; color:var(--text-secondary);">
              <span>Total User Budget</span>
              <strong style="color:var(--text-primary);">${YatraaUI.formatINR(breakdown.groupBudget)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.95rem; margin:8px 0;">
              <span>Estimated Trip Cost</span>
              <strong>${YatraaUI.formatINR(breakdown.estimatedTotal)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.88rem;">
              <span>Per Person (${trip.travellers})</span>
              <strong>${YatraaUI.formatINR(breakdown.perPersonExpense)}</strong>
            </div>
            <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border-subtle); font-weight:700; color:${statusColor};">
              ${statusText}
            </div>
          </div>

          ${trip.budgetOptimizationNote ? `<p style="font-size:0.8rem; color:var(--accent-warm); margin-bottom:12px;">${trip.budgetOptimizationNote}</p>` : ''}
          ${breakdown.isOverBudget ? `<p style="font-size:0.82rem; color:var(--danger); margin-bottom:12px;">Budget alert: Click "Auto-Fit Budget" above or switch to Budget Stay / Train / Public Transit.</p>` : ''}

          <div style="max-width:240px; margin:0 auto 14px;">
            <canvas id="budgetDonutChart" width="240" height="240"></canvas>
          </div>

          <div style="display:grid; gap:6px; font-size:0.82rem;">
            ${breakdown.categories.map((c) => `
              <div style="display:flex; justify-content:space-between; color:var(--text-secondary);">
                <span><i style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${c.color}; margin-right:6px;"></i>${c.label}</span>
                <strong style="color:var(--text-primary);">${YatraaUI.formatINR(c.amount)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const canvas = document.getElementById('budgetDonutChart');
      if (canvas && window.Chart) {
        if (budgetChartInstance) budgetChartInstance.destroy();
        budgetChartInstance = new Chart(canvas, {
          type: 'doughnut',
          data: {
            labels: breakdown.categories.map((c) => c.label),
            datasets: [{
              data: breakdown.categories.map((c) => c.amount),
              backgroundColor: breakdown.categories.map((c) => c.color),
              borderWidth: 0
            }]
          },
          options: {
            plugins: { legend: { display: false } },
            cutout: '64%'
          }
        });
      }
    }

    function bindPlannerEvents() {
      const tabsEl = document.getElementById('plannerStepTabs');
      if (tabsEl) {
        tabsEl.onclick = (e) => {
          const btn = e.target.closest('[data-step]');
          if (!btn) return;
          activeStep = btn.dataset.step;
          renderAll();
        };
      }

      document.querySelectorAll('[data-select-transport]').forEach((btn) => {
        btn.onclick = () => {
          YatraaStorage.saveActiveTrip({ selectedTransportId: btn.dataset.selectTransport });
          YatraaUI.showToast('Transport updated & budget recalculated.');
          renderAll();
        };
      });

      document.querySelectorAll('[data-select-hotel]').forEach((btn) => {
        btn.onclick = () => {
          YatraaStorage.saveActiveTrip({ selectedHotelId: btn.dataset.selectHotel });
          YatraaUI.showToast('Stay updated & transfer distance recalculated.');
          renderAll();
        };
      });

      document.querySelectorAll('[data-select-mobility]').forEach((btn) => {
        btn.onclick = () => {
          const modeId = btn.dataset.selectMobility;
          YatraaStorage.saveActiveTrip({
            rentalMode: modeId,
            rentalDays: modeId === 'public' ? 0 : Math.max(1, trip.days - 1)
          });
          YatraaUI.showToast('Local mobility updated.');
          renderAll();
        };
      });

      const rentalDaysInput = document.getElementById('rentalDaysInput');
      if (rentalDaysInput) {
        rentalDaysInput.onchange = () => {
          const val = Math.max(1, Math.min(trip.days, Number(rentalDaysInput.value) || 1));
          YatraaStorage.saveActiveTrip({ rentalDays: val });
          renderAll();
        };
      }

      const regenBtn = document.getElementById('regenerateItineraryBtn');
      if (regenBtn) {
        regenBtn.onclick = () => {
          const fresh = YatraaItinerary.generateDays(YatraaStorage.getActiveTrip());
          YatraaStorage.saveActiveTrip({ itinerary: fresh });
          YatraaUI.showToast('Itinerary regenerated.');
          renderAll();
        };
      }

      document.querySelectorAll('[data-remove-activity]').forEach((btn) => {
        btn.onclick = () => {
          const [dayNumStr, itemId] = btn.dataset.removeActivity.split(':');
          const dayNum = Number(dayNumStr);
          const current = YatraaStorage.getActiveTrip();
          const nextItin = current.itinerary.map((d) =>
            d.dayNumber === dayNum ? { ...d, items: d.items.filter((it) => it.id !== itemId) } : d
          );
          YatraaStorage.saveActiveTrip({ itinerary: nextItin });
          YatraaUI.showToast('Activity removed.');
          renderAll();
        };
      });

      document.querySelectorAll('[data-add-activity]').forEach((btn) => {
        btn.onclick = () => {
          const dayNum = Number(btn.dataset.addActivity);
          const title = prompt('Enter activity or café stop name:');
          if (!title || !title.trim()) return;
          const cost = Math.max(0, Number(prompt('Estimated cost per person (₹):', '150')) || 0);
          const current = YatraaStorage.getActiveTrip();
          const nextItin = current.itinerary.map((d) => {
            if (d.dayNumber !== dayNum) return d;
            return {
              ...d,
              items: [
                ...d.items,
                {
                  id: 'custom_' + Date.now(),
                  time: '05:30 PM (Custom)',
                  title: title.trim(),
                  location: current.destination,
                  duration: '1.5 hrs',
                  mode: 'Local Transit',
                  costPerPerson: cost,
                  mapUrl: YatraaAPI.buildBookingLinks().mapSearchUrl(`${title.trim()} ${current.destination}`)
                }
              ]
            };
          });
          YatraaStorage.saveActiveTrip({ itinerary: nextItin });
          YatraaUI.showToast('Custom activity added to Day ' + dayNum);
          renderAll();
        };
      });

      const optBtn = document.getElementById('optimizeBudgetBtn');
      if (optBtn) {
        optBtn.onclick = () => {
          const result = YatraaBudget.optimizeForBudget(YatraaStorage.getActiveTrip());
          YatraaStorage.saveActiveTrip({
            ...result.trip,
            itinerary: result.breakdown.itinerary,
            budgetBreakdown: result.breakdown,
            budgetOptimizationNote: result.changes.length
              ? 'Budget Optimizer applied: ' + result.changes.join(' ')
              : result.feasible
                ? 'Your current plan already fits comfortably within your budget.'
                : 'Even at minimum budget tiers, this trip exceeds your budget. Consider increasing budget, shortening duration, or picking a closer destination.'
          });
          YatraaUI.showToast(result.feasible ? 'Plan optimized for your budget!' : 'Budget too tight — see recommendations.');
          renderAll();
        };
      }

      const saveBtn = document.getElementById('saveTripBtn');
      if (saveBtn) {
        saveBtn.onclick = () => {
          const latest = YatraaStorage.getActiveTrip();
          YatraaStorage.saveTripToCollection(latest);
          YatraaUI.showToast('Trip saved to My Trips!');
        };
      }
    }

    renderAll();
  }

  function initTripDetailsPage() {
    const root = document.getElementById('tripDetailsRoot');
    if (!root) return;

    const trip = YatraaStorage.getActiveTrip();
    if (!trip.origin || !trip.destination) {
      root.innerHTML = `<div class="panel" style="text-align:center;"><h3>No active trip found</h3><p class="section-sub" style="margin:10px auto 20px;">Start by entering your route and budget on the homepage or planner.</p><a href="index.html" class="btn">Start Planning</a></div>`;
      return;
    }

    const breakdown = YatraaBudget.calculateBreakdown(trip);
    const dest = YatraaData.findDestination(trip.destination);

    root.innerHTML = `
      <div class="section-header">
        <div>
          <p class="eyebrow"><i data-lucide="file-check-2"></i>Complete Connected Roadmap</p>
          <h1>${trip.origin} → ${trip.destination}</h1>
          <p class="section-sub">${trip.departureDate} to ${trip.returnDate} (${trip.days} Days / ${trip.nights} Nights) · ${trip.travellers} Travellers</p>
        </div>
        <div class="no-print" style="display:flex; gap:10px; flex-wrap:wrap;">
          <a href="planner.html" class="btn btn-secondary btn-sm">Edit in Planner</a>
          <button type="button" class="btn btn-secondary btn-sm" id="saveFromDetailsBtn">Save to My Trips</button>
          <button type="button" class="btn btn-sm" onclick="window.print()"><i data-lucide="printer"></i>Print / Save PDF</button>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:24px;">
        <div class="panel">
          <span class="field-label">Intercity Transport</span>
          <h3 style="margin-top:6px;">${breakdown.transport.title}</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary); margin-top:4px;">${breakdown.transport.boardingPoint} → ${breakdown.transport.arrivalPoint}</p>
          <strong style="color:var(--accent-warm);">${YatraaUI.formatINR(breakdown.transport.roundTripGroupTotal)} (Round-Trip Est.)</strong>
        </div>
        <div class="panel">
          <span class="field-label">Selected Stay &amp; Transfer</span>
          <h3 style="margin-top:6px;">${breakdown.hotel.name}</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary); margin-top:4px;">${breakdown.hotel.area} · ${breakdown.transfer.distanceKm} km from hub</p>
          <strong style="color:var(--accent-secondary);">${YatraaUI.formatINR(breakdown.hotel.totalStayCost)} (${trip.nights} nights)</strong>
        </div>
        <div class="panel">
          <span class="field-label">Budget Status</span>
          <h3 style="margin-top:6px;">${YatraaUI.formatINR(breakdown.estimatedTotal)} / ${YatraaUI.formatINR(breakdown.groupBudget)}</h3>
          <p style="font-size:0.86rem; color:${breakdown.isOverBudget ? 'var(--danger)' : 'var(--success)'}; margin-top:4px;">
            ${breakdown.isOverBudget ? 'Over budget by ' + YatraaUI.formatINR(Math.abs(breakdown.remaining)) : YatraaUI.formatINR(breakdown.remaining) + ' remaining'}
          </p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="panel" id="detailsWeatherBox"></div>
        <div class="panel">
          <h3>Category Expense Breakdown</h3>
          <div style="display:grid; gap:8px; margin-top:14px; font-size:0.88rem;">
            ${breakdown.categories.map((c) => `
              <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-subtle); padding-bottom:6px;">
                <span>${c.label}</span>
                <strong>${YatraaUI.formatINR(c.amount)}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      ${breakdown.itinerary.map((day) => `
        <div class="day-block">
          <div class="day-header">
            <div><span class="eyebrow" style="margin-bottom:2px;">Day ${day.dayNumber}</span><h3>${day.heading}</h3></div>
            <span class="pill-tag">Est. ${YatraaUI.formatINR(day.dayGroupCost)}</span>
          </div>
          <div class="activity-list">
            ${day.items.map((it) => `
              <div class="activity-item">
                <div>
                  <div class="activity-time">${it.time} · ${it.duration}</div>
                  <strong>${it.title}</strong>
                  <div style="font-size:0.82rem; color:var(--text-secondary);">${it.location} · ${YatraaUI.formatINR(it.costPerPerson)}/person</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    `;

    YatraaUI.refreshIcons();
    YatraaWeather.renderWeatherWidget('detailsWeatherBox', dest);

    const saveBtn = document.getElementById('saveFromDetailsBtn');
    if (saveBtn) {
      saveBtn.onclick = () => {
        YatraaStorage.saveTripToCollection(trip);
        YatraaUI.showToast('Saved to My Trips!');
      };
    }
  }

  function initSavedTripsPage() {
    const root = document.getElementById('savedTripsRoot');
    if (!root) return;

    function render() {
      const trips = YatraaStorage.getSavedTrips();
      if (!trips.length) {
        root.innerHTML = `<div class="panel" style="text-align:center;"><h3>No saved trips yet</h3><p class="section-sub" style="margin:10px auto 20px;">Create a travel roadmap in the planner and click "Save Trip" to store it locally in your browser.</p><a href="planner.html" class="btn">Create a Trip</a></div>`;
        return;
      }

      root.innerHTML = `<div class="grid-3">
        ${trips.map((t) => `
          <article class="panel" style="display:flex; flex-direction:column; gap:12px;">
            <div class="dest-top">
              <h3>${t.origin} → ${t.destination}</h3>
              <span class="data-tag cur">${t.days}D/${t.nights}N</span>
            </div>
            <p style="font-size:0.88rem; color:var(--text-secondary);">Dates: ${t.departureDate} to ${t.returnDate} · ${t.travellers} Travellers</p>
            <div style="font-weight:700; color:var(--accent-warm);">Budget: ${YatraaUI.formatINR(t.groupBudgetTotal)}</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
              <button type="button" class="btn btn-xs" data-load-trip="${t.id}">Open Roadmap</button>
              <button type="button" class="btn btn-xs btn-secondary" data-delete-trip="${t.id}">Delete</button>
            </div>
          </article>
        `).join('')}
      </div>`;

      root.querySelectorAll('[data-load-trip]').forEach((btn) => {
        btn.onclick = () => {
          const match = YatraaStorage.getSavedTrips().find((x) => x.id === btn.dataset.loadTrip);
          if (match) {
            YatraaStorage.saveActiveTrip(match);
            window.location.href = 'trip-details.html';
          }
        };
      });

      root.querySelectorAll('[data-delete-trip]').forEach((btn) => {
        btn.onclick = () => {
          YatraaStorage.deleteSavedTrip(btn.dataset.deleteTrip);
          YatraaUI.showToast('Saved trip deleted.');
          render();
        };
      });
    }

    render();
  }

  function initAuthPages() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = YatraaAuth.login(loginForm.email.value, loginForm.password.value);
        if (!res.ok) {
          document.getElementById('authError').textContent = res.error;
          return;
        }
        window.location.href = 'profile.html';
      });

      const demoBtn = document.getElementById('demoLoginBtn');
      if (demoBtn) {
        demoBtn.onclick = () => {
          YatraaAuth.loginDemo();
          window.location.href = 'profile.html';
        };
      }
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
      signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = YatraaAuth.signup(
          signupForm.name.value,
          signupForm.email.value,
          signupForm.password.value,
          signupForm.homeCity.value
        );
        if (!res.ok) {
          document.getElementById('authError').textContent = res.error;
          return;
        }
        window.location.href = 'profile.html';
      });
    }

    const profileRoot = document.getElementById('profileRoot');
    if (profileRoot) {
      const session = YatraaStorage.getSession();
      if (!session) {
        profileRoot.innerHTML = `<div class="panel" style="text-align:center;"><h3>You are not signed in</h3><p class="section-sub" style="margin:10px auto 20px;">Sign in with your demo account or create a local profile.</p><a href="login.html" class="btn">Go to Login</a></div>`;
        return;
      }
      const savedCount = YatraaStorage.getSavedTrips().length;
      profileRoot.innerHTML = `
        <div class="panel" style="max-width:640px;">
          <span class="data-tag cur">Demo LocalStorage Profile</span>
          <h2 style="margin:10px 0 6px;">${session.name}</h2>
          <p style="color:var(--text-secondary);">${session.email} · Home City: <strong>${session.homeCity || 'Bhopal'}</strong></p>
          <p style="margin:16px 0; color:var(--text-secondary);">Saved Trips in Browser: <strong>${savedCount}</strong></p>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a href="saved-trips.html" class="btn btn-sm">View My Trips</a>
            <a href="planner.html" class="btn btn-secondary btn-sm">Open Trip Planner</a>
            <button type="button" class="btn btn-secondary btn-sm" id="logoutBtn">Logout</button>
          </div>
        </div>
      `;
      document.getElementById('logoutBtn').onclick = () => {
        YatraaAuth.logout();
        window.location.href = 'index.html';
      };
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const pageKey = document.body.dataset.page || 'home';
    YatraaNav.renderHeader(pageKey);
    YatraaNav.renderFooter();

    initHomePage();
    YatraaTripForm.init();
    YatraaDestinations.initExplorePage();
    YatraaDestinations.initDestinationDetailPage();
    initPlannerWorkspace();
    initTripDetailsPage();
    initSavedTripsPage();
    initAuthPages();
    YatraaUI.refreshIcons();
  });
})();
