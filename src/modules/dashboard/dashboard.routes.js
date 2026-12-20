"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./dashboard.controller");
var auth = require("../../middleware/auth");

router.get(
  "/summary",
  auth.requireAuth,
  auth.requireRole("admin"),
  controller.summary
);

module.exports = router;