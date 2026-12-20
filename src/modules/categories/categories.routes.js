"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./categories.controller");

/* Public — the home page "Popular categories" grid calls this */
router.get("/", controller.list);

/* Public — get a single category by slug */
router.get("/:slug", controller.getBySlug);

module.exports = router;