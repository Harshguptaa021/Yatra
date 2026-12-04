window.YatraaRentals = (function () {
  const MODES = [
    {
      id: 'public',
      label: 'Public Transit + Walking + Autos',
      dailyRate: 0,
      fuelDaily: 0,
      localTransitDailyPerPerson: 220,
      badge: 'ESTIMATE',
      details: 'Uses local buses, e-rickshaws, shared jeeps, and short walks. Best for tight budgets.'
    },
    {
      id: 'scooter',
      label: 'Scooter Rental (Activa / 110cc)',
      dailyRate: 500,
      fuelDaily: 200,
      localTransitDailyPerPerson: 60,
      badge: 'ESTIMATE',
      details: 'Indicative ₹500/day + fuel. Verify valid 2-wheeler licence, ISI helmets, deposit & insurance with local vendor.'
    },
    {
      id: 'bike',
      label: 'Touring Bike Rental (150cc–350cc)',
      dailyRate: 950,
      fuelDaily: 320,
      localTransitDailyPerPerson: 60,
      badge: 'ESTIMATE',
      details: 'Ideal for hill circuits & coastal stretches. Verify DL, refundable deposit & vehicle condition before pickup.'
    },
    {
      id: 'cab',
      label: 'Dedicated Local Cab / Gypsy',
      dailyRate: 2400,
      fuelDaily: 0,
      localTransitDailyPerPerson: 0,
      badge: 'ESTIMATE',
      details: 'Door-to-door chauffeur cab or forest Gypsy circuit for families and groups.'
    }
  ];

  function computeMobilityCost(trip) {
    const mode = MODES.find((m) => m.id === (trip.rentalMode || 'public')) || MODES[0];
    const days = Math.max(1, Number(trip.days) || 3);
    const pax = Math.max(1, Number(trip.travellers) || 1);
    const rentalDays = trip.rentalMode === 'public' ? 0 : Math.max(1, Math.min(days, Number(trip.rentalDays) || Math.max(1, days - 1)));

    const rentalCost = mode.dailyRate * rentalDays;
    const fuelCost = mode.fuelDaily * rentalDays;
    const localTransitCost = mode.localTransitDailyPerPerson * days * pax;

    return {
      mode,
      rentalDays,
      rentalCost,
      fuelCost,
      localTransitCost,
      totalMobilityCost: rentalCost + fuelCost + localTransitCost
    };
  }

  return {
    MODES,
    computeMobilityCost
  };
})();
