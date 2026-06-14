# Pancho's Pollos · Carta virtual + Editor

Carta digital para **Pancho's Pollos** (pollos a las brasas y comida casera chilena, Providencia). Sitio estático: se abre con doble clic, sin internet, sin instalar nada.

Son **dos páginas**:

| Archivo | Para quién | Qué hace |
|---|---|---|
| `index.html` | Clientes | La carta con categorías, búsqueda, filtro "sin carne" y botón **Servir / Para llevar**. |
| `admin.html` | El dueño | Editor súper simple: cambiar precios, marcar "agotado", agregar o quitar platos. Letra grande y ajustable. |

---

## 1. Cómo usa la carta el cliente (`index.html`)

- **Categorías:** los botones de arriba (Ofertas, Salmón, Costillar, etc.) saltan a esa sección.
- **Buscar:** escribe el nombre de un plato y la carta se filtra sola.
- **Servir / Para llevar:** cambia todos los precios. Para llevar suma $200 por envase (los agregados ya traen su precio para llevar).
- **Sin carne:** muestra solo platos sin carne.
- **Llamar:** el botón rojo llama directo al local.

## 2. Cómo edita el dueño (`admin.html`)

Pensado para alguien que **no usa tecnología**. Todo con letras grandes y botones grandes.

1. Abre `admin.html` (doble clic).
2. Cambia lo que quieras:
   - **Precio:** usa los botones **−** y **+** (suben/bajan de a $100), o escribe el número.
   - **Se acabó un plato:** toca **✅ Disponible** y queda **🚫 Agotado**.
   - **Agregar plato:** botón **➕ Agregar plato** dentro de cada categoría.
   - **Quitar plato:** el tarrito 🗑 (sale un "Deshacer" por si te arrepientes).
   - **Categoría nueva:** botón **➕ Agregar una categoría nueva** abajo.
3. **Tamaño de letra:** botones **A−** y **A+** arriba a la derecha (parte en grande). Se recuerda.
4. Cuando termines, toca el botón verde **💾 GUARDAR CAMBIOS**.

> Los cambios se guardan en **ese computador/tablet**. Si editas en el equipo del local, ahí mismo se ve la carta actualizada.

### Publicar los cambios para los clientes (sus celulares)

Como es un sitio estático, para que los cambios lleguen a los celulares de los clientes hay un paso extra:

1. En `admin.html`, toca **⬇️ Descargar para publicar**. Descarga un archivo `menu.js`.
2. Pásaselo a tu equipo de AIMA (o reemplaza el archivo `data/menu.js` por el descargado) y vuelve a subir el sitio.
3. Listo, todos verán la carta nueva.

Botones extra del editor: **📂 Importar** (cargar un `menu.js`/`.json`) y **↺ Volver al original** (deshace todo y vuelve la carta de fábrica).

---

## 3. El logo

El sitio busca el logo en **`assets/img/logo.png`**.

👉 **Guarda ahí el logo del pollo** (el que mandó Ian) con ese nombre exacto: `assets/img/logo.png`.

Si el archivo no está, el sitio igual funciona y muestra un 🐔 como respaldo. Ideal: PNG cuadrado (ej. 512×512).

---

## 4. Estructura

```
panchos-pollos-website/
├─ index.html          Carta (clientes)
├─ admin.html          Editor (dueño)
├─ css/
│  ├─ styles.css       Diseño de la carta
│  └─ admin.css        Diseño del editor
├─ js/
│  ├─ store.js         Guarda/carga la carta (la "memoria")
│  ├─ main.js          Arma la carta y los filtros
│  └─ admin.js         Lógica del editor
├─ data/
│  └─ menu.js          ⭐ TODA la carta vive aquí (categorías y precios)
└─ assets/img/
   └─ logo.png         (poner aquí el logo)
```

La carta completa (categorías, platos y precios) está en **`data/menu.js`**. El editor escribe sobre esa base.

---

## 5. Datos del local (revisar)

- **Dirección:** Valenzuela Castillo 1285, Providencia, Santiago
- **Teléfono:** +56 2 3346 1215
- **Web:** panchospollos.cl
- **Horario:** referencial (Lun a sáb 11:00–22:00, Dom 11:00–17:00). **Confirmar con el local.**

Precios transcritos desde las fotos del menú impreso. Si alguno quedó mal, se corrige en 5 segundos desde `admin.html`.

---

Sitio creado por **AIMA**.
