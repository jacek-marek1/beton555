window.B555_CATALOG={"p745": {"name": "Szlifierka podwójna planetarna, sterowana pilotem TQ Grind", "img": "https://beton555.com/images/full/27e274de70873f79ddc0fecd98f5da1e.jpg", "net": 148035.0, "gross": 182083.05, "s50": false, "sku": "p745"}, "p466": {"name": "Lavina LP36 zestaw szlifujący na bazie zacieraczki", "img": "https://beton555.com/images/full/73686af1bb5ba6ad6aaedecd8e58d217.jpg", "net": 142778.0, "gross": 175616.94, "s50": false, "sku": "p466"}, "p693": {"name": "Lavina LP30E", "img": "https://beton555.com/images/full/2f1ec1f0daf9224e9581ec7812e06fcf.jpg", "net": 105173.0, "gross": 129362.79, "s50": false, "sku": "p693"}, "p767": {"name": "Szlifierka TQ Grind A5-L34 elektryczna, zdalnie sterowana", "img": "https://beton555.com/images/full/6631b8a9c23536aabc69588a1122138f.jpg", "net": 48300.0, "gross": 59409.0, "s50": true, "sku": "p767"}, "p809": {"name": "Szlifierka Lavina L30RS7 elektryczna, zdalnie sterowana", "img": "https://beton555.com/images/full/026da81547d5b1e2fe299bfd0ea58892.jpg", "net": 118000.0, "gross": 145140.0, "s50": false, "sku": "p809"}, "p757": {"name": "Szlifierka Lavina L31RES7 elektryczna, zdalnie sterowana", "img": "https://beton555.com/images/full/0458d3501c368c3efdbf84bbbe4f8b4a.jpg", "net": 132571.0, "gross": 163062.33, "s50": false, "sku": "p757"}, "p778": {"name": "Lavina 25RS7 szlifierka planetarna", "img": "https://beton555.com/images/full/cfcdf0de281dbed93865ad9ee1961cf1.jpg", "net": 108750.0, "gross": 133762.5, "s50": false, "sku": "p778"}, "p342": {"name": "LAVINA B36G-S, szlifierka", "img": "https://beton555.com/images/full/6c35204ed1e8d5a7b1e3a099bbf75eae.jpg", "net": 68645.0, "gross": 84433.35, "s50": true, "sku": "p342"}, "p700": {"name": "Lavina L30GKS7, szlifierka planetarna", "img": "https://beton555.com/images/full/16b5b4f264f8df8f2b1072760cc9e180.jpg", "net": 111548.0, "gross": 137204.04, "s50": false, "sku": "p700"}, "p699": {"name": "Lavina 30ES7, szlifierka planetarna", "img": "https://beton555.com/images/full/482bbcb5989b0d2b92e909dff7671663.jpg", "net": 78436.56, "gross": 96476.97, "s50": false, "sku": "p699"}, "p714": {"name": "Lavina 25LES7 szlifierka planetarna", "img": "https://beton555.com/images/full/6eb92895b4591d5f611fa9994527bb9b.jpg", "net": 66725.0, "gross": 82071.75, "s50": true, "sku": "p714"}, "p27": {"name": "DO ŚREDNIO TWARDEGO BETONU segment diamentowy podwójny (okrągły)", "img": "https://beton555.com/images/full/fe2c35dc75e58782723b32bc9795aefd.jpg", "net": 137.0, "gross": 168.51, "s50": false, "sku": "p27"}, "p816": {"name": "DO BARDZO TWARDEGO BETONU segment czarny X2R-EHC", "img": "https://beton555.com/images/full/8733f10d115d15d7c5bc3fee7df96249.jpg", "net": 167.0, "gross": 205.41, "s50": false, "sku": "p816"}, "p823": {"name": "LAVINA LV650EU odkurzacz przemysłowy", "img": "https://beton555.com/images/full/1ba4b7fa1e0cc6d1e91c8543e92dda48.jpg", "net": 20240.0, "gross": 24895.2, "s50": true, "sku": "p823"}, "p130": {"name": "Ultralit Hard Premium krzemian litu do betonu 18%", "img": "https://beton555.com/images/full/2ad368c084ee0fb87ddb05c658b95d95.jpg", "net": 291.74, "gross": 358.84, "s50": false, "sku": "p130"}};
/* Beton555 – prototyp. Prosty koszyk w localStorage (z fallbackiem w pamięci). */
(function () {
  document.documentElement.classList.add('js');

  var mem = null;
  function load() {
    try { return JSON.parse(localStorage.getItem('b555-cart') || '[]'); }
    catch (e) { return mem || []; }
  }
  function save(items) {
    mem = items;
    try { localStorage.setItem('b555-cart', JSON.stringify(items)); } catch (e) {}
  }

  function pln(n) {
    return n.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł';
  }

  function renderHeader() {
    var items = load();
    var count = items.reduce(function (s, i) { return s + i.qty; }, 0);
    var sum = items.reduce(function (s, i) { return s + i.qty * i.net; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    document.querySelectorAll('[data-cart-sum]').forEach(function (el) { el.textContent = pln(sum) + ' netto'; });
  }

  window.B555 = { load: load, save: save, pln: pln, renderHeader: renderHeader };
  renderHeader();
})();

window.B555_SPECS={"p745": {"brand": "TQ Grind", "cat": "Szlifierki planetarne (pilot)", "moc": "15 kW × 2", "dia": "Ø 1400 mm", "zas": "380 V", "ctrl": "Pilot", "old": null}, "p466": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "17 kW", "dia": "Ø 2 × 914 mm", "zas": "Propan", "ctrl": "Samojezdna", "old": null}, "p693": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "11 kW", "dia": null, "zas": "400 V", "ctrl": "Samojezdna", "old": null}, "p767": {"brand": "TQ Grind", "cat": "Szlifierki planetarne (pilot)", "moc": "18,5 kW", "dia": "Ø 835 mm", "zas": "380 V", "ctrl": "Pilot", "old": 58650.0}, "p809": {"brand": "Lavina", "cat": "Szlifierki planetarne (pilot)", "moc": "11 kW", "dia": "Ø 783 mm", "zas": "380 V", "ctrl": "Pilot", "old": null}, "p757": {"brand": "Lavina", "cat": "Szlifierki planetarne (pilot)", "moc": "15 kW", "dia": null, "zas": "380 V", "ctrl": "Pilot", "old": null}, "p778": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "11 kW", "dia": "Ø 673 mm", "zas": "380 V", "ctrl": "Pilot", "old": null}, "p342": {"brand": "Lavina", "cat": "Polerki wysokoobrotowe, pady i akcesoria", "moc": "13,3 kW", "dia": "Ø 965 mm", "zas": "Propan", "ctrl": "Pchana", "old": null}, "p700": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "17,9 kW", "dia": "Ø 783 mm", "zas": null, "ctrl": null, "old": null}, "p699": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "11 kW", "dia": "Ø 760 mm", "zas": "400 V", "ctrl": "Pchana", "old": null}, "p714": {"brand": "Lavina", "cat": "Szlifierki planetarne i jednogłowicowe", "moc": "11 kW", "dia": "Ø 673 mm", "zas": null, "ctrl": null, "old": null}};
/* Dodawanie do koszyka + panel potwierdzenia */
(function () {
  var C = window.B555_CATALOG, B = window.B555;
  function add(id, qty) {
    var items = B.load(), it = items.find(function (i) { return i.id === id; });
    if (it) it.qty += qty || 1; else items.push({ id: id, qty: qty || 1, net: C[id].net });
    B.save(items); B.renderHeader();
  }
  window.B555.add = add;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var drawer;
  function openDrawer(id) {
    var p = C[id], items = B.load();
    var sumN = items.reduce(function (s, i) { return s + i.qty * C[i.id].net; }, 0);
    var sumG = items.reduce(function (s, i) { return s + i.qty * C[i.id].gross; }, 0);
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.className = 'drawer';
      document.body.appendChild(drawer);
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer || e.target.closest('[data-close]')) drawer.classList.remove('is-open');
      });
    }
    var acc = ['p27', 'p816', 'p823', 'p130'].filter(function (a) { return a !== id; }).slice(0, 3).map(function (a) {
      var x = C[a];
      return '<li class="drawer__acc"><img src="' + x.img + '" alt=""><span>' + esc(x.name) + '<br><strong>' + B.pln(x.net) + ' netto</strong></span><button class="icon-btn" type="button" data-add-acc="' + a + '" aria-label="Dodaj">+</button></li>';
    }).join('');
    drawer.innerHTML =
      '<aside class="drawer__panel" role="dialog" aria-label="Dodano do koszyka">' +
      '<div class="drawer__head"><strong>Dodano do koszyka</strong><button class="icon-btn" data-close aria-label="Zamknij">×</button></div>' +
      '<div class="drawer__item"><img src="' + p.img + '" alt=""><div><p>' + esc(p.name) + '</p><p class="price__net">' + B.pln(p.net) + ' <span class="price__unit">netto</span></p><p class="price__gross">' + B.pln(p.gross) + ' brutto</p></div></div>' +
      '<div class="drawer__sum"><span>Koszyk razem</span><span><strong>' + B.pln(sumN) + ' netto</strong><br><small>' + B.pln(sumG) + ' brutto</small></span></div>' +
      '<div class="drawer__actions"><a class="btn btn--primary btn--block" href="koszyk.html">Przejdź do koszyka</a><button class="btn btn--outline btn--block" data-close type="button">Kontynuuj zakupy</button></div>' +
      '<p class="drawer__acc-title">Do tej maszyny przyda się <span class="ph">[dobór do potwierdzenia]</span></p><ul>' + acc + '</ul>' +
      '</aside>';
    requestAnimationFrame(function () { drawer.classList.add('is-open'); });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (b) {
      var q = document.querySelector('[data-qty]');
      add(b.dataset.add, b.hasAttribute('data-use-qty') && q ? parseInt(q.value, 10) || 1 : 1);
      openDrawer(b.dataset.add);
      return;
    }
    var a = e.target.closest('[data-add-acc]');
    if (a) { add(a.dataset.addAcc, 1); a.textContent = '✓'; a.disabled = true; openDrawer(a.dataset.addAcc); }
  });
})();

