window.YatraaItinerary = (function () {
  function generateDays(trip) {
    const dest = YatraaData.findDestination(trip.destination);
    const totalDays = Math.max(2, Number(trip.days) || 3);
    const pax = Math.max(1, Number(trip.travellers) || 1);
    const attractions = dest.attractions || [];
    const foods = dest.food || [];
    const links = YatraaAPI.buildBookingLinks(trip.origin, trip.destination, trip.departureDate);

    const daysList = [];
    let attrIdx = 0;

    for (let d = 1; d <= totalDays; d++) {
      const items = [];

      if (d === 1) {
        items.push({
          id: `d${d}-arr`,
          time: '09:30 AM (Suggested)',
          title: `Arrive at ${dest.hubs.rail.split('(')[0].trim()} & Station-to-Hotel Transfer`,
          location: dest.hotels[0] ? dest.hotels[0].area : dest.name,
          duration: '1.5 hrs',
          mode: 'Auto / Cab',
          costPerPerson: 120,
          mapUrl: links.mapSearchUrl(`${dest.name} Railway Station`)
        });

        const lunchSpot = foods[0] || { name: `${dest.name} Local Kitchen`, dish: 'Regional Thali', area: 'City Center' };
        items.push({
          id: `d${d}-lunch`,
          time: '01:00 PM (Suggested)',
          title: `Lunch at ${lunchSpot.name} (${lunchSpot.dish})`,
          location: lunchSpot.area,
          duration: '1 hr',
          mode: 'Walk / Local Transit',
          costPerPerson: 240,
          mapUrl: links.mapSearchUrl(`${lunchSpot.name} ${dest.name}`)
        });

        if (attractions[attrIdx]) {
          const a = attractions[attrIdx++];
          items.push({
            id: `d${d}-a1`,
            time: '03:30 PM (Suggested)',
            title: `${a.name} (${a.cluster})`,
            location: a.cluster,
            duration: a.duration,
            mode: 'Local Mobility',
            costPerPerson: a.cost,
            mapUrl: links.mapSearchUrl(`${a.name} ${dest.name}`)
          });
        }

        const dinnerSpot = foods[foods.length - 1] || lunchSpot;
        items.push({
          id: `d${d}-din`,
          time: '08:00 PM (Suggested)',
          title: `Dinner at ${dinnerSpot.name}`,
          location: dinnerSpot.area,
          duration: '1.5 hrs',
          mode: 'Walk / Auto',
          costPerPerson: 280,
          mapUrl: links.mapSearchUrl(`${dinnerSpot.name} ${dest.name}`)
        });
      } else if (d === totalDays) {
        items.push({
          id: `d${d}-bf`,
          time: '08:30 AM (Suggested)',
          title: 'Breakfast & Hotel Checkout',
          location: 'Hotel Area',
          duration: '1.5 hrs',
          mode: 'Walk',
          costPerPerson: 160,
          mapUrl: links.mapSearchUrl(dest.name)
        });

        const lastSpot = attractions[attrIdx % Math.max(1, attractions.length)];
        if (lastSpot) {
          items.push({
            id: `d${d}-opt`,
            time: '10:30 AM (Suggested)',
            title: `Morning Stroll & Souvenirs near ${lastSpot.cluster}`,
            location: lastSpot.cluster,
            duration: '2 hrs',
            mode: 'Local Transit',
            costPerPerson: 150,
            mapUrl: links.mapSearchUrl(`${lastSpot.name} ${dest.name}`)
          });
        }

        items.push({
          id: `d${d}-ret`,
          time: '04:00 PM (Suggested)',
          title: `Transfer to Departure Hub & Return to ${trip.origin || 'Home'}`,
          location: dest.hubs.rail,
          duration: '2 hrs buffer',
          mode: 'Auto / Cab',
          costPerPerson: 120,
          mapUrl: links.mapSearchUrl(dest.hubs.rail)
        });
      } else {
        const bf = foods[0] || { name: 'Local Morning Cafe', dish: 'Breakfast & Chai', area: 'Main Market' };
        items.push({
          id: `d${d}-bf`,
          time: '08:30 AM (Suggested)',
          title: `Breakfast: ${bf.dish} at ${bf.name}`,
          location: bf.area,
          duration: '1 hr',
          mode: 'Walk / Scooter',
          costPerPerson: 160,
          mapUrl: links.mapSearchUrl(`${bf.name} ${dest.name}`)
        });

        for (let k = 0; k < 2; k++) {
          if (attractions.length) {
            const a = attractions[attrIdx % attractions.length];
            attrIdx++;
            items.push({
              id: `d${d}-a${k}`,
              time: k === 0 ? '10:00 AM (Suggested)' : '03:30 PM (Suggested)',
              title: `${a.name} (${a.cluster})`,
              location: a.cluster,
              duration: a.duration,
              mode: 'Clustered Route',
              costPerPerson: a.cost,
              mapUrl: links.mapSearchUrl(`${a.name} ${dest.name}`)
            });
          }
        }

        const lunch = foods[1] || bf;
        items.push({
          id: `d${d}-lunch`,
          time: '01:15 PM (Suggested)',
          title: `Lunch at ${lunch.name} (${lunch.dish})`,
          location: lunch.area,
          duration: '1 hr',
          mode: 'Nearby Stop',
          costPerPerson: 260,
          mapUrl: links.mapSearchUrl(`${lunch.name} ${dest.name}`)
        });
      }

      const dayGroupCost = items.reduce((sum, it) => sum + (Number(it.costPerPerson) || 0) * pax, 0);
      daysList.push({
        dayNumber: d,
        heading: d === 1 ? 'Arrival & Neighborhood Orientation' : d === totalDays ? 'Final Exploration & Return Departure' : `Clustered Sightseeing & Local Flavors`,
        items,
        dayGroupCost
      });
    }

    return daysList;
  }

  return {
    generateDays
  };
})();
