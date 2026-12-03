/* ==========================================================================
   SABORÉ · gastronomia.js
   Selector de países y filtrado de recetas por país.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var contPaises = document.getElementById('lista-paises');
  var seccion = document.getElementById('seccion-pais');
  var grid = document.getElementById('grid-pais');
  var titulo = document.getElementById('pais-titulo');
  var desc = document.getElementById('pais-desc');
  var btnCerrar = document.getElementById('btn-cerrar-pais');

  if (!contPaises) return;

  /* ---------- Tarjetas de países ---------- */
  contPaises.innerHTML = PAISES.map(function (p) {
    var total = RECETAS.filter(function (r) { return r.pais === p.n; }).length;
    return '<button class="country-card reveal" type="button" data-pais="' + p.n + '">' +
      '<img src="' + SABORE.IMG(p.img, 700) + '" alt="Gastronomía de ' + p.n + '" loading="lazy" onerror="imgFallback(this)">' +
      '<div class="country-card__body">' +
        '<h3>' + p.n + '</h3>' +
        '<p>' + p.d + '</p>' +
        '<p style="color:rgba(255,255,255,.9);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;margin-top:.5rem;">' +
          total + ' recetas</p>' +
      '</div>' +
    '</button>';
  }).join('');

  /* ---------- Mostrar recetas de un país ---------- */
  function mostrarPais(nombre) {
    var pais = PAISES.find(function (p) { return p.n === nombre; });
    if (!pais) return;

    var recetasPais = RECETAS.filter(function (r) { return r.pais === nombre; });

    titulo.textContent = 'Sabores de ' + pais.n;
    desc.textContent = pais.d + ' Platos populares: ' + pais.platos.join(', ') + '.';
    grid.innerHTML = recetasPais.length
      ? recetasPais.map(SABORE.cardReceta).join('')
      : '<p style="color:var(--gris);">Aún no tenemos recetas registradas de este país.</p>';

    seccion.hidden = false;
    Favoritos.sync();
    SABORE.reveal();
    seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Eventos ---------- */
  contPaises.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-pais]');
    if (btn) mostrarPais(btn.dataset.pais);
  });

  btnCerrar.addEventListener('click', function () {
    seccion.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* Si llega ?pais= desde otra página */
  var paisURL = SABORE.param('pais');
  if (paisURL) {
    setTimeout(function () { mostrarPais(paisURL); }, 250);
  }

  Favoritos.sync();
  SABORE.reveal();
});