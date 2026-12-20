"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./books.controller");
var validate = require("../../middleware/validate");
var schema = require("./books.schema");
var auth = require("../../middleware/auth");
var upload = require("../../config/upload");

/**
 * Public routes — reading is open to everyone.
 */
router.get("/stats", controller.stats);
router.get("/", controller.list);
router.get("/:id", controller.getById);

/**
 * Admin routes — create / update / delete.
 * Single upload.fields() middleware accepts:
 *   - cover    → image (png / jpg), max 2 MB
 *   - bookFile → file (pdf / epub / docx), max 50 MB
 */
router.post(
  "/",
  auth.requireAuth,
  auth.requireRole("admin"),
  upload.uploadBookFiles,
  validate(schema.createSchema, "body"),
  controller.create
);

router.patch(
  "/:id",
  auth.requireAuth,
  auth.requireRole("admin"),
  upload.uploadBookFiles,
  validate(schema.updateSchema, "body"),
  controller.update
);

router.delete(
  "/:id",
  auth.requireAuth,
  auth.requireRole("admin"),
  controller.remove
);

module.exports = router;