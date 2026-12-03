/* ==========================================================================
   SABORÉ · main.js
   Utilidades globales, encabezado, pie de página, tarjetas y notificaciones.
   ========================================================================== */

/* ---------------------- Utilidades de imagen ---------------------- */
SABORE = {};

SABORE.IMG = function (id, w) {
  return 'https://images.unsplash.com/photo-' + id +
         '?auto=format&fit=crop&w=' + (w || 900) + '&q=70';
};

/* Imagen de respaldo en SVG cuando una fotografía no carga */
SABORE.FALLBACK = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
  '<rect width="800" height="600" fill="#F1E9DC"/>' +
  '<circle cx="400" cy="265" r="92" fill="none" stroke="#5C6B45" stroke-width="6"/>' +
  '<circle cx="400" cy="265" r="54" fill="none" stroke="#5C6B45" stroke-width="4" opacity=".55"/>' +
  '<text x="400" y="440" font-family="Georgia,serif" font-size="34" letter-spacing="6" fill="#5C6B45" text-anchor="middle">SABORÉ</text>' +
  '</svg>'
);

/* Manejador global de imágenes rotas */
window.imgFallback = function (el) {
  el.onerror = null;
  el.src = SABORE.FALLBACK;
};

/* ---------------------- Utilidades generales ---------------------- */
SABORE.getRecetas = function () { return RECETAS; };

SABORE.getReceta = function (id) {
  return RECETAS.find(function (r) { return r.id === Number(id); });
};

SABORE.tiempoTotal = function (r) { return r.prep + r.cocc; };

SABORE.formatMin = function (m) {
  if (m < 60) return m + ' min';
  var h = Math.floor(m / 60);
  var resto = m % 60;
  return resto ? h + ' h ' + resto + ' min' : h + ' h';
};

SABORE.normalizar = function (txt) {
  return String(txt).toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

SABORE.param = function (nombre) {
  return new URLSearchParams(window.location.search).get(nombre) || '';
};

SABORE.slug = function (txt) {
  return SABORE.normalizar(txt).replace(/\s+/g, '-');
};

/* Iconos SVG reutilizables */
var ICON = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 3.2c0 5.8-8.5 10.9-8.5 10.9z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
};

/* ---------------------- Tarjeta de receta ---------------------- */
SABORE.cardReceta = function (r) {
  var tiempo = SABORE.formatMin(SABORE.tiempoTotal(r));
  return '' +
  '<article class="card reveal">' +
    '<div class="card__media">' +
      '<a href="receta.html?id=' + r.id + '" aria-label="Ver receta de ' + r.nombre + '">' +
        '<img src="' + SABORE.IMG(r.img) + '" alt="' + r.nombre + '" loading="lazy" onerror="imgFallback(this)">' +
      '</a>' +
      '<span class="badge">' + r.cat + '</span>' +
      '<button class="fav-btn" type="button" data-fav="' + r.id + '" ' +
        'aria-label="Guardar ' + r.nombre + ' en favoritos" aria-pressed="false">' + ICON.heart + '</button>' +
    '</div>' +
    '<div class="card__body">' +
      '<div class="card__meta">' +
        '<span>' + r.pais + '</span><span class="dot">·</span>' +
        '<span>' + tiempo + '</span><span class="dot">·</span>' +
        '<span>' + r.porc + ' porciones</span>' +
      '</div>' +
      '<h3 class="card__title"><a href="receta.html?id=' + r.id + '">' + r.nombre + '</a></h3>' +
      '<p class="card__desc">' + r.desc + '</p>' +
      '<div class="card__foot">' +
        '<span class="rating">' + ICON.star + '<b>' + r.cal.toFixed(1) + '</b></span>' +
        '<span class="diff diff--' + SABORE.slug(r.dif) + '">' + r.dif + '</span>' +
        '<a class="btn btn--sm btn--outline" href="receta.html?id=' + r.id + '">Ver receta</a>' +
      '</div>' +
    '</div>' +
  '</article>';
};

/* ---------------------- Notificaciones (toast) ---------------------- */
SABORE.toast = function (mensaje, tipo) {
  var cont = document.getElementById('toast-container');
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'toast-container';
    document.body.appendChild(cont);
  }
  var t = document.createElement('div');
  t.className = 'toast toast--' + (tipo || 'ok');
  t.setAttribute('role', 'status');
  t.textContent = mensaje;
  cont.appendChild(t);
  setTimeout(function () {
    t.classList.add('is-hide');
    setTimeout(function () { t.remove(); }, 320);
  }, 2600);
};

/* ---------------------- Animación al hacer scroll ---------------------- */
SABORE.reveal = function () {
  var elementos = document.querySelectorAll('.reveal:not(.in-view)');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach(function (el) { el.classList.add('in-view'); });
    return;
  }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elementos.forEach(function (el) { obs.observe(el); });
};

