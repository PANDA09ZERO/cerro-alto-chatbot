// node test.js
const assert = require("assert");
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const [responder, BANCO] = new Function(html.match(/<script id="logica">([\s\S]*?)<\/script>/)[1] + "return [responder, BANCO];")();
const casos = {
  "hola": /^Hola/,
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
for (const [, pregunta, , respuesta] of BANCO) assert.strictEqual(responder(pregunta), respuesta, pregunta);
assert.doesNotMatch(html, /\p{Extended_Pictographic}/u);
for (const [, f] of html.matchAll(/src="(img\/[^"]+)"/g)) assert.ok(fs.existsSync(__dirname + "/" + f), f);
assert.doesNotMatch(html, /washorto|cerro alto|café/i);
console.log("OK", Object.keys(casos).length, "casos,", BANCO.length, "preguntas");
