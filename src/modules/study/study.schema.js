"use strict";

var Joi = require("joi");

var chatSchema = Joi.object({
  sourceText: Joi.string().max(20000).allow(null, "").optional(),
  sourceLabel: Joi.string().max(255).allow(null, "").optional(),
  message: Joi.string().min(1).max(2000).required(),
  history: Joi.array().items(
    Joi.object({
      role: Joi.string().valid("user", "assistant").required(),
      content: Joi.string().max(4000).required()
    })
  ).max(16).optional()
});

module.exports = { chatSchema: chatSchema };