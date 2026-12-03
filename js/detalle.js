/* ==========================================================================
   SABORÉ · detalle.js
   Vista individual de la receta con porciones ajustables, favoritos,
   compartir, imprimir, copiar ingredientes y recetas relacionadas.
   ========================================================================== */

(function () {

  var main = document.getElementById('receta-main');
  var receta = null;
  var porciones = 1;
  var factor = 1;

  /* ---------- Utilidades ---------- */
  function formatearCantidad(valor) {
    var v = Math.round(valor * 100) / 100;
    return v.toLocaleString('es-CO', { maximumFractionDigits: 2 });
  }

  function escalar(cantidad) {
    return formatearCantidad(cantidad * factor);
  }

  /* ---------- Página de error ---------- */
  function mostrarError() {
    main.innerHTML =
      '<div class="container error-receta">' +
        '<p class="error-receta__code">404</p>' +
        '<h1>Esta receta no existe</h1>' +
        '<p style="color:var(--gris);max-width:44ch;">El enlace puede estar incompleto o la receta fue retirada del catálogo. Te invitamos a explorar todas nuestras recetas disponibles.</p>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">' +
          '<a class="btn btn--primary" href="recetas.html">Explorar recetas</a>' +
          '<a class="btn btn--outline" href="index.html">Volver al inicio</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Lista de ingredientes ---------- */
  function renderIngredientes() {
    var cont = document.getElementById('lista-ingredientes');
    cont.innerHTML = receta.ing.map(function (ing, i) {
      return '<label class="ing-item">' +
        '<input type="checkbox" data-ing="' + i + '">' +
        '<span class="ing-txt"><span class="ing-qty">' + escalar(ing[1]) + ' ' + ing[2] + '</span> ' + ing[0] + '</span>' +
      '</label>';
    }).join('');
  }

  /* ---------- Nutrición ---------- */
  function renderNutricion() {
    var n = receta.nut;
    var items = [
      [n.cal, 'kcal'],
      [n.prot + ' g', 'Proteínas'],
      [n.carb + ' g', 'Carbohidratos'],
      [n.gras + ' g', 'Grasas'],
      [n.fib + ' g', 'Fibra']
    ];
    document.getElementById('nutricion').innerHTML = items.map(function (it) {
      return '<div class="nut-item"><b>' + it[0] + '</b><span>' + it[1] + '</span></div>';
    }).join('');
  }

  /* ---------- Recetas relacionadas ---------- */
  function renderRelacionadas() {
    var relacionadas = RECETAS.filter(function (r) {
      if (r.id === receta.id) return false;
      return r.cat === receta.cat || r.pais === receta.pais ||
             r.cats.some(function (c) { return receta.cats.indexOf(c) !== -1; });
    }).slice(0, 3);

    var cont = document.getElementById('relacionadas');
    cont.innerHTML = relacionadas.map(SABORE.cardReceta).join('');
  }

  /* ---------- Render principal ---------- */
  function render() {
    var total = SABORE.tiempoTotal(receta);

    main.innerHTML =
    '<div class="container">' +

      '<nav class="breadcrumb" aria-label="Ruta de navegación">' +
        '<a href="index.html">Inicio</a><span>/</span>' +
        '<a href="recetas.html">Recetas</a><span>/</span>' +
        '<span aria-current="page">' + receta.nombre + '</span>' +
      '</nav>' +

      '<div class="detalle-hero">' +
        '<div class="detalle-hero__media">' +
          '<img src="' + SABORE.IMG(receta.img, 1200) + '" alt="' + receta.nombre + '" onerror="imgFallback(this)">' +
        '</div>' +
        '<div>' +
          '<div class="detalle-badges">' +
            receta.cats.map(function (c) { return '<span class="tag">' + c + '</span>'; }).join('') +
          '</div>' +
          '<h1>' + receta.nombre + '</h1>' +
          '<p class="detalle-hero__desc">' + receta.desc + '</p>' +

          '<div class="detalle-stats">' +
            '<div class="stat"><span class="stat__label">Preparación</span><span class="stat__value">' + SABORE.formatMin(receta.prep) + '</span></div>' +
            '<div class="stat"><span class="stat__label">Cocción</span><span class="stat__value">' + SABORE.formatMin(receta.cocc) + '</span></div>' +
            '<div class="stat"><span class="stat__label">Tiempo total</span><span class="stat__value">' + SABORE.formatMin(total) + '</span></div>' +
            '<div class="stat"><span class="stat__label">Dificultad</span><span class="stat__value">' + receta.dif + '</span></div>' +
            '<div class="stat"><span class="stat__label">Porciones</span><span class="stat__value">' + receta.porc + '</span></div>' +
            '<div class="stat"><span class="stat__label">Calificación</span><span class="stat__value">' + receta.cal.toFixed(1) + ' / 5</span></div>' +
          '</div>' +

          '<div class="detalle-acciones">' +
            '<button class="btn btn--primary" type="button" id="btn-favorito">Guardar en favoritos</button>' +
            '<button class="btn btn--outline" type="button" id="btn-compartir">Compartir</button>' +
            '<a class="btn btn--outline" href="index.html">Volver al inicio</a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="detalle-grid">' +

        '<aside class="detalle-aside">' +
          '<div class="panel">' +
            '<h2>Ingredientes</h2>' +
            '<div class="porciones">' +
              '<span class="porciones__label">Porciones</span>' +
              '<div class="porciones__ctrl">' +
                '<button type="button" id="btn-menos" aria-label="Reducir porciones">−</button>' +
                '<span class="porciones__num" id="num-porciones">' + porciones + '</span>' +
                '<button type="button" id="btn-mas" aria-label="Aumentar porciones">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="ing-list" id="lista-ingredientes"></div>' +
            '<div class="acciones-lista">' +
              '<button class="btn btn--outline btn--sm" type="button" id="btn-copiar">Copiar lista de ingredientes</button>' +
            '</div>' +
          '</div>' +

          '<div class="panel">' +
            '<h3>Información nutricional</h3>' +
            '<div class="nut-grid" id="nutricion"></div>' +
            '<p class="nut-nota">Valores estimados por porción. Pueden variar según los ingredientes y las cantidades utilizadas.</p>' +
          '</div>' +

          '<div class="panel">' +
            '<h3>Acciones</h3>' +
            '<div class="acciones-lista">' +
              '<button class="btn btn--outline btn--sm" type="button" id="btn-imprimir">Imprimir receta</button>' +
              '<button class="btn btn--outline btn--sm" type="button" id="btn-compartir-2">Compartir receta</button>' +
            '</div>' +
          '</div>' +
        '</aside>' +

        '<div>' +
          '<div class="panel">' +
            '<h2>Preparación paso a paso</h2>' +
            '<div class="pasos">' +
              receta.pas.map(function (p) {
                return '<div class="paso"><div class="paso__num"></div><p class="paso__txt">' + p + '</p></div>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="panel" style="margin-top:22px;">' +
            '<h2>Recetas relacionadas</h2>' +
            '<div class="grid grid--recipes" id="relacionadas"></div>' +
          '</div>' +
        '</div>' +

      '</div>' +
    '</div>';

    /* Datos derivados */
    porciones = receta.porc;
    factor = 1;
    document.getElementById('num-porciones').textContent = porciones;
    renderIngredientes();
    renderNutricion();
    renderRelacionadas();
    conectarEventos();
    Favoritos.sync();
    SABORE.reveal();
  }

  /* ---------- Eventos de la vista ---------- */
  function conectarEventos() {
    var num = document.getElementById('num-porciones');

    document.getElementById('btn-menos').addEventListener('click', function () {
      if (porciones <= 1) return;
      porciones--;
      factor = porciones / receta.porc;
      num.textContent = porciones;
      renderIngredientes();
    });

    document.getElementById('btn-mas').addEventListener('click', function () {
      if (porciones >= 20) return;
      porciones++;
      factor = porciones / receta.porc;
      num.textContent = porciones;
      renderIngredientes();
    });

    /* Copiar ingredientes */
    document.getElementById('btn-copiar').addEventListener('click', function () {
      var texto = receta.nombre + ' (' + porciones + ' porciones)\n\n' +
        receta.ing.map(function (i) {
          return '• ' + escalar(i[1]) + ' ' + i[2] + ' de ' + i[0];
        }).join('\n');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(function () {
          SABORE.toast('Lista de ingredientes copiada', 'ok');
        }).catch(function () {
          SABORE.toast('No se pudo copiar en este navegador', 'info');
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = texto;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          SABORE.toast('Lista de ingredientes copiada', 'ok');
        } catch (e) {
          SABORE.toast('No se pudo copiar en este navegador', 'info');
        }
        ta.remove();
      }
    });

    /* Compartir */
    function compartir() {
      var url = window.location.href;
      var datos = {
        title: receta.nombre + ' · SABORÉ',
        text: receta.desc,
        url: url
      };

      if (navigator.share) {
        navigator.share(datos).catch(function () { /* usuario canceló */ });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          SABORE.toast('Enlace copiado al portapapeles', 'ok');
        });
      } else {
        SABORE.toast('Copia este enlace: ' + url, 'info');
      }
    }
    document.getElementById('btn-compartir').addEventListener('click', compartir);
    document.getElementById('btn-compartir-2').addEventListener('click', compartir);

    /* Imprimir */
    document.getElementById('btn-imprimir').addEventListener('click', function () {
      window.print();
    });

    /* Botón de favoritos del hero */
    var btnFav = document.getElementById('btn-favorito');
    function pintarBotonFav() {
      var activo = Favoritos.has(receta.id);
      btnFav.textContent = activo ? 'Quitar de favoritos' : 'Guardar en favoritos';
      btnFav.classList.toggle('btn--primary', !activo);
      btnFav.classList.toggle('btn--accent', activo);
    }
    btnFav.addEventListener('click', function () {
      Favoritos.toggle(receta.id);
      pintarBotonFav();
      SABORE.toast(
        Favoritos.has(receta.id) ? 'Receta guardada en favoritos' : 'Receta eliminada de favoritos',
        'ok'
      );
    });
    pintarBotonFav();
  }

  /* ---------- Inicio ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var id = SABORE.param('id');
    receta = id ? SABORE.getReceta(id) : null;

    if (!receta) {
      mostrarError();
      return;
    }

    document.title = receta.nombre + ' · SABORÉ';
    document.querySelector('meta[name="description"]')
      .setAttribute('content', receta.desc);

    render();
  });

})();