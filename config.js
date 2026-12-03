// config.js — Configuración compartida entre index.html y panel.html
// Para actualizar precios: editar AQUÍ. No tocar index.html ni panel.html.
// IMPORTANTE: GitHub Pages no manda cache-control, así que los navegadores
// pueden quedarse con una copia vieja de este archivo. Cada vez que edites
// config.js, sube también el "?v=..." del <script src="config.js?v=..."> en
// panel.html E index.html (cualquier texto nuevo sirve, ej. la fecha de hoy),
// si no el cambio no se va a ver hasta que el usuario limpie caché a mano.

var FRUTAS = ["Zarzamora","Frambuesa","Blueberry"];
var FRUTAS_CHERRY = ["Cherry rojo","Cherry amarillo","Cherry kumato"];
// Sabores de Concentrado de Pulpas — orden alfabético A-Z (pedido explícito del usuario).
var SABORES_PULPA = ["Avena","Café","Cebada","Ciruela","Crema de coco","Fresa","Frutos rojos",
  "Guanábana","Guayaba","Horchata","Jamaica","Jugo verde (Nopal, apio, piña y jengibre)","Kiwi",
  "Lima","Limón","Mamey","Mandarina","Mango","Maracuyá","Piña","Sandía","Tamarindo","Zarzamora"];

var CAJAS_POR_BOTE = 3;

