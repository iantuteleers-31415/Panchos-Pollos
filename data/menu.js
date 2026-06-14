/* ==========================================================================
   Pancho's Pollos - Datos de la carta (semilla)
   Esta es la fuente de la verdad inicial. El editor (admin.html) guarda los
   cambios del dueno en el navegador y permite descargar una version nueva de
   este archivo para publicar.

   Precios en pesos chilenos (CLP), numeros enteros.
   - precio        = precio para SERVIR en el local
   - precioLlevar  = precio PARA LLEVAR (solo si es distinto; si no, se calcula
                     como precio + info.envaseLlevar)
   - desde: true   = muestra "desde $X"
   - tags: [...]    = etiquetas para filtros rapidos (ej: "sin-carne")
   - agotado: true = el plato se muestra como no disponible
   ========================================================================== */
window.PANCHOS = {
  info: {
    nombre: "Pancho's Pollos",
    tagline: "El mejor pollo de Chile",
    descripcion: "Pollos a las brasas, asados en su punto, y comida casera chilena bien abundante. Un clasico de Providencia.",
    telefono: "+56 2 3346 1215",
    telefonoLink: "+56233461215",
    whatsapp: "",
    web: "https://panchospollos.cl",
    instagram: "",
    direccion: "Valenzuela Castillo 1285, Providencia",
    ciudad: "Region Metropolitana, Santiago",
    horario: [
      { dias: "Lunes a viernes", horas: "9:00 a 20:00" },
      { dias: "Sabado", horas: "9:00 a 16:00" },
      { dias: "Domingo", horas: "9:00 a 15:00" }
    ],
    aviso: "Se recomienda pedir con anticipacion por telefono.",
    envaseLlevar: 200
  },

  categorias: [
    {
      id: "ofertas",
      nombre: "Ofertas de Pollo",
      icono: "🍗",
      nota: "Ofertas pagando con efectivo",
      items: [
        { nombre: "1/4 Trutro de pollo con papas fritas", precio: 6490 },
        { nombre: "1/4 Trutro de pollo con arroz primavera", precio: 6490 },
        { nombre: "1/4 Trutro de pollo y papas fritas", precio: 7490 },
        { nombre: "1/4 Trutro de pollo con papas cocidas o doradas y ensaladas", precio: 7990 },
        { nombre: "1/4 Trutro de pollo con pure o papas mayo y ensaladas", precio: 8490 }
      ]
    },
    {
      id: "salmon",
      nombre: "Salmon",
      icono: "🐟",
      items: [
        { nombre: "Salmon a la plancha u horno o con papas fritas", precio: 9990 },
        { nombre: "Salmon a la plancha u horno con papas fritas y ensalada", precio: 10990 },
        { nombre: "Salmon con arroz primavera", precio: 9990 },
        { nombre: "Salmon con arroz primavera y ensalada", precio: 10990 },
        { nombre: "Salmon con papas cocidas o doradas y ensaladas", precio: 11990 },
        { nombre: "Salmon con pure o papas mayo y ensaladas", precio: 14990 },
        { nombre: "Salmon a lo pobre (1 o 2 huevos)", precio: 14990 }
      ]
    },
    {
      id: "costillar",
      nombre: "Costillar Asado",
      icono: "🍖",
      items: [
        { nombre: "Costillar con papas fritas", precio: 9990 },
        { nombre: "Costillar con arroz primavera", precio: 9990 },
        { nombre: "Costillar con papas cocidas o doradas y ensaladas", precio: 11990 },
        { nombre: "Costillar con pure o papas mayo y ensaladas", precio: 13990 },
        { nombre: "Costillar a lo pobre (1 o 2 huevos)", precio: 14990 }
      ]
    },
    {
      id: "carnes",
      nombre: "Carnes y Bistec",
      icono: "🥩",
      nota: "Lomo vetado o liso",
      items: [
        { nombre: "Bistec con papas", precio: 8990 },
        { nombre: "Bistec con arroz primavera", precio: 8900 },
        { nombre: "Bistec con arroz y papas fritas", precio: 9990 },
        { nombre: "Bistec con papas cocidas doradas y ensalada", precio: 10990 },
        { nombre: "Bistec a lo pobre (2 huevos fritos)", precio: 13990 },
        { nombre: "Bistec con tallarines blancos y ensalada en plato", precio: 8990 },
        { nombre: "Bistec con tallarines blancos y ensalada individual", precio: 9990 }
      ]
    },
    {
      id: "caseros",
      nombre: "Cazuelas y Platos Caseros",
      icono: "🍲",
      nota: "Platos abundantes para servir",
      items: [
        { nombre: "Cazuela de vacuno o ave", precio: 7990 },
        { nombre: "Cazuela de osobuco", precio: 9990 },
        { nombre: "Charquican con o sin carne", precio: 7990, tags: ["sin-carne"] },
        { nombre: "Ajiaco", desc: "Carne desmechada con caldo caliente, muchas verduras y condimentos caseros.", precio: 7490 },
        { nombre: "Estofado de cerdo con ensalada aparte", precio: 7490 },
        { nombre: "Estofado de vacuno con ensalada", precio: 8490 },
        { nombre: "Guisos de verduras con ensaladas", desc: "Zapallitos italianos, acelgas, espinacas o porotos verdes, con o sin crema.", precio: 7990, tags: ["sin-carne"] },
        { nombre: "Tallarines bolonesa, charquican de verduras o tortillas con ensaladas", precio: 5990 }
      ]
    },
    {
      id: "llevar",
      nombre: "Comida Casera para Llevar",
      icono: "🥡",
      nota: "Mas $200 por envase",
      items: [
        { nombre: "Guisos, legumbres, ajiacos, tortillas, ensaladas, tallarines blancos o bolonesa", precio: 3790 }
      ]
    },
    {
      id: "agregados",
      nombre: "Agregados",
      icono: "🍟",
      nota: "Precio servir / para llevar",
      items: [
        { nombre: "Papas doradas individual", precio: 2400, precioLlevar: 2600 },
        { nombre: "Papas doradas porcion para dos", precio: 3990, precioLlevar: 4200 },
        { nombre: "Pure individual", precio: 3990, precioLlevar: 4200 },
        { nombre: "Papas mayo individual", precio: 3990, precioLlevar: 4200 },
        { nombre: "Papas mayo porcion para dos", precio: 7490, precioLlevar: 7990 },
        { nombre: "Tallarines blancos con o sin mantequilla", precio: 3490, precioLlevar: 3690 },
        { nombre: "Tallarines blancos porcion para dos", precio: 6490, precioLlevar: 6990 },
        { nombre: "Ensalada a la chilena surtida", precio: 2390, precioLlevar: 3490, desde: true },
        { nombre: "Papas cocidas individual", precio: 2400, precioLlevar: 2600 },
        { nombre: "Papas cocidas porcion para dos", precio: 3990, precioLlevar: 4200 },
        { nombre: "Papas fritas para llevar", precio: 3000, precioLlevar: 3000, desde: true },
        { nombre: "Arroz primavera", precio: 4000, precioLlevar: 4000, desde: true },
        { nombre: "Ensaladas surtidas para llevar", desc: "Lechuga con tomate o a la chilena.", precio: 1000, precioLlevar: 1000, desde: true }
      ]
    },
    {
      id: "consomes",
      nombre: "Consomes y Cremas",
      icono: "🍜",
      items: [
        { nombre: "Consome sin huevo", precio: 1490 },
        { nombre: "Consome con huevo", precio: 1990 },
        { nombre: "Crema de zapallo", precio: 2490 },
        { nombre: "Crema de zapallo con huevo", precio: 2990 }
      ]
    }
  ]
};
