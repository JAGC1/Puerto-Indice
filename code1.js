gdjs.ContextoCode = {};
gdjs.ContextoCode.localVariables = [];
gdjs.ContextoCode.idToCallbackMap = new Map();
gdjs.ContextoCode.GDFondoObjects1= [];
gdjs.ContextoCode.GDFondoObjects2= [];
gdjs.ContextoCode.GDVegaObjects1= [];
gdjs.ContextoCode.GDVegaObjects2= [];
gdjs.ContextoCode.GDMiniObjects1= [];
gdjs.ContextoCode.GDMiniObjects2= [];
gdjs.ContextoCode.GDPixelObjects1= [];
gdjs.ContextoCode.GDPixelObjects2= [];
gdjs.ContextoCode.GDSombraIzqObjects1= [];
gdjs.ContextoCode.GDSombraIzqObjects2= [];
gdjs.ContextoCode.GDLineaRojaObjects1= [];
gdjs.ContextoCode.GDLineaRojaObjects2= [];
gdjs.ContextoCode.GDTarjetaCasoObjects1= [];
gdjs.ContextoCode.GDTarjetaCasoObjects2= [];
gdjs.ContextoCode.GDCajonFrenteObjects1= [];
gdjs.ContextoCode.GDCajonFrenteObjects2= [];
gdjs.ContextoCode.GDGloboColaObjects1= [];
gdjs.ContextoCode.GDGloboColaObjects2= [];
gdjs.ContextoCode.GDIconoObjects1= [];
gdjs.ContextoCode.GDIconoObjects2= [];
gdjs.ContextoCode.GDSeccionDetectiveObjects1= [];
gdjs.ContextoCode.GDSeccionDetectiveObjects2= [];
gdjs.ContextoCode.GDFichaCarpetaObjects1= [];
gdjs.ContextoCode.GDFichaCarpetaObjects2= [];
gdjs.ContextoCode.GDFichaPestanasObjects1= [];
gdjs.ContextoCode.GDFichaPestanasObjects2= [];
gdjs.ContextoCode.GDExpedienteObjects1= [];
gdjs.ContextoCode.GDExpedienteObjects2= [];
gdjs.ContextoCode.GDEncabezadoGrandeObjects1= [];
gdjs.ContextoCode.GDEncabezadoGrandeObjects2= [];
gdjs.ContextoCode.GDBotonObjects1= [];
gdjs.ContextoCode.GDBotonObjects2= [];
gdjs.ContextoCode.GDBotonPapelObjects1= [];
gdjs.ContextoCode.GDBotonPapelObjects2= [];
gdjs.ContextoCode.GDBotonJugarObjects1= [];
gdjs.ContextoCode.GDBotonJugarObjects2= [];
gdjs.ContextoCode.GDBloqueObjects1= [];
gdjs.ContextoCode.GDBloqueObjects2= [];
gdjs.ContextoCode.GDGloboObjects1= [];
gdjs.ContextoCode.GDGloboObjects2= [];
gdjs.ContextoCode.GDMesaObjects1= [];
gdjs.ContextoCode.GDMesaObjects2= [];
gdjs.ContextoCode.GDVisorObjects1= [];
gdjs.ContextoCode.GDVisorObjects2= [];
gdjs.ContextoCode.GDVisorLimpioObjects1= [];
gdjs.ContextoCode.GDVisorLimpioObjects2= [];
gdjs.ContextoCode.GDCajonObjects1= [];
gdjs.ContextoCode.GDCajonObjects2= [];
gdjs.ContextoCode.GDEncabezadoObjects1= [];
gdjs.ContextoCode.GDEncabezadoObjects2= [];
gdjs.ContextoCode.GDArchivoLateralObjects1= [];
gdjs.ContextoCode.GDArchivoLateralObjects2= [];
gdjs.ContextoCode.GDArchivoPestanaObjects1= [];
gdjs.ContextoCode.GDArchivoPestanaObjects2= [];
gdjs.ContextoCode.GDHuecoObjects1= [];
gdjs.ContextoCode.GDHuecoObjects2= [];
gdjs.ContextoCode.GDSeccionObjetivoObjects1= [];
gdjs.ContextoCode.GDSeccionObjetivoObjects2= [];
gdjs.ContextoCode.GDMarcoObjects1= [];
gdjs.ContextoCode.GDMarcoObjects2= [];
gdjs.ContextoCode.GDTxtNormalObjects1= [];
gdjs.ContextoCode.GDTxtNormalObjects2= [];
gdjs.ContextoCode.GDTxtNegritaObjects1= [];
gdjs.ContextoCode.GDTxtNegritaObjects2= [];
gdjs.ContextoCode.GDTxtTituloObjects1= [];
gdjs.ContextoCode.GDTxtTituloObjects2= [];
gdjs.ContextoCode.GDTituloJuegoObjects1= [];
gdjs.ContextoCode.GDTituloJuegoObjects2= [];
gdjs.ContextoCode.GDSubtituloObjects1= [];
gdjs.ContextoCode.GDSubtituloObjects2= [];
gdjs.ContextoCode.GDAyudaF11Objects1= [];
gdjs.ContextoCode.GDAyudaF11Objects2= [];
gdjs.ContextoCode.GDCampoNombreObjects1= [];
gdjs.ContextoCode.GDCampoNombreObjects2= [];
gdjs.ContextoCode.GDHiloObjects1= [];
gdjs.ContextoCode.GDHiloObjects2= [];


gdjs.ContextoCode.userFunc0xa4c6e0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// =====================================================================
//  PUERTO ÍNDICE · Biblioteca del juego (GDevelop 5) · versión 2
//  Esta biblioteca vive en los Eventos externos «Biblioteca» y cada
//  escena la enlaza. Define gdjs._PI una sola vez y después cada escena
//  llama a gdjs._PI.iniciar(runtimeScene, "Escena") al comenzar y a
//  gdjs._PI.cuadro(runtimeScene) en cada cuadro.
//
//  Los TEXTOS del guion están en datos/casos.json, los EXPEDIENTES en
//  datos/expedientes.json y los CRÉDITOS en datos/creditos.json.
//  Los paneles grandes (mesa, Expediente, cajón, tarjeta del objetivo,
//  encabezado, tarjetas del tablero...) están colocados en el editor de
//  escenas: si los mueven, el contenido los sigue.
// =====================================================================
if (!gdjs._PI || gdjs._PI.version !== 8) {
const PI = {};
PI.version = 8;

// ---------------------------------------------------------- configuración
// true  = guarda un CSV por partida en Documentos\PuertoIndice\registros
// false = no guarda nada (versión final)
PI.REGISTRO_ACTIVO = false;

PI.ANCHO = 1920;
PI.ALTO = 1080;

// Paleta del cine negro: blanco y negro, color solo con significado, en tonos apagados
PI.C = {
  NEGRO: "14;14;15", TINTA: "42;35;26", PAPEL: "235;229;214", MANILA: "217;207;180",
  GRIS: "138;138;138", ROJO: "158;51;40", AMBAR: "196;160;98", VERDE: "111;138;94",
  CAFE: "107;93;67", CAFE2: "75;70;60", BLANCO: "255;255;255", MARCADOR: "214;189;132",
  TARJETA: "244;236;214", GRIS_TXT: "111;106;95",
};

// Los 5 tipos de bloque: el mismo color e ícono en bloques, huecos, cajones,
// Expediente y mensajes. El ícono ayuda a quien no distingue bien los colores.
PI.TIPOS = {
  reservadas: { nombre: "Reservadas", uno: "una palabra reservada", color: "74;53;39", claro: "160;134;112", texto: "235;229;214", icono: "llave" },
  carpetas: { nombre: "Carpetas", uno: "una carpeta", color: "163;130;74", claro: "198;170;116", texto: "42;35;26", icono: "carpeta" },
  columnas: { nombre: "Columnas", uno: "una columna", color: "77;91;103", claro: "148;162;173", texto: "235;229;214", icono: "columna" },
  operadores: { nombre: "Operadores", uno: "un operador", color: "90;99;67", claro: "156;163;129", texto: "235;229;214", icono: "comparacion" },
  valores: { nombre: "Valores", uno: "un valor", color: "118;58;48", claro: "181;132;122", texto: "235;229;214", icono: "comillas" },
  separador: { nombre: "Coma", uno: "una coma", color: "207;198;176", claro: "207;198;176", texto: "42;35;26", icono: "" },
};
PI.GRUPOS = ["reservadas", "carpetas", "columnas", "operadores", "valores"];
const RESERVADAS = ["SELECT", "FROM", "WHERE", "AND", "OR", "ORDER BY", "DESC", "ASC", "LIMIT", "COUNT(*)", "INNER JOIN", "ON"];
const FUENTE = { texto: "TxtNormal", negrita: "TxtNegrita", titulo: "TxtTitulo" };

// ---------------------------------------------------------- estado de la partida
PI.datos = null;
PI.exp = null;
PI.creditos = null;
PI.nombre = "";
PI.resueltos = [];
PI.cartelas = [];
PI.palabras = [];     // palabras anotadas en el Expediente
PI.consultas = [];    // consultas resueltas {caso, paso, objetivo, consulta}
PI.tok = 0;
PI.s = null;          // estado de la escena actual
PI.cierreMs = -1;     // cuándo se cerró el último caso (registro del tablero)
PI.cierreCaso = 0;
PI.silencio = false;

const CLAVE = "PuertoIndice_partida";
const CLAVE_AJUSTES = "PuertoIndice_ajustes";

PI.cargarDatos = function (scene) {
  if (PI.datos && PI.exp && PI.creditos) return true;
  const jm = scene.getGame().getJsonManager();
  const c = jm.getLoadedJson("casos.json");
  const e = jm.getLoadedJson("expedientes.json");
  const k = jm.getLoadedJson("creditos.json");
  if (c && e && k) { PI.datos = c; PI.exp = e; PI.creditos = k; return true; }
  return false;
};

PI.caso = function (id) {
  return (PI.datos.casos || []).find((c) => Number(c.id) === Number(id)) || null;
};
PI.tx = function (t) { return String(t).split("{nombre}").join(PI.nombre); };
// En los textos del guion el código va entre acentos graves: aquí se quitan
PI.limpio = function (t) { return PI.tx(t).split("`").join(""); };
PI.resuelto = function (id) { return PI.resueltos.indexOf("c" + id) >= 0; };
PI.disponible = function (id) {
  const c = PI.caso(id);
  if (!c || c.bloqueado) return false;
  return Number(id) === 1 || PI.resuelto(Number(id) - 1);
};
PI.todosResueltos = function () {
  return (PI.datos.casos || []).every((c) => PI.resuelto(c.id));
};

PI.hayPartida = function () {
  try { return !!window.localStorage.getItem(CLAVE); } catch (e) { return false; }
};
PI.partidaGuardada = function () {
  try { return JSON.parse(window.localStorage.getItem(CLAVE) || "null"); } catch (e) { return null; }
};
PI.guardar = function () {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify({
      nombre: PI.nombre, resueltos: PI.resueltos, cartelas: PI.cartelas, palabras: PI.palabras, consultas: PI.consultas,
    }));
  } catch (e) { console.warn("No se pudo guardar", e); }
};
PI.cargarPartida = function () {
  const d = PI.partidaGuardada();
  if (!d) return false;
  PI.nombre = d.nombre || ""; PI.resueltos = d.resueltos || [];
  PI.cartelas = d.cartelas || []; PI.palabras = d.palabras || []; PI.consultas = d.consultas || [];
  PI.iniciarSesion(PI.nombre, "continuar_partida");
  PI.registrar(0, 0, "casos_resueltos", String(PI.resueltos.length));
  return true;
};
PI.nuevaPartida = function (n) {
  PI.nombre = n.trim(); PI.resueltos = []; PI.cartelas = []; PI.palabras = []; PI.consultas = [];
  PI.guardar();
  PI.iniciarSesion(PI.nombre, "nueva_partida");
};

// ---------------------------------------------------------- tipos de bloque
PI.tipoDe = function (t) {
  t = String(t);
  if (RESERVADAS.indexOf(t) >= 0) return "reservadas";
  if (["=", ">", "<", "LIKE"].indexOf(t) >= 0) return "operadores";
  if (t === ",") return "separador";
  if (t.charAt(0) === "'" || /^[0-9]+$/.test(t)) return "valores";
  if (PI.exp && PI.exp[t]) return "carpetas";
  return "columnas";
};
PI.cajonDe = function (g) { return g === "separador" ? "columnas" : g; };
// Clave de la pestaña Palabras que explica un bloque ("" para carpetas y columnas comunes)
PI.clavePalabra = function (t) {
  const dic = PI.datos.palabras || {};
  if (dic[t]) return t;
  if (t === ">" || t === "<") return "><";
  if (t === ",") return "columnas_coma";
  const tp = PI.tipoDe(t);
  if (tp === "valores") return t.indexOf("%") >= 0 ? "%" : "valores";
  if (tp === "columnas" && t.indexOf(".") >= 0) return "carpeta.columna";
  return "";
};
PI.anotarPalabra = function (k) {
  if (!k || PI.palabras.indexOf(k) >= 0 || !(PI.datos.palabras || {})[k]) return false;
  PI.palabras.push(k);
  return true;
};

