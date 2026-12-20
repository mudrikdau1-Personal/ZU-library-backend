"use strict";

var express = require("express");
var router = express.Router();

var controller = require("./study.controller");
var validate = require("../../middleware/validate");
var schema = require("./study.schema");

/* Public — no auth required. The Study with AI page is open to everyone. */
router.post("/chat", validate(schema.chatSchema, "body"), controller.chat);
router.get("/book/:id", controller.getBook);

module.exports = router;