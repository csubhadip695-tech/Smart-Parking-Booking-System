import {
  useState,
} from "react";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import {
  createAdminParking,
} from "../../services/adminService";

function AddParking() {
  const navigate = useNavigate();

  const [
    loading,
    setLoading,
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
  });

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

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      setError("");

      if (
        !formData.name.trim() ||
        !formData.address.trim() ||
        !formData.city.trim() ||
        !formData.totalSlots ||
        !formData.pricePerHour
      ) {
        setError(
          "Please fill all required fields."
        );

        return;
      }

      try {
        setLoading(true);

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
          await createAdminParking(
            parkingData
          );

        if (!response.success) {
          setError(
            response.message ||
              "Unable to create parking."
          );

          return;
        }

        navigate(
          "/admin/parking"
        );
      } catch (error) {
        console.error(
          "Create Parking Error:",
          error
        );

        setError(
          error.response?.data
            ?.message ||
            "Unable to create parking."
        );
      } finally {
        setLoading(false);
      }
    };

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
            Add Parking
          </h1>

          <p>
            Add a new parking location
            to the system.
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
              placeholder="Enter parking name"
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
              placeholder="Enter city"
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
              placeholder="Enter full address"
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
              placeholder="100"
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
              placeholder="50"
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
              placeholder="https://example.com/parking.jpg"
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
              placeholder="Describe the parking location..."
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

            <small>
              Separate amenities with
              commas.
            </small>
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
              placeholder="22.5726"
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
              placeholder="88.3639"
            />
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
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-primary-btn"
            disabled={loading}
          >
            <Save size={17} />

            {loading
              ? "Saving..."
              : "Save Parking"}
          </button>

        </div>

      </form>

    </section>
  );
}

export default AddParking;