// ---------------------------------------------------------- registro para pruebas con usuarios
// Un CSV por sesión en Documentos\PuertoIndice\registros (solo en la versión de escritorio).
PI.reg = { ruta: null, sesion: "", inicio: 0 };
function nodo(m) { try { return typeof require === "function" ? require(m) : null; } catch (e) { return null; } }
function csv(v) { v = String(v === undefined || v === null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
PI.iniciarSesion = function (jugador, tipo) {
  if (!PI.REGISTRO_ACTIVO) return;
  PI.cerrarSesion();
  const fs = nodo("fs"), os = nodo("os"), path = nodo("path");
  const ahora = new Date();
  const p2 = (n) => String(n).padStart(2, "0");
  const marca = ahora.getFullYear() + "-" + p2(ahora.getMonth() + 1) + "-" + p2(ahora.getDate()) + "T" + p2(ahora.getHours()) + "-" + p2(ahora.getMinutes()) + "-" + p2(ahora.getSeconds());
  PI.reg.sesion = marca + "_" + jugador.replace(/[^A-Za-z0-9áéíóúñÁÉÍÓÚÑ]/g, "_");
  PI.reg.jugador = jugador;
  PI.reg.inicio = Date.now();
  if (fs && os && path) {
    const dir = path.join(os.homedir(), "Documents", "PuertoIndice", "registros");
    try {
      fs.mkdirSync(dir, { recursive: true });
      PI.reg.ruta = path.join(dir, PI.reg.sesion + ".csv");
      // BOM para que Excel abra bien los acentos con doble clic
      fs.writeFileSync(PI.reg.ruta, "﻿sesion,jugador,hora,ms,evento,caso,paso,dato1,dato2\n", "utf8");
    } catch (e) { console.warn("Registro no disponible", e); PI.reg.ruta = null; }
  } else {
    PI.reg.ruta = "consola"; // vista previa en navegador: el registro sale en la consola
  }
  PI.evento("inicio_sesion", "", "", tipo);
};
PI.evento = function (tipo, caso, paso, d1, d2) {
  if (!PI.REGISTRO_ACTIVO || !PI.reg.ruta) return;
  const h = new Date();
  const hora = [h.getHours(), h.getMinutes(), h.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  const fila = [PI.reg.sesion, PI.reg.jugador, hora, Date.now() - PI.reg.inicio, tipo, caso, paso, d1, d2].map(csv).join(",") + "\n";
  if (PI.reg.ruta === "consola") { console.log("[registro]", fila.trim()); return; }
  try { nodo("fs").appendFileSync(PI.reg.ruta, fila, "utf8"); } catch (e) { /* sin registro */ }
};
PI.cerrarSesion = function () {
  if (PI.reg.ruta) { PI.evento("fin_sesion"); PI.reg.ruta = null; }
};
PI.registrar = function (casoId, paso, ev, d1, d2) {
  const c = casoId > 0 ? String(casoId) : "";
  const p = casoId > 0 && paso > 0 ? casoId + "." + paso : "";
  PI.evento(ev, c, p, d1 || "", d2 || "");
};
if (typeof window !== "undefined") window.addEventListener("beforeunload", () => PI.cerrarSesion());

// ---------------------------------------------------------- sonido
// Lluvia de fondo en bucle (canal de música) y efectos: maquina, sello, chincheta, papel.
PI.cargarAjustes = function () {
  try { PI.silencio = !!(JSON.parse(window.localStorage.getItem(CLAVE_AJUSTES) || "{}").silencio); } catch (e) {}
};
PI.cargarAjustes();
PI.aplicarSonido = function (scene) {
  try {
    gdjs.evtTools.sound.setGlobalVolume(scene, PI.silencio ? 0 : 100);
    if (!PI.lluvia) {
      gdjs.evtTools.sound.playMusicOnChannel(scene, "lluvia.wav", 1, true, 45, 1);
      PI.lluvia = true;
    }
  } catch (e) { console.warn("Sonido no disponible", e); }
};
PI.sonar = function (n, vol) {
  if (PI.silencio || !PI.s) return;
  try { gdjs.evtTools.sound.playSound(PI.s.scene, n + ".wav", false, vol === undefined ? 100 : vol, 1); } catch (e) {}
};
PI.alternarSonido = function () {
  PI.silencio = !PI.silencio;
  try { window.localStorage.setItem(CLAVE_AJUSTES, JSON.stringify({ silencio: PI.silencio })); } catch (e) {}
  PI.aplicarSonido(PI.s.scene);
};

// ---------------------------------------------------------- creación de objetos
function S() { return PI.s; }
PI.crear = function (nombre, x, y, z) {
  const s = S();
  const o = s.scene.createObject(nombre);
  o.setPosition(x, y);
  if (z !== undefined) o.setZOrder(z);
  if (s.capa) s.capa.objs.push(o);
  return o;
};
PI.pixel = function (x, y, w, h, color, opac, z) {
  const o = PI.crear("Pixel", x, y, z || 0);
  o.setWidth(w); o.setHeight(h); o.setColor(color);
  o.setOpacity(opac === undefined ? 255 : opac);
  return o;
};
PI.panel = function (nombre, x, y, w, h, z, tinte) {
  const o = PI.crear(nombre, x, y, z || 0);
  o.setWidth(w); o.setHeight(h);
  if (tinte) o.setColor(tinte);
  return o;
};
PI.imagen = function (nombre, x, y, z, w, h, anim) {
  const o = PI.crear(nombre, x, y, z || 0);
  if (anim) o.setAnimationName(anim);
  if (w) { o.setWidth(w); o.setHeight(h); }
  return o;
};
// Ícono blanco teñido (arte/iconos). tam = lado del cuadro.
PI.icono = function (nombre, x, y, tam, color, z, opac) {
  if (!nombre) return null;
  const o = PI.crear("Icono", x, y, z || 0);
  o.setAnimationName(nombre);
  o.setWidth(tam); o.setHeight(tam);
  o.setColor(color || PI.C.TINTA);
  if (opac !== undefined) o.setOpacity(opac);
  return o;
};
// Texto. op: {f: texto|negrita|titulo, tam, color, ancho (ajuste de línea), alin, caja:{w,h}, z, op}
PI.texto = function (str, x, y, op) {
  op = op || {};
  const o = PI.crear(FUENTE[op.f || "texto"], x, y, op.z === undefined ? 10 : op.z);
  o.setCharacterSize(op.tam || 24);
  o.setColor(op.color || PI.C.TINTA);
  if (op.ancho) { o.setWrapping(true); o.setWrappingWidth(op.ancho); }
  o.setTextAlignment(op.alin || "left");
  o.setText(String(str));
  if (op.op !== undefined) o.setOpacity(op.op);
  if (op.caja) PI.centrar(o, x, y, op.caja.w, op.caja.h, op.alin === "center");
  return o;
};
PI.centrar = function (o, x, y, w, h, horizontal) {
  if (horizontal) o.setX(x + (w - o.getWidth()) / 2);
  if (h) o.setY(y + (h - o.getHeight()) / 2);
};
// Recorta un texto para que no pase de un ancho (fuentes monoespaciadas)
PI.recortar = function (t, tam, ancho) {
  const max = Math.floor(ancho / (tam * 0.6));
  return t.length > max ? t.slice(0, Math.max(1, max - 1)) + "…" : t;
};
// Parte un texto en renglones de máximo n letras (Courier es monoespaciada: cada letra mide 0.6 del tamaño)
PI.renglones = function (t, n) {
  const salida = [];
  String(t).split("\n").forEach((parrafo) => {
    let linea = "";
    parrafo.split(" ").forEach((pal) => {
      if (linea && (linea + " " + pal).length > n) { salida.push(linea); linea = pal; }
      else linea = linea ? linea + " " + pal : pal;
    });
    salida.push(linea);
  });
  return salida;
};

// Capas: agrupan objetos y zonas de clic para borrarlos o moverlos juntos
PI.capa = function (fn) {
  const s = S();
  const anterior = s.capa;
  const c = { objs: [], clics: [], teclas: [], viva: true };
  c.destruir = function () {
    if (!c.viva) return;
    c.viva = false;
    c.objs.forEach((o) => { try { o.deleteFromScene(); } catch (e) {} });
    s.clics = s.clics.filter((k) => c.clics.indexOf(k) < 0);
    s.teclas = s.teclas.filter((k) => c.teclas.indexOf(k) < 0);
    if (s.hover && c.clics.indexOf(s.hover) >= 0) s.hover = null;
    if (s.presionado && c.clics.indexOf(s.presionado) >= 0) s.presionado = null;
  };
  c.desplazar = function (dx, dy) {
    c.objs.forEach((o) => { try { o.setPosition(o.getX() + dx, o.getY() + dy); } catch (e) {} });
    c.clics.forEach((k) => { k.x += dx; k.y += dy; });
  };
  c.ocultar = function (v) {
    c.objs.forEach((o) => { try { o.hide(v); } catch (e) {} });
    c.clics.forEach((k) => { k.activo = !v; });
  };
  s.capa = c;
  try { fn && fn(c); } finally { s.capa = anterior; }
  if (anterior) { anterior.objs.push(...c.objs); anterior.clics.push(...c.clics); anterior.teclas.push(...c.teclas); }
  return c;
};

// Zonas de clic. rect = {x,y,w,h}; op = {z, hover(bool), arrastre:{inicio,mover,soltar}}
PI.clic = function (rect, fn, op) {
  const s = S();
  op = op || {};
  const k = { x: rect.x, y: rect.y, w: rect.w, h: rect.h, z: op.z || 0, fn: fn, hover: op.hover, arrastre: op.arrastre, activo: true, orden: s.clics.length };
  s.clics.push(k);
  if (s.capa) s.capa.clics.push(k);
  return k;
};
// Rueda del ratón sobre una zona
PI.rueda = function (rect, fn) {
  const s = S();
  const r = { rect: rect, fn: fn, activa: true };
  s.ruedas.push(r);
  return r;
};

// Botones. tipo: primario (naranja) · secundario (papel) · jugar · texto (claro) · texto_oscuro
// op.icono: nombre del ícono que va a la izquierda del texto (los dos centrados juntos)
PI.boton = function (label, x, y, w, h, op) {
  op = op || {};
  const tipo = op.tipo || "primario";
  const z = op.z === undefined ? 20 : op.z;
  const b = { tipo: tipo, deshabilitado: false, fn: op.fn };
  const nombre = { primario: "Boton", secundario: "BotonPapel", jugar: "BotonJugar" }[tipo];
  if (nombre) b.fondo = PI.panel(nombre, x, y, w, h, z);
  b.color = tipo === "texto" ? PI.C.PAPEL : PI.C.TINTA;
  b.colorBase = op.color || b.color;
  const tam = op.tam || 28;
  b.t = PI.texto(label, x, y, { f: "negrita", tam: tam, color: b.colorBase, z: z + 1 });
  if (op.icono) b.ic = PI.icono(op.icono, x, y, Math.round(tam * 1.05), b.colorBase, z + 1);
  b.k = PI.clic({ x: x, y: y, w: w, h: h }, () => { if (!b.deshabilitado && b.fn) b.fn(); }, {
    z: z,
    hover: (on) => {
      if (b.deshabilitado) return;
      if (b.fondo) b.fondo.setColor(on ? "232;232;232" : "255;255;255");
      else {
        const c = on ? (tipo === "texto_oscuro" ? PI.C.ROJO : PI.C.BLANCO) : b.colorBase;
        b.t.setColor(c); if (b.ic) b.ic.setColor(c);
      }
    },
  });
  b.acomodar = function () {
    const iw = b.ic ? b.ic.getWidth() + 8 : 0;
    if (op.izq) {
      if (b.ic) b.ic.setPosition(b.k.x + 10, b.k.y + (b.k.h - b.ic.getHeight()) / 2);
      b.t.setPosition(b.k.x + 10 + iw, b.k.y + (b.k.h - b.t.getHeight()) / 2);
      return;
    }
    const total = iw + b.t.getWidth();
    const x0 = b.k.x + (b.k.w - total) / 2;
    if (b.ic) b.ic.setPosition(x0, b.k.y + (b.k.h - b.ic.getHeight()) / 2);
    b.t.setPosition(x0 + iw, b.k.y + (b.k.h - b.t.getHeight()) / 2);
  };
  b.setDeshabilitado = function (v) {
    b.deshabilitado = v;
    if (b.fondo) { b.fondo.setColor(v ? "150;150;150" : "255;255;255"); b.fondo.setOpacity(v ? 170 : 255); }
    b.t.setOpacity(v ? 120 : 255);
    if (b.ic) b.ic.setOpacity(v ? 120 : 255);
  };
  b.setTexto = function (t) { b.t.setText(t); b.acomodar(); };
  b.mover = function (nx, ny) {
    b.k.x = nx; b.k.y = ny;
    if (b.fondo) b.fondo.setPosition(nx, ny);
    b.acomodar();
  };
  b.ocultar = function (v) {
    [b.fondo, b.t, b.ic].forEach((o) => { if (o) o.hide(v); });
    b.k.activo = !v;
  };
  b.acomodar();
  if (op.deshabilitado) b.setDeshabilitado(true);
  return b;
};

// Botón de sonido (altavoz) para cualquier pantalla
PI.botonSonido = function (x, y, claro, z) {
  const c = claro ? PI.C.PAPEL : PI.C.TINTA;
  const ic = PI.icono(PI.silencio ? "sonido_no" : "sonido_si", x, y, 46, c, z || 30);
  PI.clic({ x: x - 4, y: y - 4, w: 54, h: 54 }, () => {
    PI.alternarSonido();
    ic.setAnimationName(PI.silencio ? "sonido_no" : "sonido_si");
  }, { z: z || 30, hover: (on) => ic.setColor(on ? PI.C.AMBAR : c) });
  return ic;
};

// Bloquea los clics de lo que queda debajo (para ventanas modales)
PI.bloquear = function (z, color, opac, alClic) {
  const v = PI.pixel(0, 0, PI.ANCHO, PI.ALTO, color || "0;0;0", opac === undefined ? 115 : opac, z);
  PI.clic({ x: 0, y: 0, w: PI.ANCHO, h: PI.ALTO }, alClic || null, { z: z });
  return v;
};

// Sello rojo (texto con marco)
PI.sello = function (texto, cx, cy, tam, angulo, z) {
  const t = PI.texto(texto, 0, 0, { f: "titulo", tam: tam, color: PI.C.ROJO, z: z + 1 });
  const w = t.getWidth() + tam * 0.9, h = t.getHeight() + tam * 0.25;
  t.setPosition(cx - t.getWidth() / 2, cy - t.getHeight() / 2);
  const m = PI.panel("Marco", cx - w / 2, cy - h / 2, w, h, z, PI.C.ROJO);
  t.setAngle(angulo); m.setAngle(angulo);
  return { t: t, m: m, w: w, h: h };
};

// Tarjeta de evidencia (papel con título rojo)
PI.tarjeta = function (titulo, texto, x, y, w, z) {
  const c = PI.capa(() => {
    const t1 = PI.texto(titulo, x + 14, y + 12, { f: "negrita", tam: 18, color: "120;40;32", ancho: w - 28, z: z + 1 });
    let h = 12 + t1.getHeight() + 12;
    if (texto) {
      const t2 = PI.texto(texto, x + 14, y + h - 4, { tam: 16, ancho: w - 28, z: z + 1 });
      h += t2.getHeight() + 4;
    }
    PI.pixel(x, y, w, h, PI.C.TARJETA, 255, z);
    PI.pixel(x, y, w, 2, "184;167;126", 255, z);
    PI.pixel(x, y + h - 2, w, 2, "184;167;126", 255, z);
    c_h = h;
  });
  c.h = c_h;
  return c;
};
let c_h = 0;

// ---------------------------------------------------------- animaciones y esperas
PI.tween = function (o, prop, hasta, dur, fin) {
  const s = S();
  const desde = prop === "op" ? o.getOpacity() : prop === "x" ? o.getX() : o.getY();
  s.tweens.push({ o: o, prop: prop, desde: desde, hasta: hasta, t: 0, dur: Math.max(0.001, dur), fin: fin });
};
PI.esperar = function (seg) {
  const s = S();
  return new Promise((res) => s.timers.push({ t: seg, res: res }));
};
PI.vivo = function (tok) { return PI.s && PI.s.tok === tok; };
// Mueve todos los objetos de una capa desde (dy) hasta su lugar
PI.deslizar = function (capa, dy, dur) {
  capa.objs.forEach((o) => { const y = o.getY(); o.setY(y + dy); PI.tween(o, "y", y, dur); });
};
PI.aparecer = function (capa, dur) {
  capa.objs.forEach((o) => { const op = o.getOpacity(); o.setOpacity(0); PI.tween(o, "op", op, dur); });
};

// ---------------------------------------------------------- escenas
PI.escenas = {};

PI.iniciar = function (scene, nombre) {
  PI.s = {
    scene: scene, nombre: nombre, tok: ++PI.tok, clics: [], teclas: [], tweens: [], timers: [], ruedas: [],
    capa: null, abajoAntes: true, hover: null, presionado: null, arrastrando: false, cada: [],
  };
  const tok = PI.s.tok;
  const empezar = () => {
    if (!PI.vivo(tok)) return;
    PI.aplicarSonido(scene);
    try { PI.escenas[nombre](scene); } catch (e) { console.error("Error en la escena " + nombre, e); }
    // fundido desde negro
    const v = PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 255, 9000);
    PI.tween(v, "op", 0, 0.5, () => v.deleteFromScene());
  };
  if (PI.cargarDatos(scene)) { empezar(); return; }
  const jm = scene.getGame().getJsonManager();
  jm.loadJson("casos.json", () => jm.loadJson("expedientes.json", () => jm.loadJson("creditos.json", () => { PI.cargarDatos(scene); empezar(); })));
};

PI.ir = function (nombre) {
  const s = S();
  if (s.saliendo) return;
  s.saliendo = true;
  PI.bloquear(9001, "0;0;0", 0);
  const v = PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 0, 9002);
  PI.tween(v, "op", 255, 0.35, () => s.scene.requestChange(gdjs.SceneChangeRequest.REPLACE_SCENE, nombre));
};

PI.salirDelJuego = function () {
  PI.cerrarSesion();
  try { window.close(); } catch (e) {}
  S().scene.requestChange(gdjs.SceneChangeRequest.STOP_GAME);
};

// Funciones que corren en cada cuadro (animaciones que palpitan, cuenta regresiva, etc.)
PI.cada = function (fn) { S().cada.push(fn); };

// Se llama en cada cuadro
PI.cuadro = function (scene) {
  const s = PI.s;
  if (!s || s.scene !== scene) return;
  const game = scene.getGame();
  const im = game.getInputManager();
  const p = scene.getLayer("").convertCoords(im.getCursorX(), im.getCursorY(), 0, [0, 0]);
  const mx = p[0], my = p[1];
  s.mx = mx; s.my = my;
  const abajo = im.isMouseButtonPressed(0);
  const soltado = im.isMouseButtonReleased(0);
  const recienAbajo = abajo && !s.abajoAntes;
  // un clic muy rápido puede bajar y subir dentro del mismo cuadro: también cuenta
  const clicRapido = soltado && !s.abajoAntes && !abajo;
  const recienArriba = (!abajo && s.abajoAntes) || clicRapido;
  s.abajoAntes = abajo;

  let top = null;
  for (const k of s.clics) {
    if (!k.activo) continue;
    if (mx >= k.x && mx <= k.x + k.w && my >= k.y && my <= k.y + k.h) {
      if (!top || k.z > top.z || (k.z === top.z && k.orden > top.orden)) top = k;
    }
  }
  if (!s.arrastrando && top !== s.hover) {
    if (s.hover && s.hover.hover) s.hover.hover(false);
    if (top && top.hover) top.hover(true);
    s.hover = top;
  }
  if (recienAbajo || clicRapido) { s.presionado = top; s.px = mx; s.py = my; s.arrastrando = false; }
  if (abajo && s.presionado && s.presionado.arrastre && !s.arrastrando && Math.hypot(mx - s.px, my - s.py) > 10) {
    s.arrastrando = true;
    s.presionado.arrastre.inicio(mx, my);
  }
  if (s.arrastrando && s.presionado) s.presionado.arrastre.mover(mx, my);
  if (recienArriba) {
    const pres = s.presionado, arr = s.arrastrando;
    s.presionado = null; s.arrastrando = false;
    if (arr && pres) pres.arrastre.soltar(mx, my);
    else if (pres && pres === top && pres.fn) pres.fn();
  }

  const giro = im.getMouseWheelDelta ? im.getMouseWheelDelta() : 0;
  if (giro) {
    for (const r of s.ruedas.slice()) {
      const q = r.rect;
      if (r.activa && mx >= q.x && mx <= q.x + q.w && my >= q.y && my <= q.y + q.h) r.fn(giro < 0 ? 1 : -1);
    }
  }

  for (const t of s.teclas.slice()) if (im.wasKeyJustPressed(t.codigo)) t.fn();
  if (im.wasKeyJustPressed(122)) { // F11
    const full = gdjs.evtTools.window.isFullScreen(scene);
    gdjs.evtTools.window.setFullScreen(scene, !full, true);
  }

  const dt = scene.getTimeManager().getElapsedTime() / 1000;
  for (const tw of s.tweens.slice()) {
    tw.t += dt;
    const a = Math.min(1, tw.t / tw.dur);
    const v = tw.desde + (tw.hasta - tw.desde) * (1 - Math.pow(1 - a, 3));
    try {
      if (tw.prop === "op") tw.o.setOpacity(v); else if (tw.prop === "x") tw.o.setX(v); else tw.o.setY(v);
    } catch (e) {}
    if (a >= 1) { s.tweens.splice(s.tweens.indexOf(tw), 1); if (tw.fin) tw.fin(); }
  }
  for (const tm of s.timers.slice()) {
    tm.t -= dt;
    if (tm.t <= 0) { s.timers.splice(s.timers.indexOf(tm), 1); tm.res(); }
  }
  s.reloj = (s.reloj || 0) + dt;
  for (const f of s.cada.slice()) { try { f(dt, s.reloj); } catch (e) { console.error(e); } }
};

PI.tecla = function (codigo, fn) {
  const s = S(), t = { codigo: codigo, fn: fn };
  s.teclas.push(t);
  if (s.capa) s.capa.teclas.push(t);
};
PI.buscar = function (nombre) { return S().scene.getObjects(nombre) || []; };
PI.primero = function (nombre) { const l = PI.buscar(nombre); return l.length ? l[0] : null; };
PI.varObj = function (o, nombre, def) {
  const vs = o.getVariables();
  return vs.has(nombre) ? vs.get(nombre).getAsString() : def;
};

// Chip: palabra con el color e ícono de su tipo (Expediente y mensajes de error)
PI.chip = function (t, grupo, x, y, tam, z) {
  const tp = PI.TIPOS[grupo] || PI.TIPOS.reservadas;
  const c = PI.capa(() => {
    const iw = tp.icono ? tam + 6 : 0;
    const lbl = PI.texto(t, x + 10 + iw, y + 5, { f: "negrita", tam: tam, color: tp.texto, z: z + 1 });
    const w = 20 + iw + lbl.getWidth(), h = lbl.getHeight() + 10;
    PI.pixel(x, y, w, h, tp.color, 255, z);
    if (tp.icono) PI.icono(tp.icono, x + 10, y + (h - tam) / 2, tam, tp.texto, z + 1);
    c_w = w; c_h = h;
  });
  c.w = c_w; c.h = c_h;
  return c;
};
let c_w = 0;

// Lista con rueda: muestra los elementos que caben en la zona y deja recorrerlos con la rueda.
// items: funciones (x, y, w) => alto · Cada función crea sus objetos en la capa actual.
PI.lista = function (zona, items, z) {
  const L = { desde: 0, capa: null, items: items, zona: zona };
  L.pintar = function () {
    if (L.capa) L.capa.destruir();
    L.capa = PI.capa(() => {
      let y = zona.y;
      let i = L.desde;
      for (; i < items.length; i++) {
        const sub = PI.capa(() => { L._h = items[i](zona.x, y, zona.w); });
        if (y + L._h > zona.y + zona.h && i > L.desde) { sub.destruir(); break; }
        // cada elemento puede pedir su propio espacio (las filas de una tabla van pegadas)
        y += L._h + (items[i].sep !== undefined ? items[i].sep : 12);
      }
      L.ultimo = i;
      // avisos dentro de la zona, sobre un recuadro de papel
      const aviso = (t, yy) => {
        const o = PI.texto(t, 0, yy, { f: "negrita", tam: 16, color: PI.C.CAFE, z: z + 9 });
        o.setX(zona.x + zona.w - o.getWidth() - 8);
        PI.pixel(o.getX() - 8, yy - 3, o.getWidth() + 16, o.getHeight() + 6, PI.C.MANILA, 245, z + 8);
      };
      if (L.desde > 0) aviso("▲ hay más arriba (rueda del ratón)", zona.y);
      if (i < items.length) aviso("▼ hay más abajo (rueda del ratón)", zona.y + zona.h - 22);
    });
  };
  L.mostrar = function (i) { L.desde = Math.max(0, Math.min(items.length - 1, i)); L.pintar(); };
  L.rueda = PI.rueda(zona, (d) => {
    const nuevo = L.desde + d;
    if (nuevo < 0 || nuevo >= items.length || (d > 0 && L.ultimo >= items.length)) return;
    L.desde = nuevo; L.pintar();
  });
  L.destruir = function () { if (L.capa) L.capa.destruir(); L.rueda.activa = false; };
  L.pintar();
  return L;
};

// =====================================================================
// INICIO · si ya hay partida, «Continuar · nombre» es el botón principal
// =====================================================================
PI.escenas.Inicio = function (scene) {
  const s = S();
  let menu = null, form = null, conf = null;
  PI.botonSonido(1846, 20, true, 30);

  const mostrarMenu = () => {
    [form, conf].forEach((c) => { if (c) c.destruir(); });
    form = conf = null;
    const g = PI.partidaGuardada();
    const hay = !!g;
    menu = PI.capa(() => {
      const items = [];
      const bc = ["Continuar" + (hay ? " · " + PI.recortar(String(g.nombre || ""), 34, 260) : " partida"), continuar, !hay];
      const bn = ["Nueva partida", pedirNueva, false];
      const orden = hay ? [bc, bn] : [bn, bc];
      let y = 470;
      orden.forEach((d, i) => {
        items.push(PI.boton(d[0], 150, y, 460, 72, { tipo: i === 0 ? "primario" : "secundario", tam: 34, fn: d[1], deshabilitado: d[2] }));
        y += 72 + 22;
      });
      PI.boton("Créditos", 150, y, 460, 54, { tipo: "texto", tam: 30, izq: true, fn: () => PI.ir("Creditos") }); y += 54 + 22;
      PI.boton("Salir", 150, y, 460, 54, { tipo: "texto", tam: 30, izq: true, fn: PI.salirDelJuego });
      PI.tecla(13, () => { if (menu && menu.viva) items[0].fn(); });
    });
  };

  // antes de borrar un avance se pide confirmación
  const pedirNueva = () => {
    const g = PI.partidaGuardada();
    if (!g) { mostrarFormulario(); return; }
    menu.destruir(); menu = null;
    conf = PI.capa(() => {
      PI.texto("¿Empezar una partida nueva?", 150, 450, { f: "negrita", tam: 36, color: PI.C.PAPEL });
      const n = (PI.datos.casos || []).length;
      const t = PI.texto("Se borrará el avance guardado de " + (g.nombre || "") + " (" + (g.resueltos || []).length + " de " + n + " casos resueltos).", 150, 510, { tam: 26, color: PI.C.PAPEL, ancho: 680 });
      const y = 510 + t.getHeight() + 30;
      PI.boton("Mejor continuar", 150, y, 300, 68, { tam: 28, fn: mostrarMenu });
      PI.boton("Sí, empezar de nuevo", 470, y, 380, 68, { tipo: "secundario", tam: 28, color: "126;40;32", fn: mostrarFormulario });
      PI.tecla(27, mostrarMenu);
    });
  };

  const mostrarFormulario = () => {
    [menu, conf].forEach((c) => { if (c) c.destruir(); });
    menu = conf = null;
    form = PI.capa(() => {
      PI.texto("¿Cómo te llamas, detective?", 150, 450, { f: "negrita", tam: 36, color: PI.C.PAPEL });
      const campo = PI.crear("CampoNombre", 150, 510, 20);
      campo.setWidth(560); campo.setHeight(76);
      campo.setString("");
      const bc = PI.boton("Comenzar", 150, 616, 260, 70, { tam: 32, deshabilitado: true, fn: () => comenzar(campo) });
      PI.boton("Volver", 430, 616, 180, 70, { tipo: "texto", tam: 30, fn: mostrarMenu });
      PI.cada(() => {
        if (!form || !form.viva) return;
        const vacio = campo.getString().trim() === "";
        if (bc.deshabilitado !== vacio) bc.setDeshabilitado(vacio);
        if (campo.isSubmitted && campo.isSubmitted() && !vacio) comenzar(campo);
      });
      setTimeout(() => { try { campo.focus(); } catch (e) {} }, 50);
    });
  };

  const comenzar = (campo) => {
    const n = campo.getString().trim().slice(0, 20);
    if (!n || s.saliendo) return;
    PI.nuevaPartida(n);
    PI.ir("Contexto");
  };
  const continuar = () => {
    if (!PI.cargarPartida()) return;
    PI.casoActual = 1;
    PI.ir(PI.resuelto(1) ? "Mapa" : "Caso");
  };
  mostrarMenu();
};

// =====================================================================
// CONTEXTO: el narrador presenta la historia en 3 frases (Vega todavía no aparece)
// =====================================================================
PI.escenas.Contexto = function (scene) {
  const frases = PI.datos.narrador || [];
  let i = 0;
  PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 140, 1);
  PI.pixel(0, 640, PI.ANCHO, 300, "0;0;0", 190, 2);
  let lbl = null;
  const contador = PI.texto("", 260, 862, { tam: 24, color: PI.C.GRIS });
  const mostrar = () => {
    if (lbl) lbl.deleteFromScene();
    lbl = PI.texto(frases[i] || "", 260, 670, { f: "titulo", tam: 46, color: PI.C.PAPEL, ancho: 1400, alin: "center", caja: { w: 1400, h: 170 } });
    lbl.setOpacity(0);
    PI.tween(lbl, "op", 255, 0.6);
    contador.setText((i + 1) + " / " + frases.length);
  };
  const b = PI.boton("Continuar", 1420, 850, 240, 66, { tam: 30, fn: () => {
    i += 1;
    if (i >= frases.length) { b.setDeshabilitado(true); PI.casoActual = 1; PI.ir("Caso"); } else mostrar();
  } });
  PI.tecla(13, () => b.fn());
  mostrar();
};

