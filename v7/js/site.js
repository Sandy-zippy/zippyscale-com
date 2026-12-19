// Entry for every page: <script type="module" src="(../)js/site.js"></script>
// Renders header/footer, sets html.motion, then starts every component found on the page.
import { reduced, reveals } from './core.js';
import { header, footer } from './nav.js';

const html = document.documentElement;
html.classList.add('js');
if (!reduced) html.classList.add('motion');
header(); footer();
reveals();

const has = s => document.querySelector(s);
const load = async (sel, mod) => { if (has(sel)) { const m = await import(mod); document.querySelectorAll(sel).forEach(el => m.default(el)); } };
load('[data-accordion]', './components/accordion.js');
load('[data-story]', './components/story.js');
load('[data-tunnel]', './components/tunnel.js');
load('[data-typelist]', './components/typelist.js');
load('[data-rooms]', './components/rooms.js');
load('[data-walk]', './components/walk.js');
load('[data-wall]', './components/wall.js');
load('[data-lookup]', './components/lookup.js');
load('[data-mailchips]', './components/mailchips.js');
load('[data-scene="hero-street"]', './scenes/hero-street.js');
load('[data-scene="campaign-board"]', './scenes/campaign-board.js');
