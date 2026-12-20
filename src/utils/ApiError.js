"use strict";

class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details || null;
    this.isApiError = true;
  }

  static badRequest(msg, details)   { return new ApiError(400, msg || "Bad request", details); }
  static unauthorized(msg)          { return new ApiError(401, msg || "Unauthorized"); }
  static forbidden(msg)             { return new ApiError(403, msg || "Forbidden"); }
  static notFound(msg)              { return new ApiError(404, msg || "Not found"); }
  static conflict(msg, details)     { return new ApiError(409, msg || "Conflict", details); }
  static unprocessable(msg, details){ return new ApiError(422, msg || "Unprocessable", details); }
}

module.exports = ApiError;