/* Хвилинки фінансового тижня: на великому екрані — по одному екрану (← → чи кнопки внизу, F — на весь екран),
   на телефоні — усі екрани стрічкою одне під одним. */
(function () {
  var screens = [].slice.call(document.querySelectorAll('.screen'));
  var cur = 0;
  var prev = document.getElementById('prev'), next = document.getElementById('next'), pg = document.getElementById('pg');
  function show(i) {
    cur = Math.max(0, Math.min(screens.length - 1, i));
    screens.forEach(function (s, k) { s.classList.toggle('cur', k === cur); });
    if (pg) pg.textContent = (cur + 1) + ' / ' + screens.length;
    if (prev) prev.disabled = cur === 0;
    if (next) next.disabled = cur === screens.length - 1;
    if (history.replaceState) history.replaceState(null, '', '#' + (cur + 1));
  }
  var start = parseInt((location.hash || '').slice(1), 10);
  show(start > 0 ? start - 1 : 0);
  if (prev) prev.onclick = function () { show(cur - 1); };
  if (next) next.onclick = function () { show(cur + 1); };
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { show(cur + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { show(cur - 1); e.preventDefault(); }
    else if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') { full(); }
  });
  function full() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }
  var fs = document.getElementById('fs');
  if (fs) fs.onclick = full;
})();
