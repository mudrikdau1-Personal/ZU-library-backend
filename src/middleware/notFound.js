"use strict";

module.exports = function notFound(req, res, next) {
  res.status(404).json({
    ok: false,
    error: {
      code: "NOT_FOUND",
      message: "Route not found: " + req.method + " " + req.originalUrl
    }
  });
};