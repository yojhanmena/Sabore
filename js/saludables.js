/* ==========================================================================
   SABORÉ · saludables.js
   Filtro por tipo de alimentación en la sección de recetas saludables.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var grid = document.getElementById('grid-saludables');
  var info = document.getElementById('info-saludables');
  var vacio = document.getElementById('empty-saludables');
  var chips = document.querySelectorAll('#chips-saludables .chip');

  if (!grid) return;

  var filtroActivo = 'todos';

  /* Universo base: recetas saludables, vegetarianas, veganas o ligeras */
  var base = RECETAS.filter(function (r) {
    return r.tags.indexOf('saludable') !== -1 ||
           r.tags.indexOf('vegetariana') !== -1 ||
           r.tags.indexOf('vegana') !== -1 ||
           r.cats.indexOf('Comida saludable') !== -1 ||
           r.nut.cal <= 350;
  });

  function filtrar() {
    var lista;

    if (filtroActivo === 'todos') {
      lista = base;
    } else if (filtroActivo === 'bajo-calorias') {
      lista = base.filter(function (r) { return r.nut.cal <= 320; });
    } else if (filtroActivo === 'alto-proteina') {
      lista = base.filter(function (r) { return r.nut.prot >= 28; });
    } else if (filtroActivo === 'vegetariana' || filtroActivo === 'vegana') {
      lista = base.filter(function (r) { return r.tags.indexOf(filtroActivo) !== -1; });
    } else {
      /* Filtro por categoría: Desayunos, Almuerzos, Cenas */
      lista = base.filter(function (r) { return r.cats.indexOf(filtroActivo) !== -1; });
    }

    grid.innerHTML = lista.map(SABORE.cardReceta).join('');
    vacio.hidden = lista.length > 0;

    info.textContent = lista.length
      ? lista.length + (lista.length === 1 ? ' receta saludable' : ' recetas saludables')
      : 'Sin recetas para este filtro';

    Favoritos.sync();
    SABORE.reveal();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        c.classList.remove('is-active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-selected', 'true');
      filtroActivo = chip.dataset.filtro;
      filtrar();
    });
  });

  filtrar();
});