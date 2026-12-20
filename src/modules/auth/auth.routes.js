"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./auth.controller");
var validate = require("../../middleware/validate");
var schema = require("./auth.schema");
var rateLimit = require("../../middleware/rateLimit");
var auth = require("../../middleware/auth");

/**
 * POST /api/auth/login
 * Body: { email, password }
 * Returns: { token, admin }
 */
router.post(
  "/login",
  rateLimit.loginLimiter,
  validate(schema.loginSchema, "body"),
  controller.login
);

/**
 * GET /api/auth/me
 * Requires: Authorization: Bearer <token>
 * Returns: { id, email, name, role, avatar, settings, createdAt }
 */
router.get("/me", auth.requireAuth, controller.me);

/**
 * POST /api/auth/logout
 * Requires: Authorization: Bearer <token>
 * Records the sign-out time. The frontend clears the token.
 * Does NOT invalidate other devices.
 */
router.post("/logout", auth.requireAuth, controller.logout);

module.exports = router;