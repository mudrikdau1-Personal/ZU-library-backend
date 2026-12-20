"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./stats.controller");

/* Public — the home page stats band calls this */
router.get("/", controller.publicStats);

module.exports = router;