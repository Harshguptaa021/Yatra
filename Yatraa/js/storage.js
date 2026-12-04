window.YatraaStorage = (function () {
  const KEYS = {
    ACTIVE_TRIP: 'yatraa_active_trip',
    SAVED_TRIPS: 'yatraa_saved_trips',
    SESSION: 'yatraa_session',
    USERS: 'yatraa_users',
    CACHE: 'yatraa_api_cache'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      console.warn('YatraaStorage read error:', key, err);
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn('YatraaStorage write error:', key, err);
      return false;
    }
  }

  function getDefaultTripState() {
    return {
      id: null,
      origin: '',
      destination: '',
      destinationSlug: '',
      departureDate: '',
      returnDate: '',
      nights: 0,
      days: 0,
      travellers: 2,
      budgetInput: 0,
      budgetScope: 'group',
      groupBudgetTotal: 0,
      perPersonBudget: 0,
      preferences: ['Nature', 'Culture', 'Food'],
      travelClass: '3AC',
      accommodationType: 'Value Hotel',
      localTransportPref: 'Mixed Transport',
      selectedTransportId: null,
      selectedTransport: null,
      selectedTransfer: null,
      selectedHotelId: null,
      selectedHotel: null,
      rentalMode: 'public',
      rentalDays: 0,
      rentalDailyRate: 0,
      fuelDailyRate: 0,
      itinerary: [],
      budgetBreakdown: null,
      budgetOptimizationNote: '',
      updatedAt: null
    };
  }

  function getActiveTrip() {
    const saved = readJSON(KEYS.ACTIVE_TRIP, null);
    return saved ? { ...getDefaultTripState(), ...saved } : getDefaultTripState();
  }

  function saveActiveTrip(partialOrFull) {
    const current = getActiveTrip();
    const next = {
      ...current,
      ...partialOrFull,
      updatedAt: new Date().toISOString()
    };
    writeJSON(KEYS.ACTIVE_TRIP, next);
    return next;
  }

  function getSavedTrips() {
    return readJSON(KEYS.SAVED_TRIPS, []);
  }

  function saveTripToCollection(trip) {
    const list = getSavedTrips();
    const copy = JSON.parse(JSON.stringify(trip));
    if (!copy.id) copy.id = 'trip_' + Date.now();
    copy.savedAt = new Date().toISOString();
    const idx = list.findIndex((item) => item.id === copy.id);
    if (idx >= 0) list[idx] = copy;
    else list.unshift(copy);
    writeJSON(KEYS.SAVED_TRIPS, list);
    return copy;
  }

  function deleteSavedTrip(id) {
    const next = getSavedTrips().filter((t) => t.id !== id);
    writeJSON(KEYS.SAVED_TRIPS, next);
    return next;
  }

  function getSession() {
    return readJSON(KEYS.SESSION, null);
  }

  function setSession(userObj) {
    if (!userObj) localStorage.removeItem(KEYS.SESSION);
    else writeJSON(KEYS.SESSION, userObj);
  }

  function getUsers() {
    return readJSON(KEYS.USERS, []);
  }

  function saveUsers(users) {
    writeJSON(KEYS.USERS, users);
  }

  function getCache(cacheKey) {
    const all = readJSON(KEYS.CACHE, {});
    const item = all[cacheKey];
    if (!item) return null;
    if (Date.now() - item.ts > 3600000) return null;
    return item.data;
  }

  function setCache(cacheKey, data) {
    const all = readJSON(KEYS.CACHE, {});
    all[cacheKey] = { ts: Date.now(), data };
    writeJSON(KEYS.CACHE, all);
  }

  return {
    KEYS,
    getDefaultTripState,
    getActiveTrip,
    saveActiveTrip,
    getSavedTrips,
    saveTripToCollection,
    deleteSavedTrip,
    getSession,
    setSession,
    getUsers,
    saveUsers,
    getCache,
    setCache
  };
})();
