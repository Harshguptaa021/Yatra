window.YatraaImages = (function () {
  const filePath = (name, width = 1000) =>
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name.replace(/ /g, '_'))}?width=${width}`;

  const fileCreditPage = (name) =>
    `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replace(/ /g, '_'))}`;

  const CATALOG = {
    udaipur: {
      alt: 'City Palace overlooking Lake Pichola in Udaipur, Rajasthan',
      creditLabel: 'Wikimedia Commons · Lake Pichola',
      files: ['Lake Pichola, Udaipur.jpg', 'Udaipur, India, Lake Pichola.jpg', 'Lake Pichola 0001.jpg']
    },
    manali: {
      alt: 'Snow-covered peaks and valley roads in Solang near Manali',
      creditLabel: 'Wikimedia Commons · Solang Valley',
      files: ['Solang valley under snow, 2015.jpg', 'Manali India 5.jpg', 'Manali 05.jpg']
    },
    goa: {
      alt: 'Palm-fringed shoreline at Palolem Beach in South Goa',
      creditLabel: 'Wikimedia Commons · Palolem Beach',
      files: ['Palolem Beach, south Goa.jpg', 'View of Palolem Beach from left end.jpg', 'Felix Beach.jpg']
    },
    kerala: {
      alt: 'Traditional wooden houseboat cruising the Kerala backwaters',
      creditLabel: 'Wikimedia Commons · Kerala Backwaters',
      files: ['Houseboat at Kerala Backwaters.jpg', 'A houseboat in Kerala.jpg', 'Kerala backwaters, Vembanad Lake, India.jpg']
    },
    jaipur: {
      alt: 'Facade of Hawa Mahal, the Palace of Winds, in Jaipur',
      creditLabel: 'Wikimedia Commons · Hawa Mahal',
      files: ['Hawa Mahal 03-jaipur.jpg', 'Hawa Mahal 11.jpg', 'Hawa Mahal profile.jpg']
    },
    rishikesh: {
      alt: 'Suspension bridge over the Ganga river in Rishikesh',
      creditLabel: 'Wikimedia Commons · Rishikesh',
      files: ['Rishikesh-Lakshman Jhula by Kaustubh Nayyar.jpg', 'Holiness of Ganga.jpg']
    },
    pachmarhi: {
      alt: 'Satpura forest hills and waterfalls in Pachmarhi, Madhya Pradesh',
      creditLabel: 'Wikimedia Commons · Pachmarhi',
      files: ['Bee Falls, Pachmarhi.jpg', 'Dhoopgarh Pachmarhi.jpg', 'Pachmarhi hills.jpg']
    },
    varanasi: {
      alt: 'Evening ghats along the Ganga river in Varanasi',
      creditLabel: 'Wikimedia Commons · Varanasi Ghats',
      files: ['Ghats of Varanasi.jpg', 'Dashashwamedh Ghat, Varanasi.jpg']
    },
    shimla: {
      alt: 'Christ Church and The Ridge in Shimla, Himachal Pradesh',
      creditLabel: 'Wikimedia Commons · Shimla Ridge',
      files: ['Christ Church Shimla.jpg', 'Shimla Ridge.jpg']
    },
    agra: {
      alt: 'White marble dome of the Taj Mahal in Agra',
      creditLabel: 'Wikimedia Commons · Taj Mahal',
      files: ['Taj Mahal in India - Kristrian Bertel.jpg', 'Taj Mahal, Agra, India edit3.jpg']
    },
    jaisalmer: {
      alt: 'Golden sandstone battlements of Jaisalmer Fort in Rajasthan',
      creditLabel: 'Wikimedia Commons · Jaisalmer Fort',
      files: ['Jaisalmer Fort 2013.jpg', 'Jaisalmer fort.jpg']
    },
    darjeeling: {
      alt: 'Lush tea gardens below Kanchenjunga in Darjeeling',
      creditLabel: 'Wikimedia Commons · Darjeeling Tea Estate',
      files: ['Darjeeling tea plantation.jpg', 'Kanchenjunga from Darjeeling.jpg']
    },
    ooty: {
      alt: 'Misty Nilgiri hills and tea slopes in Ooty',
      creditLabel: 'Wikimedia Commons · Ooty Nilgiris',
      files: ['Ooty tea gardens.jpg', 'Ooty lake.jpg']
    },
    munnar: {
      alt: 'Rolling emerald tea plantations in Munnar, Kerala',
      creditLabel: 'Wikimedia Commons · Munnar Hills',
      files: ['Munnar hill station kerala.jpg', 'Tea plantations in Munnar.jpg']
    },
    amritsar: {
      alt: 'Harmandir Sahib Golden Temple illuminated in Amritsar',
      creditLabel: 'Wikimedia Commons · Golden Temple',
      files: ['Golden Temple, Amritsar, Punjab UNEDITED.jpg', 'Harmandir Sahib, Amritsar.jpg']
    },
    khajuraho: {
      alt: 'Carved sandstone temples of Khajuraho in Madhya Pradesh',
      creditLabel: 'Wikimedia Commons · Khajuraho',
      files: ['Kandariya Mahadeva Temple, Khajuraho.jpg', 'Khajuraho Temples.jpg']
    },
    mussoorie: {
      alt: 'Cloud-kissed Garhwal ridges overlooking Mussoorie',
      creditLabel: 'Wikimedia Commons · Mussoorie',
      files: ['Mussoorie hills.jpg', 'Kempty Falls, Mussoorie.jpg']
    },
    kasol: {
      alt: 'Pine forests and Parvati river valley in Kasol',
      creditLabel: 'Wikimedia Commons · Parvati Valley',
      files: ['Parvati Valley, Kasol.jpg', 'Kasol Himachal Pradesh.jpg']
    },
    srinagar: {
      alt: 'Shikara boats floating on Dal Lake in Srinagar',
      creditLabel: 'Wikimedia Commons · Dal Lake',
      files: ['Dal Lake, Srinagar.jpg', 'Shikara on Dal Lake.jpg']
    },
    'mcleod-ganj': {
      alt: 'Dhauladhar mountain backdrop above McLeod Ganj',
      creditLabel: 'Wikimedia Commons · McLeod Ganj',
      files: ['Mcleodganj, Himachal Pradesh.jpg', 'Bhagsu Waterfall.jpg']
    }
  };

  const GLOBAL_PHOTO_FALLBACK = 'Hawa Mahal 11.jpg';

  function renderImg(key, options = {}) {
    const entry = CATALOG[key] || CATALOG.jaipur;
    const width = options.width || 960;
    const loadingAttr = options.eager ? 'fetchpriority="high"' : 'loading="lazy"';
    const classAttr = options.className ? ` class="${options.className}"` : '';

    return `<img
      src="${filePath(entry.files[0], width)}"
      alt="${entry.alt}"
      data-img-key="${key}"
      data-img-width="${width}"
      data-img-idx="0"
      ${loadingAttr}${classAttr}
      onload="YatraaImages.handleLoad(this)"
      onerror="YatraaImages.handleError(this)"
    >`;
  }

  function handleLoad(imgEl) {
    const frame = imgEl.closest('.media-frame');
    if (frame) frame.classList.add('loaded');
  }

  function handleError(imgEl) {
    const key = imgEl.dataset.imgKey;
    const width = Number(imgEl.dataset.imgWidth) || 960;
    const entry = CATALOG[key] || CATALOG.jaipur;
    const nextIdx = (Number(imgEl.dataset.imgIdx) || 0) + 1;
    imgEl.dataset.imgIdx = String(nextIdx);

    if (nextIdx < entry.files.length) {
      imgEl.src = filePath(entry.files[nextIdx], width);
    } else if (nextIdx === entry.files.length) {
      imgEl.src = filePath(GLOBAL_PHOTO_FALLBACK, width);
    } else {
      imgEl.onerror = null;
    }
  }

  function getCredit(key) {
    const entry = CATALOG[key] || CATALOG.jaipur;
    return {
      label: entry.creditLabel,
      url: fileCreditPage(entry.files[0])
    };
  }

  return {
    CATALOG,
    renderImg,
    handleLoad,
    handleError,
    getCredit
  };
})();