// =====================================================================
// TABLERO DE EVIDENCIAS
// Cada caso es una tarjeta clavada en un corcho; el hilo rojo va de la tarjeta
// a la evidencia que dejó y de ahí al caso que sigue. El caso nuevo brilla.
// =====================================================================
const MINIS = { oficina: "oficina", museo: "museo", archivo: "archivo" };
// dónde se clava la evidencia que deja cada caso (entre su tarjeta y la del caso siguiente)
const EVIDENCIAS = [[590, 700], [1370, 760]];
const NOTA_CULPABLE = [1530, 690];

// Coloca un objeto «pegado» a una tarjeta girada: ox, oy son relativos a la esquina de la tarjeta
PI.pegar = function (tarjeta, o, ox, oy) {
  const a = (tarjeta.getAngle() * Math.PI) / 180;
  const cx = tarjeta.getX() + tarjeta.getWidth() / 2, cy = tarjeta.getY() + tarjeta.getHeight() / 2;
  const lx = tarjeta.getX() + ox + o.getWidth() / 2 - cx, ly = tarjeta.getY() + oy + o.getHeight() / 2 - cy;
  const rx = cx + lx * Math.cos(a) - ly * Math.sin(a), ry = cy + lx * Math.sin(a) + ly * Math.cos(a);
  o.setPosition(rx - o.getWidth() / 2, ry - o.getHeight() / 2);
  o.setAngle(tarjeta.getAngle());
  return o;
};

PI.escenas.Mapa = function (scene) {
  const s = S();
  const C = PI.C;
  const casos = PI.datos.casos || [];
  const tarjetas = PI.buscar("TarjetaCaso").slice().sort((a, b) => Number(PI.varObj(a, "caso", 0)) - Number(PI.varObj(b, "caso", 0)));
  const centro = (t) => [t.getX() + t.getWidth() / 2, t.getY() + t.getHeight() / 2];
  PI.botonSonido(1846, 20, true, 60);

  // ---- hilo rojo: tarjeta del caso → su evidencia → el caso que sigue
  const hilo = PI.primero("Hilo");
  const tramos = [];
  for (let i = 0; i < casos.length - 1 && i < tarjetas.length - 1; i++) {
    if (!PI.resuelto(casos[i].id)) continue;
    const a = centro(tarjetas[i]), b = centro(tarjetas[i + 1]), e = EVIDENCIAS[i] || [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    tramos.push([[a[0], a[1] - 60], [e[0], e[1] - 36]]);
    tramos.push([[e[0], e[1] - 36], [b[0], b[1] - 60]]);
  }
  if (PI.todosResueltos() && tarjetas.length) {
    const a = centro(tarjetas[tarjetas.length - 1]);
    tramos.push([[a[0], a[1] - 60], [NOTA_CULPABLE[0] + 162, NOTA_CULPABLE[1] + 22]]);
  }
  if (hilo) {
    hilo.setClearBetweenFrames(false);
    hilo.setOutlineColor(C.ROJO);
    hilo.setOutlineSize(4);
    tramos.forEach((tr) => {
      const a = tr[0], b = tr[1];
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 40];
      let prev = a;
      for (let k = 1; k <= 20; k++) {
        const t = k / 20;
        const q = [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * m[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * m[1] + t * t * b[1]];
        hilo.drawLineV2(prev[0] - hilo.getX(), prev[1] - hilo.getY(), q[0] - hilo.getX(), q[1] - hilo.getY(), 4);
        prev = q;
      }
    });
  }

  // ---- tarjetas
  tarjetas.forEach((tar) => {
    const id = Number(PI.varObj(tar, "caso", 0));
    const c = PI.caso(id);
    if (!c) { tar.hide(true); return; }
    const bloqueado = !PI.disponible(id), resuelto = PI.resuelto(id), siguiente = !bloqueado && !resuelto;
    const nuevoCaso = siguiente && id > 1 && PI.cartelas.indexOf("c" + id) < 0;
    const z = tar.getZOrder();
    if (bloqueado) tar.setColor("153;153;153");
    // foto del lugar en la polaroid; el caso nuevo muestra un «?» que llama la atención
    if (bloqueado || nuevoCaso) {
      PI.pegar(tar, PI.pixel(0, 0, 72, 70, bloqueado ? "141;138;131" : "168;136;83", 255, z + 1), 25, 54);
      const q = PI.texto("?", 0, 0, { f: "titulo", tam: 46, color: bloqueado ? C.PAPEL : C.TINTA, z: z + 2 });
      PI.pegar(tar, q, 25 + (72 - q.getWidth()) / 2, 54 + (70 - q.getHeight()) / 2);
    } else {
      PI.pegar(tar, PI.imagen("Mini", 0, 0, z + 1, 72, 70, MINIS[c.fondo] || "oficina"), 25, 54);
    }
    PI.pegar(tar, PI.texto(PI.recortar(c.titulo, 19, 196), 0, 0, { f: "titulo", tam: 19, z: z + 2 }), 128, 54);
    PI.pegar(tar, PI.texto(bloqueado ? "Expediente sellado" : PI.recortar(c.lugar, 15, 196), 0, 0, { f: "negrita", tam: 15, color: C.CAFE2, z: z + 2 }), 128, 90);
    if (resuelto) {
      const se = PI.sello("RESUELTO", 0, 0, 22, 0, z + 3);
      PI.pegar(tar, se.m, 196, 116);
      PI.pegar(tar, se.t, 196 + (se.w - se.t.getWidth()) / 2, 116 + (se.h - se.t.getHeight()) / 2);
      se.t.setAngle(tar.getAngle() - 6); se.m.setAngle(tar.getAngle() - 6);
    } else if (siguiente) {
      const et = PI.texto("Abrir caso", 0, 0, { f: "negrita", tam: 18, z: z + 4 });
      const pill = PI.panel("Boton", 0, 0, et.getWidth() + 34, 40, z + 3);
      PI.pegar(tar, pill, 186, 116);
      PI.pegar(tar, et, 186 + 17, 116 + (40 - et.getHeight()) / 2);
      // brillo ámbar alrededor del caso que toca: palpita hasta que se abre
      const m = PI.panel("Marco", tar.getX() - 10, tar.getY() - 10, tar.getWidth() + 20, tar.getHeight() + 20, z - 1, C.AMBAR);
      m.setAngle(tar.getAngle());
      PI.cada((dt, reloj) => { m.setOpacity(nuevoCaso ? 140 + 115 * Math.sin(reloj * 4) : 120 + 80 * Math.sin(reloj * 4)); });
    }
    // un clic en el caso que toca lo abre directo; los demás muestran su ficha
    PI.clic({ x: tar.getX(), y: tar.getY(), w: tar.getWidth(), h: tar.getHeight() }, () => (siguiente ? jugar(id) : abrirFicha(id)), {
      z: z,
      hover: (on) => tar.setColor(bloqueado ? "153;153;153" : on ? "235;235;235" : "255;255;255"),
    });
  });

  // ---- evidencias clavadas (la recién conseguida cae y se clava)
  for (let i = 0; i < casos.length - 1; i++) {
    if (!PI.resuelto(casos[i].id) || !EVIDENCIAS[i]) continue;
    const e = EVIDENCIAS[i];
    const tar = PI.tarjeta("EVIDENCIA · CASO " + casos[i].id, casos[i].evidencia_cierre || "", e[0] - 150, e[1] - 36, 300, 40);
    // la tarjeta se gira completa alrededor de su centro
    const giro = i % 2 === 0 ? 4 : -3, ra = giro * Math.PI / 180;
    const ccx = e[0], ccy = e[1] - 36 + tar.h / 2;
    tar.objs.forEach((o) => {
      const ox = o.getX() + o.getWidth() / 2 - ccx, oy = o.getY() + o.getHeight() / 2 - ccy;
      o.setPosition(ccx + ox * Math.cos(ra) - oy * Math.sin(ra) - o.getWidth() / 2, ccy + ox * Math.sin(ra) + oy * Math.cos(ra) - o.getHeight() / 2);
      o.setAngle(giro);
    });
    const pin = PI.icono("chincheta", e[0] - 16, e[1] - 58, 32, C.ROJO, 45);
    if (PI.cierreCaso === Number(casos[i].id) && PI.cierreMs >= 0) {
      PI.cierreCaso = 0;
      tar.objs.forEach((o) => { const y = o.getY(); o.setOpacity(0); o.setY(y - 60); PI.esperar(0.6).then(() => { PI.tween(o, "op", 255, 0.15); PI.tween(o, "y", y, 0.3); }); });
      pin.setOpacity(0);
      PI.esperar(0.95).then(() => { pin.setOpacity(255); PI.sonar("chincheta"); });
    }
  }

  // ---- barra inferior (sobre la pieza «Encabezado» colocada en la escena)
  const barra = PI.primero("Encabezado");
  const bx = barra ? barra.getX() : 360, by = barra ? barra.getY() : 995;
  const bz = barra ? barra.getZOrder() + 1 : 30;
  PI.boton("Menú principal", bx + 54, by + 14, 364, 50, { tipo: "texto_oscuro", tam: 22, z: bz, fn: () => PI.ir("Inicio") });
  if (PI.todosResueltos()) {
    PI.boton("Ver el final", bx + 474, by + 12, 250, 56, { tam: 22, z: bz, fn: () => PI.ir("Final") });
    const nota = PI.panel("SeccionObjetivo", NOTA_CULPABLE[0], NOTA_CULPABLE[1], 330, 217, 40);
    nota.setAngle(3);
    PI.texto("CULPABLE", NOTA_CULPABLE[0] + 36, NOTA_CULPABLE[1] + 52, { f: "titulo", tam: 30, color: C.ROJO, z: 41 }).setAngle(3);
    PI.texto("Rodrigo Salas, exguardia del museo", NOTA_CULPABLE[0] + 36, NOTA_CULPABLE[1] + 96, { f: "negrita", tam: 20, ancho: 260, z: 41 }).setAngle(3);
    PI.icono("chincheta", NOTA_CULPABLE[0] + 146, NOTA_CULPABLE[1] + 6, 32, C.ROJO, 45);
  } else {
    const n = casos.filter((c) => PI.resuelto(c.id)).length;
    PI.texto("Resueltos: " + n + " de " + casos.length, bx + 468, by + 14, { f: "negrita", tam: 21, alin: "center", caja: { w: 258, h: 50 }, z: bz });
  }
  PI.texto(PI.recortar("Detective: " + PI.nombre, 21, 350), bx + 776, by + 14, { f: "negrita", tam: 21, alin: "center", caja: { w: 366, h: 50 }, z: bz });

  const jugar = (id) => {
    const seg = PI.cierreMs >= 0 ? ((Date.now() - PI.cierreMs) / 1000).toFixed(1) : "";
    PI.registrar(id, 0, "abrir_caso_desde_tablero", String(id), seg);
    PI.cierreMs = -1;
    PI.casoActual = id;
    PI.ir("Caso");
  };

  // ---- ficha del caso (carpeta con pestañas)
  let ficha = null;
  const cerrar = () => { if (ficha) { ficha.destruir(); ficha = null; } };
  PI.tecla(27, cerrar);
  const abrirFicha = (id) => {
    cerrar();
    const c = PI.caso(id);
    const bloqueado = !PI.disponible(id), resuelto = PI.resuelto(id);
    ficha = PI.capa(() => {
      const Z = 1000;
      PI.bloquear(Z, "0;0;0", 150, cerrar);
      const o = { x: 510, y: 200 };
      PI.imagen("FichaPestanas", o.x, o.y, Z + 1);
      const tabs = [[0, 246], [246, 447], [447, 657]];
      casos.slice(0, 3).forEach((cc, k) => {
        const actual = Number(cc.id) === id;
        PI.boton("Caso " + cc.id, o.x + tabs[k][0] + 30, o.y + 14, tabs[k][1] - tabs[k][0] - 50, 50, {
          tipo: "texto_oscuro", tam: actual ? 25 : 19, z: Z + 2, color: PI.disponible(cc.id) ? C.TINTA : "141;132;112",
          fn: () => abrirFicha(Number(cc.id)),
        });
      });
      PI.clic({ x: o.x + 840, y: o.y + 8, w: 50, h: 50 }, cerrar, { z: Z + 2 });
      const cx = o.x, cy = o.y + 68;
      PI.imagen("FichaCarpeta", cx, cy, Z + 1);
      PI.clic({ x: cx, y: cy, w: 900, h: 573 }, null, { z: Z + 1 });
      if (bloqueado) PI.pixel(cx + 754, cy + 112, 108, 118, "141;138;131", 255, Z + 2);
      else PI.imagen("Mini", cx + 754, cy + 112, Z + 2, 108, 118, MINIS[c.fondo] || "oficina");
      let y = cy + 132;
      const l1 = PI.texto("CASO " + id + " · " + String(c.lugar).toUpperCase(), cx + 76, y, { f: "negrita", tam: 20, color: C.CAFE, z: Z + 2 }); y += l1.getHeight() + 6;
      const l2 = PI.texto(c.titulo, cx + 76, y, { f: "titulo", tam: 44, z: Z + 2 }); y += l2.getHeight() + 8;
      PI.pixel(cx + 76, y, 600, 2, "201;189;159", 255, Z + 2); y += 14;
      const cuerpo = bloqueado ? "Expediente sellado. Resuelve primero el caso " + (id - 1) + " para abrirlo." : c.cartela + "\n\n" + PI.limpio(c.entrada[0]);
      const l3 = PI.texto(cuerpo, cx + 76, y, { tam: 22, ancho: 600, z: Z + 2 }); y += l3.getHeight() + 10;
      const estado = resuelto ? "Resuelto" : bloqueado ? "Bloqueado" : "Pendiente";
      PI.texto(c.pasos.length + " pasos · " + estado, cx + 76, y, { f: "negrita", tam: 20, color: resuelto ? C.ROJO : C.CAFE, z: Z + 2 });
      if (resuelto) PI.sello("RESUELTO", cx + 808, cy + 320, 30, -10, Z + 3);
      PI.boton(resuelto ? "Volver a jugar" : "Jugar", cx + 700, cy + 450, 190, 66, {
        tipo: "jugar", tam: resuelto ? 22 : 26, z: Z + 3, deshabilitado: bloqueado, fn: () => jugar(id),
      });
      PI.tecla(13, () => { if (ficha && !bloqueado) jugar(id); });
    });
    PI.aparecer(ficha, 0.15);
    PI.registrar(id, 0, "ver_ficha");
  };
};

// =====================================================================
// FINAL: caso cerrado y lo que aprendiste
// =====================================================================
const APRENDIDO = [
  ["SELECT · FROM", "elegir columnas y de qué carpeta"],
  ["WHERE", "filtrar filas con una condición"],
  ["LIKE · %", "buscar texto parecido"],
  ["AND", "combinar condiciones"],
  ["> · <", "comparar valores"],
  ["ORDER BY · DESC · LIMIT", "ordenar y limitar filas"],
  ["COUNT(*)", "contar filas"],
  ["INNER JOIN · ON", "unir dos carpetas"],
];
PI.escenas.Final = function (scene) {
  PI.registrar(0, 0, "final");
  PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 140, 1);
  const enc = PI.primero("EncabezadoGrande");
  if (enc) {
    const x = enc.getX(), y = enc.getY(), z = enc.getZOrder() + 1;
    [["ROBO DEL\nMUSEO CENTRAL", 38, 404], ["3 de 3\ncasos", 447, 653], ["Detective\n" + PI.nombre, 693, 1046]].forEach((t) => {
      PI.texto(t[0], x + t[1], y + 40, { f: "titulo", tam: 24, alin: "center", caja: { w: t[2] - t[1], h: 100 }, z: z });
    });
  }
  const det = PI.primero("SeccionDetective");
  if (det) {
    const x = det.getX(), y = det.getY(), z = det.getZOrder() + 1;
    PI.pixel(x + 30, y + 48, 296, 324, "166;166;166", 255, z);
    const v = PI.imagen("Vega", 0, 0, z + 1, 0, 0, "contenta");
    const k = 324 / v.getHeight();
    v.setWidth(v.getWidth() * k); v.setHeight(324);
    v.setPosition(x + 30 + 148, y + 48 + 324); // origen: pies, al centro
    let yy = y + 440;
    yy += PI.texto("CULPABLE", x + 40, yy, { f: "titulo", tam: 30, color: PI.C.ROJO, z: z }).getHeight() + 6;
    yy += PI.texto("Rodrigo Salas, exguardia del museo.", x + 40, yy, { f: "negrita", tam: 22, ancho: 270, z: z }).getHeight() + 6;
    PI.texto("Resolviste el caso con preguntas al archivo de la comisaría. Ya eres detective.", x + 40, yy, { tam: 19, ancho: 270, z: z });
    PI.sello("CASO CERRADO", x + 180, y + 760, 40, -8, z + 2);
  }
  const ex = PI.primero("Expediente");
  if (ex) {
    const x = ex.getX(), y = ex.getY(), z = ex.getZOrder() + 1;
    PI.texto("EXPEDIENTE", x + 40, y + 14, { f: "negrita", tam: 19, alin: "center", caja: { w: 190, h: 36 }, z: z });
    PI.texto("LO QUE APRENDISTE", x + 92, y + 88, { f: "negrita", tam: 22, caja: { h: 44 }, z: z });
    APRENDIDO.forEach((a, i) => {
      const xx = i < 4 ? x + 92 : x + 555, yy = y + 150 + (i % 4) * 100;
      PI.texto(a[0], xx, yy, { f: "negrita", tam: 23, z: z });
      PI.texto(a[1], xx, yy + 38, { tam: 20, color: PI.C.CAFE2, z: z });
    });
  }
  PI.boton("Tablero de evidencias", 480, 900, 360, 66, { tipo: "secundario", tam: 26, fn: () => PI.ir("Mapa") });
  const bc = PI.boton("Ver créditos", 860, 900, 240, 66, { tam: 26, fn: () => PI.ir("Creditos") });
  PI.boton("Menú principal", 1120, 900, 260, 66, { tipo: "secundario", tam: 26, fn: () => PI.ir("Inicio") });
  PI.tecla(13, () => bc.fn());
};

