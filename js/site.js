// ZippyScale site: menu toggle and the one hero moment (the machine opens into its five parts).
(function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  }
  var m = document.querySelector('.machine');
  if (m) {
    var go = function () { m.classList.add('open'); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) go();
    else requestAnimationFrame(function () { setTimeout(go, 250); });
  }
})();