// Ordenado alfabéticamente por "nombre" (A-Z, pedido explícito del usuario
// 2026-08-05). El orden de este array define el orden en que aparecen los
// productos en el <select> de index.html (getCatalogoDisponible() filtra por
// id pero preserva este orden). Al agregar un producto nuevo, insertarlo en
// su posición alfabética correcta, no al final.
//
// Notas de costeo por categoría (ya no agrupadas físicamente, solo referencia):
// - Frutas sueltas (Zarzamora/Frambuesa/Blueberry/Fresa/Cherry rojo/amarillo/kumato):
//   venta directa = presentación bote (ver NOMBRE_BOTE_DIRECTO en panel.html).
// - Paquetes de berries (Ludo Berry Select/3-Pack/Mix/Max, Familiar Nx, Individual Nx):
//   costo = costo real de 1 bote del proveedor (cubre 1 clamshell suelto o 3
//   clamshells de la misma fruta, porque el proveedor solo vende bote completo).
// - Cherry 3-Pack / Cherry Mix: usan FRUTAS_CHERRY vía frutasPermitidas.
// - Elotes (Select…Fiesta, Elote Blanco*): slots:0, campo `elotes` = piezas por pack.
// - Ludo Mercado (Limón persa/Tuna/Maracuyá/Rambután/Ciruela roja/Jamaica):
//   unidad:"kg" → precio/costo son valores POR KG; piezasPorKg convierte a gramos/pieza.
// - Jamaica: además trae `presets` con precio/costo TOTAL fijo por bolsa
//   (1kg/500g/250g, NO proporcional al kg — las bolsas chicas tienen mejor
//   margen por diseño comercial). precioUnitario()/costoUnitario() en index.html
//   detectan el preset activo y usan estos valores en vez de escalar linealmente
//   desde cat.precio/cat.costo. El costeo a proveedor (HIST_COSTO_PROVEEDOR_KG)
//   sigue siendo el $/kg real que se le paga, sin cambios.
// - Coco (café)/Pitahaya: piezas fijas, costo ya convertido de $/kg a $/pieza.
// - Cereza/Higo: bote/clamshell fijos, sin selector de unidad.
// - Concentrado de Pulpas: slots:1 con frutasPermitidas:SABORES_PULPA (20 sabores, A-Z).
// - Chiles (Serrano/Jalapeño/Húngaro/Caloro/Habanero/Chile de árbol verde/Manzano):
//   mismo patrón `presets` que Jamaica, ahora en 4 tamaños: 200g/400g/700g/1kg
//   (cambiado 2026-09-21 de 250g/500g/1kg — el usuario pidió una escalera pensada
//   en consumo semanal: 200g=chico, 400g=regular, 700g=grande, 1kg=mayoreo).
//   precio/costo TOTAL fijo por bolsa, no proporcional al peso. El de 1kg usa el
//   costo real de proveedor tal cual; 200/400/700g usan costo = $10 fijo por
//   transacción (cargo fijo real de empacar/surtir una bolsa chica, subido de
//   $8 a $10 el 2026-09-22 a pedido del usuario) + (costo_real_1kg/1000)×gramos
//   — mismo criterio en los 7 chiles, solo cambia la tasa por kg de cada uno.
//   El label de cada preset incluye piezas aproximadas
//   ("200 g (~20 pz)") — estimado por peso típico de cada variedad, NO medido con
//   una báscula real del proveedor; si se pesa una muestra real, recalcular precio
//   y piezas de los 4 tamaños. Se agrupan aparte en el <select> de index.html vía
//   CHILES_IDS + <optgroup label="Chiles">, junto con Poblano y Morrón (ver abajo).
var CATALOGO = [
  { id:"blueberry",        nombre:"Blueberry",                    precio:120, costo:80,  slots:0, emoji:"🫐" },
  { id:"ajo_pelado",      nombre:"Bote ajo pelado",               precio:60,  costo:45,  unidad:"kg", slots:0, emoji:"🧄",
    presets:[
      {cantidad:150, unidadVenta:"gramos", label:"150 g", precio:60,  costo:45},
      {cantidad:300, unidadVenta:"gramos", label:"300 g", precio:100, costo:65}
    ] },
  { id:"huevo_12",         nombre:"Caja 12 huevos rojo orgánico",  precio:90,  costo:70,  slots:0, emoji:"🥚" },
  { id:"huevo_18",         nombre:"Caja 18 huevos rojo orgánico",  precio:120, costo:100, slots:0, emoji:"🥚" },
  { id:"chile_caloro",     nombre:"Caloro",                        precio:60,  costo:40,  unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~62 pz)",  precio:60, costo:40},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~44 pz)", precio:50, costo:38},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~25 pz)", precio:40, costo:26},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~12 pz)", precio:30, costo:18}
    ] },
  { id:"cereza",         nombre:"Cereza",                        precio:120, costo:70,  slots:0, emoji:"🍒" },
  { id:"ludo_tomatizado",  nombre:"Cherry 3-Pack",                 precio:140, costo:60,  slots:1, emoji:"🍅", frutasPermitidas: FRUTAS_CHERRY },
  { id:"cherry_amarillo",  nombre:"Cherry amarillo",               precio:50,  costo:30,  slots:0, emoji:"🍋" },
  { id:"tomate_kumato",    nombre:"Cherry kumato",                 precio:50,  costo:30,  slots:0, emoji:"🍅" },
  { id:"ludo_fresh",       nombre:"Cherry Mix",                    precio:140, costo:60,  slots:3, emoji:"🍒", frutasPermitidas: FRUTAS_CHERRY,
    frutasFijas: FRUTAS_CHERRY }, // siempre 1 de cada uno (Kumato, amarillo, rojo) — no elegible.
  { id:"cherry_rojo",      nombre:"Cherry rojo",                   precio:50,  costo:30,  slots:0, emoji:"🍒" },
  { id:"chile_arbol_verde", nombre:"Chile de árbol fresco (verde)", precio:120, costo:100, unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~286 pz)",  precio:120, costo:100},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~200 pz)", precio:100, costo:80},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~114 pz)", precio:80,  costo:50},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~57 pz)",  precio:60,  costo:30}
    ] },
  // Renombrado 2026-09-21 (antes "Bolsa Chile árbol 250 gr") para distinguirlo
  // del fresco de arriba, a pedido del usuario — mismo producto físico, mismo
  // id/costo/precio. Nombre viejo se dejó CONGELADO como key aparte en
  // HIST_COSTO_PIEZA (mismo patrón que "Bote ajo pelado 150 gr") para que
  // pedidos históricos en Sheets con el nombre viejo se sigan reconociendo.
  { id:"chile_arbol_250",  nombre:"Chile de árbol seco (rojo) 250 gr", precio:70, costo:45, slots:0, emoji:"🌶️" },
  { id:"ciruela_roja",   nombre:"Ciruela roja",                  precio:70,  costo:31,  unidad:"kg", piezasPorKg:10, slots:0, emoji:"🟣" },
  { id:"coco_cafe",        nombre:"Coco (café)",                   precio:60,  costo:40,  slots:0, emoji:"🥥" },
  { id:"concentrado_pulpas", nombre:"Concentrado de Pulpas",       precio:200, costo:100, slots:1, emoji:"🧃", frutasPermitidas: SABORES_PULPA },
  // Ludo Pack Concentrados: N concentrados, 1 sabor elegido por slot (pueden repetirse).
  // costo = N × $100 (precio familiar = costo real de proveedor). El costeo de reportes sale de
  // HIST_COSTO_PULPA (por concentrado). panel.html los explota en 1 concentrado por sabor.
  { id:"pulpa_pack_3",  nombre:"Ludo Pack Concentrados 3x",  precio:540,  costo:300,  slots:3,  emoji:"🧃", frutasPermitidas: SABORES_PULPA, etiquetaSlot:"Sabor" },
  { id:"pulpa_pack_5",  nombre:"Ludo Pack Concentrados 5x",  precio:850,  costo:500,  slots:5,  emoji:"🧃", frutasPermitidas: SABORES_PULPA, etiquetaSlot:"Sabor" },
  { id:"pulpa_pack_10", nombre:"Ludo Pack Concentrados 10x", precio:1600, costo:1000, slots:10, emoji:"🧃", frutasPermitidas: SABORES_PULPA, etiquetaSlot:"Sabor" },
  { id:"elote_blanco",     nombre:"Elote Blanco",                  precio:60,  costo:40,  slots:0, emoji:"🌽", elotes:1 },
  { id:"elote_blanco_3",   nombre:"Elote Blanco 3-Pack",           precio:165, costo:100, slots:0, emoji:"🌽", elotes:3 },
  { id:"elote_blanco_4",   nombre:"Elote Blanco 4-Pack",           precio:215, costo:130, slots:0, emoji:"🌽", elotes:4 },
  { id:"elote_blanco_5",   nombre:"Elote Blanco 5-Pack",           precio:265, costo:160, slots:0, emoji:"🌽", elotes:5 },
  { id:"elote_blanco_duo", nombre:"Elote Blanco Duo",              precio:115, costo:70,  slots:0, emoji:"🌽", elotes:2 },
  { id:"elote_antojo",     nombre:"Elote Amarillo",                precio:100, costo:60,  slots:0, emoji:"🌽", elotes:3 },
  { id:"fam_1",            nombre:"Familiar (bote) 1x",            precio:120, costo:50,  slots:1, emoji:"🪣" },
  { id:"fam_2",            nombre:"Familiar (bote) 2x",            precio:220, costo:100, slots:2, emoji:"🪣" },
  { id:"fam_3",            nombre:"Familiar (bote) 3x",            precio:320, costo:150, slots:3, emoji:"🪣" },
  { id:"frambuesa",        nombre:"Frambuesa",                     precio:120, costo:70,  slots:0, emoji:"🍓" },
  { id:"fresa",            nombre:"Fresa",                         precio:80,  costo:60,  slots:0, emoji:"🍓" },
  { id:"fresa_2",          nombre:"Fresa 2-Pack",                  precio:150, costo:90,  slots:0, emoji:"🍓" },
  { id:"fresa_3",          nombre:"Fresa 3-Pack",                  precio:210, costo:135, slots:0, emoji:"🍓" },
  { id:"chile_habanero",   nombre:"Habanero",                      precio:120, costo:90,  unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~111 pz)", precio:120, costo:90},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~78 pz)", precio:100, costo:73},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~44 pz)", precio:80,  costo:46},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~22 pz)", precio:60,  costo:28}
    ] },
  { id:"higo",            nombre:"Higo",                          precio:100, costo:60,  slots:0, emoji:"🟤" },
  { id:"chile_hungaro",    nombre:"Húngaro",                       precio:60,  costo:40,  unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~45 pz)",  precio:60, costo:40},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~32 pz)", precio:50, costo:38},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~18 pz)", precio:40, costo:26},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~9 pz)",  precio:30, costo:18}
    ] },
  { id:"ind_1",          nombre:"Individual (clamshell) 1x",     precio:50,  costo:15,  slots:1, emoji:"📦" },
  { id:"ind_2",            nombre:"Individual (clamshell) 2x",     precio:90,  costo:30,  slots:2, emoji:"📦" },
  { id:"ind_3",            nombre:"Individual (clamshell) 3x",     precio:130, costo:45,  slots:3, emoji:"📦" },
  { id:"chile_jalapeno",   nombre:"Jalapeño",                      precio:60,  costo:40,  unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~56 pz)",  precio:60, costo:40},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~39 pz)", precio:50, costo:38},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~22 pz)", precio:40, costo:26},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~11 pz)", precio:30, costo:18}
    ] },
  { id:"jamaica",        nombre:"Jamaica",                       precio:250, costo:110, unidad:"kg", slots:0, emoji:"🌺",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg",  precio:250, costo:110},
      {cantidad:500,unidadVenta:"gramos", label:"500 g", precio:150, costo:60},
      {cantidad:250,unidadVenta:"gramos", label:"250 g", precio:80,  costo:40}
    ] },
  { id:"limon_persa",      nombre:"Limón persa sin semilla",       precio:50,  costo:40,  unidad:"kg", piezasPorKg:10, slots:0, emoji:"🍋" },
  { id:"ludo_pack",        nombre:"Ludo Berry 3-Pack",             precio:150, costo:60,  slots:1, emoji:"📦" },
  { id:"ludo_berry_max",   nombre:"Ludo Berry Max",                precio:230, costo:225, slots:3, emoji:"✨",
    frutasFijas: ["Zarzamora","Frambuesa","Blueberry"] }, // + Fresa implícita (ver costoPaqueteBerries en index.html y parsearProducto en panel.html) — no elegible, siempre las mismas 3 + fresa.
  { id:"ludo_mix",         nombre:"Ludo Berry Mix",                precio:160, costo:180, slots:3, emoji:"🌈",
    frutasFijas: ["Zarzamora","Frambuesa","Blueberry"] }, // siempre 1 de cada una — no elegible.
  { id:"ludo_select",      nombre:"Ludo Berry Select",             precio:55,  costo:60,  slots:1, emoji:"🌟" },
  { id:"elote_parrilla",   nombre:"Ludo Duo",                      precio:190, costo:100, slots:0, emoji:"🌽", elotes:6 },
  { id:"elote_familiar",   nombre:"Ludo Elotiza",                  precio:280, costo:150, slots:0, emoji:"🌽", elotes:9 },
  { id:"elote_fiesta",     nombre:"Ludo Fiesta",                   precio:440, costo:250, slots:0, emoji:"🌽", elotes:15 },
  { id:"elote_reunion",    nombre:"Ludo Parrillada",               precio:360, costo:200, slots:0, emoji:"🌽", elotes:12 },
  { id:"chile_manzano",    nombre:"Manzano",                       precio:120, costo:100, unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~36 pz)",  precio:120, costo:100},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~25 pz)", precio:100, costo:80},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~14 pz)", precio:80,  costo:50},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~7 pz)",  precio:60,  costo:30}
    ] },
  { id:"maracuya",        nombre:"Maracuyá",                      precio:100, costo:60,  unidad:"kg", piezasPorKg:10, slots:0, emoji:"🟠" },
  // Poblano y Morrón (todos los colores): compra mínima 1 kg, sin bolsas chicas
  // — `ventaMinKg:1` bloquea la unidad "gramos" en el selector (ver index.html,
  // filtro del toggle UNIDAD) y fuerza min=1/step=1 en el input de cantidad.
  // Piezas por kg CONFIRMADAS por el usuario (no estimado, 2026-09-21):
  // Poblano ~5 piezas/kg, Morrón ~4 piezas/kg (los 4 colores). `piezasPorKg`
  // usa ese dato real (sirve para costeo/stock proporcional, vía cantidadAKg).
  // `precioPieza` (agregado 2026-09-21): precio FIJO de venta por pieza
  // suelta — pedido explícito del usuario, $20 parejo para ambos aunque no
  // sea proporcional al kilo (Poblano: $60/kg÷5pz=$12 proporcional, pero se
  // cobra $20/pieza; Morrón: $80/kg÷4pz=$20, aquí sí coincide). El costo
  // (para "Precio familiar") SÍ sigue siendo proporcional real vía
  // `piezasPorKg` — precioUnitario() en index.html usa `precioPieza` solo
  // para el precio normal, no para el costo.
  { id:"morron_amarillo",  nombre:"Morrón amarillo",               precio:80,  costo:50,  unidad:"kg", ventaMinKg:1, piezasPorKg:4, precioPieza:20, slots:0, emoji:"🫑" },
  { id:"morron_naranja",   nombre:"Morrón naranja",                precio:80,  costo:50,  unidad:"kg", ventaMinKg:1, piezasPorKg:4, precioPieza:20, slots:0, emoji:"🫑" },
  { id:"morron_rojo",      nombre:"Morrón rojo",                   precio:80,  costo:50,  unidad:"kg", ventaMinKg:1, piezasPorKg:4, precioPieza:20, slots:0, emoji:"🫑" },
  { id:"morron_verde",     nombre:"Morrón verde",                  precio:80,  costo:50,  unidad:"kg", ventaMinKg:1, piezasPorKg:4, precioPieza:20, slots:0, emoji:"🫑" },
  // Pan de caja INUA (masa madre) — agregado 2026-10-26, 2 versiones de pieza fija
  // costeadas vía HIST_COSTO_PIEZA (mismo patrón que Pitahaya).
  { id:"pan_inua_natural",  nombre:"Pan de caja INUA natural",          precio:130, costo:100, slots:0, emoji:"🍞" },
  { id:"pan_inua_jalapeno", nombre:"Pan de caja INUA jalapeño cheddar", precio:170, costo:130, slots:0, emoji:"🍞" },
  { id:"pitahaya",         nombre:"Pitahaya",                      precio:100, costo:80,  slots:0, emoji:"🐉" },
  { id:"chile_poblano",    nombre:"Poblano",                       precio:60,  costo:40,  unidad:"kg", ventaMinKg:1, piezasPorKg:5, precioPieza:20, slots:0, emoji:"🌶️" },
  { id:"ponche_navideno",  nombre:"Ponche navideño 260 gr",        precio:150, costo:90,  slots:0, emoji:"🎄" },
  { id:"rambutan",         nombre:"Rambután",                      precio:90,  costo:50,  unidad:"kg", piezasPorKg:30, slots:0, emoji:"🔴" },
  { id:"chile_serrano",    nombre:"Serrano",                       precio:60,  costo:40,  unidad:"kg", slots:0, emoji:"🌶️",
    presets:[
      {cantidad:1,  unidadVenta:"kg",     label:"1 kg (~100 pz)", precio:60, costo:40},
      {cantidad:700,unidadVenta:"gramos", label:"700 g (~70 pz)", precio:50, costo:38},
      {cantidad:400,unidadVenta:"gramos", label:"400 g (~40 pz)", precio:40, costo:26},
      {cantidad:200,unidadVenta:"gramos", label:"200 g (~20 pz)", precio:30, costo:18}
    ] },
  { id:"tuna",           nombre:"Tuna",                          precio:60,  costo:40,  unidad:"kg", piezasPorKg:6,  slots:0, emoji:"🌵" },
  { id:"zarzamora",        nombre:"Zarzamora",                     precio:120, costo:60,  slots:0, emoji:"🫐" },
];

