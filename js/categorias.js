/* ==========================================================================
   SABORÉ · categorias.js
   Página de todas las categorías con conteo de recetas.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var cont = document.getElementById('lista-categorias');
  if (!cont) return;

  cont.innerHTML = CATEGORIAS.map(function (c) {
    var total = RECETAS.filter(function (r) { return r.cats.indexOf(c.n) !== -1; }).length;
    return '<a class="cat-card reveal" href="recetas.html?cat=' + encodeURIComponent(c.n) + '">' +
      '<img src="' + SABORE.IMG(c.img, 700) + '" alt="Categoría ' + c.n + '" loading="lazy" onerror="imgFallback(this)">' +
      '<span class="cat-card__name">' + c.n +
        '<span class="cat-card__count">' + total + (total === 1 ? ' receta' : ' recetas') + '</span>' +
      '</span>' +
    '</a>';
  }).join('');

  Favoritos.sync();
  SABORE.reveal();
});