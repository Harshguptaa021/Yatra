window.YatraaUI = (function () {
  let toastTimer = null;

  function formatINR(amount) {
    const val = Number(amount) || 0;
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  return {
    formatINR,
    showToast,
    refreshIcons,
    getQueryParam
  };
})();
