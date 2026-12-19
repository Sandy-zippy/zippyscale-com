// Header and footer for every page. One source of truth for the sitemap.
import { href } from './core.js';

export const SERVICES = [
  ['aeo-ranking/', 'AEO ranking'],
  ['website-and-branding/', 'Website and branding'],
  ['landing-pages/', 'Landing pages'],
  ['creatives-for-ads/', 'Creatives for ads'],
  ['google-ads/', 'Google ads'],
  ['facebook-ads/', 'Facebook ads'],
  ['ai-automations/', 'AI automations'],
  ['social-media/', 'Social media'],
];
export const WORK = [
  ['work/', 'All work'],
  ['work/real-estate-coaching-vancouver/', 'Real estate coaching, Vancouver'],
  ['work/commercial-realtor-vancouver/', 'Commercial realtor, Vancouver'],
  ['work/clinic-builder/', 'Clinic builder, BC'],
  ['work/pet-robot-startup/', 'Pet robot startup'],
];
export const MAIL = 'sandy@zippyscale.com';
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const here = location.href.replace(/index\.html$/, '').replace(/[?#].*$/, '');
const cur = p => (here === href(p) ? ' aria-current="page"' : '');
const menu = (id, label, items, numbered) => `
  <div class="has-menu"><button type="button" aria-expanded="false" aria-controls="${id}">${label}${chev}</button>
    <div class="menu" id="${id}">${items.map(([p, t], i) => `<a href="${href(p)}"${cur(p)}>${numbered ? `<span>${String(i + 1).padStart(2, '0')}</span>` : '<span></span>'}${t}</a>`).join('')}</div></div>`;

export function header() {
  const h = document.querySelector('[data-site-head]');
  if (!h) return;
  h.className = 'site-head';
  h.innerHTML = `
    <a class="logo" href="${href('')}" aria-label="ZippyScale home"><img src="${href('img/logo-light.png')}" alt="ZippyScale" width="278" height="79"></a>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
    <nav class="nav" aria-label="Main">
      ${menu('m-services', 'Services', SERVICES, true)}
      ${menu('m-work', 'Work', WORK, false)}
      <a href="${href('about/')}"${cur('about/')}>About</a>
      <a href="${href('contact/')}"${cur('contact/')}>Contact</a>
      <a class="btn" href="mailto:${MAIL}">Email us</a>
    </nav>`;
  const burger = h.querySelector('.burger');
  burger.addEventListener('click', () => { const o = !h.hasAttribute('data-open'); h.toggleAttribute('data-open', o); burger.setAttribute('aria-expanded', o); });
  h.querySelectorAll('.has-menu').forEach(m => {
    const b = m.querySelector('button');
    const set = o => { m.toggleAttribute('data-open', o); b.setAttribute('aria-expanded', o); };
    b.addEventListener('click', e => { e.stopPropagation(); const o = !m.hasAttribute('data-open'); h.querySelectorAll('.has-menu[data-open]').forEach(x => x !== m && x.removeAttribute('data-open')); set(o); });
    if (matchMedia('(hover: hover)').matches) { m.addEventListener('mouseenter', () => innerWidth > 1023 && set(true)); m.addEventListener('mouseleave', () => innerWidth > 1023 && set(false)); }
  });
  document.addEventListener('click', e => { if (!h.contains(e.target)) h.querySelectorAll('.has-menu[data-open]').forEach(m => { m.removeAttribute('data-open'); m.querySelector('button').setAttribute('aria-expanded', false); }); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { h.querySelectorAll('.has-menu[data-open]').forEach(m => m.removeAttribute('data-open')); h.removeAttribute('data-open'); } });
  const solid = () => h.classList.toggle('is-solid', scrollY > 8 || h.dataset.solid === '1');
  addEventListener('scroll', solid, { passive: true }); solid();
}

export function footer() {
  const f = document.querySelector('[data-site-foot]');
  if (!f) return;
  f.className = 'site-foot';
  const list = items => `<ul role="list">${items.map(([p, t]) => `<li><a href="${href(p)}">${t}</a></li>`).join('')}</ul>`;
  f.innerHTML = `<div class="wrap">
    <div class="foot-top">
      <div><img src="${href('img/logo-light.png')}" alt="ZippyScale" width="278" height="79"><p>Vancouver, Canada.</p><a class="foot-mail" href="mailto:${MAIL}">${MAIL}</a></div>
      <div><h3>Services</h3>${list(SERVICES)}</div>
      <div><h3>Work</h3>${list(WORK)}</div>
      <div><h3>Company</h3>${list([['', 'Home'], ['about/', 'About'], ['contact/', 'Contact']])}</div>
    </div>
    <div class="foot-base"><span>ZippyScale, Vancouver, Canada</span><a href="mailto:${MAIL}">Email us</a></div>
  </div>`;
}
