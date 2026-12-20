"use strict";

var env = require("./config/env");
var app = require("./app");
var logger = require("./utils/logger");
var database = require("./config/database");

async function start() {
  try {
    logger.info("Pinging MySQL…");
    await database.ping();
    logger.info("MySQL connected.");
  } catch (err) {
    logger.error("MySQL connection failed:", err && err.message ? err.message : err);
    logger.error("Check .env DB_* values and that the MySQL server is running.");
    process.exit(1);
  }

  var server = app.listen(env.port, function () {
    logger.info("ZULib Backend listening on http://localhost:" + env.port);
    logger.info("Environment: " + env.nodeEnv);
    logger.info("Health: http://localhost:" + env.port + "/api/health");
    logger.info("Login:  POST http://localhost:" + env.port + "/api/auth/login");
  });

  function shutdown(signal) {
    logger.info(signal + " received. Closing…");
    server.close(async function (err) {
      try { await database.close(); } catch (e) {}
      if (err) { logger.error("Error closing server:", err); process.exit(1); }
      process.exit(0);
    });
    setTimeout(function () { process.exit(1); }, 10000).unref();
  }

  process.on("SIGINT", function () { shutdown("SIGINT"); });
  process.on("SIGTERM", function () { shutdown("SIGTERM"); });
}

process.on("unhandledRejection", function (r) { logger.error("Unhandled Rejection:", r); });
process.on("uncaughtException", function (err) { logger.error("Uncaught Exception:", err && err.stack ? err.stack : err); process.exit(1); });

start();