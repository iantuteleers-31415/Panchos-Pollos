/* ==========================================================================
   Pancho's Pollos - Capa de datos compartida (carta + editor)
   Lee el menu semilla de data/menu.js y lo sobreescribe con lo que el dueno
   haya guardado en este navegador (localStorage).

   Esta es la unica pieza a cambiar si algun dia se quiere un backend en la
   nube: bastaria con reescribir load() y save().
   ========================================================================== */
window.PanchosStore = (function () {
  "use strict";

  var KEY = "panchos_menu_v1";
  var SEED = window.PANCHOS || { info: {}, categorias: [] };

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  /* Devuelve el menu guardado o, si no hay, la semilla.
     La info del negocio (horario, direccion, telefono) SIEMPRE viene del
     archivo data/menu.js: el dueno no la edita desde el admin, asi que no se
     congela en localStorage. Solo persisten las categorias/platos/precios. */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && data.categorias) {
          return { info: clone(SEED.info), categorias: data.categorias };
        }
      }
    } catch (e) { /* localStorage no disponible o JSON invalido */ }
    return clone(SEED);
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (e) { return false; }
  }

  /* Vuelve a la carta original (la de data/menu.js). */
  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    return clone(SEED);
  }

  function seed() { return clone(SEED); }

  function hasSavedChanges() {
    try { return !!localStorage.getItem(KEY); } catch (e) { return false; }
  }

  /* Descarga un archivo data/menu.js listo para publicar. */
  function exportFile(data) {
    var header =
      "/* Pancho's Pollos - carta actualizada el " +
      new Date().toLocaleString("es-CL") +
      " */\nwindow.PANCHOS = ";
    var body = JSON.stringify(data, null, 2) + ";\n";
    download("menu.js", header + body, "text/javascript");
  }

  /* Lee un archivo .js o .json y devuelve el objeto del menu via callback. */
  function importFile(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var text = String(reader.result);
        var start = text.indexOf("{");
        var end = text.lastIndexOf("}");
        if (start === -1 || end === -1) throw new Error("Archivo no valido");
        var data = JSON.parse(text.slice(start, end + 1));
        if (!data || !data.categorias) throw new Error("Falta la carta");
        cb(null, data);
      } catch (e) { cb(e); }
    };
    reader.onerror = function () { cb(new Error("No se pudo leer el archivo")); };
    reader.readAsText(file);
  }

  function download(filename, content, type) {
    var blob = new Blob([content], { type: type || "text/plain" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Helpers de precio (compartidos) ---------- */
  function clp(n) {
    return "$" + Number(n || 0).toLocaleString("es-CL");
  }
  function priceServir(item) { return Number(item.precio || 0); }
  function priceLlevar(item, envase) {
    if (item.precioLlevar != null) return Number(item.precioLlevar);
    return Number(item.precio || 0) + Number(envase || 0);
  }

  return {
    load: load,
    save: save,
    reset: reset,
    seed: seed,
    hasSavedChanges: hasSavedChanges,
    exportFile: exportFile,
    importFile: importFile,
    clp: clp,
    priceServir: priceServir,
    priceLlevar: priceLlevar
  };
})();
