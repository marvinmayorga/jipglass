/* Menú, sección activa y galería. Para cambiar fotos, edita js/trabajos.js. */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (!header || !btn || !nav) return;

  var desktop = window.matchMedia("(min-width: 960px)");

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  btn.addEventListener("click", function () {
    setOpen(!header.classList.contains("is-open"));
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      btn.focus();
    }
  });

  function onDesktopChange(event) {
    if (event.matches) setOpen(false);
  }

  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", onDesktopChange);
  } else if (typeof desktop.addListener === "function") {
    desktop.addListener(onDesktopChange);
  }

  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      var visible = entries.filter(function (entry) {
        return entry.isIntersecting;
      });
      if (!visible.length) return;
      visible.sort(function (a, b) {
        return b.intersectionRatio - a.intersectionRatio;
      });
      var id = visible[0].target.id;
      links.forEach(function (link) {
        if (link.getAttribute("href") === "#" + id) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();

(function () {
  "use strict";

  var photos = window.JIP_TRABAJOS || [];
  var grid = document.getElementById("trabajos-grid");
  var dialog = document.getElementById("lightbox");
  var img = document.getElementById("lightbox-img");
  var caption = document.getElementById("lightbox-caption");
  var prev = document.getElementById("lightbox-prev");
  var next = document.getElementById("lightbox-next");
  var closeBtn = document.getElementById("lightbox-close");
  if (!grid || !dialog || !photos.length) return;

  var current = 0;
  var opener = null;

  photos.forEach(function (photo, index) {
    var figure = document.createElement("figure");
    figure.className = "work";

    var button = document.createElement("button");
    button.type = "button";
    button.className = "work-open";
    button.setAttribute("aria-label", "Ampliar: " + photo.caption);

    var picture = document.createElement("img");
    picture.src = photo.src;
    picture.alt = photo.caption;
    picture.width = photo.width;
    picture.height = photo.height;
    picture.loading = "lazy";
    picture.decoding = "async";

    var label = document.createElement("figcaption");
    label.textContent = photo.caption;

    button.appendChild(picture);
    figure.appendChild(button);
    figure.appendChild(label);
    grid.appendChild(figure);

    button.addEventListener("click", function () {
      opener = button;
      show(index);
    });
  });

  function show(index) {
    current = (index + photos.length) % photos.length;
    var photo = photos[current];
    img.src = photo.src;
    img.alt = photo.caption;
    caption.textContent = photo.caption;
    if (!dialog.open) dialog.showModal();
  }

  prev.addEventListener("click", function () {
    show(current - 1);
  });
  next.addEventListener("click", function () {
    show(current + 1);
  });
  closeBtn.addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    if (opener) opener.focus();
  });
})();
