window.YatraaData = (function () {
  const INDIAN_CITIES = [
    'Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Satna', 'Rewa', 'Ratlam', 'Katni', 'Itarsi',
    'Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
    'Nagpur', 'Surat', 'Kanpur', 'Patna', 'Vadodara', 'Agra', 'Nashik', 'Varanasi', 'Srinagar', 'Amritsar',
    'Prayagraj', 'Ranchi', 'Coimbatore', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur', 'Kota', 'Guwahati',
    'Chandigarh', 'Mysuru', 'Bhubaneswar', 'Thiruvananthapuram', 'Kochi', 'Dehradun', 'Ajmer', 'Siliguri',
    'Jhansi', 'Jammu', 'Udaipur', 'Haridwar', 'Shimla', 'Panaji', 'Puducherry', 'Gurugram', 'Mathura', 'Bilaspur'
  ];

  // Complete 20 Indian destinations with coordinates, hubs, stays, food, and location-clustered attractions
  const DESTINATIONS = [
    {
      slug: 'jaipur',
      name: 'Jaipur',
      state: 'Rajasthan',
      lat: 26.9124,
      lon: 75.7873,
      intro: 'Pink sandstone palaces, Amber Fort ridges, and vibrant Johari bazaars.',
      overview: 'Rajasthan’s capital blends Mughal-Rajput fort architecture, bustling walled-city bazaars, and rooftop thali culture within compact sightseeing clusters.',
      dailyEstimate: 2200,
      bestSeason: 'Oct – Mar',
      duration: '3–4 days',
      tags: ['culture', 'historical', 'budget'],
      hubs: {
        rail: 'Jaipur Junction (JP)',
        bus: 'Sindhi Camp Bus Stand',
        air: 'Jaipur International Airport (JAI)'
      },
      localMobilityTips: 'Metro Pink Line, e-rickshaws inside the Walled City, app cabs for Amber Fort, and two-wheeler rentals near MI Road.',
      tips: [
        'Start Amber Fort by 8:00 AM before tour buses arrive and midday heat builds.',
        'Carry modest attire for temple visits and light cottons even in winter afternoons.',
        'Keep cash handy for Johari & Bapu Bazaar street food stalls.'
      ],
      hotels: [
        { id: 'jai-h1', tier: 'Budget', name: 'Zostel / Walled City Backpacker Stay', area: 'MI Road / Bani Park', nightly: 950, distFromRailKm: 2.4, facilities: ['Wi-Fi', 'Common Lounge', 'Lockers'], photoKey: 'jaipur' },
        { id: 'jai-h2', tier: 'Value', name: 'Heritage Courtyard Boutique Hotel', area: 'Bani Park', nightly: 2400, distFromRailKm: 2.1, facilities: ['Breakfast', 'AC Rooms', 'Courtyard'], photoKey: 'jaipur' },
        { id: 'jai-h3', tier: 'Premium', name: 'Nahargarh View Haveli & Spa', area: 'Civil Lines', nightly: 5600, distFromRailKm: 3.5, facilities: ['Pool', 'Rooftop Dining', 'Concierge'], photoKey: 'jaipur' }
      ],
      food: [
        { name: 'Rawat Mishtan Bhandar', meal: 'Breakfast', dish: 'Pyaaz Kachori & Mirchi Bada', area: 'Station Road', priceRange: '₹120–₹250', veg: true, lat: 26.9212, lon: 75.7924 },
        { name: 'Lassiwala (MI Road)', meal: 'Snack', dish: 'Kulhad Sweet & Salted Lassi', area: 'MI Road', priceRange: '₹60–₹100', veg: true, lat: 26.9158, lon: 75.8124 },
        { name: 'Thali & More', meal: 'Lunch', dish: 'Rajasthani Dal Baati Churma Thali', area: 'C-Scheme', priceRange: '₹350–₹550', veg: true, lat: 26.9065, lon: 75.7988 },
        { name: 'Chokhi Dhani / Traditional Village Dinner', meal: 'Dinner', dish: 'Bajra Roti, Ker Sangri & Gatte', area: 'Tonk Road', priceRange: '₹700–₹950', veg: true, lat: 26.7689, lon: 75.8364 }
      ],
      attractions: [
        { name: 'Amber Fort & Maota Lake', cluster: 'North Amer', duration: '2.5 hrs', entryFee: 100, cost: 150, lat: 26.9855, lon: 75.8513, type: 'Historical' },
        { name: 'Jal Mahal Promenade', cluster: 'North Amer', duration: '45 mins', entryFee: 0, cost: 50, lat: 26.9535, lon: 75.8462, type: 'Photography' },
        { name: 'Nahargarh Fort Sunset Point', cluster: 'North Amer', duration: '2 hrs', entryFee: 50, cost: 120, lat: 26.9373, lon: 75.8155, type: 'Nature' },
        { name: 'Hawa Mahal & Johari Bazaar', cluster: 'Walled City', duration: '2 hrs', entryFee: 50, cost: 200, lat: 26.9239, lon: 75.8267, type: 'Culture' },
        { name: 'City Palace & Jantar Mantar', cluster: 'Walled City', duration: '2.5 hrs', entryFee: 200, cost: 250, lat: 26.9258, lon: 75.8237, type: 'Historical' },
        { name: 'Albert Hall Museum & Masala Chowk', cluster: 'South Central', duration: '2 hrs', entryFee: 40, cost: 220, lat: 26.9116, lon: 75.8194, type: 'Food' }
      ]
    },
    {
      slug: 'pachmarhi',
      name: 'Pachmarhi',
      state: 'Madhya Pradesh',
      lat: 22.4674,
      lon: 78.4346,
      intro: 'Satpura’s green queen with Bee Falls, Dhoopgarh sunsets, and forest caves.',
      overview: 'Set inside the Satpura Biosphere Reserve, Pachmarhi offers misty plateaus, sandstone caves, forest waterfalls, and the highest sunset point in central India.',
      dailyEstimate: 1900,
      bestSeason: 'Oct – Jun',
      duration: '2–3 days',
      tags: ['mountains', 'nature', 'budget', 'relaxation'],
      hubs: {
        rail: 'Pipariya Railway Station (PPI — 52 km uphill)',
        bus: 'Pachmarhi Cantt Bus Stand',
        air: 'Raja Bhoj Airport, Bhopal (BHO — 210 km)'
      },
      localMobilityTips: 'Forest-permitted Gypsy jeeps are mandatory for Bee Falls, Dhoopgarh, and Bison Lodge zones; bicycles and scooters work well inside town.',
      tips: [
        'Book MP Forest entry permits early at Bison Lodge gate for Gypsy sightseeing circuits.',
        'Carry good-grip walking shoes for steep stone steps down to Bee Falls.',
        'Bring a light fleece jacket even in October–March for chilly Dhoopgarh evenings.'
      ],
      hotels: [
        { id: 'pac-h1', tier: 'Budget', name: 'Satpura Valley Homestay', area: 'Subhash Chowk', nightly: 1100, distFromRailKm: 1.2, facilities: ['Hot Water', 'Parking', 'Home Meals'], photoKey: 'pachmarhi' },
        { id: 'pac-h2', tier: 'Value', name: 'MPT Champak Bungalow / Forest Lodge', area: 'Cantonment Zone', nightly: 2600, distFromRailKm: 1.8, facilities: ['Garden', 'Restaurant', 'Bonfire'], photoKey: 'pachmarhi' },
        { id: 'pac-h3', tier: 'Premium', name: 'Satpura Retreat Heritage Resort', area: 'Near Bison Lodge', nightly: 4800, distFromRailKm: 2.3, facilities: ['Cottages', 'Multi-Cuisine', 'Forest Views'], photoKey: 'pachmarhi' }
      ],
      food: [
        { name: 'Jalaram Bhojnalaya', meal: 'Lunch', dish: 'MP Style Dal Tadka, Bhindi & Phulka Thali', area: 'Main Market', priceRange: '₹150–₹260', veg: true, lat: 22.4681, lon: 78.4352 },
        { name: 'China Bowl & Satpura Cafe', meal: 'Dinner', dish: 'Hot Soups, Momos & North Indian Platter', area: 'Cantt Road', priceRange: '₹280–₹480', veg: false, lat: 22.4694, lon: 78.4368 },
        { name: 'Maheshwari Tea & Poha Point', meal: 'Breakfast', dish: 'Indori Poha, Jalebi & Ginger Chai', area: 'Subhash Chowk', priceRange: '₹60–₹120', veg: true, lat: 22.4670, lon: 78.4341 }
      ],
      attractions: [
        { name: 'Jata Shankar Caves', cluster: 'Town East', duration: '1.5 hrs', entryFee: 20, cost: 50, lat: 22.4735, lon: 78.4452, type: 'Spiritual' },
        { name: 'Pandav Caves & Garden', cluster: 'Town West', duration: '1 hr', entryFee: 25, cost: 40, lat: 22.4601, lon: 78.4234, type: 'Historical' },
        { name: 'Bee Falls (Rajat Prapat Trail)', cluster: 'Forest Circuit A', duration: '2.5 hrs', entryFee: 100, cost: 350, lat: 22.4487, lon: 78.4148, type: 'Nature' },
        { name: 'Reechgarh Natural Amphitheatre', cluster: 'Forest Circuit A', duration: '1.5 hrs', entryFee: 50, cost: 150, lat: 22.4442, lon: 78.4095, type: 'Adventure' },
        { name: 'Dhoopgarh Sunset Point', cluster: 'Satpura Crest', duration: '2 hrs', entryFee: 100, cost: 300, lat: 22.4519, lon: 78.3742, type: 'Photography' },
        { name: 'Handi Khoh Gorge & Priyadarshini', cluster: 'Forest Circuit B', duration: '1.5 hrs', entryFee: 50, cost: 150, lat: 22.4822, lon: 78.4581, type: 'Nature' }
      ]
    },
    {
      slug: 'goa',
      name: 'Goa',
      state: 'Goa',
      lat: 15.2993,
      lon: 74.1240,
      intro: 'Palm-lined coves, coastal shack cafes, and heritage Latin quarters.',
      overview: 'Divided naturally into lively North Goa beaches, historic Panjim Latin lanes, and serene South Goa bays, Goa rewards cluster-based coastal exploration.',
      dailyEstimate: 3200,
      bestSeason: 'Nov – Feb',
      duration: '3–5 days',
      tags: ['beaches', 'relaxation', 'adventure'],
      hubs: {
        rail: 'Madgaon Junction (MAO) / Thivim (THVM)',
        bus: 'Mapusa / Panjim KTC Bus Stand',
        air: 'Dabolim (GOI) / Manohar Intl Airport Mopa (GOX)'
      },
      localMobilityTips: 'Renting an Activa/scooter (₹400–₹600/day + fuel) is the most practical way to hop beaches; carry a valid physical/DigiLocker driving licence and wear helmets.',
      tips: [
        'Group North Goa (Aguada, Baga, Anjuna, Chapora) separately from South Goa (Colva, Cabo de Rama, Palolem).',
        'Pre-booked state prepaid taxis at railway stations and airports prevent surge surprises.',
        'Carry sunscreen, hydration, and light breathable clothing.'
      ],
      hotels: [
        { id: 'goa-h1', tier: 'Budget', name: 'Anjuna / Vagator Coastal Hostel', area: 'North Goa', nightly: 1200, distFromRailKm: 18.0, facilities: ['Wi-Fi', 'Scooter Parking', 'Cafe'], photoKey: 'goa' },
        { id: 'goa-h2', tier: 'Value', name: 'Candolim Palm Courtyard Stay', area: 'Candolim', nightly: 2900, distFromRailKm: 21.0, facilities: ['Pool', 'AC', 'Breakfast'], photoKey: 'goa' },
        { id: 'goa-h3', tier: 'Premium', name: 'Palolem Cove Boutique Beach Resort', area: 'South Goa', nightly: 6400, distFromRailKm: 36.0, facilities: ['Beachfront', 'Spa', 'Sea View'], photoKey: 'goa' }
      ],
      food: [
        { name: 'Infantaria / Café Bodega', meal: 'Breakfast', dish: 'Goan Poi, Omelette & Filter Coffee', area: 'Calangute / Altinho', priceRange: '₹220–₹400', veg: false, lat: 15.5439, lon: 73.7634 },
        { name: 'Ritz Classic / Peep Kitchen', meal: 'Lunch', dish: 'Goan Fish Curry Rice & Veg Xacuti', area: 'Panjim / Caranzalem', priceRange: '₹350–₹650', veg: false, lat: 15.4989, lon: 73.8278 },
        { name: 'Artjuna Garden Cafe', meal: 'Dinner', dish: 'Mezze Platter, Wood-Fired Pizza & Smoothies', area: 'Anjuna', priceRange: '₹450–₹800', veg: true, lat: 15.5784, lon: 73.7441 }
      ],
      attractions: [
        { name: 'Fort Aguada & Sinquerim Viewpoint', cluster: 'North Coast', duration: '2 hrs', entryFee: 25, cost: 100, lat: 15.4920, lon: 73.7736, type: 'Historical' },
        { name: 'Anjuna & Vagator Cliffs + Chapora', cluster: 'North Coast', duration: '3 hrs', entryFee: 0, cost: 150, lat: 15.6054, lon: 73.7366, type: 'Photography' },
        { name: 'Fontainhas Latin Quarter & Panjim', cluster: 'Central Goa', duration: '2 hrs', entryFee: 0, cost: 200, lat: 15.4956, lon: 73.8315, type: 'Culture' },
        { name: 'Basilica of Bom Jesus (Old Goa)', cluster: 'Central Goa', duration: '1.5 hrs', entryFee: 0, cost: 80, lat: 15.5009, lon: 73.9116, type: 'Historical' },
        { name: 'Palolem Beach & Butterfly Cove', cluster: 'South Goa', duration: '3.5 hrs', entryFee: 0, cost: 300, lat: 15.0100, lon: 74.0232, type: 'Relaxation' }
      ]
    },
    {
      slug: 'manali',
      name: 'Manali',
      state: 'Himachal Pradesh',
      lat: 32.2432,
      lon: 77.1892,
      intro: 'Snow-draped Solang slopes, cedar trails, and scenic Beas river roads.',
      overview: 'Nestled in the Kullu Valley, Manali pairs Old Manali cedar cafes and temples with high-altitude adventures in Solang Valley and Atal Tunnel.',
      dailyEstimate: 2800,
      bestSeason: 'Mar – Jun, Dec – Feb',
      duration: '4–5 days',
      tags: ['mountains', 'adventure', 'nature'],
      hubs: {
        rail: 'Joginder Nagar (145 km) / Chandigarh (CDG — 300 km)',
        bus: 'Manali Volvo Private & HRTC Bus Stand',
        air: 'Kullu–Manali Airport Bhuntar (KUU — 50 km)'
      },
      localMobilityTips: 'Union taxis are used for Solang/Atal Tunnel; local autos and rented Himalayan bikes/scooters work well around Mall Road, Vashisht, and Naggar.',
      tips: [
        'Keep buffer time on mountain highways between Chandigarh/Mandi and Manali due to traffic or weather.',
        'Layer clothing: sunny afternoons drop rapidly after 5 PM.',
        'Verify snow-chain cab rules before heading past Solang in winter.'
      ],
      hotels: [
        { id: 'man-h1', tier: 'Budget', name: 'Old Manali Cedar Backpacker Hostel', area: 'Old Manali', nightly: 1000, distFromRailKm: 2.5, facilities: ['Mountain View', 'Cafe', 'Wi-Fi'], photoKey: 'manali' },
        { id: 'man-h2', tier: 'Value', name: 'Beas Riverside Pine Cottages', area: 'Aleo / New Manali', nightly: 2700, distFromRailKm: 1.5, facilities: ['Heater', 'Balcony', 'Breakfast'], photoKey: 'manali' },
        { id: 'man-h3', tier: 'Premium', name: 'Himalayan Orchard Spa Resort', area: 'Prini / Naggar Road', nightly: 5800, distFromRailKm: 4.0, facilities: ['Heated Rooms', 'Spa', 'Orchard'], photoKey: 'manali' }
      ],
      food: [
        { name: 'Cafe 1947 / Dylan’s Toasted & Roasted', meal: 'Breakfast', dish: 'Apple Pancakes, Wood-Fired Toast & Coffee', area: 'Old Manali', priceRange: '₹250–₹450', veg: true, lat: 32.2568, lon: 77.1812 },
        { name: 'Johnson’s Cafe & Local Himachali Dham', meal: 'Lunch', dish: 'Siddu with Ghee, Rajma Madra & Trout', area: 'Circuit House Road', priceRange: '₹400–₹750', veg: false, lat: 32.2485, lon: 77.1879 }
      ],
      attractions: [
        { name: 'Hadimba Devi Temple & Van Vihar', cluster: 'Manali Town', duration: '2 hrs', entryFee: 50, cost: 100, lat: 32.2484, lon: 77.1806, type: 'Culture' },
        { name: 'Old Manali Bridge & Vashisht Hot Springs', cluster: 'Old Manali', duration: '2.5 hrs', entryFee: 0, cost: 150, lat: 32.2651, lon: 77.1881, type: 'Relaxation' },
        { name: 'Solang Valley & Anjani Mahadev', cluster: 'North Valley', duration: '4 hrs', entryFee: 0, cost: 600, lat: 32.3160, lon: 77.1574, type: 'Adventure' },
        { name: 'Naggar Castle & Art Gallery', cluster: 'South Kullu', duration: '2.5 hrs', entryFee: 50, cost: 200, lat: 32.1130, lon: 77.1636, type: 'Historical' }
      ]
    },
    {
      slug: 'udaipur',
      name: 'Udaipur',
      state: 'Rajasthan',
      lat: 24.5854,
      lon: 73.7125,
      intro: 'Shimmering lakes, marble courtyards, and Aravalli sunset viewpoints.',
      overview: 'Known as the City of Lakes, Udaipur centers around Lake Pichola, Fateh Sagar, heritage ghats, and hilltop monsoon palaces.',
      dailyEstimate: 2600,
      bestSeason: 'Oct – Mar',
      duration: '3 days',
      tags: ['culture', 'historical', 'relaxation'],
      hubs: { rail: 'Udaipur City (UDZ)', bus: 'Udiapole Bus Stand', air: 'Maharana Pratap Airport (UDR)' },
      localMobilityTips: 'Old City lanes around Gangaur Ghat are best explored on foot or scooter; autos connect Fateh Sagar and Sajjangarh.',
      tips: ['Book Lake Pichola sunset boat rides 45 minutes prior.', 'Walk the ghats early morning for quiet photography.'],
      hotels: [
        { id: 'uda-h1', tier: 'Budget', name: 'Lakefront Ghat Hostel', area: 'Lal Ghat', nightly: 950, distFromRailKm: 3.1, facilities: ['Rooftop', 'Wi-Fi'], photoKey: 'udaipur' },
        { id: 'uda-h2', tier: 'Value', name: 'Pichola Haveli Heritage Inn', area: 'Hanuman Ghat', nightly: 2600, distFromRailKm: 3.4, facilities: ['Lake View', 'Breakfast'], photoKey: 'udaipur' },
        { id: 'uda-h3', tier: 'Premium', name: 'Aravalli Palace Lake Retreat', area: 'Fateh Sagar', nightly: 6200, distFromRailKm: 5.0, facilities: ['Pool', 'Spa', 'Fine Dining'], photoKey: 'udaipur' }
      ],
      food: [
        { name: 'Jheel’s Ginger Coffee Bar', meal: 'Breakfast', dish: 'Lakeview Pancakes & Masala Chai', area: 'Gangaur Ghat', priceRange: '₹220–₹380', veg: true, lat: 24.5796, lon: 73.6815 },
        { name: 'Natraj Dining Hall', meal: 'Lunch', dish: 'Unlimited Mewari & Gujarati Thali', area: 'Bapu Bazaar', priceRange: '₹300–₹420', veg: true, lat: 24.5809, lon: 73.6941 }
      ],
      attractions: [
        { name: 'City Palace & Crystal Gallery', cluster: 'Old City', duration: '2.5 hrs', entryFee: 300, cost: 350, lat: 24.5764, lon: 73.6835, type: 'Historical' },
        { name: 'Bagore Ki Haveli & Gangaur Ghat', cluster: 'Old City', duration: '2 hrs', entryFee: 100, cost: 150, lat: 24.5798, lon: 73.6819, type: 'Culture' },
        { name: 'Fateh Sagar Lake & Saheliyon Ki Bari', cluster: 'North Lakes', duration: '2.5 hrs', entryFee: 30, cost: 150, lat: 24.6027, lon: 73.6776, type: 'Nature' },
        { name: 'Sajjangarh Monsoon Palace Sunset', cluster: 'West Hills', duration: '2 hrs', entryFee: 110, cost: 250, lat: 24.5934, lon: 73.6393, type: 'Photography' }
      ]
    },
    {
      slug: 'rishikesh',
      name: 'Rishikesh',
      state: 'Uttarakhand',
      lat: 30.0869,
      lon: 78.2676,
      intro: 'Emerald Ganga rapids, evening ghat aartis, and Himalayan foothills.',
      overview: 'A serene blend of yoga ashrams, riverside cafes in Tapovan, suspension bridges, and white-water rafting stretches.',
      dailyEstimate: 2000,
      bestSeason: 'Sep – Jun',
      duration: '3–4 days',
      tags: ['spiritual', 'nature', 'budget', 'mountains', 'adventure'],
      hubs: { rail: 'Yog Nagari Rishikesh (YNRK) / Haridwar (HW)', bus: 'Rishikesh ISBT', air: 'Jolly Grant Airport Dehradun (DED — 20 km)' },
      localMobilityTips: 'Vikram shared autos run along Badrinath Road; scooters are ideal for Neer Garh Waterfall and Beatles Ashram.',
      tips: ['Attend Parmarth Niketan Ganga Aarti by 5:30 PM.', 'Rishikesh is strictly vegetarian and alcohol-free.'],
      hotels: [
        { id: 'ris-h1', tier: 'Budget', name: 'Tapovan Riverview Hostel', area: 'Tapovan', nightly: 850, distFromRailKm: 6.5, facilities: ['Yoga Deck', 'Wi-Fi'], photoKey: 'rishikesh' },
        { id: 'ris-h2', tier: 'Value', name: 'Ganga Kinare Boutique Stay', area: 'Swarg Ashram', nightly: 2300, distFromRailKm: 5.2, facilities: ['Ghat Access', 'Satvik Cafe'], photoKey: 'rishikesh' },
        { id: 'ris-h3', tier: 'Premium', name: 'Himalayan Foothill Wellness Resort', area: 'Shivpuri', nightly: 5500, distFromRailKm: 16.0, facilities: ['River View', 'Spa'], photoKey: 'rishikesh' }
      ],
      food: [
        { name: 'Chotiwala / Ram Jhula Bistro', meal: 'Lunch', dish: 'North Indian Garhwali Thali', area: 'Swarg Ashram', priceRange: '₹200–₹350', veg: true, lat: 30.1235, lon: 78.3142 },
        { name: 'Little Buddha Cafe', meal: 'Dinner', dish: 'Wood-Fired Thin Crust & Herbal Tea', area: 'Laxman Jhula', priceRange: '₹300–₹500', veg: true, lat: 30.1264, lon: 78.3292 }
      ],
      attractions: [
        { name: 'Triveni Ghat & Parmarth Ganga Aarti', cluster: 'Ghat Zone', duration: '2 hrs', entryFee: 0, cost: 50, lat: 30.1167, lon: 78.3094, type: 'Spiritual' },
        { name: 'Beatles Ashram (Chaurasi Kutia)', cluster: 'Swarg Ashram', duration: '2 hrs', entryFee: 150, cost: 200, lat: 30.1128, lon: 78.3131, type: 'Culture' },
        { name: 'Shivpuri Ganga River Rafting', cluster: 'Upper Ganga', duration: '3 hrs', entryFee: 600, cost: 800, lat: 30.1384, lon: 78.3895, type: 'Adventure' },
        { name: 'Neer Garh Waterfall Trek', cluster: 'Tapovan Hills', duration: '2 hrs', entryFee: 50, cost: 100, lat: 30.1419, lon: 78.3289, type: 'Nature' }
      ]
    },
    {
      slug: 'kerala',
      name: 'Kerala',
      state: 'Kerala',
      lat: 9.4981,
      lon: 76.3388,
      intro: 'Tranquil Alappuzha backwaters, spice hills, and palm-shaded canals.',
      overview: 'From Fort Kochi’s historic spice ports to Alleppey’s palm-lined canals and Vembanad Lake, Kerala moves at an unhurried coastal pace.',
      dailyEstimate: 3000,
      bestSeason: 'Sep – Mar',
      duration: '5–6 days',
      tags: ['nature', 'beaches', 'relaxation'],
      hubs: { rail: 'Alappuzha (ALLP) / Ernakulam Jn (ERS)', bus: 'KSRTC Alappuzha Stand', air: 'Cochin International Airport (COK)' },
      localMobilityTips: 'State water ferries cost under ₹30 across backwater villages; auto-rickshaws and KSRTC buses connect beaches and towns.',
      tips: ['Try a morning shikara canal cruise for narrow village waterways.', 'Carry light rain protection even outside peak monsoon.'],
      hotels: [
        { id: 'ker-h1', tier: 'Budget', name: 'Alleppey Canal Homestay', area: 'Finishing Point', nightly: 1100, distFromRailKm: 4.0, facilities: ['Home Breakfast', 'Wi-Fi'], photoKey: 'kerala' },
        { id: 'ker-h2', tier: 'Value', name: 'Vembanad Backwater Heritage Villa', area: 'Kumarakom / Alleppey', nightly: 3100, distFromRailKm: 6.5, facilities: ['Lagoon View', 'Ayurveda'], photoKey: 'kerala' },
        { id: 'ker-h3', tier: 'Premium', name: 'Private Deluxe Backwater Houseboat', area: 'Pallathuruthy Jetty', nightly: 7200, distFromRailKm: 5.5, facilities: ['All Meals Included', 'Private Deck'], photoKey: 'kerala' }
      ],
      food: [
        { name: 'Indian Coffee House / Local Toddy Kitchen', meal: 'Breakfast', dish: 'Appam, Vegetable Stew & Filter Coffee', area: 'Alappuzha Town', priceRange: '₹140–₹280', veg: true, lat: 9.4945, lon: 76.3321 },
        { name: 'Brothers Hotel / Halais', meal: 'Lunch', dish: 'Kerala Sadya on Banana Leaf / Malabar Biryani', area: 'Mullakkal', priceRange: '₹220–₹420', veg: false, lat: 9.4921, lon: 76.3372 }
      ],
      attractions: [
        { name: 'Alappuzha Backwater Shikara Cruise', cluster: 'Backwaters', duration: '3 hrs', entryFee: 400, cost: 500, lat: 9.5032, lon: 76.3512, type: 'Nature' },
        { name: 'Marari Beach Sunset Walk', cluster: 'Coastline', duration: '2 hrs', entryFee: 0, cost: 100, lat: 9.6009, lon: 76.2981, type: 'Relaxation' },
        { name: 'Pathiramanal Bird Island Ferry', cluster: 'Vembanad Lake', duration: '2.5 hrs', entryFee: 100, cost: 200, lat: 9.6186, lon: 76.3847, type: 'Nature' }
      ]
    },
    { slug: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lon: 77.1734, intro: 'Colonial ridge walks, pine-covered Jakhoo hills, and Kufri snow slopes.', overview: 'Himachal’s heritage hill capital featuring pedestrian Mall Road, Christ Church, and nearby Mashobra-Kufri cedar forests.', dailyEstimate: 2500, bestSeason: 'Mar – Jun, Dec – Feb', duration: '3–4 days', tags: ['mountains', 'relaxation'], hubs: { rail: 'Shimla (SML) via Kalka Toy Train', bus: 'Shimla ISBT Tutikandi', air: 'Jubbarhatti (SLV) / Chandigarh' }, localMobilityTips: 'Mall Road and The Ridge are pedestrian-only; HPTDC lift connects Cart Road to The Mall.', tips: ['Book Kalka–Shimla Vistadome/Shivalik Express weeks in advance.'], hotels: [{ id: 'shi-h1', tier: 'Budget', name: 'Lakkar Bazaar Pine Hostel', area: 'Near Ridge', nightly: 1100, distFromRailKm: 2.0, facilities: ['Wi-Fi', 'Heater'], photoKey: 'shimla' }, { id: 'shi-h2', tier: 'Value', name: 'Mall Road Heritage Residency', area: 'The Mall', nightly: 2800, distFromRailKm: 1.5, facilities: ['Breakfast', 'Valley View'], photoKey: 'shimla' }], food: [{ name: 'Wake & Bake Cafe', meal: 'Breakfast', dish: 'Crepes, Himachali Honey & Coffee', area: 'Mall Road', priceRange: '₹250–₹450', veg: true, lat: 31.1046, lon: 77.1739 }], attractions: [{ name: 'The Ridge & Christ Church', cluster: 'Central Shimla', duration: '2 hrs', entryFee: 0, cost: 100, lat: 31.1049, lon: 77.1753, type: 'Culture' }, { name: 'Jakhoo Temple Ropeway', cluster: 'Central Shimla', duration: '2 hrs', entryFee: 250, cost: 300, lat: 31.1008, lon: 77.1846, type: 'Spiritual' }, { name: 'Kufri & Mashobra Cedar Trail', cluster: 'East Hills', duration: '3.5 hrs', entryFee: 50, cost: 400, lat: 31.0979, lon: 77.2678, type: 'Nature' }] },
    { slug: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739, intro: 'Ancient riverfront ghats, sunrise boat rides, and Banarasi street food.', overview: 'One of the world’s oldest living cities, anchored by the crescent of Ganga ghats, Kashi Vishwanath corridor, and Sarnath.', dailyEstimate: 1800, bestSeason: 'Oct – Mar', duration: '3 days', tags: ['spiritual', 'historical', 'budget'], hubs: { rail: 'Varanasi Jn (BSB) / Banaras (BSBS)', bus: 'Chaudhary Charan Singh ISBT', air: 'Lal Bahadur Shastri Airport (VNS)' }, localMobilityTips: 'Walk along the interconnected ghats; e-rickshaws serve Godowlia and Lanka.', tips: ['Take a 5:30 AM boat from Assi Ghat to Manikarnika for sunrise.'], hotels: [{ id: 'var-h1', tier: 'Budget', name: 'Assi Ghat Backpacker Stay', area: 'Assi Ghat', nightly: 850, distFromRailKm: 5.5, facilities: ['Ghat Walk', 'Wi-Fi'], photoKey: 'varanasi' }, { id: 'var-h2', tier: 'Value', name: 'Ganga Darshan Heritage Haveli', area: 'Dashashwamedh', nightly: 2400, distFromRailKm: 4.2, facilities: ['River Terrace', 'Breakfast'], photoKey: 'varanasi' }], food: [{ name: 'Kachori Gali & Blue Lassi', meal: 'Breakfast', dish: 'Kachori Sabzi, Jalebi & Malaiyyo', area: 'Chowk', priceRange: '₹80–₹180', veg: true, lat: 25.3109, lon: 83.0107 }], attractions: [{ name: 'Subah-e-Banaras & Assi Ghat', cluster: 'South Ghats', duration: '2 hrs', entryFee: 0, cost: 150, lat: 25.2891, lon: 83.0067, type: 'Spiritual' }, { name: 'Kashi Vishwanath & Dashashwamedh Aarti', cluster: 'Central Ghats', duration: '3 hrs', entryFee: 0, cost: 100, lat: 25.3109, lon: 83.0107, type: 'Spiritual' }, { name: 'Sarnath Buddhist Stupa & Museum', cluster: 'North Sarnath', duration: '2.5 hrs', entryFee: 40, cost: 150, lat: 25.3762, lon: 83.0227, type: 'Historical' }] },
    { slug: 'agra', name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081, intro: 'Taj Mahal at dawn, Agra Fort ramparts, and Fatehpur Sikri.', overview: 'Home to three UNESCO World Heritage monuments along the Yamuna River, easily covered in a crisp 2-day heritage circuit.', dailyEstimate: 2100, bestSeason: 'Oct – Mar', duration: '2 days', tags: ['historical', 'culture', 'budget'], hubs: { rail: 'Agra Cantt (AGC)', bus: 'Idgah Bus Stand', air: 'Agra Airport (AGR)' }, localMobilityTips: 'Battery buses and golf carts operate inside the Taj East/West Gate eco-zone.', tips: ['Taj Mahal is closed on Fridays; enter at sunrise via East Gate.'], hotels: [{ id: 'agr-h1', tier: 'Budget', name: 'Taj East Gate Stay', area: 'Tajganj', nightly: 950, distFromRailKm: 5.8, facilities: ['Wi-Fi', 'Rooftop'], photoKey: 'agra' }, { id: 'agr-h2', tier: 'Value', name: 'Mughal Courtyard Hotel', area: 'Fatehabad Road', nightly: 2400, distFromRailKm: 5.2, facilities: ['Pool', 'Breakfast'], photoKey: 'agra' }], food: [{ name: 'Deviram Sweets & Bedai', meal: 'Breakfast', dish: 'Agra Bedai, Jalebi & Petha', area: 'Pratappura', priceRange: '₹100–₹220', veg: true, lat: 27.1631, lon: 78.0155 }], attractions: [{ name: 'Taj Mahal Sunrise Visit', cluster: 'Yamuna East', duration: '2.5 hrs', entryFee: 50, cost: 250, lat: 27.1751, lon: 78.0421, type: 'Historical' }, { name: 'Agra Fort & Mehtab Bagh Sunset', cluster: 'Central Yamuna', duration: '3 hrs', entryFee: 50, cost: 150, lat: 27.1795, lon: 78.0211, type: 'Historical' }] },
    { slug: 'jaisalmer', name: 'Jaisalmer', state: 'Rajasthan', lat: 26.9157, lon: 70.9083, intro: 'Living golden sandstone fort, havelis, and Thar Desert starlit dunes.', overview: 'The Golden City rises from the Thar Desert with a living medieval fort, carved patwon havelis, and Sam/Khuri dune camps.', dailyEstimate: 2500, bestSeason: 'Oct – Feb', duration: '3 days', tags: ['culture', 'adventure', 'historical'], hubs: { rail: 'Jaisalmer Station (JSM)', bus: 'Jaisalmer RSRTC Stand', air: 'Jaisalmer Airport (JSA)' }, localMobilityTips: 'Walk inside Sonar Quila; hire a cab or jeep transfer for the 40 km drive to Sam Sand Dunes.', tips: ['Choose eco-conscious desert camps away from loud dune-bashing crowds.'], hotels: [{ id: 'jai2-h1', tier: 'Budget', name: 'Fort View Sandstone Hostel', area: 'Near Fort Gate', nightly: 900, distFromRailKm: 2.2, facilities: ['Fort View', 'Wi-Fi'], photoKey: 'jaisalmer' }, { id: 'jai2-h2', tier: 'Value', name: 'Golden Haveli & Desert Camp Combo', area: 'Gadisar / Sam', nightly: 2800, distFromRailKm: 2.5, facilities: ['Cultural Folk Evening', 'Meals'], photoKey: 'jaisalmer' }], food: [{ name: 'Trio / Desert Boy’s Kitchen', meal: 'Dinner', dish: 'Ker Sangri, Laal Maas & Bajra Rotla', area: 'Gandhi Chowk', priceRange: '₹320–₹550', veg: false, lat: 26.9142, lon: 70.9125 }], attractions: [{ name: 'Jaisalmer Living Fort & Jain Temples', cluster: 'Fort Core', duration: '2.5 hrs', entryFee: 50, cost: 150, lat: 26.9124, lon: 70.9126, type: 'Historical' }, { name: 'Patwon Ki Haveli & Gadisar Lake', cluster: 'Town Center', duration: '2 hrs', entryFee: 100, cost: 150, lat: 26.9165, lon: 70.9147, type: 'Culture' }, { name: 'Sam Sand Dunes Sunset & Stargazing', cluster: 'Thar West', duration: '4 hrs', entryFee: 0, cost: 700, lat: 26.8286, lon: 70.5435, type: 'Adventure' }] },
    { slug: 'darjeeling', name: 'Darjeeling', state: 'West Bengal', lat: 27.0410, lon: 88.2663, intro: 'Kanchenjunga sunrises, heritage toy train, and Misty tea estates.', overview: 'Perched along a Himalayan ridge, Darjeeling is famous for Tiger Hill dawn views, Darjeeling Himalayan Railway, and first-flush tea.', dailyEstimate: 2600, bestSeason: 'Mar – May, Oct – Dec', duration: '3–4 days', tags: ['mountains', 'nature', 'relaxation'], hubs: { rail: 'New Jalpaiguri (NJP — 72 km)', bus: 'Siliguri Tenzing Norgay Stand', air: 'Bagdogra Airport (IXB — 70 km)' }, localMobilityTips: 'Shared Sumo/Bolero jeeps run from Siliguri/NJP; walk Chowrasta Mall.', tips: ['Leave by 3:45 AM for clear Tiger Hill views of Kanchenjunga.'], hotels: [{ id: 'dar-h1', tier: 'Budget', name: 'Chowrasta Ridge Homestay', area: 'Mall Road', nightly: 1100, distFromRailKm: 1.2, facilities: ['Tea Lounge', 'Wi-Fi'], photoKey: 'darjeeling' }, { id: 'dar-h2', tier: 'Value', name: 'Tea Estate Heritage Bungalow', area: 'Lebong Cart Road', nightly: 2900, distFromRailKm: 2.5, facilities: ['Mountain View', 'Breakfast'], photoKey: 'darjeeling' }], food: [{ name: 'Keventers & Glenary’s Bakery', meal: 'Breakfast', dish: 'Darjeeling First-Flush Tea, Croissants & Platter', area: 'Nehru Road', priceRange: '₹250–₹480', veg: false, lat: 27.0431, lon: 88.2669 }], attractions: [{ name: 'Tiger Hill Sunrise & Batasia Loop', cluster: 'Ghoom Ridge', duration: '3 hrs', entryFee: 50, cost: 350, lat: 26.9949, lon: 88.2847, type: 'Photography' }, { name: 'Happy Valley Tea Estate & Zoo', cluster: 'North Slope', duration: '3 hrs', entryFee: 100, cost: 200, lat: 27.0538, lon: 88.2546, type: 'Nature' }] },
    { slug: 'ooty', name: 'Ooty', state: 'Tamil Nadu', lat: 11.4102, lon: 76.6950, intro: 'Nilgiri mountain railway, botanical gardens, and eucalyptus hills.', overview: 'Queen of the Nilgiris offering cool year-round weather, Doddabetta peak vistas, and scenic drives toward Coonoor.', dailyEstimate: 2400, bestSeason: 'Oct – Jun', duration: '3 days', tags: ['mountains', 'nature', 'relaxation'], hubs: { rail: 'Udagamandalam (UAM) / Mettupalayam (MTP)', bus: 'Ooty Central Bus Stand', air: 'Coimbatore Airport (CJB — 88 km)' }, localMobilityTips: 'Nilgiri Mountain Railway connects Coonoor and Ooty; local cabs/autos cover Doddabetta and Pykara.', tips: ['Ride the heritage Nilgiri steam/diesel train between Coonoor and Ooty.'], hotels: [{ id: 'oot-h1', tier: 'Budget', name: 'Charring Cross Hill Stay', area: 'Central Ooty', nightly: 1050, distFromRailKm: 1.5, facilities: ['Wi-Fi', 'Parking'], photoKey: 'ooty' }, { id: 'oot-h2', tier: 'Value', name: 'Nilgiri Colonial Garden Cottage', area: 'Fern Hill', nightly: 2600, distFromRailKm: 2.8, facilities: ['Fireplace', 'Breakfast'], photoKey: 'ooty' }], food: [{ name: 'Earl’s Secret / Nahar Sidewalk', meal: 'Lunch', dish: 'Nilgiri Curry, Wood-Fired Pizza & Homemade Chocolate', area: 'Charring Cross', priceRange: '₹260–₹480', veg: true, lat: 11.4118, lon: 76.7012 }], attractions: [{ name: 'Government Botanical Garden & Ooty Lake', cluster: 'Ooty Town', duration: '3 hrs', entryFee: 50, cost: 200, lat: 11.4191, lon: 76.7114, type: 'Nature' }, { name: 'Doddabetta Peak & Tea Factory', cluster: 'East Ridge', duration: '2.5 hrs', entryFee: 30, cost: 200, lat: 11.4008, lon: 76.7358, type: 'Photography' }] },
    { slug: 'munnar', name: 'Munnar', state: 'Kerala', lat: 10.0889, lon: 77.0595, intro: 'Endless emerald tea carpets, Eravikulam hills, and misty valleys.', overview: 'Perched at 1,600m in the Western Ghats, Munnar surrounds travellers with sculpted tea estates, dams, and spice plantations.', dailyEstimate: 2600, bestSeason: 'Sep – May', duration: '3 days', tags: ['mountains', 'nature', 'relaxation'], hubs: { rail: 'Aluva (AWY — 110 km) / Ernakulam', bus: 'Munnar KSRTC Depot', air: 'Cochin International Airport (COK — 110 km)' }, localMobilityTips: 'KSRTC buses from Aluva/Kochi are economical; local autos/cabs cover Mattupetty and Top Station.', tips: ['Book Eravikulam National Park tickets online during peak season.'], hotels: [{ id: 'mun-h1', tier: 'Budget', name: 'Old Munnar Misty Homestay', area: 'Old Munnar', nightly: 1050, distFromRailKm: 1.0, facilities: ['Wi-Fi', 'Balcony'], photoKey: 'munnar' }, { id: 'mun-h2', tier: 'Value', name: 'Tea Valley View Resort', area: 'Chithirapuram', nightly: 2800, distFromRailKm: 6.0, facilities: ['Valley View', 'Breakfast'], photoKey: 'munnar' }], food: [{ name: 'Saravana Bhavan / Rapsy Restaurant', meal: 'Lunch', dish: 'Kerala Parotta, Kadala Curry & Banana Fry', area: 'Munnar Market', priceRange: '₹150–₹300', veg: true, lat: 10.0892, lon: 77.0615 }], attractions: [{ name: 'Eravikulam National Park', cluster: 'North Hills', duration: '3 hrs', entryFee: 200, cost: 300, lat: 10.1983, lon: 77.0439, type: 'Nature' }, { name: 'Mattupetty Dam, Echo Point & Tea Museum', cluster: 'East Tea Belt', duration: '3.5 hrs', entryFee: 150, cost: 300, lat: 10.1064, lon: 77.1238, type: 'Photography' }] },
    { slug: 'amritsar', name: 'Amritsar', state: 'Punjab', lat: 31.6340, lon: 74.8723, intro: 'Golden Temple serenity, Attari border ceremony, and legendary kulchas.', overview: 'Punjab’s spiritual and culinary heartland centered on Harmandir Sahib, Jallianwala Bagh, and heritage food streets.', dailyEstimate: 1900, bestSeason: 'Oct – Mar', duration: '2–3 days', tags: ['spiritual', 'historical', 'budget'], hubs: { rail: 'Amritsar Junction (ASR)', bus: 'Amritsar ISBT', air: 'Sri Guru Ram Dass Jee Intl Airport (ATQ)' }, localMobilityTips: 'Heritage Walk pedestrian zone surrounds Golden Temple; shared autos go to Attari-Wagah Border.', tips: ['Cover your head and remove shoes at Harmandir Sahib; visit at night for tranquil reflections.'], hotels: [{ id: 'amr-h1', tier: 'Budget', name: 'Heritage Street Stay', area: 'Near Town Hall', nightly: 950, distFromRailKm: 2.2, facilities: ['AC', 'Wi-Fi'], photoKey: 'amritsar' }, { id: 'amr-h2', tier: 'Value', name: 'Golden Walk Boutique Hotel', area: 'Hall Bazaar', nightly: 2400, distFromRailKm: 1.8, facilities: ['Breakfast', 'Lift'], photoKey: 'amritsar' }], food: [{ name: 'Kesar Da Dhaba / Kulcha Land', meal: 'Lunch', dish: 'Amritsari Aloo Kulcha, Chole & Lassi', area: 'Ranjit Avenue / Chowk Passian', priceRange: '₹160–₹320', veg: true, lat: 31.6225, lon: 74.8745 }], attractions: [{ name: 'Sri Harmandir Sahib (Golden Temple)', cluster: 'Heritage Core', duration: '2.5 hrs', entryFee: 0, cost: 50, lat: 31.6200, lon: 74.8765, type: 'Spiritual' }, { name: 'Jallianwala Bagh & Partition Museum', cluster: 'Heritage Core', duration: '2.5 hrs', entryFee: 10, cost: 50, lat: 31.6206, lon: 74.8801, type: 'Historical' }, { name: 'Attari–Wagah Border Retreat Ceremony', cluster: 'West Border', duration: '3.5 hrs', entryFee: 0, cost: 250, lat: 31.6047, lon: 74.5723, type: 'Culture' }] },
    { slug: 'khajuraho', name: 'Khajuraho', state: 'Madhya Pradesh', lat: 24.8318, lon: 79.9199, intro: 'UNESCO Chandela sandstone temples, Raneh Falls canyon, and Panna forests.', overview: 'World-renowned 10th-century Nagara temple architecture set beside Bundelkhand’s granite canyons and Panna Tiger Reserve.', dailyEstimate: 2000, bestSeason: 'Oct – Mar', duration: '2 days', tags: ['historical', 'culture', 'budget'], hubs: { rail: 'Khajuraho Railway Station (KURJ)', bus: 'Khajuraho Bus Stand', air: 'Khajuraho Civil Aerodrome (HJR)' }, localMobilityTips: 'Bicycles and e-rickshaws easily connect the Western, Eastern, and Southern temple groups.', tips: ['Hire an ASI-approved guide at the Western Group of Temples for architectural context.'], hotels: [{ id: 'kha-h1', tier: 'Budget', name: 'Temple View Guest House', area: 'Sevagram', nightly: 950, distFromRailKm: 6.5, facilities: ['Garden', 'Wi-Fi'], photoKey: 'khajuraho' }, { id: 'kha-h2', tier: 'Value', name: 'Bundela Heritage Courtyard', area: 'Airport Road', nightly: 2500, distFromRailKm: 5.0, facilities: ['Pool', 'Breakfast'], photoKey: 'khajuraho' }], food: [{ name: 'Raja Cafe & Bundeli Kitchen', meal: 'Lunch', dish: 'Bundeli Thali & Wood-Fired Meals', area: 'Opposite Western Temples', priceRange: '₹220–₹400', veg: true, lat: 24.8525, lon: 79.9221 }], attractions: [{ name: 'Western Group of Temples (Kandariya Mahadeva)', cluster: 'Temple Core', duration: '3 hrs', entryFee: 40, cost: 250, lat: 24.8529, lon: 79.9214, type: 'Historical' }, { name: 'Raneh Falls & Ken Gharial Sanctuary', cluster: 'North Canyon', duration: '2.5 hrs', entryFee: 150, cost: 350, lat: 24.8781, lon: 80.0235, type: 'Nature' }] },
    { slug: 'mussoorie', name: 'Mussoorie', state: 'Uttarakhand', lat: 30.4598, lon: 78.0644, intro: 'Landour pine trails, Camel’s Back Road sunsets, and Garhwal views.', overview: 'Classic hill station above Dehradun pairing lively Mall Road with quiet colonial bakeries in upper Landour.', dailyEstimate: 2600, bestSeason: 'Mar – Jun, Sep – Dec', duration: '3 days', tags: ['mountains', 'relaxation', 'nature'], hubs: { rail: 'Dehradun (DDN — 34 km)', bus: 'Library / Picture Palace Stand', air: 'Jolly Grant Dehradun (DED — 58 km)' }, localMobilityTips: 'Walk Landour’s Char Dukan loop; rented scooters make Lal Tibba and George Everest effortless.', tips: ['Start uphill from Dehradun before 9 AM on weekends to beat traffic.'], hotels: [{ id: 'mus-h1', tier: 'Budget', name: 'Library Bazaar Hill Hostel', area: 'Gandhi Chowk', nightly: 1150, distFromRailKm: 1.0, facilities: ['Wi-Fi', 'Terrace'], photoKey: 'mussoorie' }, { id: 'mus-h2', tier: 'Value', name: 'Landour Pine Ridge Boutique', area: 'Picture Palace / Landour', nightly: 2900, distFromRailKm: 2.2, facilities: ['Valley View', 'Breakfast'], photoKey: 'mussoorie' }], food: [{ name: 'Char Dukan & Landour Bakehouse', meal: 'Breakfast', dish: 'Bun Omelette, Ginger Lemon Tea & Cinnamon Rolls', area: 'Landour', priceRange: '₹220–₹420', veg: false, lat: 30.4631, lon: 78.0975 }], attractions: [{ name: 'Landour Loop, Char Dukan & Lal Tibba', cluster: 'Upper Landour', duration: '3 hrs', entryFee: 50, cost: 200, lat: 30.4648, lon: 78.1012, type: 'Nature' }, { name: 'Camel’s Back Road & Gun Hill', cluster: 'Mall Zone', duration: '2 hrs', entryFee: 0, cost: 150, lat: 30.4582, lon: 78.0715, type: 'Photography' }] },
    { slug: 'kasol', name: 'Kasol', state: 'Himachal Pradesh', lat: 32.0100, lon: 77.3150, intro: 'Parvati River boulders, Chalal forest walks, and Tosh valley hamlets.', overview: 'A laid-back riverside base in Parvati Valley ideal for pine-forest hikes, hot springs at Manikaran, and mountain cafes.', dailyEstimate: 2100, bestSeason: 'Mar – Jun, Sep – Nov', duration: '3 days', tags: ['mountains', 'nature', 'adventure', 'budget'], hubs: { rail: 'Chandigarh (CDG — 275 km)', bus: 'Bhuntar / Kasol HRTC Stop', air: 'Bhuntar Airport (KUU — 31 km)' }, localMobilityTips: 'HRTC local buses connect Bhuntar, Kasol, Manikaran, and Barshaini; villages like Chalal are foot-bridge walks.', tips: ['Carry cash as ATMs in upper Parvati Valley occasionally run dry.'], hotels: [{ id: 'kas-h1', tier: 'Budget', name: 'Parvati Riverside Camp & Hostel', area: 'Chalal Trail', nightly: 900, distFromRailKm: 1.2, facilities: ['River Sound', 'Wi-Fi'], photoKey: 'kasol' }, { id: 'kas-h2', tier: 'Value', name: 'Katagla Pine Wooden Cottages', area: 'Katagla', nightly: 2200, distFromRailKm: 2.0, facilities: ['Heater', 'Balcony'], photoKey: 'kasol' }], food: [{ name: 'Evergreen / Moon Dance Cafe', meal: 'Lunch', dish: 'Shakshuka, Trout & Himachali Thali', area: 'Kasol Main Road', priceRange: '₹250–₹450', veg: false, lat: 32.0102, lon: 77.3156 }], attractions: [{ name: 'Chalal Forest Trail & Parvati Riverbank', cluster: 'Kasol Core', duration: '2.5 hrs', entryFee: 0, cost: 100, lat: 32.0125, lon: 77.3218, type: 'Nature' }, { name: 'Manikaran Sahib & Tosh Village Excursion', cluster: 'Upper Parvati', duration: '4 hrs', entryFee: 0, cost: 250, lat: 32.0273, lon: 77.3475, type: 'Adventure' }] },
    { slug: 'srinagar', name: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lon: 74.7973, intro: 'Dal Lake shikaras, Mughal terraced gardens, and Gulmarg day trips.', overview: 'Kashmir’s summer capital revolves around Dal and Nigeen lakes, walnut-wood houseboats, Nishat-Shalimar gardens, and alpine meadows.', dailyEstimate: 3100, bestSeason: 'Apr – Oct, Dec – Feb', duration: '4–5 days', tags: ['mountains', 'nature', 'relaxation'], hubs: { rail: 'Srinagar Railway Station (SINA)', bus: 'TRC Srinagar Tourist Stand', air: 'Sheikh ul-Alam Intl Airport (SXR)' }, localMobilityTips: 'Shikaras have fixed J&K Tourism rate cards; prepaid cabs connect Boulevard Road to Mughal Gardens and Gulmarg.', tips: ['Confirm official J&K Tourism shikara tariff boards at Ghat No. 1–16.'], hotels: [{ id: 'sri-h1', tier: 'Budget', name: 'Boulevard Road Boutique Stay', area: 'Dalgate', nightly: 1300, distFromRailKm: 11.0, facilities: ['Heating', 'Wi-Fi'], photoKey: 'srinagar' }, { id: 'sri-h2', tier: 'Value', name: 'Nigeen Lake Cedar Houseboat', area: 'Nigeen Lake', nightly: 3200, distFromRailKm: 14.0, facilities: ['Lake Deck', 'Breakfast & Dinner'], photoKey: 'srinagar' }], food: [{ name: 'Ahdoos / Mughal Darbar', meal: 'Lunch', dish: 'Kashmiri Wazwan, Rogan Josh, Nadru Yakhni & Kahwa', area: 'Residency Road', priceRange: '₹350–₹650', veg: false, lat: 34.0734, lon: 74.8152 }], attractions: [{ name: 'Dal Lake Shikara Ride & Floating Market', cluster: 'Dal Boulevard', duration: '2.5 hrs', entryFee: 0, cost: 500, lat: 34.1106, lon: 74.8683, type: 'Relaxation' }, { name: 'Nishat Bagh, Shalimar Bagh & Pari Mahal', cluster: 'Zabarwan Hills', duration: '3.5 hrs', entryFee: 50, cost: 250, lat: 34.1249, lon: 74.8851, type: 'Nature' }] },
    { slug: 'mcleod-ganj', name: 'McLeod Ganj', state: 'Himachal Pradesh', lat: 32.2426, lon: 76.3213, intro: 'Dhauladhar peaks, Tibetan monasteries, Bhagsu falls, and Triund ridge.', overview: 'Upper Dharamshala’s hillside hub blending Tibetan culture, Tsuglagkhang complex, forest cafes, and the iconic Triund trek.', dailyEstimate: 2200, bestSeason: 'Mar – Jun, Sep – Dec', duration: '3–4 days', tags: ['mountains', 'spiritual', 'adventure', 'budget'], hubs: { rail: 'Pathankot Cantt (PTKC — 88 km)', bus: 'McLeod Ganj / Dharamshala ISBT', air: 'Kangra Gaggal Airport (DHM — 18 km)' }, localMobilityTips: 'Dharamshala Skyway ropeway links Lower Dharamshala to McLeod Ganj; local taxis reach Naddi and Gallu.', tips: ['Start the Triund trek by 7:30 AM and carry water + windcheater.'], hotels: [{ id: 'mcl-h1', tier: 'Budget', name: 'Dharamkot Pine Backpacker Hostel', area: 'Dharamkot', nightly: 950, distFromRailKm: 2.2, facilities: ['Dhauladhar View', 'Wi-Fi'], photoKey: 'mcleod-ganj' }, { id: 'mcl-h2', tier: 'Value', name: 'Naddi Sunset Ridge Boutique Hotel', area: 'Naddi', nightly: 2500, distFromRailKm: 3.5, facilities: ['Mountain Balcony', 'Breakfast'], photoKey: 'mcleod-ganj' }], food: [{ name: 'Tibet Kitchen / Illiterati Books & Coffee', meal: 'Lunch', dish: 'Steamed Tingmo, Thukpa & Wood-Fired Meals', area: 'Jogiwara Road', priceRange: '₹220–₹420', veg: false, lat: 32.2405, lon: 76.3228 }], attractions: [{ name: 'Tsuglagkhang Complex & Namgyal Monastery', cluster: 'Temple Road', duration: '2 hrs', entryFee: 0, cost: 50, lat: 32.2355, lon: 76.3251, type: 'Spiritual' }, { name: 'Bhagsu Waterfall & Dharamkot Cafes', cluster: 'Upper Ridge', duration: '2.5 hrs', entryFee: 0, cost: 150, lat: 32.2491, lon: 76.3352, type: 'Nature' }, { name: 'Triund Ridge Day Trek', cluster: 'Dhauladhar Trail', duration: '5 hrs', entryFee: 0, cost: 300, lat: 32.2618, lon: 76.3489, type: 'Adventure' }] }
  ];

  const EXPERIENCE_COLLECTIONS = [
    { key: 'manali', title: 'Himalayan Escapes', subtitle: 'High-altitude passes, cedar valleys, and crisp mountain mornings.', filter: 'mountains', featured: true },
    { key: 'goa', title: 'Coastal & Beaches', subtitle: 'Sunlit shorelines, seafood shacks, and slow coastal drives.', filter: 'beaches' },
    { key: 'jaipur', title: 'Royal Heritage', subtitle: 'Forts, stepwells, and living architectural craft.', filter: 'culture' },
    { key: 'pachmarhi', title: 'Weekend Nature', subtitle: 'Accessible forest plateaus and waterfalls close to central India.', filter: 'nature' },
    { key: 'rishikesh', title: 'Spiritual & Riverfront', subtitle: 'Sacred ghats, meditation retreats, and river trails.', filter: 'spiritual' }
  ];

  function buildFutureDate(daysFromToday) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    return d.toISOString().slice(0, 10);
  }

  function getSamplePresets() {
    return [
      { id: 'bhopal-jaipur', label: 'Bhopal → Jaipur', origin: 'Bhopal', destination: 'Jaipur', departureDate: buildFutureDate(14), returnDate: buildFutureDate(18), travellers: 2, budgetInput: 16000, budgetScope: 'group' },
      { id: 'indore-pachmarhi', label: 'Indore → Pachmarhi', origin: 'Indore', destination: 'Pachmarhi', departureDate: buildFutureDate(10), returnDate: buildFutureDate(13), travellers: 3, budgetInput: 15000, budgetScope: 'group' },
      { id: 'bhopal-goa', label: 'Bhopal → Goa', origin: 'Bhopal', destination: 'Goa', departureDate: buildFutureDate(21), returnDate: buildFutureDate(26), travellers: 2, budgetInput: 14000, budgetScope: 'per_person' }
    ];
  }

  function findDestination(nameOrSlug) {
    if (!nameOrSlug) return DESTINATIONS[0];
    const q = String(nameOrSlug).trim().toLowerCase();
    return DESTINATIONS.find((d) => d.slug === q || d.name.toLowerCase() === q) || {
      slug: q.replace(/\s+/g, '-'),
      name: nameOrSlug.trim(),
      state: 'India',
      lat: 23.2599,
      lon: 77.4126,
      intro: `Custom travel plan for ${nameOrSlug.trim()} with budget-first cost tracking and external booking links.`,
      overview: `Explore ${nameOrSlug.trim()} with structured transport, stay, local mobility, and day-wise budgeting.`,
      dailyEstimate: 2400,
      bestSeason: 'Oct – Mar',
      duration: '3–4 days',
      tags: ['culture', 'nature'],
      hubs: { rail: `${nameOrSlug.trim()} Railway Station`, bus: `${nameOrSlug.trim()} Central Bus Stand`, air: `${nameOrSlug.trim()} Airport` },
      localMobilityTips: 'Use local autos, city buses, app cabs, or verified two-wheeler rentals.',
      tips: ['Verify live transport schedules before departure.', 'Keep an emergency reserve in your trip budget.'],
      hotels: [
        { id: 'cus-h1', tier: 'Budget', name: `${nameOrSlug.trim()} Backpacker / Budget Stay`, area: 'Station Road', nightly: 1000, distFromRailKm: 2.0, facilities: ['Wi-Fi', 'AC'], photoKey: 'jaipur' },
        { id: 'cus-h2', tier: 'Value', name: `${nameOrSlug.trim()} Central Value Hotel`, area: 'City Center', nightly: 2500, distFromRailKm: 3.0, facilities: ['Breakfast', 'Wi-Fi'], photoKey: 'udaipur' },
        { id: 'cus-h3', tier: 'Premium', name: `${nameOrSlug.trim()} Grand Heritage Resort`, area: 'Scenic Zone', nightly: 5600, distFromRailKm: 4.5, facilities: ['Pool', 'Dining'], photoKey: 'manali' }
      ],
      food: [
        { name: `${nameOrSlug.trim()} Local Thali House`, meal: 'Lunch', dish: 'Regional Vegetarian & Non-Veg Thali', area: 'Main Bazaar', priceRange: '₹180–₹350', veg: true, lat: 23.2599, lon: 77.4126 },
        { name: `${nameOrSlug.trim()} Heritage Cafe`, meal: 'Dinner', dish: 'Local Specialties & North Indian Platter', area: 'City Center', priceRange: '₹300–₹550', veg: true, lat: 23.2610, lon: 77.4140 }
      ],
      attractions: [
        { name: `${nameOrSlug.trim()} Heritage Landmark & Old Quarter`, cluster: 'Central Zone', duration: '2.5 hrs', entryFee: 50, cost: 150, lat: 23.2599, lon: 77.4126, type: 'Culture' },
        { name: `${nameOrSlug.trim()} Scenic Viewpoint & Park`, cluster: 'Scenic Zone', duration: '2 hrs', entryFee: 30, cost: 120, lat: 23.2640, lon: 77.4180, type: 'Nature' },
        { name: `${nameOrSlug.trim()} Local Bazaar & Food Walk`, cluster: 'Market Zone', duration: '2 hrs', entryFee: 0, cost: 200, lat: 23.2560, lon: 77.4090, type: 'Food' }
      ]
    };
  }

  return {
    INDIAN_CITIES,
    DESTINATIONS,
    ALL_DESTINATIONS: DESTINATIONS.map((d) => d.name),
    PREVIEW_DESTINATIONS: DESTINATIONS.slice(0, 7),
    EXPERIENCE_COLLECTIONS,
    getSamplePresets,
    findDestination
  };
})();
