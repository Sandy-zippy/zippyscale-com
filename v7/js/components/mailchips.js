// Chips that prefill a mailto subject. <div data-mailchips data-to="x@y" data-base="Subject start"> chips are <button class="chip" data-v>
// and the link to update is [data-mail-link]; an optional [data-mail-subj] shows the subject live. Nothing is posted anywhere.
export default function mailchips(root) {
  const link = root.querySelector('[data-mail-link]');
  const chips = [...root.querySelectorAll('.chip')];
  const to = root.dataset.to;
  const upd = () => {
    const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent.trim());
    const subj = on.length ? on.join(', ') : (root.dataset.base || '');
    link.href = `mailto:${to}${subj ? `?subject=${encodeURIComponent(subj)}` : ''}`;
    const out = root.querySelector('[data-mail-subj]'); if (out) out.textContent = subj;
  };
  chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); upd(); }));
  upd();
}
