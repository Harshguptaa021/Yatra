window.YatraaAPI = (function () {
  function buildBookingLinks(origin, destination, depDate) {
    const o = encodeURIComponent(origin || 'Bhopal');
    const d = encodeURIComponent(destination || 'Jaipur');
    const dateStr = encodeURIComponent(depDate || '');

    return {
      trainSearchUrl: `https://www.irctc.co.in/nget/train-search`,
      railInfoUrl: `https://enquiry.indianrail.gov.in/`,
      busSearchUrl: `https://www.redbus.in/bus-tickets/${(origin || 'bhopal').toLowerCase().replace(/\s+/g, '-')}-to-${(destination || 'jaipur').toLowerCase().replace(/\s+/g, '-')}`,
      flightSearchUrl: `https://www.google.com/travel/flights?q=Flights+from+${o}+to+${d}+on+${dateStr}`,
      hotelSearchUrl: `https://www.google.com/travel/hotels/${d}`,
      rentalSearchUrl: `https://www.google.com/search?q=bike+and+scooter+rental+in+${d}`,
      mapSearchUrl: (query) => `https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`
    };
  }

  async function fetchWeather(lat, lon) {
    const key = `weather_${lat.toFixed(2)}_${lon.toFixed(2)}`;
    const cached = YatraaStorage.getCache(key);
    if (cached) return { source: 'LIVE', data: cached };

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather status ' + res.status);
      const data = await res.json();
      YatraaStorage.setCache(key, data);
      return { source: 'LIVE', data };
    } catch (err) {
      return { source: 'UNAVAILABLE', data: null, error: err.message };
    }
  }

  return {
    buildBookingLinks,
    fetchWeather
  };
})();
