// About Me: who Sameer is, at a glance, for recruiters.
import { h, setupRoot, iconSVG } from './projects.kit.js';
import resume from '../lib/resume-data.js';

// Original voxel portrait fallback: developer with glasses and dark hair.
const PORTRAIT = [
  '.......hhhhhh.......',
  '.....hhhhhhhhhh.....',
  '....hhHHhhhhhhhhh...',
  '...hhhhhhhhhhhhhhh..',
  '...hhhsssssssssshh..',
  '...hhssssssssssssh..',
  '..fKKKKKKKKKKKKKKf..',
  '..fkkkkkllllllkkkf..',
  '..fkkkkllLLLLllkkf..',
  '..fkrkklLgLLLLlkkf..',
  '..fkkkklLLLLLLlkkf..',
  '..fkkkklLLLLLLlkkf..',
  '..fkkkkllLLLLllkkf..',
  '...kkkkkllllllkkk...',
  '....ssssssssssss....',
  '.......SssssS.......',
  '...ccccwwwwwwcccc...',
  '..ccccccwwwwcccccc..',
  '.cccccccccccccccccc.',
  'cCccccccccccccccccCc',
];
const PAL = {
  h: '#2a211c', H: '#54433a', s: '#b97a4c', S: '#94582f', f: '#c58656',
  K: '#59606d', k: '#2b2f38', l: '#9aa3b3', L: '#2f6cc4', g: '#cde8ff', r: '#e2352a',
  c: '#3a404c', C: '#272c35', w: '#f3f3f3',
};

export function drawPortrait(px = 96) {
  const dpr = Math.min(2, window.devicePixelRatio || 1) || 1;
  const c = document.createElement('canvas');
  c.width = px * dpr; c.height = px * dpr;
  c.style.width = px + 'px'; c.style.height = px + 'px';
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', 'Voxel portrait of Sameer Kumar');
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  // sky + hill backdrop
  const sky = g.createLinearGradient(0, 0, 0, px);
  sky.addColorStop(0, '#2f7cf0'); sky.addColorStop(.62, '#8cc3ff'); sky.addColorStop(1, '#d8edff');
  g.fillStyle = sky; g.fillRect(0, 0, px, px);
  const cell = Math.floor(px / 22);
  const cols = Math.ceil(px / cell);
  for (let x = 0; x < cols; x++) {
    const top = Math.round(px * 0.66 + Math.sin(x * 0.42 + 1.2) * cell * 1.4);
    for (let y = top; y < px; y += cell) {
      g.fillStyle = ((x + Math.floor(y / cell)) % 3 === 0) ? '#46ad35' : '#3c9d2c';
      g.fillRect(x * cell, y, cell, cell);
    }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x * cell, top, cell, 1);
  }
  // little cloud
  g.fillStyle = 'rgba(255,255,255,.9)';
  [[2, 3, 4], [3, 2, 2], [15, 4, 4], [16, 3, 2]].forEach(([x, y, w]) => g.fillRect(x * cell, y * cell, w * cell, cell));
  // figure
  const ox = Math.round((px - 20 * cell) / 2), oy = px - 20 * cell;
  PORTRAIT.forEach((row, r) => [...row].forEach((ch, i) => {
    const col = PAL[ch]; if (!col) return;
    const x = ox + i * cell, y = oy + r * cell;
    g.fillStyle = col; g.fillRect(x, y, cell, cell);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, y, cell, 1);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, y + cell - 1, cell, 1);
  }));
  return c;
}

