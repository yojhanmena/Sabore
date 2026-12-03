/* ==========================================================================
   SABORÉ · home.js
   Renderiza las secciones dinámicas de la página de inicio.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Categorías destacadas (8 primeras) ---------- */
  var contCat = document.getElementById('home-categorias');
  if (contCat) {
    contCat.innerHTML = CATEGORIAS.slice(0, 8).map(function (c) {
      var total = RECETAS.filter(function (r) { return r.cats.indexOf(c.n) !== -1; }).length;
      return '<a class="cat-card reveal" href="recetas.html?cat=' + encodeURIComponent(c.n) + '">' +
        '<img src="' + SABORE.IMG(c.img, 600) + '" alt="Categoría ' + c.n + '" loading="lazy" onerror="imgFallback(this)">' +
        '<span class="cat-card__name">' + c.n +
          '<span class="cat-card__count">' + total + ' recetas</span>' +
        '</span>' +
      '</a>';
    }).join('');
  }

  /* ---------- Recetas destacadas ---------- */
  var contDest = document.getElementById('home-destacadas');
  if (contDest) {
    var destacadas = RECETAS.slice()
      .sort(function (a, b) { return b.cal - a.cal; })
      .slice(0, 6);
    contDest.innerHTML = destacadas.map(SABORE.cardReceta).join('');
  }

  /* ---------- Recetas populares ---------- */
  var contPop = document.getElementById('home-populares');
  if (contPop) {
    var populares = RECETAS.slice()
      .sort(function (a, b) {
        return (b.cal * 100 - SABORE.tiempoTotal(b) / 10) -
               (a.cal * 100 - SABORE.tiempoTotal(a) / 10);
      })
      .slice(0, 4);
    contPop.innerHTML = populares.map(SABORE.cardReceta).join('');
  }

  /* ---------- Países ---------- */
  var contPais = document.getElementById('home-paises');
  if (contPais) {
    contPais.innerHTML = PAISES.slice(0, 6).map(function (p) {
      return '<a class="country-card reveal" href="gastronomia.html?pais=' + encodeURIComponent(p.n) + '">' +
        '<img src="' + SABORE.IMG(p.img, 600) + '" alt="Gastronomía de ' + p.n + '" loading="lazy" onerror="imgFallback(this)">' +
        '<div class="country-card__body">' +
          '<h3>' + p.n + '</h3>' +
          '<p>' + p.d + '</p>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  Favoritos.sync();
  SABORE.reveal();
});