// =====================================================================
// CRÉDITOS · los textos están en datos/creditos.json (se cambian sin programar).
// Suben solos; la rueda del ratón los adelanta o regresa.
// =====================================================================
PI.escenas.Creditos = function (scene) {
  const C = PI.C;
  const d = PI.creditos || {};
  PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 199, 1);
  const X = 210, W = 1500;
  let y = 0;
  const rodillo = PI.capa(() => {
    const linea = (t, tam, color, f) => {
      const o = PI.texto(t, X, y, { f: f, tam: tam, color: color, ancho: W, alin: "center", caja: { w: W, h: 0 }, z: 5 });
      y += o.getHeight() + 18;
    };
    linea(String(d.titulo || ""), 96, C.PAPEL, "titulo");
    linea(String(d.subtitulo || ""), 34, C.GRIS, "texto");
    y += 60;
    (d.secciones || []).forEach((sec) => {
      linea(String(sec.titulo).toUpperCase(), 26, "196;92;78", "negrita");
      (sec.lineas || []).forEach((l) => linea(String(l), 29, C.PAPEL, "texto"));
      y += 40;
    });
    y += 80;
    linea(String(d.cierre || ""), 40, C.PAPEL, "titulo");
  });
  const alto = y;
  let pos = 1080;
  rodillo.desplazar(0, pos);
  const mover = (nuevo) => {
    // sube hasta que el último renglón queda a media pantalla
    nuevo = Math.max(540 - alto, Math.min(1080, nuevo));
    rodillo.desplazar(0, nuevo - pos);
    pos = nuevo;
  };
  // con el reloj real: la velocidad no depende de los cuadros por segundo
  let antes = Date.now();
  PI.cada(() => { const ahora = Date.now(); mover(pos - 60 * Math.min(0.25, (ahora - antes) / 1000)); antes = ahora; });
  PI.rueda({ x: 0, y: 0, w: PI.ANCHO, h: PI.ALTO }, (dir) => mover(pos - dir * 80));
  const b = PI.boton("Menú principal", 1580, 990, 300, 66, { tam: 26, z: 50, fn: () => PI.ir("Inicio") });
  PI.tecla(13, () => b.fn());
  PI.tecla(27, () => b.fn());
  PI.registrar(0, 0, "creditos");
};

// =====================================================================
// CASO · una sola escena para los 3 casos (cambian los textos de casos.json)
// Fórmula: cartela (1.ª vez) → introducción con la pantalla limpia → pasos →
// intriga → sello sobre la ficha del objetivo → tablero.
// Ayuda en 3 capas: Vega enseña pieza por pieza (ciclo de 2 globos) · Pista
// (3 niveles, espera de 15 s, nunca arma la consulta) · Expediente con pestañas.
// =====================================================================
PI.sospechososHasta = function (id, hastaPaso) {
  const s = {};
  for (const c of PI.datos.casos || []) {
    if (Number(c.id) > id) break;
    for (let i = 0; i < c.pasos.length; i++) {
      if (Number(c.id) === id && (hastaPaso < 0 || i >= hastaPaso)) break;
      (c.pasos[i].sospechosos || []).forEach((op) => PI.aplicarOp(s, op));
    }
  }
  return s;
};
PI.aplicarOp = function (s, op) {
  op.placas.forEach((placa) => {
    if (!s[placa]) s[placa] = { estado: "activo", notas: [] };
    if (op.accion === "descartar") s[placa].estado = "descartado";
    if (op.accion === "culpable") s[placa].estado = "culpable";
    if (op.nota) s[placa].notas.push(op.nota);
  });
};
// Ficha de un auto sospechoso; los descartados llevan el sello. Devuelve el alto.
PI.fichaSospechoso = function (placa, d, x, y, grande, z) {
  const w = grande ? 250 : 230;
  let alto = grande ? 150 : 128;
  let fila = null;
  ((PI.exp.vehiculos || {}).filas || []).forEach((f) => { if (String(f[0]) === placa) fila = f; });
  // el fondo se dibuja al final, con el alto que ocupen las notas
  const fondo = () => { PI.pixel(x, y, w, alto, PI.C.TARJETA, 255, z); PI.pixel(x, y, w, 2, "138;122;85", 255, z); };
  let yy = y + 10;
  if (d.estado === "culpable" && fila) {
    // la tarjeta volteada: el dueño del auto
    const per = ((PI.exp.personas || {}).filas || []).find((p) => Number(p[0]) === Number(fila[3]));
    if (per) {
      const t = PI.texto(per[1], x + 12, yy, { f: "titulo", tam: grande ? 26 : 22, ancho: w - 24, z: z + 1 }); yy += t.getHeight() + 4;
      PI.texto(per[2] + " · " + placa, x + 12, yy, { tam: 17, color: "91;82;64", ancho: w - 24, z: z + 1 });
    }
    fondo();
    PI.sello("CULPABLE", x + w / 2, y + alto - 40, 24, -12, z + 3);
    return alto;
  }
  const t = PI.texto(placa, x + 12, yy, { f: "titulo", tam: grande ? 26 : 22, z: z + 1 }); yy += t.getHeight() + 2;
  if (fila) { const i = PI.texto(fila[1] + " " + fila[2], x + 12, yy, { tam: 18, color: "91;82;64", z: z + 1 }); yy += i.getHeight() + 2; }
  (d.notas || []).forEach((n) => { const l = PI.texto("• " + n, x + 12, yy, { f: "negrita", tam: 16, ancho: w - 24, z: z + 1 }); yy += l.getHeight(); });
  if (d.estado === "descartado") { yy += 46; PI.sello("DESCARTADO", x + w / 2, yy - 24, grande ? 24 : 20, -10, z + 3); }
  alto = Math.max(alto, yy - y + 10);
  fondo();
  return alto;
};

