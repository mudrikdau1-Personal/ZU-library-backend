"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./members.controller");
var auth = require("../../middleware/auth");

/* All members endpoints require admin auth — no public member management yet */
router.use(auth.requireAuth, auth.requireRole("admin"));

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.patch("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;