/* ---------------------- Encabezado ---------------------- */
(function construirHeader() {
  var cont = document.getElementById('site-header');
  if (!cont) return;

  var pagina = document.body.dataset.page || 'inicio';
  var enlaces = [
    ['inicio', 'index.html', 'Inicio'],
    ['recetas', 'recetas.html', 'Recetas'],
    ['categorias', 'categorias.html', 'Categorías'],
    ['saludables', 'saludables.html', 'Saludables'],
    ['gastronomia', 'gastronomia.html', 'Gastronomía']
  ];

  var nav = enlaces.map(function (e) {
    var activo = e[0] === pagina ? ' is-active' : '';
    return '<a href="' + e[1] + '" class="' + activo.trim() + '">' + e[2] + '</a>';
  }).join('');

  cont.innerHTML =
    '<div class="container header__inner">' +
      '<a class="logo" href="index.html" aria-label="SABORÉ, ir al inicio">SABOR<span>É</span></a>' +
      '<nav class="nav" id="main-nav" aria-label="Navegación principal">' +
        nav +
        '<form class="search-mini search-mini--mobile" action="recetas.html" method="get" role="search">' +
          ICON.search +
          '<input type="search" name="q" placeholder="Buscar receta…" aria-label="Buscar receta">' +
        '</form>' +
      '</nav>' +
      '<div class="header__actions">' +
        '<form class="search-mini search-mini--desktop" action="recetas.html" method="get" role="search">' +
          ICON.search +
          '<input type="search" name="q" placeholder="Buscar receta…" aria-label="Buscar receta">' +
        '</form>' +
        '<a class="icon-btn" href="favoritos.html" aria-label="Ir a mis favoritos">' +
          ICON.heart +
          '<span class="badge-count is-empty" id="fav-count">0</span>' +
        '</a>' +
        '<button class="hamburger" type="button" id="hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="main-nav">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>' +
    '</div>';

  /* Menú hamburguesa */
  var btn = document.getElementById('hamburger');
  btn.addEventListener('click', function () {
    var abierto = document.body.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });

  /* Cierra el menú al navegar o al pasar a escritorio */
  document.querySelectorAll('#main-nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.body.classList.remove('nav-open');
    });
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
      document.body.classList.remove('nav-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  /* Sombra al hacer scroll */
  window.addEventListener('scroll', function () {
    cont.classList.toggle('is-stuck', window.scrollY > 12);
  });
})();

/* ---------------------- Pie de página ---------------------- */
(function construirFooter() {
  var cont = document.getElementById('site-footer');
  if (!cont) return;

  var categorias = ['Desayunos', 'Almuerzos', 'Cenas', 'Postres', 'Comida saludable'];
  var enlaces = [
    ['index.html', 'Inicio'],
    ['recetas.html', 'Explorar recetas'],
    ['categorias.html', 'Categorías'],
    ['saludables.html', 'Recetas saludables'],
    ['gastronomia.html', 'Gastronomía internacional'],
    ['favoritos.html', 'Mis favoritos']
  ];

  cont.innerHTML =
    '<div class="container">' +
      '<div class="footer__grid">' +
        '<div>' +
          '<a class="footer__logo" href="index.html">SABOR<span>É</span></a>' +
          '<p class="footer__desc">Una plataforma gastronómica para descubrir, aprender y disfrutar recetas de todo el mundo. Cocina con calma, come con intención.</p>' +
          '<div class="footer__social">' +
            '<a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram de SABORÉ">IG</a>' +
            '<a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook de SABORÉ">FB</a>' +
            '<a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube de SABORÉ">YT</a>' +
            '<a href="https://www.pinterest.com/" target="_blank" rel="noopener" aria-label="Pinterest de SABORÉ">PT</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h4>Plataforma</h4>' +
          '<ul>' + enlaces.map(function (e) {
            return '<li><a href="' + e[0] + '">' + e[1] + '</a></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>Categorías</h4>' +
          '<ul>' + categorias.map(function (c) {
            return '<li><a href="recetas.html?cat=' + encodeURIComponent(c) + '">' + c + '</a></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>Contacto</h4>' +
          '<div class="footer__contacto">' +
            'hola@sabore.ejemplo<br>' +
            '+57 300 000 0000<br>' +
            'Bogotá, Colombia<br>' +
            'Lun a Vie · 9:00 a 18:00' +
            '<small>Datos de contacto de ejemplo con fines demostrativos.</small>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="footer__bottom">' +
        '<span>© ' + new Date().getFullYear() + ' SABORÉ. Todos los derechos reservados.</span>' +
        '<span>Fotografías: Unsplash · Proyecto demostrativo</span>' +
      '</div>' +
    '</div>';
})();

/* Inicializa animaciones al cargar */
document.addEventListener('DOMContentLoaded', function () {
  SABORE.reveal();
});