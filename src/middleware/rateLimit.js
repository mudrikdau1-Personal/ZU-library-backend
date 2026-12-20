"use strict";

var rateLimit = require("express-rate-limit");

/* 5 login attempts per 15 minutes per IP */
var loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: { code: "TOO_MANY_ATTEMPTS", message: "Too many login attempts, try again later." }
  }
});

module.exports = { loginLimiter: loginLimiter };