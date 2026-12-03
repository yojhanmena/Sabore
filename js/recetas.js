/* ==========================================================================
   SABORÉ · recetas.js
   Catálogo completo: búsqueda, filtros, orden y paginación "Cargar más".
   ========================================================================== */

(function () {

  var POR_PAGINA = 12;

  var estado = {
    q: '',
    cat: '',
    pais: '',
    tiempo: '',
    dif: '',
    dieta: '',
    orden: 'populares',
    pagina: 1
  };

  var elResultados = document.getElementById('resultados');
  var elInfo = document.getElementById('resultado-info');
  var elVacio = document.getElementById('sin-resultados');
  var elLoader = document.getElementById('loader');
  var btnMas = document.getElementById('btn-cargar-mas');
  var form = document.getElementById('filtros');

  var listaActual = [];

  /* ---------- Lectura de parámetros de la URL ---------- */
  function leerParametros() {
    estado.q = SABORE.param('q');
    estado.cat = SABORE.param('cat');
    estado.pais = SABORE.param('pais');
    estado.dieta = SABORE.param('dieta');
    estado.orden = SABORE.param('orden') || 'populares';

    if (estado.q) document.getElementById('f-q').value = estado.q;
    if (estado.cat) document.getElementById('f-cat').value = estado.cat;
    if (estado.pais) document.getElementById('f-pais').value = estado.pais;
    if (estado.dieta) document.getElementById('f-dieta').value = estado.dieta;
    document.getElementById('f-orden').value = estado.orden;
  }

  /* ---------- Cálculo de resultados ---------- */
  function calcular() {
    var base = RECETAS.slice();
    var porTexto = Buscar.filtrar(base, estado.q);
    listaActual = Filtros.aplicar(porTexto, estado);
  }

  /* ---------- Render ---------- */
  function render() {
    elLoader.hidden = false;

    setTimeout(function () {
      calcular();

      var visibles = listaActual.slice(0, estado.pagina * POR_PAGINA);

      elResultados.innerHTML = visibles.map(SABORE.cardReceta).join('');

      elVacio.hidden = listaActual.length > 0;
      elResultados.hidden = listaActual.length === 0;

      btnMas.hidden = listaActual.length <= visibles.length;

      elInfo.textContent = listaActual.length === 0
        ? 'Sin resultados'
        : 'Mostrando ' + visibles.length + ' de ' + listaActual.length +
          (listaActual.length === 1 ? ' receta' : ' recetas');

      elLoader.hidden = true;

      Favoritos.sync();
      SABORE.reveal();
    }, 180);
  }

  /* ---------- Eventos ---------- */
  function conectar() {
    /* Buscador con retardo para no filtrar en cada tecla */
    var temporizador;
    document.getElementById('f-q').addEventListener('input', function (e) {
      clearTimeout(temporizador);
      var valor = e.target.value;
      temporizador = setTimeout(function () {
        estado.q = valor;
        estado.pagina = 1;
        render();
      }, 280);
    });

    ['f-cat', 'f-pais', 'f-tiempo', 'f-dif', 'f-dieta', 'f-orden'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('change', function () {
        var clave = id.replace('f-', '');
        if (clave === 'orden') estado.orden = el.value;
        else estado[clave] = el.value;
        estado.pagina = 1;
        render();
      });
    });

    /* Evita el envío del formulario */
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    /* Limpiar filtros */
    function limpiar() {
      form.reset();
      estado = { q:'', cat:'', pais:'', tiempo:'', dif:'', dieta:'', orden:'populares', pagina:1 };
      render();
      SABORE.toast('Filtros restablecidos', 'info');
    }
    document.getElementById('btn-limpiar').addEventListener('click', limpiar);
    document.getElementById('btn-empty-reset').addEventListener('click', limpiar);

    /* Cargar más */
    btnMas.addEventListener('click', function () {
      estado.pagina++;
      render();
    });
  }

  /* ---------- Inicio ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    Filtros.poblarSelects();
    leerParametros();
    conectar();
    render();
  });

})();