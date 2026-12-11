/* Koszyk i zamówienie: render z localStorage, netto / VAT / brutto, START 50% */
(function () {
  var C = window.B555_CATALOG, B = window.B555, VAT = 0.23;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // Pusty koszyk w prototypie: dodaj TQ Grind, żeby ścieżka zawsze miała co pokazać
  if (!B.load().length && /koszyk|zamowienie/.test(location.pathname)) B.save([{ id: 'p767', qty: 1, net: C.p767.net }]);

  function totals(items) {
    var net = items.reduce(function (s, i) { return s + i.qty * C[i.id].net; }, 0);
    var gross = items.reduce(function (s, i) { return s + i.qty * C[i.id].gross; }, 0);
    var s50 = items.reduce(function (s, i) { return s + (C[i.id].s50 ? i.qty * C[i.id].gross : 0); }, 0);
    return { net: net, vat: gross - net, gross: gross, s50: s50 };
  }
  function rows(t, ship) {
    return '<div><dt>Wartość netto</dt><dd>' + B.pln(t.net) + '</dd></div>' +
      '<div><dt>VAT 23%</dt><dd>' + B.pln(t.vat) + '</dd></div>' +
      '<div><dt>Dostawa</dt><dd>' + ship + '</dd></div>' +
      '<div class="summary__total"><dt>Razem brutto</dt><dd>' + B.pln(t.gross) + '<small>' + B.pln(t.net) + ' netto</small></dd></div>';
  }

  /* ---------- koszyk.html ---------- */
  var list = document.querySelector('[data-cart-list]');
  if (list) {
    var render = function () {
      var items = B.load(), t = totals(items);
      list.innerHTML = items.map(function (i) {
        var p = C[i.id];
        return '<article class="line">' +
          '<img src="' + p.img + '" alt="">' +
          '<div class="line__info"><a class="line__name" href="produkt.html">' + esc(p.name) + '</a>' + (p.s50 ? '<span class="badge">START 50%</span>' : '') +
          '<button class="link line__remove" type="button" data-remove="' + i.id + '">Usuń</button></div>' +
          '<div class="qty qty--sm"><button type="button" data-step="-1" data-id="' + i.id + '">−</button><input value="' + i.qty + '" readonly aria-label="Ilość"><button type="button" data-step="1" data-id="' + i.id + '">+</button></div>' +
          '<div class="line__price"><strong>' + B.pln(p.net * i.qty) + '</strong> <span class="price__unit">netto</span><span class="price__gross">' + B.pln(p.gross * i.qty) + ' brutto</span></div>' +
          '</article>';
      }).join('');
      document.querySelector('[data-cart-empty]').hidden = items.length > 0;
      document.querySelector('[data-summary]').innerHTML = rows(t, '<span class="ph">[wycena w kolejnym kroku]</span>');
      document.querySelector('[data-s50]').hidden = !t.s50;
      B.renderHeader();
    };
    list.addEventListener('click', function (e) {
      var items = B.load(), b = e.target.closest('[data-step]'), r = e.target.closest('[data-remove]');
      if (b) { items.forEach(function (i) { if (i.id === b.dataset.id) i.qty = Math.max(1, i.qty + +b.dataset.step); }); }
      if (r) { items = items.filter(function (i) { return i.id !== r.dataset.remove; }); }
      B.save(items); render();
    });
    document.querySelector('[data-cart-clear]').addEventListener('click', function () { B.save([]); render(); });
    var up = document.querySelector('[data-upsell]');
    up.innerHTML = ['p27', 'p823', 'p130'].map(function (k) {
      var p = C[k];
      return '<article class="acc"><img src="' + p.img + '" alt=""><div class="acc__body"><p class="acc__name">' + esc(p.name) + '</p><p class="acc__price">' + B.pln(p.net) + ' <span class="price__unit">netto</span></p></div><button class="btn btn--outline btn--sm" type="button" data-up="' + k + '">Dodaj</button></article>';
    }).join('');
    up.addEventListener('click', function (e) { var b = e.target.closest('[data-up]'); if (b) { B.add(b.dataset.up, 1); render(); } });
    render();
  }

  /* ---------- zamowienie.html ---------- */
  var form = document.querySelector('[data-checkout]');
  if (form) {
    var items = B.load(), t = totals(items);
    document.querySelector('[data-items]').innerHTML = items.map(function (i) {
      var p = C[i.id];
      return '<li><img src="' + p.img + '" alt=""><span>' + esc(p.name) + '<small>' + i.qty + ' szt. · ' + B.pln(p.net * i.qty) + ' netto</small></span></li>';
    }).join('');
    var shipLabel = { pal: '<span class="ph">[wycena]</span>', dhl: '<span class="ph">[koszt]</span>', odb: '0,00 zł' };
    var update = function () {
      var ship = form.ship.value, pay = form.pay.value;
      document.querySelector('[data-summary]').innerHTML = rows(t, shipLabel[ship]);
      var plan = document.querySelector('[data-plan]'), half = t.s50 / 2, rest = t.gross - t.s50;
      if (pay === 's50' && t.s50) {
        plan.innerHTML = '<p class="summary__plan-title"><span class="badge">START 50%</span> Harmonogram płatności (brutto)</p>' +
          '<div><span>Teraz</span><strong>' + B.pln(half + rest) + '</strong></div>' +
          '<div><span>Po 60 dniach</span><strong>' + B.pln(half) + '</strong></div>' +
          (rest ? '<p class="summary__plan-note">Produkty spoza programu opłacasz w całości teraz.</p>' : '') +
          '<p class="summary__plan-note">Do kwot dolicz koszt transportu po wycenie.</p>';
        plan.hidden = false;
      } else plan.hidden = true;
      var split = document.querySelector('[data-s50-split]');
      if (split) split.innerHTML = t.s50 ? 'Teraz <strong>' + B.pln(half + rest) + '</strong> · po 60 dniach <strong>' + B.pln(half) + '</strong> (brutto)' : 'W koszyku nie ma produktów z programu.';
      var firm = form.buyer.value === 'firma';
      document.querySelector('[data-firm]').hidden = !firm;
      var s50 = form.querySelector('input[value=s50]');
      s50.disabled = !firm || !t.s50;
      if (s50.disabled && s50.checked) { form.querySelector('input[value=p24]').checked = true; update(); }
    };
    form.addEventListener('change', update);
    document.querySelector('[data-gus]').addEventListener('click', function () {
      var set = function (id, v) { document.getElementById(id).value = v; };
      set('firma', 'Przykładowa Firma Posadzkarska Sp. z o.o.'); set('adres', 'ul. Przykładowa 1'); set('kod', '00-000'); set('miasto', 'Warszawa');
      document.querySelector('[data-gus-note]').hidden = false;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      try { sessionStorage.setItem('b555-order', 'B555-' + String(Date.now()).slice(-6)); } catch (x) {}
      B.save([]);
      location.href = 'potwierdzenie.html';
    });
    update();
  }

  var ord = document.querySelector('[data-order]');
  if (ord) { try { var n = sessionStorage.getItem('b555-order'); if (n) ord.textContent = n + ' (demo)'; } catch (x) {} }
})();
