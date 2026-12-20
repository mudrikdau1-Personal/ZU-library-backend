"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./messages.controller");
var validate = require("../../middleware/validate");
var schema = require("./messages.schema");
var auth = require("../../middleware/auth");

/* ---------- Public: contact form submission ---------- */
/**
 * POST /api/messages
 * Body: { name, email, subject?, message }
 * No auth — the public contact form calls this.
 */
router.post(
  "/",
  validate(schema.createSchema, "body"),
  controller.create
);

/* ---------- Admin: everything else ---------- */
router.get("/stats", auth.requireAuth, auth.requireRole("admin"), controller.stats);
router.post("/mark-all-read", auth.requireAuth, auth.requireRole("admin"), controller.markAllRead);
router.get("/", auth.requireAuth, auth.requireRole("admin"), controller.list);
router.get("/:id", auth.requireAuth, auth.requireRole("admin"), controller.getById);
router.patch(
  "/:id/read",
  auth.requireAuth,
  auth.requireRole("admin"),
  validate(schema.updateReadSchema, "body"),
  controller.setRead
);
router.delete("/:id", auth.requireAuth, auth.requireRole("admin"), controller.remove);

module.exports = router;