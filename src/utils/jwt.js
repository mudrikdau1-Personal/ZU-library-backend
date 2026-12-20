"use strict";

var jwt = require("jsonwebtoken");
var env = require("../config/env");

module.exports = {
  sign: function (payload) {
    return jwt.sign(payload, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
  },
  verify: function (token) {
    return jwt.verify(token, env.jwt.secret);
  }
};