PI.escenas.Caso = function (scene) {
  const s = S();
  const tok = s.tok;
  const casoId = PI.casoActual || 1;
  const caso = PI.caso(casoId);
  const C = PI.C, T = PI.TIPOS;
  const repaso = PI.resuelto(casoId);
  const ahora = () => Date.now();
  const ESPERA_PISTA = 15000, ESPERA_RESPUESTA = 180000, ATORADO = 120000;
  const TIPO_PASO = { guiado: "PASO GUIADO", practica: "PRÁCTICA", reto: "RETO" };

  // --- anclas colocadas en el editor
  const fondo = PI.primero("Fondo");
  if (fondo) fondo.setAnimationName(caso.fondo || "oficina");
  const mesa = PI.primero("Mesa"), visor = PI.primero("Visor"), cajon = PI.primero("Cajon");
  const enc = PI.primero("Encabezado"), secc = PI.primero("SeccionObjetivo"), vega = PI.primero("Vega");
  const X0 = mesa.getX(), ANCHO = mesa.getWidth(), MESA_Y = mesa.getY(), MESA_MIN = mesa.getHeight();
  const CAJON_FONDO = cajon.getY() + cajon.getHeight();
  const COL_X = secc.getX(), COL_Y = secc.getY(), COL_W = secc.getWidth();
  const mz = mesa.getZOrder(), vz = visor.getZOrder(), cz = cajon.getZOrder(), sz = secc.getZOrder() + 1;
  PI.pixel(0, 0, PI.ANCHO, PI.ALTO, "0;0;0", 72, 1); // velo sobre el fondo

  // --- estado
  let pasoI = 0, paso = null, variantes = [], aceptados = [], interactivo = false;
  let tInicioPaso = 0, erroresPaso = 0, pistasVistas = 0, pistaListo = 0, tPista3 = -1, pistaRepaso = 0;
  let tramoI = -1, fase = "", huecoIndica = -1, explicadosPaso = {}, ensId = 0;
  let tAvance = 0, maxOk = 0, avisos = 0, tAviso = 0, fallosSeguidos = 0;
  const pistasCaso = [];
  const sospechosos = PI.sospechososHasta(casoId, -1);
  let huecos = [];
  let mesaLista = false;

  // ---------------------------------------------------- encabezado
  const ex = enc.getX(), ey = enc.getY(), ez = enc.getZOrder() + 1, es = enc.getWidth() / 1300;
  PI.texto(PI.recortar("CASO " + casoId + " · " + String(caso.titulo).toUpperCase(), 22, 380 * es), ex + 60 * es, ey + 18, { f: "titulo", tam: 22, alin: "center", caja: { w: 392 * es, h: 50 }, z: ez });
  const lblPaso = PI.texto("", ex + 508 * es, ey + 18, { f: "negrita", tam: 24, z: ez });
  const ponerPaso = (t) => { lblPaso.setText(t); PI.centrar(lblPaso, ex + 508 * es, ey + 18, 278 * es, 50, true); };
  PI.botonSonido(ex + 830 * es, ey + 20, false, ez);
  PI.boton("Salir del caso", ex + 900 * es, ey + 16, 340 * es, 54, { tipo: "texto_oscuro", tam: 22, icono: "salir", z: ez, fn: () => pedirSalir() });

  // ---------------------------------------------------- tarjeta del objetivo (columna de Vega)
  const cx = COL_X + 38;
  PI.texto("OBJETIVO", cx, COL_Y + 46, { f: "negrita", tam: 20, color: C.CAFE, z: sz });
  const lblTipo = PI.texto("", cx, COL_Y + 49, { f: "negrita", tam: 17, color: C.CAFE, z: sz });
  const lblObjetivo = PI.texto("", cx, COL_Y + 80, { f: "negrita", tam: 26, color: "26;20;13", ancho: COL_W - 78, z: sz });
  const bPista = PI.boton("Pista 1 de 3", cx, 0, 200, 54, { tipo: "secundario", tam: 17, icono: "lupa", z: sz, fn: () => pista() });
  const bExp = PI.boton("Expediente", cx + 210, 0, 200, 54, { tipo: "secundario", tam: 17, icono: "expediente", z: sz, fn: () => abrirExpediente() });
  const puntoNuevo = PI.pixel(0, 0, 16, 16, C.ROJO, 255, sz + 3);
  puntoNuevo.hide(true);
  const bResp = PI.boton("Ver la respuesta explicada", cx, 0, 410, 50, { tipo: "secundario", tam: 17, icono: "libro", z: sz, fn: () => verRespuesta() });
  bResp.ocultar(true);
  let respVisible = false;
  let sellado = null;
  const acomodarTarjeta = () => {
    lblTipo.setX(COL_X + COL_W - 36 - lblTipo.getWidth());
    let y = lblObjetivo.getY() + lblObjetivo.getHeight() + 14;
    bPista.mover(cx, y); bExp.mover(cx + 210, y);
    puntoNuevo.setPosition(cx + 210 - 6, y - 6);
    y += 54;
    if (respVisible) { y += 10; bResp.mover(cx, y); y += 50; }
    const alto = Math.max(200, y + 30 - COL_Y);
    const dy = COL_Y + alto - (secc.getY() + secc.getHeight());
    secc.setHeight(alto);
    if (globoV && dy) { globoV.capa.desplazar(0, dy); globoV.y += dy; }
  };

  // --- Vega: origen en los pies; se dibuja a 560 px de alto, un poco bajo el borde
  const expresion = (e) => {
    if (!vega) return;
    vega.setAnimationName(e);
    vega.setScale(1);
    vega.setScale(560 / vega.getHeight());
    vega.setPosition(1663, 1110);
  };
  expresion("normal");

  // ---------------------------------------------------- globos
  // Vega (columna derecha, cola hacia ella) y enseñanza (bajo la mesa, cola hacia el hueco)
  const CABECERA = {
    historia: ["", "INSPECTORA VEGA"], ensenar: ["libro", "VEGA EXPLICA"], pista: ["lupa", "PISTA"],
    error: ["alerta", "REVISA ESTO"], ayuda: ["reloj", "VEGA"], indica: ["check", "COLÓCALO"],
  };
  let globoV = null, globoE = null;

  // Mini ejemplo en una caja oscura; la parte que corresponde a la pieza se ilumina
  const cajaEjemplo = (ej, x, y, w, z) => {
    const tam = 18;
    const n = Math.floor((w - 28) / (tam * 0.6));
    const lin = PI.renglones(ej.codigo, n);
    let alto = 14;
    const t0 = PI.texto("Ejemplo:", x + 14, y + alto, { tam: 16, color: C.GRIS, z: z + 1 }); alto += t0.getHeight() + 4;
    // posición de la marca (aparición n) en el texto completo
    let pos = -1;
    if (ej.marca) { for (let i = 0; i < (ej.n || 1); i++) pos = ej.codigo.indexOf(ej.marca, pos + 1); }
    let off = 0;
    lin.forEach((l) => {
      const ly = y + alto;
      const t = PI.texto(l, x + 14, ly, { f: "negrita", tam: tam, color: C.MARCADOR, z: z + 2 });
      if (pos >= 0 && pos >= off && pos < off + l.length) {
        const col = pos - off, largo = Math.min(ej.marca.length, l.length - col);
        PI.pixel(x + 14 + col * tam * 0.6 - 2, ly, largo * tam * 0.6 + 4, t.getHeight(), C.MARCADOR, 255, z + 1);
        PI.texto(l.substr(col, largo), x + 14 + col * tam * 0.6, ly, { f: "negrita", tam: tam, color: C.TINTA, z: z + 3 });
      }
      off += l.length + 1;
      alto += t.getHeight();
    });
    if (ej.resultado) { const r = PI.texto("→ " + ej.resultado, x + 14, y + alto + 4, { tam: 16, color: C.PAPEL, ancho: w - 28, z: z + 2 }); alto += r.getHeight() + 4; }
    alto += 12;
    PI.pixel(x, y, w, alto, C.TINTA, 255, z);
    return alto;
  };

  // Construye un globo. d: {tipo, titulo, texto, chip{texto,grupo}, ejemplo, acciones[[t, fn]], modal, boton, cerrable}
  const crearGlobo = (d, x, y, W, arriba, colaX, Z) => {
    const g = { d: d, modal: !!d.modal, tipo: d.tipo || "historia", y: y, res: null };
    g.cerrar = () => { if (g.capa.viva) g.capa.destruir(); if (globoV === g) globoV = null; if (globoE === g) globoE = null; };
    g.capa = PI.capa(() => {
      const cab = CABECERA[g.tipo] || CABECERA.historia;
      const col = g.tipo === "error" ? C.ROJO : C.GRIS_TXT;
      const x0 = x + 32, ancho = W - 64;
      let yy = y + 24;
      if (cab[0]) PI.icono(cab[0], x0, yy - 2, 24, col, Z + 1);
      const tit = PI.texto(d.titulo || cab[1], x0 + (cab[0] ? 32 : 0), yy, { f: "negrita", tam: 17, color: col, ancho: ancho - 90, z: Z + 1 });
      if (!g.modal && d.cerrable !== false) PI.boton("×", x + W - 72, y + 12, 44, 40, { tipo: "texto_oscuro", tam: 34, z: Z + 2, fn: () => { g.cerrar(); PI.evento("cerrar_globo"); } });
      yy += Math.max(26, tit.getHeight()) + 12;
      if (d.chip) { const ch = PI.chip(d.chip.texto, d.chip.grupo, x0, yy, 22, Z + 1); yy += ch.h + 12; }
      if (d.texto) { const cu = PI.texto(d.texto, x0, yy, { tam: 24, ancho: ancho, z: Z + 1 }); yy += cu.getHeight() + 12; }
      if (d.ejemplo) yy += cajaEjemplo(d.ejemplo, x0, yy, ancho, Z + 1) + 12;
      const fila = [];
      (d.acciones || []).forEach((a) => fila.push([a[0], "secundario", a[1]]));
      if (g.modal) fila.push([d.boton || "Continuar", "primario", () => { g.cerrar(); if (g.res) g.res(); }]);
      if (fila.length) {
        let xx = x + W - 32;
        fila.slice().reverse().forEach((f) => {
          const w = Math.round(f[0].length * 20 * 0.6 + 48);
          xx -= w;
          const b = PI.boton(f[0], xx, yy, w, 52, { tipo: f[1], tam: 20, z: Z + 2, fn: f[2] });
          if (f[1] === "primario") g.bc = b;
          xx -= 12;
        });
        yy += 52 + 10;
      }
      const alto = yy - y + 16;
      PI.panel("Globo", x, y, W, alto, Z);
      PI.clic({ x: x, y: y, w: W, h: alto }, null, { z: Z });
      const cola = PI.imagen("GloboCola", 0, 0, Z + 1);
      if (arriba) {
        cola.setAngle(-90);
        const ccx = Math.max(x + 70, Math.min(x + W - 70, colaX));
        cola.setPosition(ccx - 36.5, y - 26 - 48);
      } else {
        cola.setAngle(90);
        cola.setPosition(x + W * 0.66 - 36.5, y + alto + 24 - 48);
      }
      g.alto = alto;
      if (g.bc) PI.tecla(13, () => { if (g.capa.viva && g.bc) g.bc.fn(); });
    });
    PI.aparecer(g.capa, 0.18);
    return g;
  };

  // Globo de Vega en su columna (historia, pista, error, ayuda)
  const decir = (d, expr, modal) => {
    expresion(expr || "normal");
    if (globoV) globoV.cerrar();
    d.modal = !!modal;
    const g = crearGlobo(d, COL_X + 6, secc.getY() + secc.getHeight() + 10, 474, false, 0, 800);
    globoV = g;
    return new Promise((res) => { g.res = res; if (!modal) res(); });
  };
  // Globo de enseñanza bajo la mesa, a la derecha; la cola apunta al hueco k
  const decirEns = (d, k) => {
    if (globoE) globoE.cerrar();
    const W = 540, x = X0 + ANCHO - W - 14, y = MESA_Y + mesa.getHeight() + 62;
    const h = k >= 0 ? huecos[k] : null;
    const g = crearGlobo(d, x, y, W, true, h ? h.x + h.w / 2 : x + W / 2, 850);
    g.k = k;
    globoE = g;
    return new Promise((res) => { g.res = res; if (!d.modal) res(); });
  };

  // ---------------------------------------------------- mesa, Expediente y cajones
  let bLimpiar = null, bEjecutar = null, marcoEjec = null, notaMesa = null;
  let mesaCapa = null, cajonesCapa = null;
  const frentes = {};
  let grupoAbierto = "", bandeja = null, bloquesBandeja = [];
  let cajonPalpita = "", pistaPalpita = false;

  const construirMesa = () => {
    mesaCapa = PI.capa(() => {
      notaMesa = PI.texto("MESA DE\nCONSULTA", X0 + 40, MESA_Y + 30, { f: "negrita", tam: 15, alin: "center", caja: { w: 106, h: 62 }, z: mz + 1 });
      notaMesa.setAngle(-5);
      bLimpiar = PI.boton("Limpiar", 0, 0, 160, 50, { tipo: "texto", tam: 24, icono: "limpiar", z: mz + 2, fn: () => limpiar() });
      bEjecutar = PI.boton("Ejecutar", 0, 0, 230, 62, { tam: 28, z: mz + 2, fn: () => ejecutar() });
      marcoEjec = PI.panel("Marco", 0, 0, 242, 74, mz + 4, C.AMBAR);
      marcoEjec.hide(true);
    });
    cajonesCapa = PI.capa(() => {
      PI.GRUPOS.forEach((g, i) => {
        const tp = T[g];
        const n = (caso.bandeja[g] || []).length;
        const x = X0 + i * 264, y = CAJON_FONDO + 4;
        const f = PI.imagen("CajonFrente", x, y, cz + 1, 244, 110);
        // etiqueta del cajón: ícono, nombre y cantidad, centrados en el papel del frente
        const tn = PI.texto(tp.nombre, 0, 0, { f: "negrita", tam: 14, z: cz + 2 });
        const tc = PI.texto(n + " " + (n === 1 ? "bloque" : "bloques"), 0, 0, { tam: 13, color: "91;82;64", z: cz + 2 });
        const ic = PI.icono(tp.icono, 0, 0, 16, tp.color, cz + 2);
        const ancho1 = 20 + tn.getWidth();
        const altoT = Math.max(16, tn.getHeight()) + tc.getHeight();
        const py = y + 14 + (58 - altoT) / 2;
        const px = x + 64 + (118 - ancho1) / 2;
        ic.setPosition(px, py + (tn.getHeight() - 16) / 2);
        tn.setPosition(px + 20, py);
        tc.setPosition(x + 64 + (118 - tc.getWidth()) / 2, py + tn.getHeight());
        PI.pixel(x + 44, y + 84, 156, 7, tp.color, 255, cz + 2);
        PI.clic({ x: x, y: y, w: 244, h: 110 }, () => { if (n > 0 && interactivo) abrirGrupo(grupoAbierto === g ? "" : g); }, { z: cz + 1 });
        frentes[g] = { f: f, n: n, objs: [tn, tc, ic] };
      });
    });
    mesaLista = true;
  };

  const pintarCajones = () => {
    PI.GRUPOS.forEach((g) => {
      const fr = frentes[g];
      if (!fr) return;
      let tono = "219;219;219";
      if (fr.n === 0) tono = "115;115;115";
      else if (g === grupoAbierto) tono = "255;255;255";
      fr.f.setColor(tono);
      fr.objs.forEach((o) => o.setOpacity(fr.n === 0 ? 120 : 255));
    });
  };

  // ---------------------------------------------------- bloques
  let tip = null;
  const tooltip = (b, on) => {
    if (tip) { tip.destruir(); tip = null; }
    if (!on || b.grupo !== "carpetas") return;
    // al pasar el mouse sobre una carpeta se ven sus columnas
    tip = PI.capa(() => {
      const cols = ((PI.exp[b.palabra] || {}).columnas || []).join(", ");
      const t1 = PI.texto("Columnas de " + b.palabra + ":", b.x + 12, 0, { f: "negrita", tam: 19, z: 3101 });
      const t2 = PI.texto(cols, b.x + 12, 0, { f: "negrita", tam: 19, color: T.columnas.color, ancho: 420, z: 3101 });
      const w = Math.max(t1.getWidth(), t2.getWidth()) + 24, h = t1.getHeight() + t2.getHeight() + 20;
      const y = b.y - h - 8;
      t1.setY(y + 10); t2.setY(y + 10 + t1.getHeight());
      PI.pixel(b.x, y, w, h, C.PAPEL, 255, 3100);
      PI.pixel(b.x, y, w, 2, C.TINTA, 255, 3100);
    });
  };
  const crearBloque = (palabra, g, x, y, z) => {
    const tp = T[g] || T.separador;
    const b = { palabra: palabra, grupo: g, objs: [] };
    const iw = tp.icono ? 30 : 0;
    b.t = PI.texto(palabra, 0, 0, { f: "negrita", tam: 23, color: tp.texto, z: z + 1 });
    b.w = Math.max(56, Math.round(b.t.getWidth() + 36 + iw));
    b.h = 58;
    b.p = PI.panel("Bloque", 0, 0, b.w, b.h, z, tp.color);
    b.objs.push(b.p, b.t);
    if (tp.icono) { b.ic = PI.icono(tp.icono, 0, 0, 22, tp.texto, z + 1, 215); b.objs.push(b.ic); }
    b.mover = (nx, ny) => {
      b.x = nx; b.y = ny;
      b.p.setPosition(nx, ny);
      if (b.ic) b.ic.setPosition(nx + 14, ny + (b.h - 22) / 2);
      b.t.setPosition(nx + 18 + iw, ny + (b.h - b.t.getHeight()) / 2 - 2);
      if (b.k) { b.k.x = nx; b.k.y = ny; b.k.w = b.w; b.k.h = b.h; }
      if (b.marco) b.marco.setPosition(nx - 6, ny - 6);
    };
    b.z = (nz) => { b.p.setZOrder(nz); b.t.setZOrder(nz + 1); if (b.ic) b.ic.setZOrder(nz + 1); if (b.k) b.k.z = nz; };
    b.resaltar = (v) => {
      if (v && !b.marco) { b.marco = PI.panel("Marco", b.x - 6, b.y - 6, b.w + 12, b.h + 12, b.p.getZOrder() + 2, C.AMBAR); b.objs.push(b.marco); }
      if (!v && b.marco) { b.marco.deleteFromScene(); b.objs.splice(b.objs.indexOf(b.marco), 1); b.marco = null; }
    };
    b.destruir = () => { b.objs.forEach((o) => { try { o.deleteFromScene(); } catch (e) {} }); if (b.k) b.k.activo = false; };
    b.k = PI.clic({ x: 0, y: 0, w: b.w, h: b.h }, () => pulsarBloque(b), { z: z, arrastre: arrastreDe(b), hover: (on) => tooltip(b, on) });
    b.mover(x, y);
    return b;
  };

  let fantasma = null;
  const arrastreDe = (b) => ({
    inicio: (mx, my) => {
      if (!interactivo) return;
      tooltip(b, false);
      fantasma = PI.capa((c) => {
        const f = crearBloque(b.palabra, b.grupo, mx - b.w / 2, my - b.h / 2, 3000);
        f.k.activo = false;
        f.p.setOpacity(225);
        c.b = f;
      });
      if (b.hueco) b.objs.forEach((o) => o.setOpacity(70));
    },
    mover: (mx, my) => { if (fantasma && fantasma.b) fantasma.b.mover(mx - b.w / 2, my - b.h / 2); },
    soltar: (mx, my) => {
      if (fantasma) { fantasma.destruir(); fantasma = null; }
      if (b.hueco) b.objs.forEach((o) => o.setOpacity(255));
      if (!interactivo) return;
      const h = huecos.find((h) => mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h);
      if (h) { soltarEnHueco(h, b); return; }
      if (b.hueco && my >= cajon.getY() - 10) devolver(b);
    },
  });

  // ---------------------------------------------------- huecos
  // Vacío: el borde y el ícono del color del tipo que acepta, para ver qué va antes de arrastrar
  const crearHuecos = () => {
    huecos.forEach((h) => h.destruir());
    huecos = [];
    paso.tipos.forEach((g, k) => {
      const tp = T[g] || T.separador;
      const h = { i: k, grupo: g, bloque: null, estado: "normal", x: 0, y: 0, h: 68 };
      h.wMin = g === "separador" ? 70 : g === "operadores" ? 100 : 130;
      h.w = h.wMin;
      h.p = PI.panel("Hueco", 0, 0, h.w, h.h, mz + 2, tp.claro);
      h.ic = g === "separador" ? PI.texto(",", 0, 0, { f: "negrita", tam: 34, color: tp.claro, z: mz + 3 }) : PI.icono(tp.icono, 0, 0, 28, tp.claro, mz + 3, 205);
      h.alerta = PI.icono("alerta", 0, 0, 26, C.ROJO, mz + 6);
      h.alerta.hide(true);
      // brillo ámbar alrededor del hueco que toca (Vega indica, pista 2 y ayudas)
      h.brillo = PI.panel("Marco", 0, 0, 10, 10, mz + 5, C.AMBAR);
      h.brillo.hide(true);
      h.marcar = (e) => {
        h.estado = e;
        const tono = { normal: tp.claro, guia: C.AMBAR, error: C.ROJO, bien: C.VERDE }[e];
        h.p.setColor(tono);
        h.p.setOpacity(e === "normal" ? 200 : 255);
        h.alerta.hide(e !== "error");
        h.brillo.hide(e !== "guia");
      };
      h.destruir = () => { [h.p, h.ic, h.alerta, h.brillo].forEach((o) => o.deleteFromScene()); if (h.bloque) h.bloque.destruir(); };
      h.palabra = () => (h.bloque ? h.bloque.palabra : "");
      h.marcar("normal");
      huecos.push(h);
    });
    acomodar();
  };

  // Acomoda huecos en filas dentro de la mesa; la mesa crece y el Expediente se achica
  const acomodar = () => {
    if (!mesaLista) return;
    const x0 = X0 + 165, x1 = X0 + ANCHO - 44;
    let x = x0, y = MESA_Y + 26, fila = 0;
    huecos.forEach((h) => {
      h.w = Math.max(h.wMin, h.bloque ? h.bloque.w + 10 : 0);
      if (x + h.w > x1 && x > x0) { x = x0; y += 78; fila++; }
      h.x = x; h.y = y;
      h.p.setPosition(x, y); h.p.setWidth(h.w);
      h.ic.setPosition(x + (h.w - h.ic.getWidth()) / 2, y + (h.h - h.ic.getHeight()) / 2);
      h.ic.hide(!!h.bloque);
      h.alerta.setPosition(x + h.w - 18, y - 10);
      h.brillo.setPosition(x - 7, y - 7); h.brillo.setWidth(h.w + 14); h.brillo.setHeight(h.h + 14);
      if (h.bloque) { h.bloque.mover(x + 5, y + 5); h.bloque.z(mz + 4); }
      x += h.w + 10;
    });
    const filas = huecos.length ? fila + 1 : 1;
    const accY = MESA_Y + 26 + filas * 78 + 4;
    const alto = Math.max(MESA_MIN, accY - MESA_Y + 62 + 24);
    const cambio = alto !== mesa.getHeight();
    mesa.setHeight(alto);
    const bx = X0 + ANCHO - 44 - 230;
    bEjecutar.mover(bx, accY);
    bLimpiar.mover(X0 + 165, accY + 6);
    marcoEjec.setPosition(bx - 6, accY - 6);
    const vy = MESA_Y + alto + 10;
    visor.setY(vy);
    visor.setHeight(cajon.getY() + 14 - vy);
    if (cambio) {
      pintarExpediente();
      if (globoE) { const dy = MESA_Y + alto + 62 - globoE.y; globoE.capa.desplazar(0, dy); globoE.y += dy; }
    }
  };

  const vaciarHueco = (h) => { if (h.bloque) { h.bloque.destruir(); h.bloque = null; } };

  // ---------------------------------------------------- bandeja (cajón abierto)
  const abrirGrupo = (g) => {
    grupoAbierto = g;
    if (bandeja) bandeja.destruir();
    bloquesBandeja = [];
    bandeja = PI.capa(() => {
      const x0 = X0 + 50, x1 = X0 + ANCHO - 50;
      const lista = g ? caso.bandeja[g] || [] : [];
      const medidas = lista.map((p) => Math.max(56, Math.round(String(p).length * 23 * 0.6 + 36 + (PI.tipoDe(p) === "separador" ? 0 : 30))));
      let xx = x0, filas = 1;
      medidas.forEach((w) => { if (xx + w > x1 && xx > x0) { xx = x0; filas++; } xx += w + 10; });
      const alto = Math.max(130, 22 + filas * 68 - 10 + 30);
      cajon.setHeight(alto);
      cajon.setY(CAJON_FONDO - alto);
      let x = x0, y = CAJON_FONDO - alto + 22;
      if (!g) PI.texto("Abre un cajón para ver sus bloques.", X0, y + 14, { tam: 22, color: C.CAFE, alin: "center", caja: { w: ANCHO, h: 40 }, z: cz + 2 });
      lista.forEach((p) => {
        const b = crearBloque(p, PI.tipoDe(p), 0, 0, cz + 2);
        if (x + b.w > x1 && x > x0) { x = x0; y += 68; }
        b.mover(x, y);
        x += b.w + 10;
        bloquesBandeja.push(b);
      });
    });
    pintarCajones();
    acomodar();
  };

  // ---------------------------------------------------- Expediente con pestañas (en el área del centro)
  const PESTANAS = ["Resultado", "Carpetas", "Palabras", "Pistas del caso", "Mis consultas"];
  const ICON_P = { Resultado: "check", Carpetas: "carpeta", Palabras: "libro", "Pistas del caso": "lupa", "Mis consultas": "expediente", Respuesta: "libro" };
  const TIPO_PALABRA = { "*": "columnas", columnas_coma: "columnas", "carpeta.columna": "columnas", "=": "operadores", "><": "operadores", LIKE: "operadores", valores: "valores", "%": "valores", conectadas: "carpetas" };
  let pestActual = "Resultado", carpetaSel = "", focoPalabra = "";
  const nuevo = {};
  let respuestaOn = false;
  let expCapa = null, expLista = null;
  let resultadoItems = null, respuestaItems = null;
  const hayNuevo = () => Object.keys(nuevo).some((k) => nuevo[k]);
  const marcarNuevo = (n) => { if (n !== pestActual) nuevo[n] = true; pintarExpediente(); };

  const pintarExpediente = () => {
    if (expCapa) expCapa.destruir();
    if (expLista) { expLista.destruir(); expLista = null; }
    puntoNuevo.hide(!hayNuevo());
    if (!mesaLista || visor.isHidden()) return;
    const vy = visor.getY(), vh = visor.getHeight();
    expCapa = PI.capa(() => {
      PI.texto("EXPEDIENTE", X0 + 30, vy + 8, { f: "negrita", tam: 17, alin: "center", caja: { w: 136, h: 28 }, z: vz + 1 });
      let tx = X0 + 72;
      PESTANAS.concat(respuestaOn ? ["Respuesta"] : []).forEach((n) => {
        const activa = n === pestActual;
        const marca = nuevo[n] && !activa ? " ●" : "";
        const col = activa ? C.PAPEL : marca ? "130;40;30" : C.TINTA;
        const t = PI.texto(n + marca, 0, 0, { f: "negrita", tam: 17, color: col, z: vz + 3 });
        const w = t.getWidth() + 48;
        const bg = PI.pixel(tx, vy + 62, w, 34, C.TINTA, activa ? 255 : 0, vz + 2);
        PI.icono(ICON_P[n], tx + 10, vy + 69, 20, activa ? C.PAPEL : C.TINTA, vz + 3);
        t.setPosition(tx + 36, vy + 62 + (34 - t.getHeight()) / 2);
        PI.clic({ x: tx, y: vy + 62, w: w, h: 34 }, () => {
          abrirPestana(n);
          if (n !== "Resultado") PI.registrar(casoId, pasoI + 1, "abrir_expediente", n);
        }, { z: vz + 3, hover: (on) => { if (!activa) bg.setOpacity(on ? 45 : 0); } });
        tx += w + 4;
      });
    });
    const zona = { x: X0 + 78, y: vy + 108, w: ANCHO - 196, h: vh - 108 - 36 };
    const items = itemsDe(pestActual);
    expLista = PI.lista(zona, items.lista, vz + 1);
    if (items.foco > 0) expLista.mostrar(items.foco);
  };
  const abrirPestana = (n, foco) => {
    pestActual = n;
    nuevo[n] = false;
    if (n === "Carpetas" && foco) carpetaSel = foco;
    if (n === "Palabras") focoPalabra = foco || "";
    pintarExpediente();
  };

  // filas de una tabla como elementos de la lista (anchos por contenido, sin barra horizontal)
  const tablaItems = (columnas, filas, tam, anchoMax, destacar) => {
    destacar = destacar || [];
    let anchos = columnas.map((c, i) => {
      let a = String(c).length * tam * 0.6 + 62;
      filas.forEach((f) => { a = Math.max(a, String(f[i]).length * tam * 0.6 + 32); });
      return Math.max(110, Math.min(620, a));
    });
    // si no cabe, se angosta la columna más ancha (las cortas, como fechas, no se parten)
    for (let v = 0; v < 400 && anchos.reduce((a, b) => a + b, 0) > anchoMax; v++) {
      const i = anchos.indexOf(Math.max(...anchos));
      if (anchos[i] <= 110) break;
      anchos[i] -= 10;
    }
    const total = anchos.reduce((a, b) => a + b, 0);
    const fila = (vals, r) => {
      const f = (x, y) => {
        let xx = x, alto = tam + 16;
        const cab = r < 0;
        vals.forEach((v, i) => {
          const t = PI.texto(String(v), xx + (cab ? 36 : 12), y + 7, { f: cab ? "negrita" : "texto", tam: tam, color: cab ? "196;206;214" : C.TINTA, ancho: anchos[i] - (cab ? 46 : 24), z: vz + 5 });
          if (cab) PI.icono("columna", xx + 10, y + 7 + (t.getHeight() - 18) / 2, 18, T.columnas.claro, vz + 5);
          alto = Math.max(alto, t.getHeight() + 14);
          if (!cab && destacar.some((d) => String(v).indexOf(d) >= 0)) {
            // el dato clave se ilumina como con un marcador
            const hl = PI.pixel(xx, y, anchos[i], 10, C.MARCADOR, 255, vz + 4);
            hl._alto = true;
          }
          xx += anchos[i];
        });
        PI.pixel(x, y, total, alto, cab ? C.TINTA : r % 2 ? "224;217;200" : C.PAPEL, 255, vz + 3);
        PI.pixel(x, y + alto - 1, total, 1, "184;176;156", 255, vz + 4);
        // ajustar el alto de los marcadores ya creados
        S().capa.objs.forEach((o) => { if (o._alto) { o.setHeight(alto - 1); o._alto = false; } });
        return alto;
      };
      f.sep = 0;
      return f;
    };
    return [fila(columnas, -1)].concat(filas.map((f, r) => fila(f, r)));
  };
  const textoItem = (t, op) => (x, y, w) => PI.texto(t, x, y, Object.assign({ tam: 20, ancho: w, z: vz + 3 }, op || {})).getHeight();

  const itemsDe = (n) => {
    const L = [];
    let foco = 0;
    const W = ANCHO - 196;
    if (n === "Resultado") {
      if (resultadoItems) return { lista: resultadoItems, foco: 0 };
      L.push((x, y, w) => PI.texto("Arma la consulta en la mesa y presiona Ejecutar.\nEl resultado aparecerá aquí.", x, y + 60, { tam: 25, color: "125;114;92", alin: "center", caja: { w: w, h: 0 }, z: vz + 3 }).getHeight() + 60);
    } else if (n === "Respuesta") {
      return { lista: respuestaItems || [], foco: 0 };
    } else if (n === "Carpetas") {
      const lista = caso.expedientes || [];
      if (!carpetaSel || lista.indexOf(carpetaSel) < 0) carpetaSel = lista[0] || "";
      L.push((x, y) => {
        const t = PI.texto("Carpetas del caso:", x, y + 14, { f: "negrita", tam: 20, color: "91;82;64", z: vz + 3 });
        let xx = x + t.getWidth() + 14;
        lista.forEach((nom) => {
          const ch = PI.chip(nom, "carpetas", xx, y, 22, vz + 3);
          if (nom !== carpetaSel) ch.objs.forEach((o) => o.setOpacity(130));
          PI.clic({ x: xx, y: y, w: ch.w, h: ch.h }, () => abrirPestana("Carpetas", nom), { z: vz + 4 });
          xx += ch.w + 10;
        });
        return 46;
      });
      if (carpetaSel) {
        const e = PI.exp[carpetaSel] || { columnas: [], filas: [] };
        L.push((x, y) => {
          const ch = PI.chip(carpetaSel, "carpetas", x, y, 20, vz + 3);
          PI.texto("CARPETA · " + carpetaSel + " · " + e.filas.length + " filas", x + ch.w + 12, y + 6, { f: "negrita", tam: 20, z: vz + 3 });
          return ch.h;
        });
        L.push((x, y, w) => {
          const t = PI.texto("Columnas:", x, y + 8, { f: "negrita", tam: 20, color: "91;82;64", z: vz + 3 });
          let xx = x + t.getWidth() + 10, yy = y, h = 0;
          e.columnas.forEach((c) => {
            const wch = c.length * 19 * 0.6 + 46;
            if (xx + wch > x + w) { xx = x + t.getWidth() + 10; yy += h + 8; }
            const ch = PI.chip(c, "columnas", xx, yy, 19, vz + 3);
            h = ch.h; xx += ch.w + 8;
          });
          return yy - y + h;
        });
        tablaItems(e.columnas, e.filas, 19, W).forEach((f) => L.push(f));
      }
    } else if (n === "Palabras") {
      const dic = PI.datos.palabras || {};
      if (!PI.palabras.length) L.push(textoItem("Todavía no hay palabras anotadas. Vega las anota aquí cuando te explica una.", { tam: 22, color: "125;114;92" }));
      PI.palabras.forEach((k, i) => {
        const p = dic[k] || {};
        if (k === focoPalabra) foco = i;
        L.push((x, y, w) => {
          const ch = PI.chip(p.nombre || k, TIPO_PALABRA[k] || "reservadas", x + 12, y + 12, 21, vz + 4);
          const t1 = PI.texto("Qué hace: " + (p.que || ""), x + 270, y + 12, { tam: 20, ancho: w - 290, z: vz + 4 });
          const t2 = PI.texto("Dónde va: " + (p.donde || "") + "   Ejemplo: " + (p.ejemplo || ""), x + 270, y + 16 + t1.getHeight(), { tam: 19, color: "91;82;64", ancho: w - 290, z: vz + 4 });
          const alto = Math.max(ch.h, t1.getHeight() + t2.getHeight() + 4) + 24;
          PI.pixel(x, y, w, alto, k === focoPalabra ? C.MARCADOR : C.BLANCO, k === focoPalabra ? 255 : 90, vz + 3);
          return alto;
        });
      });
    } else if (n === "Pistas del caso") {
      if (!pistasCaso.length) L.push(textoItem("Aquí se guarda lo que descubres en cada paso, como una tarjeta de evidencia.", { tam: 22, color: "125;114;92" }));
      for (let i = 0; i < pistasCaso.length; i += 3) {
        const grupo = pistasCaso.slice(i, i + 3);
        L.push((x, y) => {
          let h = 0;
          grupo.forEach((p, j) => { const t = PI.tarjeta(p.evidencia, p.descubrimiento, x + j * 362, y, 346, vz + 3); h = Math.max(h, t.h); });
          return h;
        });
      }
      const placas = Object.keys(sospechosos);
      if (placas.length) {
        L.push((x, y) => PI.texto("SOSPECHOSOS", x, y, { f: "titulo", tam: 22, z: vz + 3 }).getHeight());
        L.push((x, y) => { let h = 0; placas.forEach((pl, j) => { h = Math.max(h, PI.fichaSospechoso(pl, sospechosos[pl], x + j * 244, y, false, vz + 3)); }); return h; });
      }
      const antes = (PI.datos.casos || []).filter((cc) => Number(cc.id) < casoId && PI.resuelto(cc.id));
      if (antes.length) {
        L.push(textoItem("DE CASOS ANTERIORES", { f: "negrita", color: "91;82;64" }));
        antes.forEach((cc) => L.push(textoItem("• Caso " + cc.id + " · " + (cc.evidencia_cierre || ""))));
      }
    } else if (n === "Mis consultas") {
      if (!PI.consultas.length) L.push(textoItem("Aquí se guardan las consultas que ya resolviste, para que las uses de modelo.", { tam: 22, color: "125;114;92" }));
      PI.consultas.slice().reverse().forEach((q) => {
        L.push((x, y, w) => {
          const t1 = PI.texto("Paso " + q.paso + " · " + q.objetivo, x, y, { f: "negrita", tam: 19, ancho: w, z: vz + 3 });
          const t2 = PI.texto(q.consulta + ";", x + 12, y + t1.getHeight() + 14, { f: "negrita", tam: 19, color: C.PAPEL, ancho: w - 24, z: vz + 4 });
          PI.pixel(x, y + t1.getHeight() + 6, w, t2.getHeight() + 16, C.TINTA, 255, vz + 3);
          return t1.getHeight() + t2.getHeight() + 22;
        });
      });
    }
    return { lista: L, foco: foco };
  };

  const abrirExpediente = () => {
    if (!mesaLista) return;
    let destino = "Carpetas";
    for (const n of ["Pistas del caso", "Palabras", "Mis consultas"]) if (nuevo[n]) { destino = n; break; }
    if (pestActual !== "Resultado" && destino === "Carpetas" && !hayNuevo()) destino = pestActual;
    abrirPestana(destino);
    PI.registrar(casoId, pasoI + 1, "abrir_expediente", destino);
    PI.sonar("papel", 60);
  };
  // "carpetas", "carpetas:camaras" o "palabras:LIKE"
  const abrirEnExpediente = (que) => {
    const p = String(que).split(":");
    const n = p[0] === "carpetas" ? "Carpetas" : "Palabras";
    abrirPestana(n, p[1] || "");
    PI.registrar(casoId, pasoI + 1, "abrir_expediente", n);
  };
  const anotar = (lista) => {
    let hubo = false;
    (lista || []).forEach((k) => { if (PI.anotarPalabra(k)) hubo = true; });
    if (hubo) { marcarNuevo("Palabras"); PI.guardar(); }
  };

  // ---------------------------------------------------- variantes aceptadas
  const mejorVariante = () => {
    let mejor = variantes[0], mp = -1;
    variantes.forEach((v) => {
      let p = 0;
      huecos.forEach((h, k) => { if (h.palabra() === v[k]) p++; });
      if (p > mp) { mp = p; mejor = v; }
    });
    return [mejor, mp];
  };
  const prefijoBien = (k) => variantes.some((v) => { for (let j = 0; j < k; j++) if (huecos[j].palabra() !== v[j]) return false; return true; });
  const esperado = (k) => {
    for (const v of variantes) {
      let ok = true;
      for (let j = 0; j < k; j++) if (huecos[j].palabra() !== v[j]) { ok = false; break; }
      if (ok) return String(v[k]);
    }
    return String(variantes[0][k]);
  };
  const siguiente = () => {
    const v = mejorVariante()[0];
    for (let k = 0; k < huecos.length; k++) if (huecos[k].palabra() !== v[k]) return [k, String(v[k])];
    return null;
  };
  const progreso = () => { const n = mejorVariante()[1]; if (n > maxOk) { maxOk = n; tAvance = ahora(); } };
  const vacios = () => huecos.filter((h) => !h.bloque);

  // ---------------------------------------------------- Vega enseña pieza por pieza
  // Ciclo de 2 globos por pieza nueva: 1 · Explica (botón Entendido) → 2 · Indica (brillan el
  // hueco y el cajón; solo ese hueco acepta bloques) → «¡Bien!» → siguiente tramo.
  // Lo que el jugador ya sabe no tiene ciclo: Vega orienta y espera a que esté en la mesa.
  const ensenando = () => paso.tipo === "guiado" && !repaso && (paso.tramos || []).length > 0;
  const tramoCompleto = (t) => prefijoBien(Math.max(...t.huecos) + 1);
  const ejemplo = (marca, n) => {
    const e = String(paso.ejemplo || "");
    if (!e) return null;
    const p = e.split(" → ");
    return { codigo: p[0], resultado: p[1] || "", marca: marca || "", n: n || 1 };
  };

  const avanzarEnsenanza = async () => {
    if (!ensenando() || !interactivo) return;
    const tramos = paso.tramos;
    let nuevoT = -2;
    for (let i = 0; i < tramos.length; i++) if (!tramoCompleto(tramos[i])) { nuevoT = i; break; }
    if (nuevoT === tramoI && fase !== "") { if (fase === "indica") marcarIndica(true); return; }
    const anterior = tramoI;
    tramoI = nuevoT;
    const id = ++ensId;
    if (anterior >= 0 && (nuevoT > anterior || nuevoT === -2)) {
      const t = tramos[anterior];
      if (t.tipo === "pieza") anotar(t.palabras);
      apagarGuia();
      fase = "bien";
      decirEns({ tipo: "ensenar", titulo: "VEGA", texto: "¡Bien!", cerrable: false }, -1);
      await PI.esperar(1.0);
      if (!PI.vivo(tok) || id !== ensId) return;
    }
    if (nuevoT === -2) {
      fase = "";
      apagarGuia();
      decirEns({ tipo: "ensenar", titulo: "VEGA", texto: PI.limpio(paso.al_completar) }, -1);
      actualizar();
      return;
    }
    entrarTramo(id);
  };

  const entrarTramo = async (id) => {
    const t = paso.tramos[tramoI];
    apagarGuia();
    if (t.tipo === "orienta") {
      fase = "orienta";
      if (t.texto) decirEns({ tipo: "ensenar", titulo: "VEGA", texto: PI.limpio(t.texto) }, t.huecos[0]);
      else if (globoE) globoE.cerrar();
      return;
    }
    if (!explicadosPaso[tramoI]) {
      // 1 · Explica: qué es la pieza; en el mini ejemplo se ilumina su parte
      fase = "explica";
      PI.registrar(casoId, pasoI + 1, "explicacion_vega", (t.palabras || []).length ? t.palabras.join(" ") : String(paso.solucion[t.huecos[0]]));
      if (t.abre) abrirEnExpediente(t.abre);
      expresion("pensativa");
      await decirEns({ tipo: "ensenar", texto: PI.limpio(t.explica), ejemplo: ejemplo(t.marca, t.n), modal: true, boton: "Entendido" }, t.huecos[0]);
      if (!PI.vivo(tok) || id !== ensId) return;
      explicadosPaso[tramoI] = true;
    }
    // 2 · Indica: qué bloque y en qué hueco; espera a que lo coloque
    fase = "indica";
    marcarIndica(true);
  };

  // Hace brillar el siguiente hueco de la pieza y el cajón donde está su bloque
  const marcarIndica = (conGlobo) => {
    const t = paso.tramos[tramoI];
    huecoIndica = -1;
    for (const k of t.huecos) if (huecos[k].palabra() !== esperado(k)) { huecoIndica = k; break; }
    huecos.forEach((h) => { if (h.estado === "guia" && h.i !== huecoIndica) h.marcar("normal"); });
    if (huecoIndica < 0) return;
    if (huecos[huecoIndica].estado !== "guia") huecos[huecoIndica].marcar("guia");
    cajonPalpita = PI.cajonDe(PI.tipoDe(esperado(huecoIndica)));
    if (conGlobo) decirEns({ tipo: "indica", texto: PI.limpio(t.indica), cerrable: false }, huecoIndica);
  };
  const apagarGuia = () => {
    huecoIndica = -1;
    cajonPalpita = "";
    huecos.forEach((h) => { if (h.estado === "guia") h.marcar("normal"); });
  };
  // Mensaje corto dentro del ciclo: «Ese no es X. Búscalo en el cajón Y.»
  const errorCiclo = (texto) => {
    const t = paso.tramos[tramoI];
    const extra = fase === "indica" ? "\n\n" + PI.limpio(t.indica) : "";
    decirEns({ tipo: "error", texto: texto + extra, cerrable: false }, huecoIndica);
  };

  // ---------------------------------------------------- colocar bloques
  const pulsarBloque = (b) => {
    if (!interactivo) return;
    if (b.hueco) { devolver(b); return; }
    // con un clic va al hueco que brilla o al primer hueco libre de su tipo
    let destino = null;
    if (ensenando() && fase === "indica" && huecoIndica >= 0) destino = huecos[huecoIndica];
    else if (ensenando() && fase === "orienta") {
      for (const k of paso.tramos[tramoI].huecos) {
        const h = huecos[k];
        if (!h.bloque && (!destino || (destino.grupo !== b.grupo && h.grupo === b.grupo))) destino = h;
      }
    }
    if (!destino) destino = huecos.find((h) => !h.bloque && h.grupo === b.grupo) || huecos.find((h) => !h.bloque);
    if (!destino) { decir({ tipo: "ayuda", texto: "La mesa está llena. Quita un bloque o presiona Limpiar." }, "normal", false); return; }
    soltarEnHueco(destino, b);
  };

  const soltarEnHueco = (h, origen) => {
    if (!interactivo) return;
    const p = origen.palabra, g = origen.grupo, k = h.i;
    // dentro del ciclo de enseñanza solo entra el bloque indicado en el hueco que brilla
    if (ensenando() && tramoI >= 0) {
      let permitidos = [];
      for (let i = 0; i <= tramoI; i++) permitidos = permitidos.concat(paso.tramos[i].huecos);
      if (fase === "explica" || fase === "bien") { rebotar(h); return; }
      if (fase === "indica") {
        const esp = esperado(huecoIndica);
        if (k !== huecoIndica) { rebotar(h); errorCiclo("Colócalo en el hueco que brilla."); return; }
        if (p !== esp) {
          erroresPaso++;
          PI.registrar(casoId, pasoI + 1, "error_hueco", p, String(k + 1));
          rebotar(h);
          errorCiclo("Ese no es " + esp + ". Búscalo en el cajón " + T[PI.cajonDe(PI.tipoDe(esp))].nombre + ".");
          return;
        }
      } else if (permitidos.indexOf(k) < 0) {
        rebotar(h);
        decirEns({ tipo: "ensenar", titulo: "VEGA", texto: "Primero arma esta parte; lo que sigue te lo explico después." }, paso.tramos[tramoI].huecos[0]);
        return;
      }
    }
    let error = null;
    if (g !== h.grupo) error = errorTipo(h, p, g);
    else if (aceptados[k].indexOf(p) < 0 && g === "reservadas") error = errorPalabra(h, p, g);
    else if (aceptados[k].indexOf(p) < 0 && paso.si_pone && paso.si_pone[p]) error = msg(p, g, PI.limpio(paso.si_pone[p]), "", g === "carpetas" || g === "columnas" ? "carpetas" : "");
    if (error) {
      erroresPaso++;
      PI.registrar(casoId, pasoI + 1, "error_hueco", p, String(k + 1));
      rebotar(h);
      decir(error, "normal", false);
      return;
    }
    if (origen.hueco === h) return;
    if (origen.hueco) { const ant = origen.hueco; ant.bloque = null; ant.marcar("normal"); origen.destruir(); }
    vaciarHueco(h);
    const nb = crearBloque(p, g, h.x + 5, h.y + 5, mz + 4);
    nb.hueco = h;
    h.bloque = nb;
    apagarAyudas();
    if (globoV && !globoV.modal && ["error", "pista", "ayuda"].indexOf(globoV.tipo) >= 0) globoV.cerrar();
    acomodar();
    progreso();
    avanzarEnsenanza();
    actualizar();
  };

  const rebotar = (h) => {
    const antes = h.estado === "error" ? "normal" : h.estado;
    h.marcar("error");
    const x = h.x;
    [8, -8, 5, -5, 0].forEach((d, i) => setTimeout(() => { if (PI.vivo(tok) && huecos.indexOf(h) >= 0) h.p.setX(x + d); }, 50 * (i + 1)));
    setTimeout(() => { if (PI.vivo(tok) && huecos.indexOf(h) >= 0 && h.estado === "error") h.marcar(antes); }, 900);
  };

  const devolver = (b) => {
    if (!interactivo) return;
    if (b.hueco) { const h = b.hueco; h.bloque = null; b.destruir(); if (h.estado !== "guia") h.marcar("normal"); }
    acomodar();
    avanzarEnsenanza();
    actualizar();
  };
  const limpiar = () => {
    if (!interactivo) return;
    huecos.forEach((h) => { vaciarHueco(h); if (h.estado !== "guia") h.marcar("normal"); });
    acomodar();
    avanzarEnsenanza();
    actualizar();
  };
  const actualizar = () => {
    huecos.forEach((h) => { if (h.estado === "bien") h.marcar("normal"); });
    if (marcoEjec) marcoEjec.hide(!(interactivo && paso.tipo === "guiado" && !vacios().length && (!ensenando() || tramoI === -2)));
  };

  // ---------------------------------------------------- mensajes de error
  // 3 partes: la palabra que corresponde (con el color de su tipo), qué estuvo mal y su explicación
  const msg = (chip, grupo, mal, explica, destino) => {
    const d = { tipo: "error", chip: { texto: chip, grupo: grupo }, texto: mal + (explica ? " " + explica : "") };
    if (destino === "carpetas") d.acciones = [["Ver carpetas", () => abrirEnExpediente("carpetas")]];
    else if (destino) d.acciones = [["Ver en el Expediente", () => { PI.anotarPalabra(destino); abrirEnExpediente("palabras:" + destino); }]];
    return d;
  };
  const explicaTipo = (g) => {
    const gen = PI.datos.general || {};
    return {
      reservadas: "Las palabras reservadas (cajón Reservadas) dan las órdenes de la consulta, como SELECT o FROM.",
      operadores: "Los operadores comparan una columna con un valor, como = o >.",
      valores: gen.valor || "", carpetas: gen.carpeta || "", columnas: gen.columna || "",
    }[g] || "La coma separa las columnas que quieres ver.";
  };
  const errorTipo = (h, p, g) => {
    if (h.grupo === "columnas" && g === "carpetas") return msg("Columna", "columnas", "Ese hueco es para una columna, no para una carpeta (el color y el ícono del hueco lo indican).", "Las columnas son los datos que tiene cada carpeta, como lugar o placa.", "carpetas");
    if (h.grupo === "carpetas" && g === "columnas") return msg("Carpeta", "carpetas", "Ese hueco es para una carpeta, no para una columna (el color y el ícono del hueco lo indican).", "La carpeta es la tabla de donde salen los datos; va después de FROM.", "carpetas");
    const t = T[h.grupo], otro = T[g] || T.separador;
    return msg(h.grupo === "separador" ? "Coma" : t.nombre.replace(/s$/, ""), h.grupo, "Ese hueco es para " + t.uno + ", no para " + otro.uno + ".", explicaTipo(h.grupo), h.grupo === "carpetas" || h.grupo === "columnas" ? "carpetas" : "");
  };
  const errorPalabra = (h, p, g) => {
    if (g === "reservadas") return msg(p, "reservadas", "Esa palabra reservada no va en este hueco.", "Piensa qué toca en esta parte de la consulta. Las palabras que ya aprendiste están en tu Expediente.", "SELECT");
    return msg(p, g, "Esa pieza no es la que va aquí.", explicaTipo(g), g === "columnas" ? "carpetas" : "");
  };

  // ---------------------------------------------------- ejecutar
  const ejecutar = () => {
    if (!interactivo) return;
    const vs = vacios();
    if (vs.length) {
      vs.forEach(rebotar);
      erroresPaso++; fallosSeguidos++;
      PI.registrar(casoId, pasoI + 1, "ejecutar_incompleto", String(vs.length));
      if (aceptados[vs[0].i].indexOf("AND") >= 0) decir(msg("AND", "reservadas", "Tu consulta trae de más: el objetivo pide otra condición.", "AND une dos condiciones y la fila debe cumplir las dos.", "AND"), "normal", false);
      else decir({ tipo: "error", texto: "Faltan bloques. Llena todos los huecos antes de ejecutar: los que parpadean están vacíos." }, "normal", false);
      return;
    }
    const armada = huecos.map((h) => h.palabra());
    if (variantes.some((v) => v.length === armada.length && v.every((p, k) => p === armada[k]))) { acierto(armada); return; }
    erroresPaso++; fallosSeguidos++;
    PI.registrar(casoId, pasoI + 1, "ejecutar_mal", armada.join(" "));
    const v = mejorVariante()[0];
    // ¿pide una columna que no está en la carpeta elegida?
    const carpetas = armada.filter((t) => PI.tipoDe(t) === "carpetas");
    const colsDe = PI.datos.columnas_de || {};
    for (let k = 0; k < armada.length; k++) {
      const t = armada[k];
      if (PI.tipoDe(t) !== "columnas" || t === "*" || !carpetas.length) continue;
      let tabla = carpetas[0], col = t, existe;
      if (t.indexOf(".") >= 0) { tabla = t.split(".")[0]; col = t.split(".")[1]; existe = carpetas.indexOf(tabla) >= 0 && (colsDe[tabla] || []).indexOf(col) >= 0; }
      else existe = carpetas.some((c) => (colsDe[c] || []).indexOf(col) >= 0);
      if (!existe) {
        rebotar(huecos[k]);
        decir(msg("Carpeta", "carpetas", "La carpeta " + tabla + " no tiene la columna " + col + ".", "Cada carpeta tiene sus propias columnas: revísalas en tu Expediente.", "carpetas"), "normal", false);
        abrirEnExpediente("carpetas:" + tabla);
        return;
      }
    }
    for (let k = 0; k < armada.length; k++) {
      if (armada[k] === "=" && v[k] === "LIKE") {
        rebotar(huecos[k]);
        decir(msg("LIKE", "operadores", "Con = se busca el texto exacto.", "LIKE busca textos que se parecen a un patrón, y % significa «lo que sea»: 'JKL%' es todo lo que empieza con JKL.", "LIKE"), "normal", false);
        return;
      }
      if (armada[k] === "=" && (v[k] === ">" || v[k] === "<")) {
        rebotar(huecos[k]);
        decir(msg("> y <", "operadores", "Aquí no buscas valores iguales, sino después (o antes) de otro.", "> significa «mayor que» y <, «menor que»; con horas, «más tarde» y «más temprano».", "><"), "normal", false);
        return;
      }
    }
    const k = armada.findIndex((p, i) => p !== v[i]);
    if (k >= 0) rebotar(huecos[k]);
    decir({ tipo: "error", texto: "Algo no cuadra: esa consulta no trae lo que buscamos. Revisa el bloque marcado en rojo y vuelve a leer el objetivo." }, "normal", false);
  };

  // ---------------------------------------------------- acierto: la investigación se ve
  const mostrarResultado = (armada) => {
    const r = paso.resultado;
    const n = r.filas.length;
    // título y consulta en un solo renglón de la lista para que la tabla quepa aunque la mesa crezca
    resultadoItems = [(x, y, w) => {
      const t1 = PI.texto("RESULTADO · " + n + " " + (n === 1 ? "fila" : "filas"), x, y, { f: "negrita", tam: 18, color: "74;99;64", z: vz + 3 });
      const t2 = PI.texto(armada.join(" ") + ";", x, y + t1.getHeight() + 2, { f: "negrita", tam: 19, ancho: w, z: vz + 3 });
      return t1.getHeight() + 2 + t2.getHeight();
    }].concat(tablaItems(r.columnas, r.filas, 21, ANCHO - 196, paso.destacar));
  };

  const volarEvidencia = async (texto) => {
    const vy = visor.getY();
    const x = X0 + ANCHO / 2 - 210 + 180, y = vy + 150;
    const tar = PI.tarjeta("EVIDENCIA", texto, x, y, 420, 1300);
    PI.aparecer(tar, 0.25);
    await PI.esperar(1.4);
    if (!PI.vivo(tok)) return;
    PI.sonar("papel");
    const dx = bExp.k.x + 100 - (x + 210), dy = bExp.k.y + 27 - (y + tar.h / 2);
    tar.objs.forEach((o) => { PI.tween(o, "x", o.getX() + dx, 0.6); PI.tween(o, "y", o.getY() + dy, 0.6); PI.tween(o, "op", 0, 0.6); });
    await PI.esperar(0.65);
    tar.destruir();
  };

  const animarSospechosos = async (ops) => {
    const vy = visor.getY(), vh = visor.getHeight();
    const capa = PI.capa(() => {
      PI.pixel(X0 + 20, vy + 50, ANCHO - 40, vh - 70, "13;10;8", 248, 1400);
      PI.clic({ x: X0 + 20, y: vy + 50, w: ANCHO - 40, h: vh - 70 }, null, { z: 1400 });
      PI.texto("SOSPECHOSOS", X0 + 60, vy + 74, { f: "titulo", tam: 30, color: C.PAPEL, z: 1401 });
    });
    PI.aparecer(capa, 0.25);
    let fichas = null;
    const pintar = () => {
      if (fichas) fichas.destruir();
      fichas = PI.capa(() => { Object.keys(sospechosos).forEach((pl, j) => PI.fichaSospechoso(pl, sospechosos[pl], X0 + 60 + j * 270, vy + 130, true, 1402)); });
    };
    pintar();
    await PI.esperar(0.5);
    for (const op of ops) {
      if (!PI.vivo(tok)) return;
      if (op.accion === "culpable") {
        // la tarjeta del auto se voltea y muestra a su dueño
        fichas.objs.forEach((o) => PI.tween(o, "op", 0, 0.25));
        await PI.esperar(0.3);
      }
      PI.aplicarOp(sospechosos, op);
      pintar();
      if (op.accion === "culpable") PI.aparecer(fichas, 0.3);
      if (op.accion === "descartar" || op.accion === "culpable") {
        PI.sonar("sello");
        if (op.accion === "descartar") op.placas.forEach((pl) => PI.registrar(casoId, pasoI + 1, "sospechoso_descartado", pl));
      } else PI.sonar("chincheta");
      await PI.esperar(1.3);
    }
    await PI.esperar(0.8);
    if (!PI.vivo(tok)) return;
    capa.objs.concat(fichas.objs).forEach((o) => PI.tween(o, "op", 0, 0.3));
    await PI.esperar(0.35);
    capa.destruir(); fichas.destruir();
    marcarNuevo("Pistas del caso");
  };

  const acierto = async (armada) => {
    interactivo = false;
    if (globoV) globoV.cerrar();
    if (globoE) globoE.cerrar();
    ensId++;
    apagarGuia(); apagarAyudas();
    tAvance = ahora();
    huecos.forEach((h) => h.marcar("bien"));
    if (marcoEjec) marcoEjec.hide(true);
    const seg = (ahora() - tInicioPaso) / 1000;
    PI.registrar(casoId, pasoI + 1, "acierto", seg.toFixed(1), erroresPaso + " errores; " + pistasVistas + " pistas");
    let nuevas = [];
    (paso.tramos || []).forEach((t) => { nuevas = nuevas.concat(t.palabras || []); });
    anotar(nuevas.concat(paso.palabras_extra || []));
    PI.consultas.push({ caso: casoId, paso: casoId + "." + (pasoI + 1), objetivo: PI.limpio(paso.objetivo), consulta: armada.join(" ") });
    nuevo["Mis consultas"] = true;
    PI.guardar();
    // 1. el dato clave se ilumina y suena la máquina de escribir
    mostrarResultado(armada);
    abrirPestana("Resultado");
    PI.sonar("maquina");
    await PI.esperar(1.2);
    if (!PI.vivo(tok)) return;
    // 2. la evidencia se recorta como tarjeta y vuela al Expediente
    if (paso.evidencia) {
      await volarEvidencia(paso.evidencia);
      if (!PI.vivo(tok)) return;
      pistasCaso.push({ evidencia: paso.evidencia, descubrimiento: PI.limpio(paso.descubrimiento) });
      marcarNuevo("Pistas del caso");
      PI.registrar(casoId, pasoI + 1, "evidencia", casoId + "." + (pasoI + 1));
    }
    // 3. si el resultado acerca o descarta a alguien, se ve en la lista de sospechosos
    if ((paso.sospechosos || []).length) { await animarSospechosos(paso.sospechosos); if (!PI.vivo(tok)) return; }
    // 4. Vega reacciona como detective, en su columna
    let t = PI.limpio(paso.descubrimiento);
    if (paso.vega) t += "\n\n«" + PI.limpio(paso.vega) + "»";
    if (paso.anota && !repaso) t += "\n\n" + PI.limpio(paso.anota);
    await decir({ tipo: "historia", texto: t }, "contenta", true);
    if (!PI.vivo(tok)) return;
    if (pasoI + 1 < caso.pasos.length) cargarPaso(pasoI + 1);
    else cierre();
  };

  const cierre = async () => {
    interactivo = false;
    // primero la intriga, después el sello
    for (const t of caso.cierre) { await decir({ tipo: "historia", texto: PI.limpio(t) }, "contenta", true); if (!PI.vivo(tok)) return; }
    if (PI.resueltos.indexOf("c" + casoId) < 0) PI.resueltos.push("c" + casoId);
    PI.guardar();
    PI.registrar(casoId, 0, "caso_resuelto");
    PI.cierreMs = Date.now();
    PI.cierreCaso = casoId;
    bPista.setDeshabilitado(true);
    bResp.ocultar(true);
    // el sello cae sobre la ficha del objetivo, sin tapar el Resultado
    const se = PI.sello("RESUELTO", COL_X + COL_W / 2, secc.getY() + secc.getHeight() / 2, 64, -9, sz + 20);
    se.t.setOpacity(0); se.m.setOpacity(0);
    PI.tween(se.t, "op", 255, 0.2); PI.tween(se.m, "op", 255, 0.2);
    await PI.esperar(0.15);
    PI.sonar("sello");
    const fin = casoId === PI.datos.casos.length && PI.todosResueltos();
    const b = PI.boton(fin ? "Ver el final" : "Ir al tablero de evidencias", COL_X + 16, secc.getY() + secc.getHeight() + 24, 454, 72, { tam: 26, z: 900, fn: () => PI.ir(fin ? "Final" : "Mapa") });
    PI.tecla(13, () => b.fn());
  };

  // ---------------------------------------------------- pistas (3 niveles + respuesta explicada)
  const pista = () => {
    if (!interactivo) return;
    const t = ahora();
    if (pistasVistas >= 3) { pistaRepaso = pistaRepaso % 3 + 1; mostrarPista(pistaRepaso); return; }
    if (t < pistaListo) {
      // un clic durante la espera no hace nada; solo se registra
      PI.registrar(casoId, pasoI + 1, "pista_espera", String(Math.ceil((pistaListo - t) / 1000)));
      return;
    }
    pistasVistas++;
    PI.registrar(casoId, pasoI + 1, "pista", String(pistasVistas));
    apagarAyudas();
    if (pistasVistas < 3) pistaListo = t + ESPERA_PISTA; else tPista3 = t;
    mostrarPista(pistasVistas);
  };
  const mostrarPista = (n) => {
    const pistas = paso.pistas || ["", ""];
    if (n === 1) decir({ tipo: "pista", titulo: "PISTA 1 DE 3 · ¿QUÉ BUSCAMOS?", texto: PI.limpio(pistas[0]) }, "pensativa", false);
    else if (n === 2) decir(pista2(), "pensativa", false);
    else {
      const d = { tipo: "pista", titulo: "PISTA 3 DE 3 · UN EJEMPLO PARECIDO", texto: PI.limpio(pistas[1]) };
      const partes = paso.pista3_partes || [];
      if (partes.length) {
        // el ejemplo con cada parte marcada: qué carpetas, cómo se unen y qué fila se busca
        d.texto += "\n\n" + partes.map((p) => p[0] + (p[1] ? "\n   ← " + p[1] : "")).join("\n");
      }
      decir(d, "pensativa", false);
    }
  };
  // Pista 2 automática: el primer hueco vacío o incorrecto brilla y Vega dice qué tipo de pieza va
  const pista2 = () => {
    const d = { tipo: "pista", titulo: "PISTA 2 DE 3 · ¿QUÉ PALABRA FALTA?" };
    const sig = siguiente();
    if (!sig) { d.texto = "La consulta ya está completa. Presiona Ejecutar."; return d; }
    const h = huecos[sig[0]], tok2 = sig[1];
    h.marcar("guia");
    const tp = T[h.grupo];
    const clave = PI.clavePalabra(tok2);
    const dic = PI.datos.palabras || {};
    let explica = "";
    if (clave && PI.palabras.indexOf(clave) < 0) (paso.tramos || []).forEach((tr) => { if ((tr.palabras || []).indexOf(clave) >= 0) explica = PI.limpio(tr.explica); });
    if (!explica && clave) { const q = String(dic[clave].que); explica = "Recuerda: " + dic[clave].nombre + " " + q.charAt(0).toLowerCase() + q.slice(1); }
    if (!explica) explica = explicaTipo(h.grupo);
    d.texto = "En el hueco que brilla va " + tp.uno + ". " + explica;
    d.acciones = clave ? [["Ver en el Expediente", () => { PI.anotarPalabra(clave); abrirEnExpediente("palabras:" + clave); }]] : [["Ver en el Expediente", () => abrirEnExpediente("carpetas")]];
    return d;
  };
  // Salida para quien se atora del todo: la consulta parte por parte. Nunca la coloca en la mesa.
  const verRespuesta = () => {
    PI.registrar(casoId, pasoI + 1, "pista_respuesta");
    const partes = [];
    let actual = [];
    paso.solucion.forEach((t) => {
      if (["FROM", "WHERE", "AND", "ORDER BY", "LIMIT", "INNER JOIN", "ON"].indexOf(t) >= 0 && actual.length) { partes.push(actual); actual = []; }
      actual.push(t);
    });
    partes.push(actual);
    let mostradas = 1;
    const construir = () => {
      respuestaItems = [textoItem("Esta es la respuesta, parte por parte. No se coloca sola: ármala tú en la mesa.", { f: "negrita", color: "91;82;64" })];
      partes.slice(0, mostradas).forEach((p) => {
        respuestaItems.push((x, y, w) => {
          let xx = x, h = 0;
          p.forEach((t) => { const ch = PI.chip(t, PI.tipoDe(t), xx, y, 19, vz + 3); xx += ch.w + 6; h = ch.h; });
          let yy = y + h + 4;
          const lineas = [];
          p.forEach((t) => { const l = explicaToken(t); if (l && lineas.indexOf(l) < 0) lineas.push(l); });
          lineas.forEach((l) => { yy += PI.texto("· " + l, x, yy, { tam: 18, ancho: w, z: vz + 3 }).getHeight(); });
          return yy - y;
        });
      });
      if (mostradas < partes.length) {
        respuestaItems.push((x, y) => { PI.boton("Ver la siguiente parte", x, y, 300, 46, { tipo: "secundario", tam: 19, z: vz + 4, fn: () => { mostradas++; construir(); pintarExpediente(); } }); return 46; });
      }
    };
    construir();
    respuestaOn = true;
    abrirPestana("Respuesta");
  };
  const explicaToken = (t) => {
    const clave = PI.clavePalabra(t);
    const dic = PI.datos.palabras || {};
    if (clave && clave !== "%") return dic[clave].nombre + ": " + dic[clave].que;
    const tp = PI.tipoDe(t);
    if (tp === "carpetas") return t + ": la carpeta de donde salen los datos.";
    if (tp === "columnas") return t + ": una columna de la carpeta, el dato que quieres ver o comparar.";
    if (tp === "valores") return t + ": el valor que buscas." + (t.indexOf("%") >= 0 ? " El % significa «lo que sea»." : "");
    return "";
  };

  // ---------------------------------------------------- Vega nota cuando el jugador se atora
  const revisarAtorado = (t) => {
    if (avisos >= 2 || ["explica", "indica", "bien"].indexOf(fase) >= 0 || (globoV && globoV.modal)) return;
    if (avisos === 0 && t - tAvance >= ATORADO) aviso1();
    else if (avisos === 1 && t - Math.max(tAvance, tAviso) >= ATORADO) aviso2();
  };
  const aviso1 = () => {
    avisos = 1; tAviso = ahora();
    apagarAyudas();
    const v = mejorVariante()[0];
    const mal = huecos.find((h) => h.bloque && h.palabra() !== v[h.i]);
    let situacion, texto;
    if (fallosSeguidos >= 3) { situacion = "ejecuto_mal"; texto = "Lee el objetivo otra vez, o pide una pista."; pistaPalpita = true; }
    else if (mal) { situacion = "pieza_mal"; texto = "Hay una pieza que no encaja. Revisa la que parpadea."; mal.marcar("error"); }
    else if (vacios().length === huecos.length) { situacion = "mesa_vacia"; texto = "Empieza por lo que quieres ver. ¿Qué pide el objetivo?"; huecos[0].marcar("guia"); cajonPalpita = "reservadas"; }
    else {
      situacion = "que_sigue"; texto = "Vas bien. Lo que sigue va en el hueco que brilla.";
      const sig = siguiente();
      if (sig) { huecos[sig[0]].marcar("guia"); cajonPalpita = PI.cajonDe(huecos[sig[0]].grupo); }
    }
    PI.registrar(casoId, pasoI + 1, "ayuda_vega", "1", situacion);
    decir({ tipo: "ayuda", texto: texto }, "pensativa", false);
  };
  const aviso2 = () => {
    avisos = 2;
    apagarAyudas();
    const sig = siguiente();
    if (!sig) {
      decir({ tipo: "ayuda", texto: "La consulta ya está completa. Presiona Ejecutar." }, "pensativa", false);
      if (marcoEjec) marcoEjec.hide(false);
      PI.registrar(casoId, pasoI + 1, "ayuda_vega", "2", "ejecutar");
      return;
    }
    const h = huecos[sig[0]];
    h.marcar("guia");
    const g = PI.cajonDe(PI.tipoDe(sig[1]));
    abrirGrupo(g);
    bloquesBandeja.forEach((b) => { if (b.palabra === sig[1]) b.resaltar(true); });
    PI.registrar(casoId, pasoI + 1, "ayuda_vega", "2", "bloque");
    decir({ tipo: "ayuda", texto: "Te marco la pieza que sigue: brilla en el cajón " + T[g].nombre + "." + (h.bloque ? " Primero quita la que está en ese hueco." : "") }, "pensativa", false);
  };
  // el palpitar se apaga en cuanto el jugador coloca algo
  const apagarAyudas = () => {
    if (fase !== "indica") cajonPalpita = "";
    pistaPalpita = false;
    if (bPista.fondo) bPista.fondo.setColor("255;255;255");
    bloquesBandeja.forEach((b) => b.resaltar(false));
    huecos.forEach((h) => { if ((h.estado === "guia" || h.estado === "error") && h.i !== huecoIndica) h.marcar("normal"); });
  };

  // ---------------------------------------------------- cada cuadro: palpitar, cuenta regresiva, ayudas
  const mezcla = (a, b, k) => { const x = a.split(";").map(Number), y = b.split(";").map(Number); return x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(";"); };
  PI.cada((dt, reloj) => {
    const p = 0.5 + 0.5 * Math.sin(reloj * 6);
    huecos.forEach((h) => { if (h.estado === "guia") { h.p.setOpacity(180 + 75 * p); h.brillo.setOpacity(90 + 165 * p); } else if (h.estado === "error") h.p.setOpacity(170 + 85 * p); });
    bloquesBandeja.forEach((b) => { if (b.marco) b.marco.setOpacity(110 + 145 * p); });
    if (mesaLista) PI.GRUPOS.forEach((g) => { const fr = frentes[g]; if (fr && g === cajonPalpita && fr.n > 0) fr.f.setColor(mezcla("230;230;230", "255;208;140", p)); });
    if (pistaPalpita && bPista.fondo) bPista.fondo.setColor(mezcla("255;255;255", "255;214;150", p));
    if (marcoEjec && !marcoEjec.isHidden()) marcoEjec.setOpacity(130 + 125 * p);
    if (!paso) return;
    const t = ahora();
    if (interactivo) {
      if (pistasVistas < 3) {
        const falta = Math.ceil((pistaListo - t) / 1000);
        const txt = falta > 0 ? "Espera " + falta + " s" : "Pista " + (pistasVistas + 1) + " de 3";
        if (bPista.t.getString() !== txt) { bPista.setTexto(txt); bPista.t.setOpacity(falta > 0 ? 150 : 255); }
      } else if (bPista.t.getString() !== "Ver pistas") { bPista.setTexto("Ver pistas"); bPista.t.setOpacity(255); }
      if (tPista3 >= 0 && !respVisible && t - tPista3 >= ESPERA_RESPUESTA) { respVisible = true; bResp.ocultar(false); acomodarTarjeta(); }
      revisarAtorado(t);
    }
    // cuando deja de palpitar, el cajón vuelve a su tono normal
    if (ultimoPalpita !== cajonPalpita) { if (mesaLista) pintarCajones(); ultimoPalpita = cajonPalpita; }
  });
  let ultimoPalpita = "";

  // ---------------------------------------------------- flujo del caso
  const cartela = async (texto) => {
    let listo = false;
    const capa = PI.capa(() => {
      PI.bloquear(5000, "0;0;0", 255);
      const l = PI.texto(texto, 260, 380, { f: "titulo", tam: 54, color: C.PAPEL, ancho: 1400, alin: "center", caja: { w: 1400, h: 260 }, z: 5001 });
      l.setOpacity(0); PI.tween(l, "op", 255, 0.8);
      PI.boton("Continuar", 830, 720, 260, 66, { tam: 26, z: 5001, fn: () => { listo = true; } });
      PI.tecla(13, () => { listo = true; });
    });
    let t = 0;
    while (!listo && t < 5 && PI.vivo(tok)) { await PI.esperar(0.1); t += 0.1; }
    PI.sonar("maquina", 60);
    capa.destruir();
  };

  // Introducción: pantalla limpia para que se vea el lugar mientras Vega presenta el caso
  const piezasMesa = (v) => { [mesa, visor, cajon].forEach((o) => o.hide(!v)); };
  const mostrarMesa = async () => {
    piezasMesa(true);
    construirMesa();
    abrirGrupo("");
    pintarExpediente();
    // la mesa baja desde arriba, los cajones suben desde abajo y el Expediente aparece
    const my = mesa.getY(); mesa.setY(my - 360); PI.tween(mesa, "y", my, 0.5);
    PI.deslizar(mesaCapa, -360, 0.5);
    PI.deslizar(cajonesCapa, 160, 0.55);
    [visor, cajon].forEach((o) => { o.setOpacity(0); PI.tween(o, "op", 255, 0.45); });
    if (expCapa) PI.aparecer(expCapa, 0.45);
    if (bandeja) PI.aparecer(bandeja, 0.45);
    PI.sonar("papel", 60);
    await PI.esperar(0.6);
  };

  const iniciar = async () => {
    PI.registrar(casoId, 0, "entrar_caso");
    piezasMesa(false);
    ponerPaso("Introducción");
    lblObjetivo.setText("Caso " + casoId + " · " + caso.titulo + "\n" + caso.lugar);
    bPista.setDeshabilitado(true); bExp.setDeshabilitado(true);
    acomodarTarjeta();
    const clave = "c" + casoId;
    if (PI.cartelas.indexOf(clave) < 0) {
      await cartela(caso.cartela);
      if (!PI.vivo(tok)) return;
      PI.cartelas.push(clave); PI.guardar();
    }
    for (const t of caso.entrada) { await decir({ tipo: "historia", texto: PI.limpio(t) }, "normal", true); if (!PI.vivo(tok)) return; }
    // empieza la interacción: vuelven la mesa, el Expediente y los cajones
    await mostrarMesa();
    if (!PI.vivo(tok)) return;
    bPista.setDeshabilitado(false); bExp.setDeshabilitado(false);
    cargarPaso(0);
  };

  const cargarPaso = (i) => {
    pasoI = i; paso = caso.pasos[i];
    variantes = paso.variantes;
    aceptados = paso.solucion.map((_, k) => { const a = []; variantes.forEach((v) => { if (a.indexOf(v[k]) < 0) a.push(v[k]); }); return a; });
    erroresPaso = 0; pistasVistas = 0; pistaListo = 0; tPista3 = -1; pistaRepaso = 0;
    tramoI = -1; fase = ""; huecoIndica = -1; explicadosPaso = {}; ensId++;
    maxOk = 0; avisos = 0; fallosSeguidos = 0;
    respVisible = false; bResp.ocultar(true); respuestaOn = false; respuestaItems = null; resultadoItems = null;
    if (globoE) globoE.cerrar();
    ponerPaso("Paso " + (i + 1) + " de " + caso.pasos.length);
    lblObjetivo.setText(PI.limpio(paso.objetivo));
    lblTipo.setText(TIPO_PASO[paso.tipo] || "");
    acomodarTarjeta();
    pestActual = "Resultado";
    crearHuecos();
    pintarExpediente();
    PI.registrar(casoId, i + 1, "inicio_paso", PI.limpio(paso.objetivo));
    tInicioPaso = ahora(); tAvance = tInicioPaso;
    interactivo = true;
    if (paso.abre) abrirEnExpediente(paso.abre);
    // «Al empezar» lo dice Vega en su columna; la enseñanza va bajo la mesa
    decir({ tipo: "historia", texto: PI.limpio(paso.inicio) }, "pensativa", false);
    abrirGrupo("reservadas");
    avanzarEnsenanza();
    actualizar();
  };

  // ---------------------------------------------------- salir del caso
  let dialogo = null;
  const pedirSalir = () => {
    if (dialogo) return;
    dialogo = PI.capa(() => {
      const Z = 1500;
      PI.bloquear(Z, "0;0;0", 150);
      PI.panel("SeccionObjetivo", 717, 380, 486, 319, Z + 1);
      PI.texto("¿Salir del caso?", 757, 440, { f: "titulo", tam: 32, z: Z + 2 });
      PI.texto("Volverás al tablero de evidencias y perderás el avance de este caso.", 757, 492, { tam: 21, ancho: 400, z: Z + 2 });
      PI.boton("Seguir aquí", 757, 600, 200, 60, { tam: 22, z: Z + 2, fn: () => { dialogo.destruir(); dialogo = null; } });
      PI.boton("Salir", 977, 600, 180, 60, { tipo: "secundario", tam: 22, color: C.ROJO, z: Z + 2, fn: () => { PI.registrar(casoId, pasoI + 1, "salir_caso"); PI.ir("Mapa"); } });
      PI.tecla(27, () => { if (dialogo) { dialogo.destruir(); dialogo = null; } });
    });
  };

  // para las pruebas automáticas
  PI.dbg = {
    estado: () => ({ paso: pasoI, fase: fase, tramo: tramoI, indica: huecoIndica, interactivo: interactivo, huecos: huecos.map((h) => h.palabra()), solucion: paso ? paso.solucion : null, globoE: globoE ? globoE.d.texto : null, globoV: globoV ? globoV.d.texto : null, modalV: !!(globoV && globoV.modal), modalE: !!(globoE && globoE.modal) }),
    poner: (k, palabra) => soltarEnHueco(huecos[k], { palabra: palabra, grupo: PI.tipoDe(palabra), hueco: null, destruir: () => {} }),
    esperado: (k) => esperado(k),
    tramos: () => paso.tramos,
    ejecutar: () => ejecutar(),
    entendido: () => { if (globoE && globoE.modal && globoE.bc) globoE.bc.fn(); },
    continuar: () => { if (globoV && globoV.modal && globoV.bc) globoV.bc.fn(); },
    pista: (forzar) => { if (forzar) pistaListo = 0; pista(); },
    respuesta: () => { tPista3 = ahora() - ESPERA_RESPUESTA - 1; },
    atorar: () => { tAvance -= ATORADO + 1; tAviso -= ATORADO + 1; },
    pestana: (n) => abrirPestana(n),
  };

  iniciar();
};