// ── Historial de costos del proveedor ─────────────────────────────────────────
// Para registrar un alza: agregar { desde:"YYYY-MM-DD", costo:N } al FINAL de la lista.
// NUNCA editar ni borrar entradas viejas — son necesarias para calcular márgenes históricos.

var HIST_COSTO_PROVEEDOR = {
  "Zarzamora": [ {desde:"2000-01-01", costo:45}, {desde:"2026-06-08", costo:60} ],
  "Frambuesa": [ {desde:"2000-01-01", costo:45}, {desde:"2026-06-08", costo:60}, {desde:"2026-07-08", costo:70} ],
  "Blueberry": [ {desde:"2000-01-01", costo:50}, {desde:"2026-06-08", costo:80} ],
  // Aliases para compatibilidad con pedidos históricos en Sheets
  "Blueberry chica bote": [ {desde:"2000-01-01", costo:50}, {desde:"2026-06-08", costo:80} ],
  "Blueberry grande":     [ {desde:"2000-01-01", costo:50}, {desde:"2026-06-08", costo:80} ],
  "Cereza":               [ {desde:"2026-06-30", costo:70} ],
};
// Se compran por clamshell individual, sin conversión a botes de 3 — cada clamshell
// cuesta lo mismo sin importar si se vende suelto o dentro de Ludo Tomatizado/Ludo Fresh
// (que empaquetan 3 clamshells de cherry cada uno).
var HIST_COSTO_PROVEEDOR_CLAMSHELL = {
  "Higo":                 [ {desde:"2026-06-30", costo:60} ],
  "Fresa":                [ {desde:"2026-06-29", costo:50}, {desde:"2026-07-08", costo:60} ],
  "Cherry rojo":          [ {desde:"2026-06-29", costo:20}, {desde:"2026-07-08", costo:30} ],
  "Cherry amarillo":      [ {desde:"2026-06-29", costo:20}, {desde:"2026-07-08", costo:30} ],
  // "Tomate cherry kumato" es el nombre viejo del mismo producto — se deja congelado
  // (nunca se le agregan entradas nuevas) solo para que pedidos históricos con ese
  // texto exacto sigan reconociéndose; ver ALIAS_FRUTAS para el mapeo a "Cherry kumato".
  "Tomate cherry kumato": [ {desde:"2026-06-29", costo:20} ],
  "Cherry kumato":        [ {desde:"2026-06-29", costo:20}, {desde:"2026-07-08", costo:30} ],
};
var HIST_COSTO_PROVEEDOR_KG = {
  "Blueberry chica kg": [ {desde:"2000-01-01", costo:40} ],
  "Limón persa sin semilla": [ {desde:"2026-06-30", costo:37}, {desde:"2026-09-21", costo:40} ],
  "Tuna":                     [ {desde:"2026-06-30", costo:27}, {desde:"2026-07-23", costo:40} ],
  "Maracuyá":                 [ {desde:"2026-06-30", costo:60} ],
  "Rambután":                 [ {desde:"2026-06-30", costo:50} ],
  "Ciruela roja":             [ {desde:"2026-06-30", costo:31} ],
  "Jamaica":                  [ {desde:"2026-07-30", costo:110} ],
  // Chiles y morrones (2026-09-21) — costo/kg "familiar" del proveedor. Los que
  // se venden por bolsa (Serrano/Jalapeño/Húngaro/Caloro/Habanero/Chile de árbol
  // verde/Manzano) usan además `presets[].costo` fijo por bolsa (ver CATALOGO,
  // igual que Jamaica); esta entrada solo es respaldo si algún día se vendieran
  // sueltos por kg. Poblano y Morrón (ventaMinKg:1, sin presets) SÍ dependen de
  // esta entrada para costear cada venta.
  "Serrano":                  [ {desde:"2026-09-21", costo:40}  ],
  "Jalapeño":                 [ {desde:"2026-09-21", costo:40}  ],
  "Húngaro":                  [ {desde:"2026-09-21", costo:40}  ],
  "Caloro":                   [ {desde:"2026-09-21", costo:40}  ],
  "Poblano":                  [ {desde:"2026-09-21", costo:40}  ],
  "Morrón verde":             [ {desde:"2026-09-21", costo:50}  ],
  "Morrón rojo":              [ {desde:"2026-09-21", costo:50}  ],
  "Morrón naranja":           [ {desde:"2026-09-21", costo:50}  ],
  "Morrón amarillo":          [ {desde:"2026-09-21", costo:50}  ],
  "Habanero":                 [ {desde:"2026-09-21", costo:90}  ],
  "Chile de árbol fresco (verde)": [ {desde:"2026-09-21", costo:100} ],
  "Manzano":                  [ {desde:"2026-09-21", costo:100} ],
};
// Productos vendidos por pieza individual, fuera de la familia de elotes.
var HIST_COSTO_PIEZA = {
  "Coco (café)": [ {desde:"2026-06-30", costo:40} ],
  "Pitahaya":    [ {desde:"2026-06-30", costo:76}, {desde:"2026-09-21", costo:80} ],
  "Pan de caja INUA natural":          [ {desde:"2026-10-26", costo:100} ],
  "Pan de caja INUA jalapeño cheddar": [ {desde:"2026-10-26", costo:130} ],
  "Ponche navideño 260 gr":            [ {desde:"2026-12-03", costo:90} ],
  // Ajo — presets no proporcionales (ver CATALOGO.ajo_pelado.presets), cada bolsa
  // se costea como pieza propia (el nombre guardado ya trae el sufijo de tamaño).
  "Bote ajo pelado (150 g)": [ {desde:"2026-08-05", costo:45} ],
  "Bote ajo pelado (300 g)": [ {desde:"2026-08-05", costo:65} ],
  // Nombre viejo, sin paréntesis — usado por pedidos capturados antes de que
  // ajo tuviera `presets` en CATALOGO (ej. pedido 2026-08-15 de Victoria).
  // Se deja congelado, nunca agregarle entradas nuevas.
  "Bote ajo pelado 150 gr": [ {desde:"2026-08-05", costo:45} ],
  // Chile de árbol seco — renombrado 2026-09-21 de "Bolsa Chile árbol 250 gr"
  // a "Chile de árbol seco (rojo) 250 gr" para distinguirlo del fresco nuevo
  // (ver CATALOGO.chile_arbol_verde). Nombre viejo se deja CONGELADO abajo,
  // nunca agregarle entradas nuevas, para que pedidos históricos en Sheets
  // con ese texto se sigan reconociendo (mismo patrón que ajo arriba).
  "Chile de árbol seco (rojo) 250 gr": [ {desde:"2026-09-21", costo:45} ],
  "Bolsa Chile árbol 250 gr": [ {desde:"2026-08-05", costo:45} ],
};
// Huevo — costo por caja vendida (12 o 18 piezas). Se agrupan bajo categoría "Huevo".
var HIST_COSTO_HUEVO = {
  "Caja 12 huevos rojo orgánico": [ {desde:"2026-08-05", costo:70} ],
  "Caja 18 huevos rojo orgánico": [ {desde:"2026-08-05", costo:100} ],
};
// Concentrado de Pulpas — costo fijo por unidad, igual sin importar el sabor elegido.
var HIST_COSTO_PULPA = {
  // Costo real de proveedor = $100 por concentrado, aplicado a TODO el historial
  // (corregido 2026-12-02, antes estaba en $120 por error).
  "Concentrado de Pulpas": [ {desde:"2026-08-05", costo:100} ],
};
// Elotes — costo por unidad pedida.
// Elote amarillo/blanco (nombres viejos, ya no orderables): por pieza individual, congelados.
// Elote Select…Fiesta / Elote Blanco*: por pack (costo total del pack, no por elote).
var HIST_COSTO_ELOTE = {
  "Elote amarillo": [ {desde:"2000-01-01", costo:50} ],
  "Elote blanco":   [ {desde:"2000-01-01", costo:30} ],
  "Elote Amarillo":  [ {desde:"2026-06-09", costo:50}, {desde:"2026-07-08", costo:60} ],
  "Ludo Duo":        [ {desde:"2026-06-09", costo:100} ],
  "Ludo Elotiza":    [ {desde:"2026-06-09", costo:150} ],
  "Ludo Parrillada": [ {desde:"2026-06-09", costo:200} ],
  "Ludo Fiesta":     [ {desde:"2026-06-09", costo:250} ],
  // Elote Blanco — línea nueva (2026-07-08)
  "Elote Blanco":         [ {desde:"2026-07-08", costo:40}  ],
  "Elote Blanco Duo":     [ {desde:"2026-07-08", costo:70}  ],
  "Elote Blanco 3-Pack":  [ {desde:"2026-07-08", costo:100} ],
  "Elote Blanco 4-Pack":  [ {desde:"2026-07-08", costo:130} ],
  "Elote Blanco 5-Pack":  [ {desde:"2026-07-08", costo:160} ]
};

