"use strict";

module.exports = {
  success: function (res, data, status) {
    return res.status(status || 200).json({ ok: true, data: data === undefined ? null : data });
  },

  created: function (res, data) {
    return res.status(201).json({ ok: true, data: data === undefined ? null : data });
  },

  noContent: function (res) {
    return res.status(204).end();
  },

  paged: function (res, data, meta) {
    return res.status(200).json({ ok: true, data: data, meta: meta });
  }
};