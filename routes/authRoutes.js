const express = require("express");
const { body } = require("express-validator");

const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ===============================
// REGISTER
// POST /api/auth/register
// ===============================
router.post(
  "/register",
  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ min: 2 })
      .withMessage(
        "Name must be at least 2 characters"
      ),

    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage(
        "Please enter a valid email"
      ),

    body("phone")
      .trim()
      .notEmpty()
      .withMessage(
        "Phone number is required"
      )
      .isLength({ min: 10, max: 15 })
      .withMessage(
        "Phone number must be between 10 and 15 characters"
      ),

    body("password")
      .notEmpty()
      .withMessage(
        "Password is required"
      )
      .isLength({ min: 6 })
      .withMessage(
        "Password must be at least 6 characters"
      ),
  ],
  registerUser
);

// ===============================
// LOGIN
// POST /api/auth/login
// ===============================
router.post(
  "/login",
  [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage(
        "Please enter a valid email"
      ),

    body("password")
      .notEmpty()
      .withMessage(
        "Password is required"
      ),
  ],
  loginUser
);

// ===============================
// CURRENT USER
// GET /api/auth/me
// ===============================
router.get(
  "/me",
  protect,
  getCurrentUser
);

module.exports = router;