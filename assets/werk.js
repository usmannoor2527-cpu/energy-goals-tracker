'use strict';

const select = selector => document.querySelector(selector);
const narrow = matchMedia('(max-width: 940px)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const menu = select('#menu');
const toggle = select('[aria-controls="menu"]');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.hidden = false;
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});

const areas = [...document.querySelectorAll('.seu .area')];
const panels = [...document.querySelectorAll('.pane')];
const archive = select('#archiv details');
const sectionLinks = [...menu.querySelectorAll('a')];
const initial = select('nav [aria-current]');
function navigate(focus = false) {
  const id = location.hash.slice(1);
  const current = ['updates', 'archiv', 'seu'].includes(id)
    ? sectionLinks.find(link => link.hash === '#' + id || (id === 'seu' && link.pathname.endsWith('/seus.html')))
    : initial;
  sectionLinks.forEach(link => {
    if (link === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (archive && id === 'archiv') {
    archive.open = true;
    select('#archiv').scrollIntoView({behavior: 'instant'});
  }
  if (!panels.length) return;
  const target = panels.find(p => p.id === id);
  const active = target || panels[0];
  select('.seu').classList.toggle('selected', Boolean(target));
  panels.forEach(panel => { panel.hidden = panel !== active; });
  areas.forEach(link => {
    if (link.dataset.area === active.id && (target || !narrow.matches)) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  if (focus && narrow.matches) {
    (target || areas[0]).focus({preventScroll: true});
  }
  if (id !== 'inhalt') window.scrollTo({top: 0, behavior:'instant'});
}
window.addEventListener('hashchange', () => navigate(true));
narrow.addEventListener('change', () => {showMenu(false);navigate();});
document.documentElement.classList.add('enhanced');
navigate();

if (archive) {
  const rows = [...archive.querySelectorAll('tbody tr')];
  select('#searchBox').hidden = false;
  select('#search').oninput = event => {
    const term = event.target.value.trim().toLocaleLowerCase('de');
    rows.forEach(row => {
      row.hidden = !row.textContent.toLocaleLowerCase('de').includes(term);
    });
    select('#found').textContent = rows.filter(r => !r.hidden).length + ' von ' + rows.length;
  };
}

document.querySelectorAll('video').forEach(video => {
  const button = document.createElement('button');
  button.className = 'play';
  video.after(button);
  video.controls = false;
  function refresh() {
    button.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Film abspielen' : 'Film pausieren');
  }
  function play() {
    video.play().catch(refresh);
  }
  button.onclick = () => video.paused ? play() : video.pause();
  video.addEventListener('play', refresh);
  video.addEventListener('pause', refresh);
  function fallback() {
    const still = new Image();
    still.src = video.poster;
    still.alt = video.getAttribute('aria-label');
    video.replaceWith(still);
    button.remove();
  }
  if (video.error) return fallback();
  video.addEventListener('error', fallback, {once:true});
  motion.addEventListener('change', () => {if (motion.matches) video.pause();});
  refresh();
  if (!motion.matches && !navigator.connection?.saveData) play();
});
if (location.protocol === 'file:') document.documentElement.classList.add('local');
