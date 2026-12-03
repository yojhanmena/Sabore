/* ==========================================================================
   SABORÉ · favoritos.js
   Sistema de favoritos persistente con LocalStorage.
   ========================================================================== */

var Favoritos = (function () {

  var CLAVE = 'sabore:favoritos';

  /* Devuelve el array de IDs guardados */
  function get() {
    try {
      var datos = JSON.parse(localStorage.getItem(CLAVE));
      return Array.isArray(datos) ? datos : [];
    } catch (e) {
      return [];
    }
  }

  function guardar(ids) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(ids));
    } catch (e) {
      SABORE.toast('No fue posible guardar en este navegador', 'info');
    }
  }

  function has(id) {
    return get().indexOf(Number(id)) !== -1;
  }

  function toggle(id) {
    id = Number(id);
    var ids = get();
    var i = ids.indexOf(id);
    if (i === -1) {
      ids.push(id);
      guardar(ids);
      sync();
      return true;
    }
    ids.splice(i, 1);
    guardar(ids);
    sync();
    return false;
  }

  /* Recetas completas guardadas, en orden de guardado inverso */
  function recetas() {
    return get()
      .map(function (id) { return SABORE.getReceta(id); })
      .filter(Boolean)
      .reverse();
  }

  /* Sincroniza todos los corazones visibles y el contador del encabezado */
  function sync() {
    document.querySelectorAll('[data-fav]').forEach(function (btn) {
      var activo = has(btn.dataset.fav);
      btn.classList.toggle('is-fav', activo);
      btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });

    var cont = document.getElementById('fav-count');
    if (cont) {
      var total = get().length;
      cont.textContent = total;
      cont.classList.toggle('is-empty', total === 0);
    }
  }

  /* Delegación de eventos para todos los botones de favoritos */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-fav]');
    if (!btn) return;
    e.preventDefault();

    var receta = SABORE.getReceta(btn.dataset.fav);
    var guardada = toggle(btn.dataset.fav);

    SABORE.toast(
      guardada
        ? '«' + (receta ? receta.nombre : 'Receta') + '» añadida a favoritos'
        : 'Receta eliminada de favoritos',
      guardada ? 'ok' : 'info'
    );

    /* Si estamos en la página de favoritos, refresca la lista */
    if (document.body.dataset.page === 'favoritos') {
      renderPaginaFavoritos();
    }
  });

  /* ------------------ Página "Mis favoritos" ------------------ */
  function renderPaginaFavoritos() {
    var grid = document.getElementById('grid-favoritos');
    if (!grid) return;

    var lista = recetas();
    var vacio = document.getElementById('empty-favoritos');
    var info = document.getElementById('info-favoritos');
    var acciones = document.getElementById('acciones-favoritos');

    grid.innerHTML = lista.map(SABORE.cardReceta).join('');

    vacio.hidden = lista.length > 0;
    acciones.hidden = lista.length === 0;

    info.textContent = lista.length
      ? lista.length + (lista.length === 1 ? ' receta guardada' : ' recetas guardadas')
      : '';

    sync();
    SABORE.reveal();
  }

  /* Vaciar favoritos */
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('btn-vaciar');
    if (btn) {
      btn.addEventListener('click', function () {
        if (!get().length) return;
        if (confirm('¿Quieres vaciar toda tu lista de favoritos?')) {
          guardar([]);
          renderPaginaFavoritos();
          SABORE.toast('Lista de favoritos vaciada', 'info');
        }
      });
    }

    /* Inicialización de la página */
    if (document.body.dataset.page === 'favoritos') {
      renderPaginaFavoritos();
    } else {
      sync();
    }
  });

  return { get: get, has: has, toggle: toggle, recetas: recetas, sync: sync };
})();