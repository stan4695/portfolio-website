(function () {
  'use strict';
  try {
    if ('scrollRestoration' in history && !window.location.hash) {
      history.scrollRestoration = 'manual';
    }
    var savedTheme = localStorage.getItem('portfolio-theme');
    var theme = savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);

    var savedLang = localStorage.getItem('portfolio-lang');
    if (savedLang === 'en' || savedLang === 'ro') {
      document.documentElement.setAttribute('lang', savedLang);
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
