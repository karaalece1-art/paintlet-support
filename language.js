// Language travels with the link. No cookie or browser storage is needed.
const pages = [...document.querySelectorAll('main > article')];
const menu = document.querySelector('select');
const brand = document.querySelector('.brand');

function matchLanguage(tag) {
  const parts = tag.toLowerCase().replaceAll('_', '-').split('-');
  let code = parts[0];
  if (code === 'zh') {
    return !parts.includes('hans') && parts.some(s => ['tw','hk','mo','hant'].includes(s))
      ? 'zh-Hant' : 'zh-Hans';
  }
  if (code === 'pt' && parts.includes('br')) return 'pt-BR';
  if (code === 'in') code = 'id';
  return pages.find(page => page.id === code)?.id;
}

function showLanguage() {
  const hash = location.hash.slice(1);
  const target = document.getElementById(hash);
  const section = target?.closest('article');
  const lang = section?.id || matchLanguage(hash) ||
    matchLanguage(new URLSearchParams(location.search).get('lang') || '') ||
    navigator.languages.map(matchLanguage).find(Boolean) || 'en';
  const active = document.getElementById(lang);
  for (const page of pages) page.hidden = page !== active;
  document.documentElement.lang = lang;
  document.documentElement.dir = active.dir;
  document.title = 'Paintlet · ' + active.querySelector('h1').textContent;
  menu.value = lang;
  menu.setAttribute('aria-label', active.dataset.language);
  menu.parentElement.hidden = false;
  brand.href = './#' + lang;
  if (section && section !== target) target.scrollIntoView();
  else if (['support', 'features', 'how-to-play'].includes(hash)) {
    active.querySelector(hash === 'support' ? '.help' : '.modes')?.scrollIntoView();
  } else if (hash) window.scrollTo(0, 0);
}

menu.addEventListener('change', () => { location.hash = menu.value; });
window.addEventListener('hashchange', showLanguage);
showLanguage();
