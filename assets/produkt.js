/* Karta produktu: galeria + ilość */
(function () {
  var main = document.querySelector('[data-main]');
  document.querySelectorAll('.gallery__thumb').forEach(function (t) {
    t.addEventListener('click', function () {
      main.src = t.dataset.src;
      document.querySelectorAll('.gallery__thumb').forEach(function (x) { x.classList.toggle('is-active', x === t); });
    });
  });
  var q = document.querySelector('[data-qty]');
  if (!q) return;
  document.querySelector('[data-qty-dec]').addEventListener('click', function () { q.value = Math.max(1, (+q.value || 1) - 1); });
  document.querySelector('[data-qty-inc]').addEventListener('click', function () { q.value = (+q.value || 1) + 1; });
})();