// Devuelve el costo vigente en una fecha (YYYY-MM-DD) dado el historial.
// Mapea nombres históricos al nombre canónico actual.
var ALIAS_FRUTAS = {
  "Blueberry chica bote": "Blueberry",
  "Blueberry grande":     "Blueberry",
  "Blueberry chica kg":   "Blueberry",
  "Tomate cherry kumato": "Cherry kumato",
};
function normalizarFruta(nombre) {
  return ALIAS_FRUTAS[nombre] || nombre;
}

// Nombres viejos de productos (no frutas) que cambiaron de nombre pero siguen
// costeándose igual — ej. "Ludo Antojo" es el nombre viejo de "Elote Amarillo".
// Los "Ludo X" -> "Ludo Berry X" son el mismo rebranding de nombres que sufrieron
// los paquetes de berries (ver CATALOGO): pedidos viejos en Sheets todavía traen
// el nombre corto y sin esto se ven como un producto aparte del actual.
var ALIAS_PRODUCTOS = {
  "Ludo Antojo": "Elote Amarillo",
  "Elote amarillo": "Elote Amarillo",
  "Elote Select": "Elote Amarillo",
  "Ludo Select": "Ludo Berry Select",
  "Ludo Pack": "Ludo Berry 3-Pack",
  "Ludo Mix": "Ludo Berry Mix",
  "Ludo Tomatizado": "Cherry 3-Pack",
  "Ludo Fresh": "Cherry Mix",
};
function normalizarProducto(nombre) {
  return ALIAS_PRODUCTOS[nombre] || nombre;
}

