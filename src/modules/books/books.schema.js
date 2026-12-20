"use strict";

var Joi = require("joi");

var createSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  author: Joi.string().min(1).max(255).required(),
  category_slug: Joi.string().max(80).allow(null, "").optional(),
  publisher: Joi.string().max(255).allow(null, "").optional(),
  year: Joi.number().integer().min(1000).max(2100).allow(null, "").optional(),
  isbn: Joi.string().max(40).allow(null, "").optional(),
  pages: Joi.number().integer().min(1).allow(null, "").optional(),
  edition: Joi.string().max(60).allow(null, "").optional(),
  editor: Joi.string().max(255).allow(null, "").optional(),
  language: Joi.string().max(60).allow(null, "").optional(),
  total_copies: Joi.number().integer().min(1).max(30).required(),
  available_copies: Joi.number().integer().min(0).max(30).required(),
  summary: Joi.string().allow(null, "").optional(),
  keywords: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).optional(),
  subjects: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).optional()
}).unknown(true); /* allow file fields injected by multer */

var updateSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional(),
  author: Joi.string().min(1).max(255).optional(),
  category_slug: Joi.string().max(80).allow(null, "").optional(),
  publisher: Joi.string().max(255).allow(null, "").optional(),
  year: Joi.number().integer().min(1000).max(2100).allow(null, "").optional(),
  isbn: Joi.string().max(40).allow(null, "").optional(),
  pages: Joi.number().integer().min(1).allow(null, "").optional(),
  edition: Joi.string().max(60).allow(null, "").optional(),
  editor: Joi.string().max(255).allow(null, "").optional(),
  language: Joi.string().max(60).allow(null, "").optional(),
  total_copies: Joi.number().integer().min(1).max(30).optional(),
  available_copies: Joi.number().integer().min(0).max(30).optional(),
  summary: Joi.string().allow(null, "").optional(),
  keywords: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).optional(),
  subjects: Joi.alternatives().try(Joi.array().items(Joi.string()), Joi.string()).optional()
}).unknown(true);

module.exports = { createSchema: createSchema, updateSchema: updateSchema };