import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Power,
  MapPin,
  Car,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import {
  getAllAdminParkings,
  deleteAdminParking,
  toggleAdminParkingStatus,
} from "../../services/adminService";

function ManageParking() {
  const navigate = useNavigate();

  const [
    parkings,
    setParkings,
  ] = useState([]);

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    actionLoading,
    setActionLoading,
  ] = useState("");

  // ========================================
  // LOAD PARKINGS
  // ========================================

  const loadParkings = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await getAllAdminParkings();

      if (response.success) {
        setParkings(
          response.parkings || []
        );
      } else {
        setError(
          response.message ||
            "Unable to load parkings."
        );
      }
    } catch (error) {
      console.error(
        "Load Parkings Error:",
        error
      );

      setError(
        error.response?.data
          ?.message ||
          "Unable to load parking data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParkings();
  }, []);

  // ========================================
  // SEARCH
  // ========================================

  const filteredParkings =
    useMemo(() => {
      const keyword =
        search
          .trim()
          .toLowerCase();

      if (!keyword) {
        return parkings;
      }

      return parkings.filter(
        (parking) =>
          parking.name
            ?.toLowerCase()
            .includes(keyword) ||
          parking.city
            ?.toLowerCase()
            .includes(keyword) ||
          parking.address
            ?.toLowerCase()
            .includes(keyword)
      );
    }, [
      parkings,
      search,
    ]);

  // ========================================
  // DELETE
  // ========================================

  const handleDelete = async (
    parking
  ) => {
    const confirmed =
      window.confirm(
        `Are you sure you want to deactivate "${parking.name}"?`
      );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(
        parking._id
      );

      const response =
        await deleteAdminParking(
          parking._id
        );

      if (response.success) {
        setParkings(
          (previous) =>
            previous.map(
              (item) =>
                item._id ===
                parking._id
                  ? {
                      ...item,
                      isActive:
                        false,
                    }
                  : item
            )
        );
      } else {
        alert(
          response.message ||
            "Unable to delete parking."
        );
      }
    } catch (error) {
      console.error(
        "Delete Parking Error:",
        error
      );

      alert(
        error.response?.data
          ?.message ||
          "Unable to delete parking."
      );
    } finally {
      setActionLoading("");
    }
  };

  // ========================================
  // TOGGLE STATUS
  // ========================================

  const handleToggleStatus =
    async (parking) => {
      try {
        setActionLoading(
          parking._id
        );

        const response =
          await toggleAdminParkingStatus(
            parking._id
          );

        if (response.success) {
          setParkings(
            (previous) =>
              previous.map(
                (item) =>
                  item._id ===
                  parking._id
                    ? response.parking
                    : item
              )
          );
        } else {
          alert(
            response.message ||
              "Unable to change status."
          );
        }
      } catch (error) {
        console.error(
          "Toggle Status Error:",
          error
        );

        alert(
          error.response?.data
            ?.message ||
            "Unable to change parking status."
        );
      } finally {
        setActionLoading("");
      }
    };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <section className="admin-page">

        <div className="admin-page-header">
          <div>
            <h1>
              Parking Management
            </h1>

            <p>
              Manage all parking locations
              and availability.
            </p>
          </div>
        </div>

        <div className="admin-loading-box">
          <RefreshCw
            size={22}
            className="spin"
          />

          <span>
            Loading parking data...
          </span>
        </div>

      </section>
    );
  }

  return (
    <section className="admin-page">

      {/* =================================
          PAGE HEADER
      ================================= */}

      <div className="admin-page-header">

        <div>
          <h1>
            Parking Management
          </h1>

          <p>
            Manage all parking locations
            and availability.
          </p>
        </div>

        <div className="admin-page-header-actions">

          <button
            type="button"
            className="admin-secondary-btn"
            onClick={
              loadParkings
            }
          >
            <RefreshCw
              size={17}
            />

            Refresh
          </button>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={() =>
              navigate(
                "/admin/parking/add"
              )
            }
          >
            <Plus size={18} />

            Add Parking
          </button>

        </div>
      </div>

      {/* =================================
          ERROR
      ================================= */}

      {error && (
        <div className="admin-error-box">
          {error}
        </div>
      )}

      {/* =================================
          TOOLBAR
      ================================= */}

      <div className="admin-card">

        <div className="admin-parking-toolbar">

          <div className="admin-search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search parking by name, city or address..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          <div className="admin-parking-count">
            {filteredParkings.length}{" "}
            Parking
          </div>

        </div>

        {/* =================================
            TABLE
        ================================= */}

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>
                  Parking
                </th>

                <th>
                  Location
                </th>

                <th>
                  Slots
                </th>

                <th>
                  Price / Hour
                </th>

                <th>
                  Status
                </th>

                <th>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {filteredParkings.length ===
              0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="admin-empty-cell"
                  >
                    <Car size={30} />

                    <span>
                      No parking found.
                    </span>
                  </td>
                </tr>
              ) : (
                filteredParkings.map(
                  (parking) => (
                    <tr
                      key={
                        parking._id
                      }
                    >

                      <td>
                        <div className="admin-parking-name-cell">

                          <div className="admin-parking-icon">
                            <Car
                              size={18}
                            />
                          </div>

                          <div>
                            <strong>
                              {
                                parking.name
                              }
                            </strong>

                            <span>
                              ID:{" "}
                              {parking._id.slice(
                                -6
                              )}
                            </span>
                          </div>

                        </div>
                      </td>

                      <td>
                        <div className="admin-location-cell">

                          <MapPin
                            size={15}
                          />

                          <span>
                            {
                              parking.city
                            }
                          </span>

                        </div>
                      </td>

                      <td>
                        <div>
                          <strong>
                            {
                              parking.availableSlots
                            }
                          </strong>

                          <span className="admin-muted-text">
                            {" "}
                            /{" "}
                            {
                              parking.totalSlots
                            }
                          </span>
                        </div>
                      </td>

                      <td>
                        ₹
                        {
                          parking.pricePerHour
                        }
                      </td>

                      <td>

                        <span
                          className={`admin-status-badge ${
                            parking.isActive
                              ? "active"
                              : "inactive"
                          }`}
                        >
                          {parking.isActive
                            ? "Active"
                            : "Inactive"}
                        </span>

                      </td>

                      <td>

                        <div className="admin-action-buttons">

                          <button
                            type="button"
                            className="admin-action-btn edit"
                            title="Edit"
                            onClick={() =>
                              navigate(
                                `/admin/parking/edit/${parking._id}`
                              )
                            }
                          >
                            <Pencil
                              size={16}
                            />
                          </button>

                          <button
                            type="button"
                            className="admin-action-btn status"
                            title={
                              parking.isActive
                                ? "Deactivate"
                                : "Activate"
                            }
                            disabled={
                              actionLoading ===
                              parking._id
                            }
                            onClick={() =>
                              handleToggleStatus(
                                parking
                              )
                            }
                          >
                            <Power
                              size={16}
                            />
                          </button>

                          <button
                            type="button"
                            className="admin-action-btn delete"
                            title="Delete"
                            disabled={
                              actionLoading ===
                              parking._id
                            }
                            onClick={() =>
                              handleDelete(
                                parking
                              )
                            }
                          >
                            <Trash2
                              size={16}
                            />
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default ManageParking;