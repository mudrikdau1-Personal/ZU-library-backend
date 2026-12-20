"use strict";

var cors = require("cors");
var env = require("../config/env");

/**
 * Build CORS config from env.
 *   CORS_ORIGIN="*"                    → allow anything (dev only)
 *   CORS_ORIGIN="http://localhost:5500" → allow that exact origin
 *   CORS_ORIGIN="http://a,http://b"     → allow list (comma separated)
 */
module.exports = function corsMiddleware() {
  var raw = env.corsOrigin || "*";
  var options;

  if (raw === "*") {
    options = { origin: true, credentials: true };
  } else {
    var list = raw.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    options = {
      origin: function (origin, cb) {
        if (!origin) return cb(null, true);
        if (list.indexOf(origin) !== -1) return cb(null, true);
        return cb(new Error("Not allowed by CORS"));
      },
      credentials: true
    };
  }

  options.methods = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];
  options.allowedHeaders = ["Content-Type", "Authorization"];
  options.maxAge = 86400;

  return cors(options);
};