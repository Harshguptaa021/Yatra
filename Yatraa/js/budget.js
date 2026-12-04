window.YatraaBudget = (function () {
  function calculateBreakdown(trip) {
    const pax = Math.max(1, Number(trip.travellers) || 1);
    const days = Math.max(2, Number(trip.days) || 3);
    const groupBudget = Number(trip.groupBudgetTotal) || 15000;

    const { chosen: transport } = YatraaTransport.ensureSelection(trip);
    const { chosen: hotel } = YatraaHotels.ensureSelection(trip);
    const transfer = YatraaHotels.getStationTransfer(trip, transport, hotel);
    const mobility = YatraaRentals.computeMobilityCost(trip);
    const itinerary = (trip.itinerary && trip.itinerary.length === days)
      ? trip.itinerary
      : YatraaItinerary.generateDays(trip);

    const outboundTransport = Math.round(transport.roundTripGroupTotal / 2);
    const returnTransport = transport.roundTripGroupTotal - outboundTransport;
    const accommodation = hotel.totalStayCost;
    const localTransport = transfer.roundTripTransferCost + mobility.localTransitCost;
    const bikeRental = mobility.rentalCost;
    const fuel = mobility.fuelCost;

    let food = 0;
    let sightseeing = 0;
    itinerary.forEach((day) => {
      day.items.forEach((item) => {
        const lineTotal = (Number(item.costPerPerson) || 0) * pax;
        if (/breakfast|lunch|dinner|cafe|thali/i.test(item.title)) food += lineTotal;
        else sightseeing += lineTotal;
      });
    });

    const miscellaneous = Math.round(days * pax * 120);
    const emergencyReserve = Math.round(groupBudget * 0.08);

    const categories = [
      { key: 'outboundTransport', label: 'Outbound Transport', amount: outboundTransport, color: '#9B7BFF' },
      { key: 'returnTransport', label: 'Return Transport', amount: returnTransport, color: '#7C5CE6' },
      { key: 'accommodation', label: 'Accommodation', amount: accommodation, color: '#43C7F2' },
      { key: 'localTransport', label: 'Local & Station Transfers', amount: localTransport, color: '#38BDF8' },
      { key: 'bikeRental', label: 'Bike / Scooter Rental', amount: bikeRental, color: '#F5B95F' },
      { key: 'fuel', label: 'Fuel Estimate', amount: fuel, color: '#FBBF24' },
      { key: 'food', label: 'Food & Cafes', amount: food, color: '#34D399' },
      { key: 'sightseeing', label: 'Sightseeing & Entry Fees', amount: sightseeing, color: '#60A5FA' },
      { key: 'miscellaneous', label: 'Miscellaneous', amount: miscellaneous, color: '#A78BFA' },
      { key: 'emergencyReserve', label: 'Emergency Reserve (8%)', amount: emergencyReserve, color: '#F472B6' }
    ];

    const estimatedTotal = categories.reduce((sum, c) => sum + c.amount, 0);
    const remaining = groupBudget - estimatedTotal;
    const perPersonExpense = estimatedTotal / pax;

    return {
      groupBudget,
      estimatedTotal,
      remaining,
      perPersonExpense,
      isOverBudget: remaining < 0,
      categories,
      transport,
      hotel,
      transfer,
      mobility,
      itinerary
    };
  }

  function optimizeForBudget(trip) {
    let working = { ...trip };
    const changes = [];
    let breakdown = calculateBreakdown(working);

    if (!breakdown.isOverBudget) {
      return { trip: working, breakdown, changes, feasible: true };
    }

    // Step 1: Switch flight to train
    if (working.selectedTransportId === 'flight-std') {
      working.selectedTransportId = 'train-std';
      changes.push('Switched from Flight to Express Train to preserve round-trip budget.');
      breakdown = calculateBreakdown(working);
    }

    // Step 2: Downgrade expensive rentals to public transit
    if (breakdown.isOverBudget && working.rentalMode && working.rentalMode !== 'public') {
      working.rentalMode = 'public';
      working.rentalDays = 0;
      changes.push('Switched local mobility to public buses, e-rickshaws & walking.');
      breakdown = calculateBreakdown(working);
    }

    // Step 3: Shift hotel to Budget tier
    const stays = YatraaHotels.getStaysForTrip(working);
    const budgetStay = stays.find((s) => s.tier === 'Budget') || stays[0];
    if (breakdown.isOverBudget && budgetStay && working.selectedHotelId !== budgetStay.id) {
      working.selectedHotelId = budgetStay.id;
      changes.push(`Selected Budget stay (${budgetStay.name}) to lower nightly accommodation cost.`);
      breakdown = calculateBreakdown(working);
    }

    // Step 4: Trim optional paid sightseeing/dining costs by 25%
    if (breakdown.isOverBudget && breakdown.itinerary) {
      working.itinerary = breakdown.itinerary.map((day) => ({
        ...day,
        items: day.items.map((it) => ({
          ...it,
          costPerPerson: /return|arrive/i.test(it.title) ? it.costPerPerson : Math.round(it.costPerPerson * 0.72)
        }))
      }));
      changes.push('Switched to budget street/thali dining and free viewpoints while keeping return transport intact.');
      breakdown = calculateBreakdown(working);
    }

    return {
      trip: working,
      breakdown,
      changes,
      feasible: !breakdown.isOverBudget
    };
  }

  return {
    calculateBreakdown,
    optimizeForBudget
  };
})();
