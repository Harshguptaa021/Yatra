window.YatraaHotels = (function () {
  function getStaysForTrip(trip) {
    const dest = YatraaData.findDestination(trip.destination);
    const nights = Math.max(1, Number(trip.nights) || 2);
    const pax = Math.max(1, Number(trip.travellers) || 1);
    const roomsNeeded = Math.max(1, Math.ceil(pax / 2));
    const links = YatraaAPI.buildBookingLinks(trip.origin, trip.destination, trip.departureDate);

    return dest.hotels.map((h) => ({
      ...h,
      nights,
      roomsNeeded,
      totalStayCost: h.nightly * nights * roomsNeeded,
      bookingUrl: links.hotelSearchUrl
    }));
  }

  function getStationTransfer(trip, chosenTransport, chosenHotel) {
    const dist = chosenHotel ? chosenHotel.distFromRailKm : 3.0;
    const arrivalHub = chosenTransport ? chosenTransport.arrivalPoint : 'Arrival Station / Bus Stand';
    const hotelArea = chosenHotel ? `${chosenHotel.name} (${chosenHotel.area})` : 'Selected Hotel';
    const estOneWay = Math.max(120, Math.round(dist * 45));

    return {
      arrivalHub,
      hotelArea,
      distanceKm: dist,
      estTimeMins: Math.max(10, Math.round(dist * 3.5)),
      modes: [
        { name: 'Prepaid Auto / E-Rickshaw', range: `₹${Math.max(80, estOneWay - 50)}–₹${estOneWay + 40} (ESTIMATE)` },
        { name: 'App Cab / Local Taxi', range: `₹${estOneWay + 60}–₹${estOneWay + 180} (ESTIMATE)` },
        { name: 'City Bus / Shared Shuttle', range: '₹20–₹60 per person (ESTIMATE)' }
      ],
      roundTripTransferCost: estOneWay * 2,
      navUrl: YatraaAPI.buildBookingLinks().mapSearchUrl(`${arrivalHub} to ${hotelArea}`)
    };
  }

  function ensureSelection(trip) {
    const stays = getStaysForTrip(trip);
    const chosen = stays.find((s) => s.id === trip.selectedHotelId) || stays[1] || stays[0];
    return { stays, chosen };
  }

  return {
    getStaysForTrip,
    getStationTransfer,
    ensureSelection
  };
})();
