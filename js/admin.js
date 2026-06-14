/* Pancho's Pollos - Editor de la carta (para el dueno) */
(function () {
  "use strict";

  var S = window.PanchosStore;
  var menu = S.load();
  var dirty = false;

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function markDirty() { dirty = true; var f = $("#saved-flag"); if (f) f.textContent = "Tienes cambios sin guardar"; }

  /* ============ Tamano de letra ============ */
  var FONT_KEY = "panchos_admin_font";
  var fontPx = parseInt(localStorage.getItem(FONT_KEY), 10);
  if (!fontPx || isNaN(fontPx)) fontPx = 22; // por defecto: grande
  function applyFont() {
    fontPx = Math.max(16, Math.min(34, fontPx));
    document.documentElement.style.fontSize = fontPx + "px";
    try { localStorage.setItem(FONT_KEY, String(fontPx)); } catch (e) {}
  }

  /* ============ Render ============ */
  function render() {
    var root = $("#editor");
    root.innerHTML = "";
    menu.categorias.forEach(function (cat, ci) {
      root.appendChild(renderCat(cat, ci));
    });
  }

  function renderCat(cat, ci) {
    var box = el("div", "acat");

    var head = el("div", "acat__head");

    var emoji = el("input", "acat__emoji");
    emoji.value = cat.icono || "";
    emoji.maxLength = 2;
    emoji.setAttribute("aria-label", "Emoji de la categoría");
    emoji.addEventListener("input", function () { cat.icono = emoji.value; markDirty(); });
    head.appendChild(emoji);

    var name = el("input", "acat__name");
    name.value = cat.nombre || "";
    name.setAttribute("aria-label", "Nombre de la categoría");
    name.addEventListener("input", function () { cat.nombre = name.value; markDirty(); });
    head.appendChild(name);

    var del = el("button", "acat__del", "🗑 Quitar categoría");
    del.type = "button";
    del.addEventListener("click", function () {
      askConfirm("¿Quitar la categoría?", 'Se quitará "' + (cat.nombre || "") + '" y todos sus platos.', function () {
        var removed = menu.categorias.splice(ci, 1)[0];
        markDirty(); render();
        showToast("Categoría quitada", "Deshacer", function () {
          menu.categorias.splice(ci, 0, removed); render();
        });
      });
    });
    head.appendChild(del);
    box.appendChild(head);

    (cat.items || []).forEach(function (item, ii) {
      box.appendChild(renderItem(cat, item, ii));
    });

    var add = el("button", "add-item", "➕ Agregar plato a " + (cat.nombre || "esta categoría"));
    add.type = "button";
    add.addEventListener("click", function () {
      cat.items.push({ nombre: "Plato nuevo", precio: 1000 });
      markDirty(); render();
      // enfocar el nombre del nuevo plato
      var cats = document.querySelectorAll(".acat");
      var inputs = cats[ci] ? cats[ci].querySelectorAll(".aitem__name") : [];
      if (inputs.length) { var last = inputs[inputs.length - 1]; last.focus(); last.select(); }
    });
    box.appendChild(add);

    return box;
  }

  function renderItem(cat, item, ii) {
    var row = el("div", "aitem");

    var name = el("input", "aitem__name");
    name.value = item.nombre || "";
    name.setAttribute("aria-label", "Nombre del plato");
    name.addEventListener("input", function () { item.nombre = name.value; markDirty(); });
    row.appendChild(name);

    row.appendChild(stepper(item, "precio", "Precio para servir"));

    var stock = el("button", "toggle-stock");
    stock.type = "button";
    function paintStock() {
      var off = !!item.agotado;
      stock.classList.toggle("is-off", off);
      stock.textContent = off ? "🚫 Agotado" : "✅ Disponible";
    }
    paintStock();
    stock.addEventListener("click", function () { item.agotado = !item.agotado; paintStock(); markDirty(); });
    row.appendChild(stock);

    var del = el("button", "aitem__del", "🗑");
    del.type = "button";
    del.setAttribute("aria-label", "Quitar plato");
    del.addEventListener("click", function () {
      var removed = cat.items.splice(ii, 1)[0];
      markDirty(); render();
      showToast('Quitaste "' + (removed.nombre || "plato") + '"', "Deshacer", function () {
        cat.items.splice(ii, 0, removed); render();
      });
    });
    row.appendChild(del);

    // Avanzado: precio para llevar
    var moreToggle = el("button", "more-toggle", "Precio para llevar (opcional)");
    moreToggle.type = "button";
    var more = el("div", "aitem__more");
    var lbl = el("span", null, "Para llevar:");
    more.appendChild(lbl);
    more.appendChild(stepper(item, "precioLlevar", "Precio para llevar"));
    var hint = el("span", null, "Déjalo vacío y se calcula solo (+$" + (menu.info.envaseLlevar || 0) + ").");
    hint.style.fontSize = "0.78rem";
    more.appendChild(hint);
    moreToggle.addEventListener("click", function () { more.classList.toggle("is-open"); });
    row.appendChild(moreToggle);
    row.appendChild(more);

    return row;
  }

  function stepper(item, key, label) {
    var wrap = el("div", "stepper");
    var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "Bajar " + label);
    var peso = el("span", "peso", "$");
    var input = el("input"); input.type = "number"; input.step = "100"; input.min = "0";
    input.setAttribute("aria-label", label);
    input.value = (item[key] != null && item[key] !== "") ? item[key] : "";
    var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "Subir " + label);

    function set(v) {
      if (v === "" || v == null || isNaN(v)) { delete item[key]; input.value = ""; }
      else { v = Math.max(0, Math.round(v)); item[key] = v; input.value = v; }
      markDirty();
    }
    minus.addEventListener("click", function () { set((parseInt(input.value, 10) || 0) - 100); });
    plus.addEventListener("click", function () { set((parseInt(input.value, 10) || 0) + 100); });
    input.addEventListener("input", function () {
      if (input.value === "") { delete item[key]; markDirty(); }
      else { item[key] = Math.max(0, parseInt(input.value, 10) || 0); markDirty(); }
    });

    wrap.appendChild(minus);
    wrap.appendChild(peso);
    wrap.appendChild(input);
    wrap.appendChild(plus);
    return wrap;
  }

  /* ============ Toast con deshacer ============ */
  var toastTimer = null;
  function showToast(msg, actionLabel, onAction) {
    var t = $("#toast"), m = $("#toast-msg"), a = $("#toast-action");
    m.textContent = msg;
    if (actionLabel) {
      a.hidden = false; a.textContent = actionLabel;
      a.onclick = function () { hideToast(); if (onAction) onAction(); };
    } else { a.hidden = true; }
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 5000);
  }
  function hideToast() { $("#toast").classList.remove("is-on"); }

  /* ============ Confirmar ============ */
  function askConfirm(title, text, onYes) {
    $("#confirm-title").textContent = title;
    $("#confirm-text").textContent = text;
    $("#confirm-back").classList.add("is-on");
    $("#confirm-yes").onclick = function () { $("#confirm-back").classList.remove("is-on"); onYes(); };
    $("#confirm-no").onclick = function () { $("#confirm-back").classList.remove("is-on"); };
  }

  /* ============ Acciones de barra ============ */
  function initBar() {
    $("#save").addEventListener("click", function () {
      var ok = S.save(menu);
      dirty = false;
      $("#saved-flag").textContent = ok ? "✅ Guardado en este equipo" : "No se pudo guardar";
      showToast(ok ? "✅ Carta guardada" : "No se pudo guardar");
    });

    $("#export").addEventListener("click", function () {
      S.exportFile(menu);
      showToast("Archivo descargado. Pásaselo a tu equipo de AIMA para publicarlo.");
    });

    $("#import").addEventListener("click", function () { $("#import-file").click(); });
    $("#import-file").addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (!file) return;
      S.importFile(file, function (err, data) {
        if (err) { showToast("Ese archivo no se pudo leer"); return; }
        menu = data; markDirty(); render();
        showToast("Carta importada. Recuerda GUARDAR.");
      });
      e.target.value = "";
    });

    $("#reset").addEventListener("click", function () {
      askConfirm("¿Volver a la carta original?", "Se borran los cambios guardados en este equipo y vuelve la carta de fábrica.", function () {
        menu = S.reset(); dirty = false;
        $("#saved-flag").textContent = "";
        render();
        showToast("Volvimos a la carta original");
      });
    });

    $("#add-cat").addEventListener("click", function () {
      menu.categorias.push({ id: "cat" + Date.now(), nombre: "Categoría nueva", icono: "🍽️", items: [] });
      markDirty(); render();
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });

    $("#font-down").addEventListener("click", function () { fontPx -= 2; applyFont(); });
    $("#font-up").addEventListener("click", function () { fontPx += 2; applyFont(); });
  }

  window.addEventListener("beforeunload", function (e) {
    if (dirty) { e.preventDefault(); e.returnValue = ""; }
  });

  document.addEventListener("DOMContentLoaded", function () {
    applyFont();
    render();
    initBar();
    if (S.hasSavedChanges()) $("#saved-flag").textContent = "Estás editando tu carta guardada";
  });
})();
