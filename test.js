// node test.js
const assert = require("assert");
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const [responder, BANCO] = new Function(html.match(/<script id="logica">([\s\S]*?)<\/script>/)[1] + "return [responder, BANCO];")();
const casos = {
  "hola": /^Hola/,
  "quiero alitas acevichadas": /^Acevichadas.*S\/ 20.*S\/ 38/,
  "que lleva la panceta": /chaufa, tostones/,
  "alitas bbq con piña": /^BBQ con piña(?!.*clásica)/,
  "maracuya picante": /^Maracuyá picante/,
  "que trae el combo criollo": /S\/ 55/,
  "chicharron": /^Chicharrón de pollo(?!.*morada)/,
  "cuanto cuesta la pizza y la hamburguesa": /S\/ 18.*S\/ 30/,
  "los delivery tienen precio extra?": /S\/ 5 /,
  "cuanto cuesta el delivery": /S\/ 5 /,
  "precio de las alitas": /12 por/,
  "precio del queso extra": /queso extra S/,
  "cuanto demora en llegar": /30 y 50/,
  "tienen wifi?": /clave/,
  "puedo llevar a mi perro": /correa/,
  "dan factura": /RUC/,
  "soy alérgico al gluten": /alergia/,
  "hay algo vegetariano": /maduro/,
  "las alitas pican mucho?": /Charapita/,
  "¿Qué sabores tienen?": /acevichada/,
  "sabores de alitas": /acevichada/,
  "¿Cuánto cuestan las alitas?": /12 por S\/ 38/,
  "¿Hay 3x2?": /S\/ 40/,
  "¿Hacen delivery?": /delivery/,
  "¿Dónde queda el local?": /Palmeras/,
  "¿A qué hora abren?": /Lunes/,
  "quiero reservar una mesa": /formulario/,
  "¿Puedo pagar con Yape?": /Plin/,
  "ver la carta": /panceta/,
  "¿Cuál es la capital de Francia?": /^Solo puedo/,
  "": /^Solo puedo/,
};
for (const [q, r] of Object.entries(casos)) assert.match(responder(q), r, q);
// conversación: el total usa el último plato mencionado
responder("a ver el chicharron");
assert.match(responder("cuanto me saldría con delivery?"), /Chicharrón de pollo: S\/ 25 \+ S\/ 5 de delivery = S\/ 30\./);
responder("alitas acevichadas");
assert.match(responder("y con delivery?"), /= S\/ 25\..*= S\/ 43\./);
responder("una torta");
assert.match(responder("cuanto sale con delivery"), /= S\/ 14\..*mínimo/);
responder("pizza y hamburguesa");
assert.match(responder("total con delivery"), /S\/ 48 \+ S\/ 5 de delivery = S\/ 53/);
for (const [, pregunta, , respuesta] of BANCO) assert.strictEqual(responder(pregunta), respuesta, pregunta);
assert.doesNotMatch(html, /\p{Extended_Pictographic}/u);
for (const [, f] of html.matchAll(/src="(img\/[^"]+)"/g)) assert.ok(fs.existsSync(__dirname + "/" + f), f);
assert.doesNotMatch(html, /washorto|cerro alto|café/i);
console.log("OK", Object.keys(casos).length, "casos,", BANCO.length, "preguntas");
