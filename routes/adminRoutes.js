const express = require("express");

const {
  adminLogin,
  getAdminProfile,
  getAdminDashboard,
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// ADMIN LOGIN
// ========================================

router.post(
  "/login",
  adminLogin
);

// ========================================
// ADMIN PROFILE
// ========================================

router.get(
  "/me",
  protect,
  adminOnly,
  getAdminProfile
);

// ========================================
// ADMIN DASHBOARD
// ========================================

router.get(
  "/dashboard",
  protect,
  adminOnly,
  getAdminDashboard
);

module.exports = router;