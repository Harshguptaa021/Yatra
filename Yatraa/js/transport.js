window.YatraaTransport = (function () {
  function getOptionsForTrip(trip) {
    const dest = YatraaData.findDestination(trip.destination);
    const pax = Math.max(1, Number(trip.travellers) || 1);
    const links = YatraaAPI.buildBookingLinks(trip.origin, trip.destination, trip.departureDate);

    // Indicative per-person one-way fares (clearly marked ESTIMATE; never fabricated live schedules)
    const isHillOrRemote = ['manali', 'kasol', 'darjeeling', 'munnar', 'srinagar', 'mcleod-ganj', 'pachmarhi'].includes(dest.slug);
    const trainPerPerson = isHillOrRemote ? 780 : 920;
    const busPerPerson = isHillOrRemote ? 1150 : 850;
    const flightPerPerson = 4200;

    return [
      {
        id: 'train-std',
        mode: 'Train',
        icon: 'train-front',
        title: `Express / Mail Train (${trip.travelClass || '3AC / Sleeper'})`,
        boardingPoint: `${trip.origin || 'Origin'} Railway Station`,
        arrivalPoint: dest.hubs.rail,
        durationLabel: isHillOrRemote ? 'Overnight + last-mile hill road (verify schedule)' : 'Approx. 8–14 hrs (verify schedule)',
        perPersonOneWay: trainPerPerson,
        roundTripGroupTotal: trainPerPerson * 2 * pax,
        badge: 'ESTIMATE',
        note: 'Indicative fare range. Check live train numbers, timings & seat availability on IRCTC / NTES.',
        linkLabel: 'Check Trains on IRCTC',
        linkUrl: links.trainSearchUrl
      },
      {
        id: 'bus-ac',
        mode: 'Bus',
        icon: 'bus',
        title: 'AC Sleeper / Volvo Intercity Coach',
        boardingPoint: `${trip.origin || 'Origin'} ISBT / Boarding Point`,
        arrivalPoint: dest.hubs.bus,
        durationLabel: 'Overnight highway coach (verify operator)',
        perPersonOneWay: busPerPerson,
        roundTripGroupTotal: busPerPerson * 2 * pax,
        badge: 'ESTIMATE',
        note: 'Direct connectivity to hill stations and towns without railheads. Verify operator & boarding point.',
        linkLabel: 'Search Buses on redBus',
        linkUrl: links.busSearchUrl
      },
      {
        id: 'flight-std',
        mode: 'Flight',
        icon: 'plane',
        title: 'Economy Domestic Flight + Airport Transfer',
        boardingPoint: `${trip.origin || 'Origin'} Airport`,
        arrivalPoint: dest.hubs.air,
        durationLabel: '1.5–3 hrs air time + airport road transfer',
        perPersonOneWay: flightPerPerson,
        roundTripGroupTotal: flightPerPerson * 2 * pax,
        badge: 'ESTIMATE',
        note: 'Fastest option when budget allows. Verify live airline fares and baggage rules.',
        linkLabel: 'Compare Flights',
        linkUrl: links.flightSearchUrl
      }
    ];
  }

  function ensureSelection(trip) {
    const options = getOptionsForTrip(trip);
    const chosen = options.find((o) => o.id === trip.selectedTransportId) || options[0];
    return { options, chosen };
  }

  return {
    getOptionsForTrip,
    ensureSelection
  };
})();
