/* Pancho's Pollos - render de la carta, filtros e interacciones */
(function () {
  "use strict";

  var S = window.PanchosStore;
  var D = S ? S.load() : window.PANCHOS;
  if (!D || !D.categorias) return;

  var envase = (D.info && D.info.envaseLlevar) || 0;
  var modo = "servir"; // servir | llevar

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $all(s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); }

  function priceText(item, m) {
    var n = (m === "llevar") ? S.priceLlevar(item, envase) : S.priceServir(item);
    return (item.desde ? "desde " : "") + S.clp(n);
  }
  var DIACRITICS = new RegExp("[\\u0300-\\u036f]", "g");
  function normalize(str) {
    return String(str || "").toLowerCase().normalize("NFD").replace(DIACRITICS, "");
  }

  /* ---------- Render de chips + categorias ---------- */
  function renderCarta() {
    var chips = $("#chips");
    var content = $("#carta-content");
    if (!chips || !content) return;

    D.categorias.forEach(function (cat) {
      if (!cat.items || !cat.items.length) return;

      var chip = el("button", "chip");
      chip.type = "button";
      chip.innerHTML = '<span class="chip__ico" aria-hidden="true">' + (cat.icono || "") + "</span>" + cat.nombre;
      chip.setAttribute("data-target", cat.id);
      chips.appendChild(chip);

      var sec = el("section", "cat");
      sec.id = "cat-" + cat.id;
      sec.setAttribute("data-cat", cat.id);

      var head = el("div", "cat__head");
      if (cat.icono) head.appendChild(el("span", "cat__ico", cat.icono));
      head.appendChild(el("h3", "cat__title", cat.nombre));
      if (cat.nota) head.appendChild(el("span", "cat__note", cat.nota));
      sec.appendChild(head);

      var list = el("div", "menu-list");
      cat.items.forEach(function (item) { list.appendChild(menuRow(item)); });
      sec.appendChild(list);
      content.appendChild(sec);
    });

    chips.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var id = chip.getAttribute("data-target");
      var target = document.getElementById("cat-" + id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function menuRow(item) {
    var row = el("div", "menu-row");
    if (item.agotado) row.classList.add("is-agotado");
    row.setAttribute("data-name", normalize(item.nombre));
    row.setAttribute("data-tags", (item.tags || []).join(","));

    var top = el("div", "menu-row__top");
    var name = el("span", "menu-row__name");
    name.textContent = item.nombre;
    if (item.tags && item.tags.indexOf("sin-carne") !== -1) {
      var b = el("span", "menu-row__badges");
      b.appendChild(el("span", "tag-veg", "Sin carne"));
      name.appendChild(b);
    }
    if (item.agotado) {
      var ba = el("span", "menu-row__badges");
      ba.appendChild(el("span", "tag-agotado", "Agotado"));
      name.appendChild(ba);
    }
    top.appendChild(name);
    top.appendChild(el("span", "menu-row__leader"));

    var price = el("span", "menu-row__price");
    price.setAttribute("data-precio-servir", priceText(item, "servir"));
    price.setAttribute("data-precio-llevar", priceText(item, "llevar"));
    price.textContent = priceText(item, modo);
    top.appendChild(price);

    row.appendChild(top);
    if (item.desc) row.appendChild(el("p", "menu-row__desc", item.desc));
    return row;
  }

  /* ---------- Destacados ---------- */
  function renderHighlights() {
    var wrap = $("#highlights-inner");
    if (!wrap) return;
    var picks = [
      { cat: "ofertas", ico: "🍗", label: "Oferta estrella" },
      { cat: "costillar", ico: "🍖", label: "Para los con hambre" },
      { cat: "salmon", ico: "🐟", label: "Pescado fresco" }
    ];
    picks.forEach(function (p) {
      var cat = D.categorias.filter(function (c) { return c.id === p.cat; })[0];
      if (!cat || !cat.items || !cat.items.length) return;
      var item = cat.items[0];
      var card = el("div", "hl");
      card.appendChild(el("span", "hl__ico", p.ico));
      var body = el("div");
      body.appendChild(el("div", "hl__name", item.nombre));
      var pr = el("div", "hl__price");
      pr.setAttribute("data-precio-servir", priceText(item, "servir"));
      pr.setAttribute("data-precio-llevar", priceText(item, "llevar"));
      pr.innerHTML = priceText(item, modo) + " <small>" + p.label + "</small>";
      body.appendChild(pr);
      card.appendChild(body);
      wrap.appendChild(card);
    });
  }

  /* ---------- Modo servir / llevar ---------- */
  function applyMode(m) {
    modo = m;
    document.body.setAttribute("data-modo", m);
    $all(".menu-row__price").forEach(function (p) {
      p.textContent = p.getAttribute("data-precio-" + m);
    });
    $all(".hl__price").forEach(function (p) {
      var label = p.querySelector("small");
      p.innerHTML = p.getAttribute("data-precio-" + m) + (label ? " " + label.outerHTML : "");
    });
    $all(".segmented button").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-modo") === m);
    });
    var note = $("#envase-note");
    if (note) note.innerHTML = (m === "llevar")
      ? "Precios para llevar · <b>incluyen el envase</b>"
      : "Precios para servir en el local · llevar suma <b>$" + envase + " por envase</b>";
  }

  /* ---------- Buscar + filtros ---------- */
  function applyFilters() {
    var q = normalize($("#buscar") ? $("#buscar").value : "");
    var soloVeg = $("#filtro-veg") && $("#filtro-veg").getAttribute("aria-pressed") === "true";
    var anyVisible = false;

    $all(".cat").forEach(function (sec) {
      var visibleInCat = 0;
      $all(".menu-row", sec).forEach(function (row) {
        var name = row.getAttribute("data-name") || "";
        var tags = row.getAttribute("data-tags") || "";
        var matchQ = !q || name.indexOf(q) !== -1;
        var matchVeg = !soloVeg || tags.indexOf("sin-carne") !== -1;
        var show = matchQ && matchVeg;
        row.classList.toggle("is-hidden", !show);
        if (show) visibleInCat++;
      });
      sec.classList.toggle("is-hidden", visibleInCat === 0);
      if (visibleInCat > 0) anyVisible = true;
    });

    // Las chips siguen un orden; ocultar las que no tienen resultados
    $all(".chip").forEach(function (chip) {
      var id = chip.getAttribute("data-target");
      var sec = document.getElementById("cat-" + id);
      chip.style.display = (sec && sec.classList.contains("is-hidden")) ? "none" : "";
    });

    var nores = $("#no-results");
    if (nores) nores.classList.toggle("is-on", !anyVisible);
  }

  /* ---------- Horario ---------- */
  function renderHours() {
    var wrap = $("#hours-list");
    if (!wrap || !D.info || !D.info.horario) return;
    D.info.horario.forEach(function (h) {
      var li = el("li");
      li.appendChild(el("span", "h-day", h.dias));
      li.appendChild(el("span", "h-time", h.horas + " hrs"));
      wrap.appendChild(li);
    });
  }

  /* ---------- UI ---------- */
  function initUI() {
    var header = $("#header");
    window.addEventListener("scroll", function () {
      if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
    }, { passive: true });

    var burger = $("#hamburger"), mnav = $("#mobile-nav");
    function closeMenu() {
      if (!burger) return;
      burger.setAttribute("aria-expanded", "false");
      mnav.classList.remove("is-open");
      mnav.setAttribute("aria-hidden", "true");
    }
    if (burger && mnav) {
      burger.addEventListener("click", function () {
        var open = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", String(!open));
        mnav.classList.toggle("is-open", !open);
        mnav.setAttribute("aria-hidden", String(open));
      });
      mnav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    }

    // Servir / llevar
    $all(".segmented button").forEach(function (btn) {
      btn.addEventListener("click", function () { applyMode(btn.getAttribute("data-modo")); });
    });

    // Buscar
    var buscar = $("#buscar");
    if (buscar) buscar.addEventListener("input", applyFilters);

    // Filtro sin carne
    var veg = $("#filtro-veg");
    if (veg) veg.addEventListener("click", function () {
      veg.setAttribute("aria-pressed", veg.getAttribute("aria-pressed") === "true" ? "false" : "true");
      applyFilters();
    });

    // Chip activa segun scroll
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.getAttribute("data-cat");
          $all(".chip").forEach(function (c) {
            c.classList.toggle("is-active", c.getAttribute("data-target") === id);
          });
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $all(".cat").forEach(function (s) { spy.observe(s); });

    // Reveal
    if ("IntersectionObserver" in window) {
      var ro = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      $all(".reveal").forEach(function (r) { ro.observe(r); });
    } else {
      $all(".reveal").forEach(function (r) { r.classList.add("is-visible"); });
    }

    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHighlights();
    renderCarta();
    renderHours();
    applyMode("servir");
    initUI();
  });
})();