// Fruta/ingrediente base de cada producto de elote — todos los paquetes Ludo
// se hacen con elote amarillo; "Elote amarillo"/"Elote blanco" son ellos mismos.
var ELOTE_FRUTA = {
  "Elote amarillo":  "Elote amarillo",
  "Elote blanco":    "Elote blanco",
  "Elote Amarillo":  "Elote amarillo",
  "Ludo Duo":        "Elote amarillo",
  "Ludo Elotiza":    "Elote amarillo",
  "Ludo Parrillada": "Elote amarillo",
  "Ludo Fiesta":     "Elote amarillo",
  // Elote Blanco — mismos paquetes de siempre, solo subió de costo el 2026-07-08
  // (ver HIST_COSTO_ELOTE); se agrupan con "Elote blanco" para que el reporte
  // de ventas no los parta en dos productos distintos.
  "Elote Blanco":        "Elote blanco",
  "Elote Blanco Duo":    "Elote blanco",
  "Elote Blanco 3-Pack": "Elote blanco",
  "Elote Blanco 4-Pack": "Elote blanco",
  "Elote Blanco 5-Pack": "Elote blanco",
};

// Un día antes de una fecha "YYYY-MM-DD" — usado para calcular hasta cuándo
// estuvo vigente el tramo de costo anterior a uno nuevo.
function diaAnterior(fechaStr) {
  var d = new Date(fechaStr + "T00:00:00");
  d.setDate(d.getDate() - 1);
  var y = d.getFullYear();
  var m = String(d.getMonth()+1).padStart(2,"0");
  var day = String(d.getDate()).padStart(2,"0");
  return y+"-"+m+"-"+day;
}

