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
