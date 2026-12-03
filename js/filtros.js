/* ==========================================================================
   SABORÉ · filtros.js
   Filtros combinados y ordenamiento del catálogo.
   ========================================================================== */

var Filtros = (function () {

  /* Aplica todos los filtros y devuelve la lista ordenada */
  function aplicar(lista, f) {
    var resultado = lista.slice();

    /* Categoría */
    if (f.cat) {
      resultado = resultado.filter(function (r) {
        return r.cats.indexOf(f.cat) !== -1 || r.cat === f.cat;
      });
    }

    /* País */
    if (f.pais) {
      resultado = resultado.filter(function (r) { return r.pais === f.pais; });
    }

    /* Tiempo máximo total */
    if (f.tiempo) {
      var max = Number(f.tiempo);
      resultado = resultado.filter(function (r) {
        return SABORE.tiempoTotal(r) <= max;
      });
    }

    /* Dificultad */
    if (f.dif) {
      resultado = resultado.filter(function (r) { return r.dif === f.dif; });
    }

    /* Tipo de alimentación (usa tags y categorías) */
    if (f.dieta) {
      resultado = resultado.filter(function (r) {
        if (r.tags.indexOf(f.dieta) !== -1) return true;
        if (f.dieta === 'vegetariana') {
          return r.cats.indexOf('Comida vegetariana') !== -1;
        }
        if (f.dieta === 'vegana') {
          return r.cats.indexOf('Comida vegana') !== -1;
        }
        if (f.dieta === 'saludable') {
          return r.cats.indexOf('Comida saludable') !== -1;
        }
        if (f.dieta === 'bajo-calorias') {
          return r.nut.cal <= 320;
        }
        if (f.dieta === 'alto-proteina') {
          return r.nut.prot >= 28;
        }
        return false;
      });
    }

    return ordenar(resultado, f.orden);
  }

  /* Ordenamientos disponibles */
  function ordenar(lista, orden) {
    var copia = lista.slice();
    switch (orden) {
      case 'calificacion':
        return copia.sort(function (a, b) { return b.cal - a.cal; });
      case 'recientes':
        return copia.sort(function (a, b) {
          return new Date(b.fecha) - new Date(a.fecha);
        });
      case 'tiempo':
        return copia.sort(function (a, b) {
          return SABORE.tiempoTotal(a) - SABORE.tiempoTotal(b);
        });
      case 'alfabetico':
        return copia.sort(function (a, b) {
          return a.nombre.localeCompare(b.nombre, 'es');
        });
      case 'populares':
      default:
        /* Popularidad simulada: calificación alta + menor tiempo */
        return copia.sort(function (a, b) {
          var pa = a.cal * 100 - SABORE.tiempoTotal(a) / 10;
          var pb = b.cal * 100 - SABORE.tiempoTotal(b) / 10;
          return pb - pa;
        });
    }
  }

  /* Rellena los selects de categoría y país con los datos reales */
  function poblarSelects() {
    var selCat = document.getElementById('f-cat');
    var selPais = document.getElementById('f-pais');

    if (selCat) {
      CATEGORIAS.forEach(function (c) {
        var op = document.createElement('option');
        op.value = c.n;
        op.textContent = c.n;
        selCat.appendChild(op);
      });
    }

    if (selPais) {
      PAISES.forEach(function (p) {
        var op = document.createElement('option');
        op.value = p.n;
        op.textContent = p.n;
        selPais.appendChild(op);
      });
    }
  }

  return { aplicar: aplicar, ordenar: ordenar, poblarSelects: poblarSelects };
})();