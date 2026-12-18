const Parking = require("../models/Parking");

// ========================================
// GET SLOT SUMMARY FOR ADMIN
// ========================================

const getAdminSlotSummary = async (
  req,
  res
) => {
  try {
    const parkings = await Parking.find()
      .sort({
        createdAt: -1,
      });

    const slotSummary = parkings.map(
      (parking) => {
        const totalSlots =
          Number(
            parking.totalSlots
          ) || 0;

        const availableSlots =
          Math.max(
            Number(
              parking.availableSlots
            ) || 0,
            0
          );

        const bookedSlots =
          Math.max(
            totalSlots -
              availableSlots,
            0
          );

        const occupancy =
          totalSlots > 0
            ? Math.round(
                (bookedSlots /
                  totalSlots) *
                  100
              )
            : 0;

        return {
          parkingId:
            parking._id,

          parkingName:
            parking.name,

          address:
            parking.address,

          city:
            parking.city,

          totalSlots,

          availableSlots,

          bookedSlots,

          occupancy,

          isActive:
            parking.isActive,
        };
      }
    );

    const totalSlots =
      slotSummary.reduce(
        (total, parking) =>
          total +
          parking.totalSlots,
        0
      );

    const totalAvailableSlots =
      slotSummary.reduce(
        (total, parking) =>
          total +
          parking.availableSlots,
        0
      );

    const totalBookedSlots =
      slotSummary.reduce(
        (total, parking) =>
          total +
          parking.bookedSlots,
        0
      );

    const overallOccupancy =
      totalSlots > 0
        ? Math.round(
            (totalBookedSlots /
              totalSlots) *
              100
          )
        : 0;

    return res.status(200).json({
      success: true,

      summary: {
        totalSlots,
        totalAvailableSlots,
        totalBookedSlots,
        overallOccupancy,
        totalParking:
          slotSummary.length,
      },

      parkings:
        slotSummary,
    });
  } catch (error) {
    console.error(
      "Get Admin Slot Summary Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Server error while loading slot information.",
    });
  }
};

module.exports = {
  getAdminSlotSummary,
};