gdjs._PI = PI;
}

};
gdjs.ContextoCode.userFunc0xa4c330 = function GDJSInlineCode(runtimeScene) {
"use strict";
gdjs._PI.iniciar(runtimeScene, "Contexto");
};
gdjs.ContextoCode.eventsList0 = function(runtimeScene) {

{


gdjs.ContextoCode.userFunc0xa4c330(runtimeScene);

}


};gdjs.ContextoCode.userFunc0xa4c478 = function GDJSInlineCode(runtimeScene) {
"use strict";
gdjs._PI.cuadro(runtimeScene);
};
gdjs.ContextoCode.eventsList1 = function(runtimeScene) {

{


gdjs.ContextoCode.userFunc0xa4c6e0(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.ContextoCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.ContextoCode.userFunc0xa4c478(runtimeScene);

}


};

gdjs.ContextoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ContextoCode.GDFondoObjects1.length = 0;
gdjs.ContextoCode.GDFondoObjects2.length = 0;
gdjs.ContextoCode.GDVegaObjects1.length = 0;
gdjs.ContextoCode.GDVegaObjects2.length = 0;
gdjs.ContextoCode.GDMiniObjects1.length = 0;
gdjs.ContextoCode.GDMiniObjects2.length = 0;
gdjs.ContextoCode.GDPixelObjects1.length = 0;
gdjs.ContextoCode.GDPixelObjects2.length = 0;
gdjs.ContextoCode.GDSombraIzqObjects1.length = 0;
gdjs.ContextoCode.GDSombraIzqObjects2.length = 0;
gdjs.ContextoCode.GDLineaRojaObjects1.length = 0;
gdjs.ContextoCode.GDLineaRojaObjects2.length = 0;
gdjs.ContextoCode.GDTarjetaCasoObjects1.length = 0;
gdjs.ContextoCode.GDTarjetaCasoObjects2.length = 0;
gdjs.ContextoCode.GDCajonFrenteObjects1.length = 0;
gdjs.ContextoCode.GDCajonFrenteObjects2.length = 0;
gdjs.ContextoCode.GDGloboColaObjects1.length = 0;
gdjs.ContextoCode.GDGloboColaObjects2.length = 0;
gdjs.ContextoCode.GDIconoObjects1.length = 0;
gdjs.ContextoCode.GDIconoObjects2.length = 0;
gdjs.ContextoCode.GDSeccionDetectiveObjects1.length = 0;
gdjs.ContextoCode.GDSeccionDetectiveObjects2.length = 0;
gdjs.ContextoCode.GDFichaCarpetaObjects1.length = 0;
gdjs.ContextoCode.GDFichaCarpetaObjects2.length = 0;
gdjs.ContextoCode.GDFichaPestanasObjects1.length = 0;
gdjs.ContextoCode.GDFichaPestanasObjects2.length = 0;
gdjs.ContextoCode.GDExpedienteObjects1.length = 0;
gdjs.ContextoCode.GDExpedienteObjects2.length = 0;
gdjs.ContextoCode.GDEncabezadoGrandeObjects1.length = 0;
gdjs.ContextoCode.GDEncabezadoGrandeObjects2.length = 0;
gdjs.ContextoCode.GDBotonObjects1.length = 0;
gdjs.ContextoCode.GDBotonObjects2.length = 0;
gdjs.ContextoCode.GDBotonPapelObjects1.length = 0;
gdjs.ContextoCode.GDBotonPapelObjects2.length = 0;
gdjs.ContextoCode.GDBotonJugarObjects1.length = 0;
gdjs.ContextoCode.GDBotonJugarObjects2.length = 0;
gdjs.ContextoCode.GDBloqueObjects1.length = 0;
gdjs.ContextoCode.GDBloqueObjects2.length = 0;
gdjs.ContextoCode.GDGloboObjects1.length = 0;
gdjs.ContextoCode.GDGloboObjects2.length = 0;
gdjs.ContextoCode.GDMesaObjects1.length = 0;
gdjs.ContextoCode.GDMesaObjects2.length = 0;
gdjs.ContextoCode.GDVisorObjects1.length = 0;
gdjs.ContextoCode.GDVisorObjects2.length = 0;
gdjs.ContextoCode.GDVisorLimpioObjects1.length = 0;
gdjs.ContextoCode.GDVisorLimpioObjects2.length = 0;
gdjs.ContextoCode.GDCajonObjects1.length = 0;
gdjs.ContextoCode.GDCajonObjects2.length = 0;
gdjs.ContextoCode.GDEncabezadoObjects1.length = 0;
gdjs.ContextoCode.GDEncabezadoObjects2.length = 0;
gdjs.ContextoCode.GDArchivoLateralObjects1.length = 0;
gdjs.ContextoCode.GDArchivoLateralObjects2.length = 0;
gdjs.ContextoCode.GDArchivoPestanaObjects1.length = 0;
gdjs.ContextoCode.GDArchivoPestanaObjects2.length = 0;
gdjs.ContextoCode.GDHuecoObjects1.length = 0;
gdjs.ContextoCode.GDHuecoObjects2.length = 0;
gdjs.ContextoCode.GDSeccionObjetivoObjects1.length = 0;
gdjs.ContextoCode.GDSeccionObjetivoObjects2.length = 0;
gdjs.ContextoCode.GDMarcoObjects1.length = 0;
gdjs.ContextoCode.GDMarcoObjects2.length = 0;
gdjs.ContextoCode.GDTxtNormalObjects1.length = 0;
gdjs.ContextoCode.GDTxtNormalObjects2.length = 0;
gdjs.ContextoCode.GDTxtNegritaObjects1.length = 0;
gdjs.ContextoCode.GDTxtNegritaObjects2.length = 0;
gdjs.ContextoCode.GDTxtTituloObjects1.length = 0;
gdjs.ContextoCode.GDTxtTituloObjects2.length = 0;
gdjs.ContextoCode.GDTituloJuegoObjects1.length = 0;
gdjs.ContextoCode.GDTituloJuegoObjects2.length = 0;
gdjs.ContextoCode.GDSubtituloObjects1.length = 0;
gdjs.ContextoCode.GDSubtituloObjects2.length = 0;
gdjs.ContextoCode.GDAyudaF11Objects1.length = 0;
gdjs.ContextoCode.GDAyudaF11Objects2.length = 0;
gdjs.ContextoCode.GDCampoNombreObjects1.length = 0;
gdjs.ContextoCode.GDCampoNombreObjects2.length = 0;
gdjs.ContextoCode.GDHiloObjects1.length = 0;
gdjs.ContextoCode.GDHiloObjects2.length = 0;

gdjs.ContextoCode.eventsList1(runtimeScene);
gdjs.ContextoCode.GDFondoObjects1.length = 0;
gdjs.ContextoCode.GDFondoObjects2.length = 0;
gdjs.ContextoCode.GDVegaObjects1.length = 0;
gdjs.ContextoCode.GDVegaObjects2.length = 0;
gdjs.ContextoCode.GDMiniObjects1.length = 0;
gdjs.ContextoCode.GDMiniObjects2.length = 0;
gdjs.ContextoCode.GDPixelObjects1.length = 0;
gdjs.ContextoCode.GDPixelObjects2.length = 0;
gdjs.ContextoCode.GDSombraIzqObjects1.length = 0;
gdjs.ContextoCode.GDSombraIzqObjects2.length = 0;
gdjs.ContextoCode.GDLineaRojaObjects1.length = 0;
gdjs.ContextoCode.GDLineaRojaObjects2.length = 0;
gdjs.ContextoCode.GDTarjetaCasoObjects1.length = 0;
gdjs.ContextoCode.GDTarjetaCasoObjects2.length = 0;
gdjs.ContextoCode.GDCajonFrenteObjects1.length = 0;
gdjs.ContextoCode.GDCajonFrenteObjects2.length = 0;
gdjs.ContextoCode.GDGloboColaObjects1.length = 0;
gdjs.ContextoCode.GDGloboColaObjects2.length = 0;
gdjs.ContextoCode.GDIconoObjects1.length = 0;
gdjs.ContextoCode.GDIconoObjects2.length = 0;
gdjs.ContextoCode.GDSeccionDetectiveObjects1.length = 0;
gdjs.ContextoCode.GDSeccionDetectiveObjects2.length = 0;
gdjs.ContextoCode.GDFichaCarpetaObjects1.length = 0;
gdjs.ContextoCode.GDFichaCarpetaObjects2.length = 0;
gdjs.ContextoCode.GDFichaPestanasObjects1.length = 0;
gdjs.ContextoCode.GDFichaPestanasObjects2.length = 0;
gdjs.ContextoCode.GDExpedienteObjects1.length = 0;
gdjs.ContextoCode.GDExpedienteObjects2.length = 0;
gdjs.ContextoCode.GDEncabezadoGrandeObjects1.length = 0;
gdjs.ContextoCode.GDEncabezadoGrandeObjects2.length = 0;
gdjs.ContextoCode.GDBotonObjects1.length = 0;
gdjs.ContextoCode.GDBotonObjects2.length = 0;
gdjs.ContextoCode.GDBotonPapelObjects1.length = 0;
gdjs.ContextoCode.GDBotonPapelObjects2.length = 0;
gdjs.ContextoCode.GDBotonJugarObjects1.length = 0;
gdjs.ContextoCode.GDBotonJugarObjects2.length = 0;
gdjs.ContextoCode.GDBloqueObjects1.length = 0;
gdjs.ContextoCode.GDBloqueObjects2.length = 0;
gdjs.ContextoCode.GDGloboObjects1.length = 0;
gdjs.ContextoCode.GDGloboObjects2.length = 0;
gdjs.ContextoCode.GDMesaObjects1.length = 0;
gdjs.ContextoCode.GDMesaObjects2.length = 0;
gdjs.ContextoCode.GDVisorObjects1.length = 0;
gdjs.ContextoCode.GDVisorObjects2.length = 0;
gdjs.ContextoCode.GDVisorLimpioObjects1.length = 0;
gdjs.ContextoCode.GDVisorLimpioObjects2.length = 0;
gdjs.ContextoCode.GDCajonObjects1.length = 0;
gdjs.ContextoCode.GDCajonObjects2.length = 0;
gdjs.ContextoCode.GDEncabezadoObjects1.length = 0;
gdjs.ContextoCode.GDEncabezadoObjects2.length = 0;
gdjs.ContextoCode.GDArchivoLateralObjects1.length = 0;
gdjs.ContextoCode.GDArchivoLateralObjects2.length = 0;
gdjs.ContextoCode.GDArchivoPestanaObjects1.length = 0;
gdjs.ContextoCode.GDArchivoPestanaObjects2.length = 0;
gdjs.ContextoCode.GDHuecoObjects1.length = 0;
gdjs.ContextoCode.GDHuecoObjects2.length = 0;
gdjs.ContextoCode.GDSeccionObjetivoObjects1.length = 0;
gdjs.ContextoCode.GDSeccionObjetivoObjects2.length = 0;
gdjs.ContextoCode.GDMarcoObjects1.length = 0;
gdjs.ContextoCode.GDMarcoObjects2.length = 0;
gdjs.ContextoCode.GDTxtNormalObjects1.length = 0;
gdjs.ContextoCode.GDTxtNormalObjects2.length = 0;
gdjs.ContextoCode.GDTxtNegritaObjects1.length = 0;
gdjs.ContextoCode.GDTxtNegritaObjects2.length = 0;
gdjs.ContextoCode.GDTxtTituloObjects1.length = 0;
gdjs.ContextoCode.GDTxtTituloObjects2.length = 0;
gdjs.ContextoCode.GDTituloJuegoObjects1.length = 0;
gdjs.ContextoCode.GDTituloJuegoObjects2.length = 0;
gdjs.ContextoCode.GDSubtituloObjects1.length = 0;
gdjs.ContextoCode.GDSubtituloObjects2.length = 0;
gdjs.ContextoCode.GDAyudaF11Objects1.length = 0;
gdjs.ContextoCode.GDAyudaF11Objects2.length = 0;
gdjs.ContextoCode.GDCampoNombreObjects1.length = 0;
gdjs.ContextoCode.GDCampoNombreObjects2.length = 0;
gdjs.ContextoCode.GDHiloObjects1.length = 0;
gdjs.ContextoCode.GDHiloObjects2.length = 0;


return;

}

gdjs['ContextoCode'] = gdjs.ContextoCode;
