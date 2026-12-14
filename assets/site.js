{
  // English is in the HTML; French is shown when the visitor's browser prefers it or they pick it.
  const root = document.documentElement;
  const button = document.getElementById('lang');
  const titles = { en: root.dataset.titleEn, fr: root.dataset.titleFr };

  const apply = (lang) => {
    root.classList.toggle('fr', lang === 'fr');
    root.lang = lang;
    if (titles[lang]) document.title = titles[lang];
    // Screenshots: the HTML has the English ones; French ones are named in data-src-fr.
    document.querySelectorAll('img[data-src-fr]').forEach((img) => {
      if (!img.dataset.srcEn) { img.dataset.srcEn = img.getAttribute('src'); img.dataset.altEn = img.alt; }
      const fr = lang === 'fr';
      img.src = fr ? img.dataset.srcFr : img.dataset.srcEn;
      img.alt = fr ? img.dataset.altFr : img.dataset.altEn;
    });
    if (button) {
      button.textContent = lang === 'fr' ? 'English' : 'Français';
      button.setAttribute('aria-label', lang === 'fr' ? 'Read this page in English' : 'Lire cette page en français');
    }
  };

  let saved = null;
  try { saved = localStorage.getItem('strata-lang'); } catch (e) { /* storage unavailable */ }
  const preferred = (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  apply(saved === 'fr' || saved === 'en' ? saved : preferred);

  if (button) button.addEventListener('click', () => {
    const next = root.classList.contains('fr') ? 'en' : 'fr';
    apply(next);
    try { localStorage.setItem('strata-lang', next); } catch (e) { /* storage unavailable */ }
  });
}
