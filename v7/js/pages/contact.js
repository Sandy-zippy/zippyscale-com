// Contact: the four steps fill a live preview and a mailto link. Nothing is posted anywhere.
document.querySelectorAll('[data-compose]').forEach(root => {
  const to = root.dataset.to, open = root.querySelector('[data-open]');
  const chips = [...root.querySelectorAll('.chip')], fields = [...root.querySelectorAll('[data-k]')];
  const out = k => root.querySelector(`[data-out="${k}"]`);
  const show = (k, v) => { const o = out(k); o.textContent = v || o.dataset.ph; o.classList.toggle('ph', !v); };
  const upd = () => {
    const subj = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent.trim()).join(', ');
    const v = Object.fromEntries(fields.map(f => [f.dataset.k, f.value.trim()]));
    show('subj', subj); ['sell', 'wrong', 'site'].forEach(k => show(k, v[k]));
    const body = [v.sell && `What we sell, and where: ${v.sell}`, v.wrong && `What's going wrong: ${v.wrong}`, v.site && `Website: ${v.site}`].filter(Boolean).join('\n\n');
    const q = [subj && `subject=${encodeURIComponent(subj)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join('&');
    open.href = `mailto:${to}${q ? '?' + q : ''}`;
  };
  chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); upd(); }));
  fields.forEach(f => f.addEventListener('input', upd));
  upd();
});
