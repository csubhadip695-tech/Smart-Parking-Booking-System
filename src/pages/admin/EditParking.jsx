import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getAdminParkingById,
  updateAdminParking,
} from "../../services/adminService";

function EditParking() {
  const navigate =
    useNavigate();

  const { id } =
    useParams();

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    saving,
    setSaving,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const [
    formData,
    setFormData,
  ] = useState({
    name: "",
    address: "",
    city: "",
    description: "",
    image: "",
    totalSlots: "",
    pricePerHour: "",
    openingTime: "00:00",
    closingTime: "23:59",
    amenities: "",
    latitude: "",
    longitude: "",
    isActive: true,
  });

  // ========================================
  // LOAD PARKING
  // ========================================

  useEffect(() => {
    const loadParking =
      async () => {
        try {
          setLoading(true);
          setError("");

          const response =
            await getAdminParkingById(
              id
            );

          if (
            !response.success
          ) {
            setError(
              response.message ||
                "Parking not found."
            );

            return;
          }

          const parking =
            response.parking;

          setFormData({
            name:
              parking.name ||
              "",

            address:
              parking.address ||
              "",

            city:
              parking.city ||
              "",

            description:
              parking.description ||
              "",

            image:
              parking.image ||
              "",

            totalSlots:
              parking.totalSlots ??
              "",

            pricePerHour:
              parking.pricePerHour ??
              "",

            openingTime:
              parking.openingTime ||
              "00:00",

            closingTime:
              parking.closingTime ||
              "23:59",

            amenities:
              Array.isArray(
                parking.amenities
              )
                ? parking.amenities.join(
                    ", "
                  )
                : "",

            latitude:
              parking.latitude ??
              "",

            longitude:
              parking.longitude ??
              "",

            isActive:
              parking.isActive,
          });
        } catch (error) {
          console.error(
            "Load Parking Error:",
            error
          );

          setError(
            error.response?.data
              ?.message ||
              "Unable to load parking."
          );
        } finally {
          setLoading(false);
        }
      };

    loadParking();
  }, [id]);

  // ========================================
  // CHANGE
  // ========================================

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setFormData(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );

    setError("");
  };

  // ========================================
  // SUBMIT
  // ========================================

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        setSaving(true);
        setError("");

        const parkingData = {
          ...formData,

          totalSlots:
            Number(
              formData.totalSlots
            ),

          pricePerHour:
            Number(
              formData.pricePerHour
            ),

          amenities:
            formData.amenities
              .split(",")
              .map(
                (item) =>
                  item.trim()
              )
              .filter(Boolean),
        };

        const response =
          await updateAdminParking(
            id,
            parkingData
          );

        if (!response.success) {
          setError(
            response.message ||
              "Unable to update parking."
          );

          return;
        }

        navigate(
          "/admin/parking"
        );
      } catch (error) {
        console.error(
          "Update Parking Error:",
          error
        );

        setError(
          error.response?.data
            ?.message ||
            "Unable to update parking."
        );
      } finally {
        setSaving(false);
      }
    };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <section className="admin-page">

        <div className="admin-loading-box">
          Loading parking...
        </div>

      </section>
    );
  }

  return (
    <section className="admin-page">

      <div className="admin-page-header">

        <div>
          <button
            type="button"
            className="admin-back-btn"
            onClick={() =>
              navigate(
                "/admin/parking"
              )
            }
          >
            <ArrowLeft
              size={17}
            />

            Back to Parking
          </button>

          <h1>
            Edit Parking
          </h1>

          <p>
            Update parking information
            and availability.
          </p>
        </div>

      </div>

      {error && (
        <div className="admin-error-box">
          {error}
        </div>
      )}

      <form
        className="admin-form-card"
        onSubmit={
          handleSubmit
        }
      >

        <div className="admin-form-grid">

          <div className="admin-form-group">
            <label>
              Parking Name *
            </label>

            <input
              type="text"
              name="name"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label>
              City *
            </label>

            <input
              type="text"
              name="city"
              value={
                formData.city
              }
              onChange={
                handleChange
              }
              required
            />
          </div>

          <div className="admin-form-group full">
            <label>
              Address *
            </label>

            <input
              type="text"
              name="address"
              value={
                formData.address
              }
              onChange={
                handleChange
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label>
              Total Slots *
            </label>

            <input
              type="number"
              min="1"
              name="totalSlots"
              value={
                formData.totalSlots
              }
              onChange={
                handleChange
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label>
              Price Per Hour *
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              name="pricePerHour"
              value={
                formData.pricePerHour
              }
              onChange={
                handleChange
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label>
              Opening Time
            </label>

            <input
              type="time"
              name="openingTime"
              value={
                formData.openingTime
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group">
            <label>
              Closing Time
            </label>

            <input
              type="time"
              name="closingTime"
              value={
                formData.closingTime
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group full">
            <label>
              Image URL
            </label>

            <input
              type="url"
              name="image"
              value={
                formData.image
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group full">
            <label>
              Description
            </label>

            <textarea
              name="description"
              rows="4"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group full">
            <label>
              Amenities
            </label>

            <input
              type="text"
              name="amenities"
              value={
                formData.amenities
              }
              onChange={
                handleChange
              }
              placeholder="CCTV, Security, EV Charging"
            />
          </div>

          <div className="admin-form-group">
            <label>
              Latitude
            </label>

            <input
              type="number"
              step="any"
              name="latitude"
              value={
                formData.latitude
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group">
            <label>
              Longitude
            </label>

            <input
              type="number"
              step="any"
              name="longitude"
              value={
                formData.longitude
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="admin-form-group">
            <label>
              Status
            </label>

            <select
              name="isActive"
              value={
                formData.isActive
                  ? "true"
                  : "false"
              }
              onChange={(e) =>
                setFormData(
                  (previous) => ({
                    ...previous,
                    isActive:
                      e.target
                        .value ===
                      "true",
                  })
                )
              }
            >
              <option value="true">
                Active
              </option>

              <option value="false">
                Inactive
              </option>
            </select>
          </div>

        </div>

        <div className="admin-form-actions">

          <button
            type="button"
            className="admin-secondary-btn"
            onClick={() =>
              navigate(
                "/admin/parking"
              )
            }
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-primary-btn"
            disabled={saving}
          >
            <Save size={17} />

            {saving
              ? "Updating..."
              : "Update Parking"}
          </button>

        </div>

      </form>

    </section>
  );
}

export default EditParking;