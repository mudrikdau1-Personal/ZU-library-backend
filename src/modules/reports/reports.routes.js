"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./reports.controller");
var auth = require("../../middleware/auth");

/* All reports endpoints are admin-only */
router.use(auth.requireAuth, auth.requireRole("admin"));

router.get("/summary", controller.summary);
router.get("/books-by-category", controller.booksByCategory);
router.get("/availability", controller.availability);
router.get("/books-over-time", controller.booksOverTime);
router.get("/recent-activity", controller.recentActivity);

/* Full report — one call returns everything the frontend needs */
router.get("/full", controller.full);

/* PDF export — returns application/pdf */
router.get("/export", controller.exportPDF);

module.exports = router;