"use strict";

var express = require("express");
var morgan = require("morgan");
var cookieParser = require("cookie-parser");
var path = require("path");

var env = require("./config/env");
var corsMiddleware = require("./middleware/cors");
var notFound = require("./middleware/notFound");
var errorHandler = require("./middleware/errorHandler");
var apiRoutes = require("./routes");

var app = express();

/* Trust proxy (for rate limiting behind a reverse proxy) */
app.set("trust proxy", 1);

/* Disable x-powered-by header */
app.disable("x-powered-by");

/* Body parsers */
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());

/* CORS */
app.use(corsMiddleware());

/* Request logging in dev */
if (env.isDev) {
  app.use(morgan("dev"));
}

/* Static: uploaded files (local dev only) */
app.use("/uploads", express.static(path.join(process.cwd(), env.upload.dir)));

/* Root route — a tiny greeting */
app.get("/", function (req, res) {
  res.json({
    ok: true,
    service: "Zanzibar University Digital Library API",
    version: "0.1.0",
    docs: "See /api/health"
  });
});

/* API routes */
app.use("/api", apiRoutes);

/* 404 for unknown routes */
app.use(notFound);

/* Central error handler */
app.use(errorHandler);

module.exports = app;