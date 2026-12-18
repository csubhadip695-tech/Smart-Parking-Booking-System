const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Parking = require("../models/Parking");

const generateToken = require("../utils/generateToken");

// ========================================
// ADMIN LOGIN
// ========================================

const adminLogin = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email
        .toLowerCase()
        .trim(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password.",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message:
          "Admin access required.",
      });
    }

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password.",
      });
    }

    const token =
      generateToken(user._id);

    return res.status(200).json({
      success: true,
      message:
        "Admin login successful.",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(
      "Admin Login Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error during admin login.",
    });
  }
};

// ========================================
// GET ADMIN PROFILE
// ========================================

const getAdminProfile = async (
  req,
  res
) => {
  try {
    return res.status(200).json({
      success: true,

      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error(
      "Admin Profile Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while loading admin profile.",
    });
  }
};

// ========================================
// ADMIN DASHBOARD
// ========================================

const getAdminDashboard = async (
  req,
  res
) => {
  try {
    console.log(
      "Loading admin dashboard..."
    );

    const totalUsers =
      await User.countDocuments({
        role: "user",
      });

    const totalAdmins =
      await User.countDocuments({
        role: "admin",
      });

    const totalParking =
      await Parking.countDocuments();

    const activeParking =
      await Parking.countDocuments({
        isActive: true,
      });

    console.log(
      "Admin Dashboard Stats:",
      {
        totalUsers,
        totalAdmins,
        totalParking,
        activeParking,
      }
    );

    return res.status(200).json({
      success: true,

      stats: {
        totalUsers,
        totalAdmins,
        totalParking,
        activeParking,

        // Booking backend ekhono add hoyni
        totalBookings: 0,
        totalRevenue: 0,
      },
    });
  } catch (error) {
    console.error(
      "Admin Dashboard Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while loading admin dashboard.",
    });
  }
};

module.exports = {
  adminLogin,
  getAdminProfile,
  getAdminDashboard,
};