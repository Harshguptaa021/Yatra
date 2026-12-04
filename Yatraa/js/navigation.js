window.YatraaNav = (function () {
  const NAV_ITEMS = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'explore.html', label: 'Explore Destinations', key: 'explore' },
    { href: 'planner.html', label: 'Plan My Trip', key: 'planner' },
    { href: 'trip-details.html', label: 'Trip Roadmap', key: 'roadmap' },
    { href: 'saved-trips.html', label: 'My Trips', key: 'saved' },
    { href: 'index.html#about', label: 'About Yatraa', key: 'about' }
  ];

  function renderHeader(activeKey = 'home') {
    const header = document.getElementById('site-header');
    if (!header) return;

    const session = window.YatraaStorage ? YatraaStorage.getSession() : null;
    const authLink = session && session.name
      ? `<a href="profile.html" class="${activeKey === 'profile' ? 'active' : ''}">${session.name.split(' ')[0]}</a>`
      : `<a href="login.html" class="${activeKey === 'auth' ? 'active' : ''}">Login / Signup</a>`;

    header.innerHTML = `
      <div class="site-nav" id="siteNav">
        <div class="container nav-inner">
          <a href="index.html" class="brand" aria-label="Yatraa Home">
            <img src="assets/logo/yatraa-mark.svg" alt="" class="brand-mark" width="32" height="32">
            <span>Yatraa</span>
          </a>
          <nav class="nav-links" id="navLinks" aria-label="Primary Navigation">
            ${NAV_ITEMS.map((item) => `
              <a href="${item.href}" class="${item.key === activeKey ? 'active' : ''}">
                ${item.label}
              </a>
            `).join('')}
            ${authLink}
          </nav>
          <div class="nav-actions">
            <a href="planner.html" class="btn btn-sm">Plan Your Trip</a>
          </div>
          <button class="nav-burger" id="navBurger" type="button" aria-label="Toggle Menu" aria-expanded="false">
            <i data-lucide="menu"></i>
          </button>
        </div>
      </div>
    `;

    bindHeaderEvents();
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand">
                <img src="assets/logo/yatraa-mark.svg" alt="" class="brand-mark" width="32" height="32">
                <span>Yatraa</span>
              </a>
              <p class="section-sub" style="margin-top: 12px; font-size: 0.94rem;">
                Plan Smarter. Travel Better. A connected travel companion turning origin, dates, and budget into a realistic day-by-day roadmap.
              </p>
            </div>
            <div class="footer-col">
              <h4>Platform</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="explore.html">Explore Destinations</a></li>
                <li><a href="planner.html">Plan My Trip</a></li>
                <li><a href="trip-details.html">Trip Roadmap &amp; Budget</a></li>
                <li><a href="saved-trips.html">My Saved Trips</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Academic Project</h4>
              <ul class="footer-links">
                <li>B.Tech CSE Minor Project (2026–27)</li>
                <li>Lakshmi Narain College of Technology Excellence, Bhopal</li>
                <li>RGPV Bhopal · Supervisor: Dr. Sandeep Dubey</li>
                <li>Team: Harsh Gupta (0176CS241089), Harsh Gupta (0176CS241088), Harshit Kumar (0176CS241093)</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026–27 Yatraa · HTML5, CSS3 &amp; Vanilla JavaScript</span>
            <span>Photos: Wikimedia Commons · Maps: © OpenStreetMap contributors · Weather: Open-Meteo</span>
          </div>
        </div>
      </footer>
    `;
  }

  function bindHeaderEvents() {
    const nav = document.getElementById('siteNav');
    const links = document.getElementById('navLinks');
    const burger = document.getElementById('navBurger');

    const updateScroll = () => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    if (burger && links) {
      burger.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(isOpen));
      });

      links.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          links.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  return {
    renderHeader,
    renderFooter
  };
})();
