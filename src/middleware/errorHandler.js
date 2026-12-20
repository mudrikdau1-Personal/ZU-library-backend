"use strict";

var env = require("../config/env");
var logger = require("../utils/logger");

/**
 * Central error handler. Every thrown error ends up here.
 */
module.exports = function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  /* Joi validation errors */
  if (err && err.isJoi) {
    var fieldErrors = (err.details || []).map(function (d) {
      return { field: d.path && d.path.join("."), message: d.message };
    });
    return res.status(422).json({
      ok: false,
      error: { code: "VALIDATION_ERROR", message: "Validation failed", details: fieldErrors }
    });
  }

  /* Multer file-upload errors — convert to 400 with a clear message */
  if (err && err.name === "MulterError") {
    var multerMessages = {
      LIMIT_FILE_SIZE: "File is too large.",
      LIMIT_UNEXPECTED_FILE: "Unexpected file field. Use 'cover' for the image and 'bookFile' for the book file.",
      LIMIT_FILE_COUNT: "Too many files.",
      LIMIT_PART_COUNT: "Too many parts in the request.",
      LIMIT_FIELD_KEY: "Field name is too long.",
      LIMIT_FIELD_VALUE: "Field value is too long.",
      LIMIT_FIELD_COUNT: "Too many fields."
    };
    var msg = multerMessages[err.code] || err.message || "File upload error";
    return res.status(400).json({
      ok: false,
      error: {
        code: err.code || "MULTER_ERROR",
        message: msg,
        details: { field: err.field }
      }
    });
  }

  /* Our own ApiError */
  if (err && err.isApiError) {
    return res.status(err.status || 500).json({
      ok: false,
      error: {
        code: (err.name || "API_ERROR").toUpperCase().replace(/\s+/g, "_"),
        message: err.message,
        details: err.details || undefined
      }
    });
  }

  /* Unknown error */
  logger.error("Unhandled error:", err && err.stack ? err.stack : err);
  res.status(500).json({
    ok: false,
    error: {
      code: "SERVER_ERROR",
      message: env.isProd ? "Something went wrong." : (err && err.message) || "Unknown error"
    }
  });
};