"use strict";

/**
 * validate(schema, source)
 *   source can be "body" (default), "query", or "params".
 *   Replaces req[source] with the sanitized value on success.
 *   Throws the Joi error → errorHandler converts it into 422.
 */
module.exports = function validate(schema, source) {
  source = source || "body";
  return function (req, res, next) {
    var input = req[source] || {};
    var result = schema.validate(input, { abortEarly: false, stripUnknown: true });
    if (result.error) return next(result.error);
    req[source] = result.value;
    next();
  };
};