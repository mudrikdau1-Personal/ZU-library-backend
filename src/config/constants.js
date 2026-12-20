"use strict";

module.exports = {
  ROLES: {
    ADMIN: "admin"
  },

  BOOK_STATUS: {
    AVAILABLE: "available",
    ON_LOAN: "on_loan"
  },

  MESSAGE_STATUS: {
    UNREAD: "unread",
    READ: "read"
  },

  DEFAULT_PAGINATION: {
    PAGE: 1,
    LIMIT: 20,
    MAX_LIMIT: 100
  },

  HTTP: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE: 422,
    TOO_MANY: 429,
    SERVER_ERROR: 500
  }
};