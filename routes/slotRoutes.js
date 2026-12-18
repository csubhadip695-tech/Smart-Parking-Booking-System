const express = require("express");

const {
  getAdminSlotSummary,
} = require("../controllers/slotController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// ADMIN SLOT SUMMARY
// ========================================

router.get(
  "/admin/summary",
  protect,
  adminOnly,
  getAdminSlotSummary
);

module.exports = router;