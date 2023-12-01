const { createHash } = require("crypto");
const path = require("path");
const fs = require("fs");
const Handlebars = require("handlebars");

const { delay } = require("./utils");

/** start: configure fastify **/
const fastify = require("fastify")({
  logger: false,
});

fastify.register(require("@fastify/static"), {
  root: path.join(__dirname, "public"),
});

fastify.register(require("@fastify/view"), {
  engine: {
    handlebars: Handlebars,
  },
});
/** end: configure fastly **/

fastify.get("/", function (request, reply) {
  const headers = JSON.stringify(request.headers, null, 2);

  reply.view("/src/pages/index.hbs", { headers });

  return reply;
});

fastify.get("/301", function (request, reply) {
  // delay the response by 200ms
  delay(200);

  reply
    .code(301)
    .header("location", "/")
    .header("server-timing", "C; dur=100")
    .header("Timing-Allow-Origin", "*")
    .send();
});

fastify.get("/302", function (request, reply) {
  // delay the response by 200ms
  delay(200);

  reply
    .code(302)
    .header("location", "/")
    .header("server-timing", "D; dur=100")
    .header("Timing-Allow-Origin", "*")
    .send();
});

// start the fastify server
fastify.listen(
  { port: process.env.PORT, host: "0.0.0.0" },
  function (err, address) {
    if (err) {
      fastify.log.error(err);
      process.exit(1);
    }
    console.log(`Your app is listening on ${address}`);
    fastify.log.info(`server listening on ${address}`);
  }
);