/* Porównywarka: do 4 produktów, zapis w localStorage */
(function () {
  var C = window.B555_CATALOG, S = window.B555_SPECS, B = window.B555, MAX = 4, KEY = 'b555-compare', mem = [];
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return mem; } }
  function save(l) { mem = l; try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var bar = document.createElement('div');
  bar.className = 'cmpbar'; bar.setAttribute('aria-live', 'polite');
  document.body.appendChild(bar);

  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }

  function render() {
    var l = load();
    document.querySelectorAll('[data-cmp-count]').forEach(function (el) { el.textContent = l.length; el.hidden = !l.length; });
    document.querySelectorAll('[data-compare]').forEach(function (b) {
      var on = l.indexOf(b.dataset.compare) > -1;
      b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on);
      var lab = b.querySelector('[data-cmp-label]'); if (lab) lab.textContent = on ? 'W porównaniu (usuń)' : 'Dodaj do porównania';
    });
    var onPage = !!document.querySelector('[data-cmp-table]');
    document.body.classList.toggle('has-cmpbar', !!l.length && !onPage);
    if (!l.length || onPage) { bar.classList.remove('is-open'); } else {
      var slots = '';
      for (var i = 0; i < MAX; i++) {
        var id = l[i];
        slots += id ? '<div class="cmpbar__slot"><img src="' + C[id].img + '" alt=""><span>' + esc(C[id].name) + '</span><button type="button" data-cmp-remove="' + id + '" aria-label="Usuń z porównania">×</button></div>'
                    : '<div class="cmpbar__slot cmpbar__slot--empty">Dodaj produkt</div>';
      }
      bar.innerHTML = '<div class="container cmpbar__inner"><strong class="cmpbar__title">Porównanie <span>' + l.length + '/' + MAX + '</span></strong><div class="cmpbar__slots">' + slots + '</div>' +
        '<div class="cmpbar__actions"><a class="btn btn--primary' + (l.length < 2 ? ' is-disabled' : '') + '" href="porownaj.html">Porównaj (' + l.length + ')</a><button class="link" type="button" data-cmp-clear>Wyczyść</button></div></div>';
      bar.classList.add('is-open');
    }
    if (onPage) renderTable();
  }

  function renderTable() {
    var l = load(), box = document.querySelector('[data-cmp-table]'), empty = document.querySelector('[data-cmp-empty]');
    var diffOnly = (document.querySelector('[data-cmp-diff]') || {}).checked;
    empty.hidden = !!l.length; box.hidden = !l.length;
    if (!l.length) { box.innerHTML = ''; return; }
    var minNet = Math.min.apply(null, l.map(function (id) { return C[id].net; }));
    var kw = function (id) { var m = (S[id].moc || '').match(/([\d,]+)\s*kW(?:\s*×\s*(\d))?/); return m ? parseFloat(m[1].replace(',', '.')) * (m[2] ? +m[2] : 1) : 0; };
    var maxKw = Math.max.apply(null, l.map(kw));
    var na = '<span class="spec--na" title="brak danych w sklepie">brak danych</span>';
    var rows = [
      ['Cena netto', function (id) { return '<strong class="' + (l.length > 1 && C[id].net === minNet ? 'cmp__best' : '') + '">' + B.pln(C[id].net) + '</strong>' + (S[id].old ? '<br><s class="muted">' + B.pln(S[id].old) + '</s>' : ''); }, function (id) { return C[id].net; }],
      ['Cena brutto', function (id) { return B.pln(C[id].gross); }, function (id) { return C[id].gross; }],
      ['START 50%', function (id) { return C[id].s50 ? 'Tak, dziś ' + B.pln(C[id].net / 2) + ' netto' : 'Nie'; }, function (id) { return !!C[id].s50; }],
      ['Marka', function (id) { return esc(S[id].brand); }, function (id) { return S[id].brand; }],
      ['Kategoria', function (id) { return esc(S[id].cat); }, function (id) { return S[id].cat; }],
      ['Moc silnika', function (id) { return S[id].moc ? '<span class="' + (l.length > 1 && kw(id) === maxKw ? 'cmp__best' : '') + '">' + esc(S[id].moc) + '</span>' : na; }, function (id) { return S[id].moc; }],
      ['Średnica robocza', function (id) { return S[id].dia ? esc(S[id].dia) : na; }, function (id) { return S[id].dia; }],
      ['Zasilanie', function (id) { return S[id].zas ? esc(S[id].zas) : na; }, function (id) { return S[id].zas; }],
      ['Sterowanie', function (id) { return S[id].ctrl ? esc(S[id].ctrl) : na; }, function (id) { return S[id].ctrl; }]
    ];
    var head = '<tr><th scope="col"><span class="muted">' + l.length + ' z ' + MAX + ' produktów</span></th>' + l.map(function (id) {
      return '<th scope="col"><div class="cmp__prod"><button class="cmp__x" type="button" data-cmp-remove="' + id + '" aria-label="Usuń">×</button><img src="' + C[id].img + '" alt=""><a href="produkt.html">' + esc(C[id].name) + '</a>' +
        '<button class="btn btn--primary btn--block" type="button" data-add="' + id + '">Do koszyka</button></div></th>';
    }).join('') + (l.length < MAX ? '<th scope="col"><a class="cmp__add" href="lista.html">+ Dodaj maszynę</a></th>' : '') + '</tr>';
    var body = rows.map(function (r) {
      var vals = l.map(r[2]), same = vals.every(function (v) { return v === vals[0]; });
      if (diffOnly && same && l.length > 1) return '';
      return '<tr class="' + (!same ? 'is-diff' : '') + '"><th scope="row">' + r[0] + '</th>' + l.map(function (id) { return '<td>' + r[1](id) + '</td>'; }).join('') + (l.length < MAX ? '<td></td>' : '') + '</tr>';
    }).join('');
    box.innerHTML = '<table class="cmp__table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-compare]');
    if (b) {
      var l = load(), id = b.dataset.compare, i = l.indexOf(id);
      if (i > -1) l.splice(i, 1);
      else if (l.length >= MAX) { toast('Możesz porównać maksymalnie ' + MAX + ' produkty. Usuń jeden z paska na dole.'); return; }
      else l.push(id);
      save(l); render(); return;
    }
    var r = e.target.closest('[data-cmp-remove]');
    if (r) { save(load().filter(function (x) { return x !== r.dataset.cmpRemove; })); render(); return; }
    if (e.target.closest('[data-cmp-clear]')) { save([]); render(); return; }
    var dis = e.target.closest('.is-disabled');
    if (dis) { e.preventDefault(); toast('Dodaj jeszcze jeden produkt, żeby porównać.'); }
  });
  document.addEventListener('change', function (e) { if (e.target.matches('[data-cmp-diff]')) renderTable(); });
  render();
})();

/* Linki do stron spoza zakresu prototypu: komunikat zamiast martwego kliknięcia */
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href="#"]');
  if (!a) return;
  e.preventDefault();
  var t = document.querySelector('.toast'); if (t) t.remove();
  t = document.createElement('div'); t.className = 'toast';
  t.textContent = 'Ta podstrona nie jest częścią prototypu. Działają: strona główna, lista, karta produktu, porównanie, koszyk i zamówienie.';
  document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
});

/* Menu kategorii pod przyciskiem „Produkty”: hover na desktopie, klik i Esc */
(function () {
  var m = document.querySelector('[data-megamenu]'); if (!m) return;
  var btn = m.querySelector('button'), t;
  function set(o) { m.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', o); }
  btn.addEventListener('click', function () { set(!m.classList.contains('is-open')); });
  m.addEventListener('mouseenter', function () { clearTimeout(t); set(true); });
  m.addEventListener('mouseleave', function () { t = setTimeout(function () { set(false); }, 200); });
  document.addEventListener('click', function (e) { if (!m.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
})();