function costoVigente(historial, fecha) {
  if (!historial || !historial.length) return { costo:0, desde:null, hasta:null };
  var idx = 0;
  for (var i = 0; i < historial.length; i++) {
    if (historial[i].desde <= fecha) idx = i; else break;
  }
  var activo = historial[idx];
  var siguiente = historial[idx+1];
  // hasta:null significa que este es el tramo vigente actual (sigue aplicando "a la fecha").
  var hasta = siguiente ? diaAnterior(siguiente.desde) : null;
  return { costo: activo.costo, desde: activo.desde, hasta: hasta };
}

function isBerry(nombre) {
  return HIST_COSTO_PROVEEDOR.hasOwnProperty(nombre) ||
         HIST_COSTO_PROVEEDOR_CLAMSHELL.hasOwnProperty(nombre) ||
         HIST_COSTO_PROVEEDOR_KG.hasOwnProperty(nombre);
}

// ── Conversión kg / gramos / pieza (Ludo Mercado) ──────────────────────────

// Convierte un valor "por kg" (precio o costo) a la unidad de venta elegida.
// Si el producto no es unidad:"kg", regresa el valor sin cambios.
function precioBaseUnidad(cat, base, unidad) {
  if (cat.unidad !== "kg") return base;
  if (unidad === "gramos") return base / 1000;
  if (unidad === "pieza")  return base / cat.piezasPorKg;
  return base; // kg
}

// Convierte una cantidad capturada en la unidad elegida a su equivalente en kg.
function cantidadAKg(cat, cantidad, unidad) {
  if (unidad === "gramos") return cantidad / 1000;
  if (unidad === "pieza")  return cantidad / cat.piezasPorKg;
  return cantidad; // kg
}

// Extrae {base, cantidad, unidad} de un nombre guardado como "Nombre (1.5 kg)".
// Regresa null si el nombre no tiene ese sufijo.
function parseSufijoUnidad(nombreRaw) {
  var m = /^(.+) \(([\d.]+)\s*(kg|g|pza)\)$/.exec(nombreRaw);
  if (!m) return null;
  var unidad = m[3] === "g" ? "gramos" : m[3] === "pza" ? "pieza" : "kg";
  return { base: m[1], cantidad: parseFloat(m[2]), unidad: unidad };
}
