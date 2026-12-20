"use strict";

var Joi = require("joi");

var updateProfileSchema = Joi.object({
  name: Joi.string().min(1).max(120).optional(),
  avatar: Joi.string().allow(null, "").optional()
}).min(1);

var changePasswordSchema = Joi.object({
  currentPassword: Joi.string().min(1).required(),
  newPassword: Joi.string().min(8).max(200).required(),
  confirmPassword: Joi.string().required()
});

var updateSettingsSchema = Joi.object({
  notifMessages: Joi.boolean().optional(),
  notifBooks: Joi.boolean().optional(),
  notifWeekly: Joi.boolean().optional()
}).min(1);

module.exports = {
  updateProfileSchema: updateProfileSchema,
  changePasswordSchema: changePasswordSchema,
  updateSettingsSchema: updateSettingsSchema
};