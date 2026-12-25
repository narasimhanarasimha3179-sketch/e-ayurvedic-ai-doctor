"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _express = require("express");
var _admin = require("../controllers/admin.controller");
var _auth = require("../middlewares/auth");
const router = (0, _express.Router)();
router.use(_auth.authenticate, (0, _auth.requireRole)('admin'));
router.get('/dashboard', _admin.AdminController.getDashboardMetrics);
router.get('/doctors/pending', _admin.AdminController.listPendingDoctors);
router.put('/doctors/:id/verify', _admin.AdminController.verifyDoctor);
router.get('/users', _admin.AdminController.listUsers);
router.put('/users/:id/status', _admin.AdminController.updateUserStatus);
router.get('/audit-logs', _admin.AdminController.getAuditLogs);
var _default = exports.default = router;