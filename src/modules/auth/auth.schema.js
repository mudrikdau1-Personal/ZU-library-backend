"use strict";

var Joi = require("joi");

var loginSchema = Joi.object({
  email: Joi.string().email().required().max(190),
  password: Joi.string().min(6).required().max(200)
});

module.exports = { loginSchema: loginSchema };