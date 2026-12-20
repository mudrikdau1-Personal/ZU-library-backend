"use strict";

var Joi = require("joi");

var createSchema = Joi.object({
  name: Joi.string().min(1).max(190).required(),
  email: Joi.string().email().max(190).required(),
  subject: Joi.string().max(255).allow(null, "").optional(),
  message: Joi.string().min(5).max(5000).required()  /* "message" in the form → "body" in DB */
}).unknown(false);

var updateReadSchema = Joi.object({
  read: Joi.boolean().required()
});

module.exports = {
  createSchema: createSchema,
  updateReadSchema: updateReadSchema
};