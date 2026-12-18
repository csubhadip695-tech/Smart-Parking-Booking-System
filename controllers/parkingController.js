const { validationResult } = require("express-validator");

const Parking = require("../models/Parking");

// ========================================
// GET ALL PARKINGS
// ========================================

const getAllParkings = async (req, res) => {
  try {
    const parkings = await Parking.find()
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      count: parkings.length,
      parkings,
    });
  } catch (error) {
    console.error(
      "Get All Parkings Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while fetching parkings.",
    });
  }
};

// ========================================
// GET ACTIVE PARKINGS
// ========================================

const getParkings = async (req, res) => {
  try {
    const parkings = await Parking.find({
      isActive: true,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: parkings.length,
      parkings,
    });
  } catch (error) {
    console.error(
      "Get Parkings Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while fetching parkings.",
    });
  }
};

// ========================================
// GET SINGLE PARKING
// ========================================

const getParkingById = async (
  req,
  res
) => {
  try {
    const parking =
      await Parking.findById(
        req.params.id
      );

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      parking,
    });
  } catch (error) {
    console.error(
      "Get Parking By ID Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while fetching parking.",
    });
  }
};

// ========================================
// CREATE PARKING
// ========================================

const createParking = async (
  req,
  res
) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: errors.array(),
      });
    }

    const {
      name,
      address,
      city,
      description,
      image,
      totalSlots,
      pricePerHour,
      openingTime,
      closingTime,
      amenities,
      latitude,
      longitude,
    } = req.body;

    const parsedTotalSlots =
      Number(totalSlots);

    const parsedPrice =
      Number(pricePerHour);

    const parking =
      await Parking.create({
        name: name.trim(),
        address: address.trim(),
        city: city.trim(),

        description:
          description?.trim() || "",

        image: image?.trim() || "",

        totalSlots:
          parsedTotalSlots,

        availableSlots:
          parsedTotalSlots,

        pricePerHour:
          parsedPrice,

        openingTime:
          openingTime || "00:00",

        closingTime:
          closingTime || "23:59",

        amenities:
          Array.isArray(amenities)
            ? amenities
            : [],

        latitude:
          latitude !== undefined &&
          latitude !== ""
            ? Number(latitude)
            : null,

        longitude:
          longitude !== undefined &&
          longitude !== ""
            ? Number(longitude)
            : null,

        isActive: true,
      });

    return res.status(201).json({
      success: true,
      message:
        "Parking created successfully.",
      parking,
    });
  } catch (error) {
    console.error(
      "Create Parking Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while creating parking.",
    });
  }
};

// ========================================
// UPDATE PARKING
// ========================================

const updateParking = async (
  req,
  res
) => {
  try {
    const parking =
      await Parking.findById(
        req.params.id
      );

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking not found.",
      });
    }

    const {
      name,
      address,
      city,
      description,
      image,
      totalSlots,
      pricePerHour,
      openingTime,
      closingTime,
      amenities,
      latitude,
      longitude,
      isActive,
    } = req.body;

    // --------------------------------
    // BASIC FIELDS
    // --------------------------------

    if (name !== undefined) {
      parking.name =
        name.trim();
    }

    if (address !== undefined) {
      parking.address =
        address.trim();
    }

    if (city !== undefined) {
      parking.city =
        city.trim();
    }

    if (
      description !== undefined
    ) {
      parking.description =
        description.trim();
    }

    if (image !== undefined) {
      parking.image =
        image.trim();
    }

    if (
      pricePerHour !== undefined
    ) {
      parking.pricePerHour =
        Number(pricePerHour);
    }

    if (
      openingTime !== undefined
    ) {
      parking.openingTime =
        openingTime;
    }

    if (
      closingTime !== undefined
    ) {
      parking.closingTime =
        closingTime;
    }

    if (
      amenities !== undefined
    ) {
      parking.amenities =
        Array.isArray(amenities)
          ? amenities
          : [];
    }

    if (
      latitude !== undefined
    ) {
      parking.latitude =
        latitude === ""
          ? null
          : Number(latitude);
    }

    if (
      longitude !== undefined
    ) {
      parking.longitude =
        longitude === ""
          ? null
          : Number(longitude);
    }

    if (
      isActive !== undefined
    ) {
      parking.isActive =
        Boolean(isActive);
    }

    // --------------------------------
    // TOTAL SLOTS
    // --------------------------------

    if (
      totalSlots !== undefined
    ) {
      const newTotalSlots =
        Number(totalSlots);

      const oldTotalSlots =
        parking.totalSlots;

      const oldAvailableSlots =
        parking.availableSlots;

      const occupiedSlots =
        oldTotalSlots -
        oldAvailableSlots;

      if (
        newTotalSlots <
        occupiedSlots
      ) {
        return res.status(400).json({
          success: false,
          message:
            `Total slots cannot be less than currently occupied slots (${occupiedSlots}).`,
        });
      }

      parking.totalSlots =
        newTotalSlots;

      parking.availableSlots =
        newTotalSlots -
        occupiedSlots;
    }

    const updatedParking =
      await parking.save();

    return res.status(200).json({
      success: true,
      message:
        "Parking updated successfully.",
      parking: updatedParking,
    });
  } catch (error) {
    console.error(
      "Update Parking Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while updating parking.",
    });
  }
};

// ========================================
// DELETE / DEACTIVATE PARKING
// ========================================

const deleteParking = async (
  req,
  res
) => {
  try {
    const parking =
      await Parking.findById(
        req.params.id
      );

    if (!parking) {
      return res.status(404).json({
        success: false,
        message: "Parking not found.",
      });
    }

    parking.isActive = false;

    await parking.save();

    return res.status(200).json({
      success: true,
      message:
        "Parking deactivated successfully.",
      parking,
    });
  } catch (error) {
    console.error(
      "Delete Parking Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while deleting parking.",
    });
  }
};

// ========================================
// TOGGLE PARKING STATUS
// ========================================

const toggleParkingStatus =
  async (req, res) => {
    try {
      const parking =
        await Parking.findById(
          req.params.id
        );

      if (!parking) {
        return res.status(404).json({
          success: false,
          message:
            "Parking not found.",
        });
      }

      parking.isActive =
        !parking.isActive;

      await parking.save();

      return res.status(200).json({
        success: true,
        message:
          parking.isActive
            ? "Parking activated successfully."
            : "Parking deactivated successfully.",
        parking,
      });
    } catch (error) {
      console.error(
        "Toggle Parking Status Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Server error while changing parking status.",
      });
    }
  };

module.exports = {
  getAllParkings,
  getParkings,
  getParkingById,
  createParking,
  updateParking,
  deleteParking,
  toggleParkingStatus,
};