"use strict";

/**
 * Wraps an async controller so any thrown error is forwarded
 * to Express's errorHandler instead of crashing the process.
 *
 * Usage:
 *   router.get("/", asyncHandler(async (req, res) => { ... }));
 */
module.exports = function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};