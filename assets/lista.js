/* Lista: filtry działające od razu + sortowanie */
(function () {
  var grid = document.querySelector('[data-grid]');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.children);
  var labels = {};
  document.querySelectorAll('.filters input').forEach(function (i) { labels[i.name + ':' + i.value] = i.parentElement.querySelector('span').textContent; });
  if (/start50=1/.test(location.search)) { var s = document.querySelector('input[name=s50]'); if (s) s.checked = true; }

  function selected(name) {
    return Array.prototype.map.call(document.querySelectorAll('.filters input[name=' + name + ']:checked'), function (i) { return i.value; });
  }
  function apply() {
    var f = { s50: selected('s50'), brand: selected('brand'), power: selected('power'), dia: selected('dia'), ctrl: selected('ctrl') };
    var shown = 0;
    cards.forEach(function (c) {
      var d = c.dataset, ok = true;
      if (f.s50.length && d.s50 !== '1') ok = false;
      if (f.brand.length && f.brand.indexOf(d.brand) < 0) ok = false;
      if (f.power.length && f.power.indexOf(d.power) < 0) ok = false;
      if (f.ctrl.length && f.ctrl.indexOf(d.ctrl) < 0) ok = false;
      if (f.dia.length) {
        var v = parseFloat(d.dia);
        ok = ok && !isNaN(v) && f.dia.some(function (r) { var p = r.split('-'); return v >= +p[0] && v <= +p[1]; });
      }
      c.hidden = !ok; if (ok) shown++;
    });
    document.querySelector('[data-count]').textContent = shown;
    document.querySelector('[data-empty]').hidden = shown > 0;
    var act = document.querySelector('[data-active]');
    act.innerHTML = '';
    document.querySelectorAll('.filters input:checked').forEach(function (i) {
      var t = document.createElement('button');
      t.type = 'button'; t.className = 'toolbar__tag'; t.textContent = labels[i.name + ':' + i.value];
      t.addEventListener('click', function () { i.checked = false; apply(); });
      act.appendChild(t);
    });
  }
  function sort(mode) {
    var list = cards.slice();
    if (mode !== 'default') list.sort(function (a, b) { return (mode === 'asc' ? 1 : -1) * (a.dataset.net - b.dataset.net); });
    list.forEach(function (c) { grid.appendChild(c); });
  }
  document.querySelector('.filters').addEventListener('change', apply);
  document.querySelector('[data-sort]').addEventListener('change', function (e) { sort(e.target.value); });
  document.querySelectorAll('[data-clear]').forEach(function (b) {
    b.addEventListener('click', function () { document.querySelectorAll('.filters input').forEach(function (i) { i.checked = false; }); apply(); });
  });
  apply();
})();
