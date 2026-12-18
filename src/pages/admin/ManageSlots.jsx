import {
  useEffect,
  useState,
} from "react";

import {
  SquareParking,
  CheckCircle,
  XCircle,
  Car,
  RefreshCw,
} from "lucide-react";

import {
  getAdminSlotSummary,
} from "../../services/adminService";

function ManageSlots() {
  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const [
    summary,
    setSummary,
  ] = useState({
    totalSlots: 0,
    totalAvailableSlots: 0,
    totalBookedSlots: 0,
    overallOccupancy: 0,
    totalParking: 0,
  });

  const [
    parkings,
    setParkings,
  ] = useState([]);

  // ========================================
  // LOAD SLOT DATA
  // ========================================

  const loadSlots = async (
    isRefresh = false
  ) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response =
        await getAdminSlotSummary();

      if (
        response &&
        response.success
      ) {
        setSummary(
          response.summary || {
            totalSlots: 0,
            totalAvailableSlots: 0,
            totalBookedSlots: 0,
            overallOccupancy: 0,
            totalParking: 0,
          }
        );

        setParkings(
          response.parkings || []
        );
      } else {
        setError(
          response?.message ||
            "Unable to load slot information."
        );
      }
    } catch (error) {
      console.error(
        "Slot Load Error:",
        error
      );

      setError(
        error.response?.data
          ?.message ||
          error.message ||
          "Unable to load slot information."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ========================================
  // INITIAL LOAD
  // ========================================

  useEffect(() => {
    loadSlots();
  }, []);

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="admin-page">

        <div className="admin-page-header">
          <div>
            <h2>
              Parking Slots
            </h2>

            <p>
              Monitor booked and available
              parking slots.
            </p>
          </div>
        </div>

        <div className="admin-loading">
          Loading slot information...
        </div>

      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <div className="admin-page">

        <div className="admin-page-header">
          <div>
            <h2>
              Parking Slots
            </h2>

            <p>
              Monitor booked and available
              parking slots.
            </p>
          </div>
        </div>

        <div className="admin-error">
          {error}
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() =>
            loadSlots(true)
          }
        >
          Try Again
        </button>

      </div>
    );
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="admin-page">

      {/* ==================================
          PAGE HEADER
      ================================== */}

      <div className="admin-page-header">

        <div>
          <h2>
            Parking Slots
          </h2>

          <p>
            Monitor booked and available
            parking slots.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() =>
            loadSlots(true)
          }
          disabled={refreshing}
        >
          <RefreshCw
            size={18}
            className={
              refreshing
                ? "slot-spin"
                : ""
            }
          />

          {refreshing
            ? "Refreshing..."
            : "Refresh"}
        </button>

      </div>


      {/* ==================================
          SUMMARY CARDS
      ================================== */}

      <div className="admin-stats-grid">

        {/* TOTAL */}

        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <SquareParking
              size={22}
            />
          </div>

          <div>
            <span>
              Total Slots
            </span>

            <strong>
              {summary.totalSlots}
            </strong>
          </div>

        </div>


        {/* AVAILABLE */}

        <div className="admin-stat-card">

          <div className="admin-stat-icon slot-available-icon">
            <CheckCircle
              size={22}
            />
          </div>

          <div>
            <span>
              Available Slots
            </span>

            <strong>
              {
                summary.totalAvailableSlots
              }
            </strong>
          </div>

        </div>


        {/* BOOKED */}

        <div className="admin-stat-card">

          <div className="admin-stat-icon slot-booked-icon">
            <XCircle
              size={22}
            />
          </div>

          <div>
            <span>
              Booked Slots
            </span>

            <strong>
              {
                summary.totalBookedSlots
              }
            </strong>
          </div>

        </div>


        {/* OCCUPANCY */}

        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <Car size={22} />
          </div>

          <div>
            <span>
              Occupancy
            </span>

            <strong>
              {
                summary.overallOccupancy
              }
              %
            </strong>
          </div>

        </div>

      </div>


      {/* ==================================
          PARKING SLOT DETAILS
      ================================== */}

      <div className="admin-slot-location-list">

        {parkings.length === 0 ? (
          <div className="admin-dashboard-card">
            <div className="admin-empty-state">
              <SquareParking
                size={35}
              />

              <h3>
                No Parking Found
              </h3>

              <p>
                Add a parking location
                to manage slots.
              </p>
            </div>
          </div>
        ) : (
          parkings.map(
            (parking) => {
              const total =
                parking.totalSlots;

              const booked =
                parking.bookedSlots;

              const available =
                parking.availableSlots;

              return (
                <div
                  className="admin-dashboard-card slot-location-card"
                  key={
                    parking.parkingId
                  }
                >

                  {/* LOCATION HEADER */}

                  <div className="admin-card-header">

                    <div>
                      <h3>
                        {
                          parking.parkingName
                        }
                      </h3>

                      <p>
                        {
                          parking.address
                        }
                        {parking.city
                          ? `, ${parking.city}`
                          : ""}
                      </p>
                    </div>

                    <div
                      className={
                        parking.isActive
                          ? "slot-status active"
                          : "slot-status inactive"
                      }
                    >
                      {parking.isActive
                        ? "Active"
                        : "Inactive"}
                    </div>

                  </div>


                  {/* SLOT COUNTS */}

                  <div className="slot-count-row">

                    <div className="slot-count-box total">
                      <span>
                        Total
                      </span>

                      <strong>
                        {total}
                      </strong>
                    </div>

                    <div className="slot-count-box available">
                      <span>
                        Available
                      </span>

                      <strong>
                        {available}
                      </strong>
                    </div>

                    <div className="slot-count-box booked">
                      <span>
                        Booked
                      </span>

                      <strong>
                        {booked}
                      </strong>
                    </div>

                    <div className="slot-count-box occupancy">
                      <span>
                        Occupancy
                      </span>

                      <strong>
                        {
                          parking.occupancy
                        }
                        %
                      </strong>
                    </div>

                  </div>


                  {/* PROGRESS */}

                  <div className="slot-progress-wrapper">

                    <div className="slot-progress-header">
                      <span>
                        Slot Occupancy
                      </span>

                      <strong>
                        {
                          parking.occupancy
                        }
                        %
                      </strong>
                    </div>

                    <div className="slot-progress">
                      <div
                        className="slot-progress-fill"
                        style={{
                          width: `${parking.occupancy}%`,
                        }}
                      ></div>
                    </div>

                  </div>


                  {/* SLOT GRID */}

                  <div className="slot-grid-header">

                    <span>
                      Slot Status
                    </span>

                    <div className="slot-legend">

                      <span>
                        <i className="slot-dot available"></i>
                        Available
                      </span>

                      <span>
                        <i className="slot-dot booked"></i>
                        Booked
                      </span>

                    </div>

                  </div>


                  <div className="slot-grid">

                    {Array.from(
                      {
                        length:
                          total,
                      }
                    ).map(
                      (_, index) => {
                        const slotNumber =
                          index + 1;

                        const isBooked =
                          slotNumber <=
                          booked;

                        return (
                          <div
                            key={
                              slotNumber
                            }
                            className={`slot-box ${
                              isBooked
                                ? "booked"
                                : "available"
                            }`}
                            title={
                              isBooked
                                ? `Slot ${slotNumber} - Booked`
                                : `Slot ${slotNumber} - Available`
                            }
                          >
                            <SquareParking
                              size={16}
                            />

                            <span>
                              S
                              {
                                slotNumber
                              }
                            </span>
                          </div>
                        );
                      }
                    )}

                  </div>

                </div>
              );
            }
          )
        )}

      </div>

    </div>
  );
}

export default ManageSlots;