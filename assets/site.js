// search and filter for the long pages (wild, trainers, forms, megas)
(function () {
  var q = document.getElementById('q');
  if (!q) return;
  var imp = document.getElementById('important');
  var count = document.getElementById('count');
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  // units that can be hidden, and the section that holds them (to show a place when its name matches)
  var units = Array.prototype.slice.call(document.querySelectorAll('.area, .trainer, .form, table.megas tbody tr'));
  units.forEach(function (u) {
    var sec = u.closest('.place');
    u._t = norm(u.textContent + ' ' + (sec ? sec.querySelector('h3').textContent : ''));
  });
  var places = Array.prototype.slice.call(document.querySelectorAll('.place'));
  function run() {
    var words = norm(q.value.trim()).split(/\s+/).filter(Boolean);
    var onlyImp = imp && imp.checked;
    var n = 0;
    units.forEach(function (u) {
      var ok = words.every(function (w) { return u._t.indexOf(w) >= 0; });
      if (onlyImp && !u.classList.contains('important')) ok = false;
      u.classList.toggle('hidden', !ok);
      if (ok) n++;
    });
    places.forEach(function (p) { p.classList.toggle('hidden', !p.querySelector('.trainer:not(.hidden)')); });
    document.querySelectorAll('h2.group').forEach(function (h) {
      var el = h.nextElementSibling, any = false;
      while (el && !(el.tagName === 'H2')) { if (!el.classList.contains('hidden')) any = true; el = el.nextElementSibling; }
      h.classList.toggle('hidden', !any);
    });
    count.textContent = (words.length || onlyImp) ? n + ' / ' + units.length : '';
  }
  q.addEventListener('input', run);
  if (imp) imp.addEventListener('change', run);
  var p = new URLSearchParams(location.search).get('q');
  if (p) { q.value = p; run(); }
})();
