"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./settings.controller");
var validate = require("../../middleware/validate");
var schema = require("./settings.schema");
var auth = require("../../middleware/auth");

/**
 * All routes here require an authenticated admin.
 */
router.use(auth.requireAuth, auth.requireRole("admin"));

/**
 * GET /api/settings/profile
 * Returns { id, email, name, role, avatar, settings, createdAt }
 */
router.get("/profile", controller.getProfile);

/**
 * PATCH /api/settings/profile
 * Body: { name?, avatar? }
 */
router.patch("/profile", validate(schema.updateProfileSchema, "body"), controller.updateProfile);

/**
 * POST /api/settings/password
 * Body: { currentPassword, newPassword, confirmPassword }
 * On success, all existing tokens are invalidated (bumps token_version).
 */
router.post("/password", validate(schema.changePasswordSchema, "body"), controller.changePassword);

/**
 * PATCH /api/settings/notifications
 * Body: { notifMessages?, notifBooks?, notifWeekly? }
 */
router.patch("/notifications", validate(schema.updateSettingsSchema, "body"), controller.updateSettings);

/**
 * POST /api/settings/reset-account
 * Deletes all books and messages. Admin stays.
 */
router.post("/reset-account", controller.resetAccount);

/**
 * POST /api/settings/sign-out-everywhere
 * Bumps token_version → invalidates every JWT issued before now.
 */
router.post("/sign-out-everywhere", controller.signOutEverywhere);

module.exports = router;