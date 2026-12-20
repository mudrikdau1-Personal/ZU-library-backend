"use strict";

var bcrypt = require("bcryptjs");
var SALT_ROUNDS = 10;

module.exports = {
  hashPassword: function (plain) {
    return bcrypt.hash(plain, SALT_ROUNDS);
  },
  comparePassword: function (plain, hash) {
    return bcrypt.compare(plain, hash);
  }
};