import { useState } from "react";
import { Car, Plus, Trash2, Star, X } from "lucide-react";

function Vehicles() {
  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      type: "Car",
      number: "WB 02 AB 1234",
      brand: "Hyundai",
      model: "i20",
      color: "White",
      isDefault: true,
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    type: "Car",
    number: "",
    brand: "",
    model: "",
    color: "",
    isDefault: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.number ||
      !formData.brand ||
      !formData.model
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newVehicle = {
      id: Date.now(),
      ...formData,
    };

    if (formData.isDefault) {
      setVehicles((prev) => [
        ...prev.map((vehicle) => ({
          ...vehicle,
          isDefault: false,
        })),
        newVehicle,
      ]);
    } else {
      setVehicles((prev) => [...prev, newVehicle]);
    }

    setFormData({
      type: "Car",
      number: "",
      brand: "",
      model: "",
      color: "",
      isDefault: false,
    });

    setShowForm(false);
  };

  const setDefaultVehicle = (id) => {
    setVehicles((prev) =>
      prev.map((vehicle) => ({
        ...vehicle,
        isDefault: vehicle.id === id,
      }))
    );
  };

  const deleteVehicle = (id) => {
    const vehicle = vehicles.find(
      (item) => item.id === id
    );

    if (vehicle?.isDefault && vehicles.length > 1) {
      alert(
        "Please set another vehicle as default before deleting this vehicle."
      );
      return;
    }

    setVehicles((prev) =>
      prev.filter((vehicle) => vehicle.id !== id)
    );
  };

  return (
    <div className="dashboard-page vehicles-page">
      {/* PAGE HEADER */}
      <div className="page-header vehicles-header">
        <div>
          <p className="eyebrow">VEHICLES</p>

          <h1>My Vehicles</h1>

          <p>
            Add and manage the vehicles you use for parking bookings.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Vehicle
        </button>
      </div>

      {/* ADD VEHICLE FORM */}
      {showForm && (
        <div className="vehicle-form-card">
          <div className="vehicle-form-header">
            <div>
              <h2>Add New Vehicle</h2>
              <p>
                Enter your vehicle details below.
              </p>
            </div>

            <button
              type="button"
              className="vehicle-close-btn"
              onClick={() => setShowForm(false)}
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="vehicle-form-grid">
              <div className="form-group">
                <label htmlFor="type">
                  Vehicle Type
                </label>

                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="SUV">SUV</option>
                  <option value="Van">Van</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="number">
                  Registration Number *
                </label>

                <input
                  id="number"
                  name="number"
                  type="text"
                  value={formData.number}
                  onChange={handleChange}
                  placeholder="WB 02 AB 1234"
                />
              </div>

              <div className="form-group">
                <label htmlFor="brand">
                  Brand *
                </label>

                <input
                  id="brand"
                  name="brand"
                  type="text"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="e.g. Hyundai"
                />
              </div>

              <div className="form-group">
                <label htmlFor="model">
                  Model *
                </label>

                <input
                  id="model"
                  name="model"
                  type="text"
                  value={formData.model}
                  onChange={handleChange}
                  placeholder="e.g. i20"
                />
              </div>

              <div className="form-group">
                <label htmlFor="color">
                  Color
                </label>

                <input
                  id="color"
                  name="color"
                  type="text"
                  value={formData.color}
                  onChange={handleChange}
                  placeholder="e.g. White"
                />
              </div>
            </div>

            <label className="default-checkbox">
              <input
                type="checkbox"
                name="isDefault"
                checked={formData.isDefault}
                onChange={handleChange}
              />

              <span>
                Set this vehicle as my default vehicle
              </span>
            </label>

            <div className="vehicle-form-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
              >
                <Plus size={17} />
                Add Vehicle
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VEHICLE LIST */}
      <div className="vehicle-section-heading">
        <div>
          <h2>Your Vehicles</h2>
          <p>
            {vehicles.length} vehicle
            {vehicles.length !== 1 ? "s" : ""} added
          </p>
        </div>
      </div>

      {vehicles.length > 0 ? (
        <div className="vehicles-grid">
          {vehicles.map((vehicle) => (
            <div
              className="vehicle-card"
              key={vehicle.id}
            >
              <div className="vehicle-card-top">
                <div className="vehicle-main-icon">
                  <Car size={25} />
                </div>

                {vehicle.isDefault && (
                  <span className="default-badge">
                    <Star size={12} />
                    Default
                  </span>
                )}
              </div>

              <div className="vehicle-number">
                {vehicle.number}
              </div>

              <h3>
                {vehicle.brand} {vehicle.model}
              </h3>

              <div className="vehicle-details">
                <div>
                  <span>Type</span>
                  <strong>{vehicle.type}</strong>
                </div>

                <div>
                  <span>Color</span>
                  <strong>
                    {vehicle.color || "Not specified"}
                  </strong>
                </div>
              </div>

              <div className="vehicle-actions">
                {!vehicle.isDefault && (
                  <button
                    type="button"
                    className="vehicle-default-btn"
                    onClick={() =>
                      setDefaultVehicle(vehicle.id)
                    }
                  >
                    <Star size={15} />
                    Set Default
                  </button>
                )}

                <button
                  type="button"
                  className="vehicle-delete-btn"
                  onClick={() =>
                    deleteVehicle(vehicle.id)
                  }
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-vehicles">
          <div className="empty-vehicle-icon">
            <Car size={35} />
          </div>

          <h2>No vehicles added</h2>

          <p>
            Add your vehicle to make parking bookings faster.
          </p>

          <button
            type="button"
            className="primary-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={17} />
            Add Your Vehicle
          </button>
        </div>
      )}
    </div>
  );
}

export default Vehicles;