// small original badge icons for highlight cards
const BADGES = {
  rag: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db8ff"/><stop offset="1" stop-color="#1f5fd0"/></linearGradient></defs>
    <rect x="4" y="4" width="24" height="24" rx="4" fill="url(#kxab1)" stroke="#16449a"/>
    <path d="M10 11h12M10 16h9M10 21h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <circle cx="22.5" cy="20.5" r="3" fill="#ffd23a" stroke="#b07b00"/></svg>`,
  ml: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e8ef"/></linearGradient></defs>
    <rect x="3" y="4" width="26" height="19" rx="2" fill="url(#kxab3)" stroke="#5b616c"/>
    <rect x="7" y="14" width="3.8" height="6" fill="#2f9be0"/><rect x="13" y="10" width="3.8" height="10" fill="#3caa3c"/><rect x="19" y="7" width="3.8" height="13" fill="#f7c21e"/>
    <path d="M7 27h18" stroke="#5b616c" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  intern: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb870"/><stop offset="1" stop-color="#d46b1a"/></linearGradient></defs>
    <rect x="4" y="10" width="24" height="16" rx="2" fill="url(#kxab2)" stroke="#7a3a0a"/>
    <path d="M12 10V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" fill="none" stroke="#7a3a0a" stroke-width="2"/>
    <path d="M4 16h24" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
    <rect x="14" y="14.5" width="4" height="4" rx=".8" fill="#fff"/></svg>`,
  cert: `<svg viewBox="0 0 32 32" width="32" height="32">
    <circle cx="16" cy="13" r="8" fill="#46ad35" stroke="#1e6114" stroke-width="1.5"/>
    <path d="M12 13l2.6 2.8L20.5 10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 20.5L10 29l6-3 6 3-2-8.5" fill="#2457c9" stroke="#163b8c"/></svg>`,
};

export default {
  id: 'about',
  title: 'About Me',
  icon: 'about',
  size: [660, 590],
  minSize: [360, 320],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    const nameEl = h('h1', { class: 'ab-name', text: resume.name });
    const nickEl = h('span', { class: 'ab-nick', text: `"${resume.nickname}"` });
    const roleEl = h('p', { class: 'ab-role', text: resume.tagline.replace(/\s*\|\s*/g, ' · ') });
    const locEl = h('p', { class: 'ab-loc' }, h('span', { class: 'ab-pin', 'aria-hidden': 'true' }), h('span', { text: resume.location }));
    const bioEl = h('p', { class: 'ab-bio', text: resume.summary });

    const cards = resume.highlights.map((hl) => h('article', { class: 'ab-card' },
      h('span', { class: 'ab-badge', html: BADGES[hl.key] || '' }),
      h('div', { class: 'ab-card-text' }, h('h3', { text: hl.title }), h('p', { text: hl.text }))));

    const chips = resume.chips.map((c) => h('li', { class: 'ab-chip', text: c }));

    const btnResume = h('button', { class: 'xp-btn default', type: 'button' }, h('span', { html: iconSVG('doc', 16) }), 'Open My Resume');
    const btnProjects = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('folder', 16) }), 'View My Projects');
    const btnContact = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('mail', 16) }), 'Contact Me');
    const btnLinked = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('linkedin', 16) }), 'LinkedIn');
    const btnGithub = h('button', { class: 'xp-btn', type: 'button', hidden: true }, 'GitHub');
    btnResume.addEventListener('click', () => ctx.openApp('resume'));
    btnProjects.addEventListener('click', () => ctx.openApp('projects'));
    btnContact.addEventListener('click', () => ctx.openApp('contact'));

    const avatar = h('div', { class: 'ab-avatar' });
    const photo = h('img', { src: '/data/covers/sameer-avatar.webp', alt: 'Photo of Sameer Kumar', style: { width: '98px', height: '98px', objectFit: 'cover', borderRadius: '3px', display: 'block' } });
    photo.addEventListener('error', () => { avatar.textContent = ''; avatar.append(drawPortrait(96)); }, { once: true });
    avatar.append(photo);

    root.append(
      h('div', { class: 'ab-scroll' },
        h('header', { class: 'ab-head' },
          avatar,
          h('div', { class: 'ab-id' }, h('div', { class: 'ab-nameline' }, nameEl, nickEl), roleEl, locEl)),
        h('div', { class: 'ab-body' },
          h('section', { class: 'ab-sec' }, h('h2', { text: 'About me' }), bioEl),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Highlights' }), h('div', { class: 'ab-cards' }, cards)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Skills' }), h('ul', { class: 'ab-chips' }, chips)))),
      h('footer', { class: 'ab-actions' }, btnResume, btnProjects, btnContact, btnGithub, btnLinked));

    let alive = true;
    ctx.site.then((site) => {
      if (!alive) return;
      const s = (site && site.settings) || {};
      if (s.displayName) nameEl.textContent = s.displayName;
      if (s.nickname) nickEl.textContent = `"${s.nickname}"`;
      if (s.role) roleEl.textContent = s.role;
      if (s.location) locEl.lastChild.textContent = s.location;
      if (s.about) bioEl.textContent = s.about;
      if (s.github) {
        btnGithub.hidden = false;
        btnGithub.addEventListener('click', () => window.open(s.github, '_blank', 'noopener'));
      }
      if (s.linkedin) {
        btnLinked.hidden = false;
        btnLinked.addEventListener('click', () => window.open(s.linkedin, '_blank', 'noopener'));
      }
    }).catch(() => {});

    return {
      unmount() { alive = false; bag.dispose(); },
      onFocus() {},
    };
  },
};
