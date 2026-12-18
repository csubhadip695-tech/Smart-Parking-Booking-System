const express = require("express");
const { body } = require("express-validator");

const {
  getAllParkings,
  getParkings,
  getParkingById,
  createParking,
  updateParking,
  deleteParking,
  toggleParkingStatus,
} = require("../controllers/parkingController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// USER PARKING ROUTES
// ========================================

// Active parkings only
router.get(
  "/",
  getParkings
);

// ========================================
// ADMIN PARKING ROUTES
// ========================================

// All parkings
router.get(
  "/admin/all",
  protect,
  adminOnly,
  getAllParkings
);

// Single parking
router.get(
  "/:id",
  getParkingById
);

// Create
router.post(
  "/",
  protect,
  adminOnly,
  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage(
        "Parking name is required."
      ),

    body("address")
      .trim()
      .notEmpty()
      .withMessage(
        "Parking address is required."
      ),

    body("city")
      .trim()
      .notEmpty()
      .withMessage(
        "City is required."
      ),

    body("totalSlots")
      .isInt({ min: 1 })
      .withMessage(
        "Total slots must be at least 1."
      ),

    body("pricePerHour")
      .isFloat({ min: 0 })
      .withMessage(
        "Price per hour must be 0 or greater."
      ),
  ],
  createParking
);

// Update
router.put(
  "/:id",
  protect,
  adminOnly,
  updateParking
);

// Delete / deactivate
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteParking
);

// Activate / deactivate
router.patch(
  "/:id/status",
  protect,
  adminOnly,
  toggleParkingStatus
);

module.exports = router;