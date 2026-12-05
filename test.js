// node test.js
const assert = require("assert");
const src = require("fs").readFileSync(__dirname + "/index.html", "utf8").match(/<script id="logica">([\s\S]*?)<\/script>/)[1];
const responder = new Function(src + "return responder;")();
const casos = {
  "¿Cuánto cuesta el café?": /250 g/,
  "¿Cuánto cuesta el envío?": /todo el país/,
  "¿Dónde están?": /Cafetales/,
  "¿A qué hora abren?": /lunes/,
  "Productos": /Neblina/,
  "sobre sus sabores": /panela/,
  "¿Qué me recomiendas?": /panela/,
  "precio de Neblina": /250 g/,
  "hola": /^Hola/,
  "¿Cuál es la capital de Francia?": /^Solo puedo/,
  "escribe un poema sobre el mar": /^Solo puedo/,
  "": /^Solo puedo/,
};
for (const [q, r] of Object.entries(casos)) assert.match(responder(q), r, q);
console.log("OK", Object.keys(casos).length);
