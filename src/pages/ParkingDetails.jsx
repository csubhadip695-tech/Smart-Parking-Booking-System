import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Car,
  Clock,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const parkingData = {
  1: {
    name: "City Center Parking",
    address: "Central Avenue, Kolkata",
    price: 40,
    totalSlots: 50,
    availableSlots: 18,
  },
  2: {
    name: "Airport Parking",
    address: "Airport Road, Kolkata",
    price: 60,
    totalSlots: 80,
    availableSlots: 32,
  },
  3: {
    name: "Mall Parking",
    address: "Park Street, Kolkata",
    price: 50,
    totalSlots: 40,
    availableSlots: 12,
  },
};

const slots = [
  { id: "A-01", status: "available" },
  { id: "A-02", status: "available" },
  { id: "A-03", status: "booked" },
  { id: "A-04", status: "available" },
  { id: "A-05", status: "available" },
  { id: "A-06", status: "booked" },
  { id: "A-07", status: "available" },
  { id: "A-08", status: "available" },
  { id: "A-09", status: "available" },
  { id: "A-10", status: "booked" },
  { id: "A-11", status: "available" },
  { id: "A-12", status: "available" },
];

function ParkingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const parking = parkingData[id] || parkingData[1];

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const handleContinue = () => {
    if (!date || !startTime || !endTime || !selectedSlot) {
      alert("Please select date, time and parking slot.");
      return;
    }

    navigate(`/booking/${id}`, {
      state: {
        parking,
        date,
        startTime,
        endTime,
        selectedSlot,
      },
    });
  };

  return (
    <div className="dashboard-page">
      <button
        onClick={() => navigate("/parking")}
        className="secondary-btn"
        style={{ marginBottom: "20px" }}
      >
        <ArrowLeft size={17} />
        Back to Parking
      </button>

      <div className="page-header">
        <div>
          <p className="eyebrow">PARKING DETAILS</p>
          <h1>{parking.name}</h1>
          <p>{parking.address}</p>
        </div>
      </div>

      {/* Parking Information */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          <div>
            <MapPin size={20} />
            <p>Location</p>
            <strong>{parking.address}</strong>
          </div>

          <div>
            <Car size={20} />
            <p>Available Slots</p>
            <strong>
              {parking.availableSlots} / {parking.totalSlots}
            </strong>
          </div>

          <div>
            <Clock size={20} />
            <p>Parking Rate</p>
            <strong>₹{parking.price} / hour</strong>
          </div>
        </div>
      </div>

      {/* Date & Time */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          <CalendarDays
            size={21}
            style={{ verticalAlign: "middle", marginRight: "8px" }}
          />
          Select Date & Time
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "18px",
          }}
        >
          <label>
            <span>Date</span>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </label>

          <label>
            <span>Start Time</span>

            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </label>

          <label>
            <span>End Time</span>

            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "10px",
              }}
            />
          </label>
        </div>
      </div>

      {/* Slot Selection */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        <h2>Select Parking Slot</h2>

        <p style={{ color: "#64748b", marginBottom: "20px" }}>
          Choose an available slot for your booking.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
            gap: "12px",
            maxWidth: "700px",
          }}
        >
          {slots.map((slot) => {
            const isSelected = selectedSlot === slot.id;
            const isBooked = slot.status === "booked";

            return (
              <button
                key={slot.id}
                disabled={isBooked}
                onClick={() => setSelectedSlot(slot.id)}
                style={{
                  padding: "16px 10px",
                  borderRadius: "12px",
                  border: isSelected
                    ? "2px solid #111827"
                    : "1px solid #d1d5db",
                  background: isBooked
                    ? "#f1f5f9"
                    : isSelected
                    ? "#111827"
                    : "#fff",
                  color: isSelected
                    ? "#fff"
                    : isBooked
                    ? "#94a3b8"
                    : "#111827",
                  cursor: isBooked ? "not-allowed" : "pointer",
                  fontWeight: "600",
                }}
              >
                {slot.id}
                <small
                  style={{
                    display: "block",
                    marginTop: "4px",
                    fontWeight: "400",
                  }}
                >
                  {isBooked ? "Booked" : "Available"}
                </small>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: "24px" }}>
          <button onClick={handleContinue} className="primary-btn">
            Continue to Booking
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ParkingDetails;