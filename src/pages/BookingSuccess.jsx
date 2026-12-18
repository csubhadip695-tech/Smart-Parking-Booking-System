import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, MapPin, CalendarDays, Clock, Car } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

function BookingSuccess() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  if (!booking) {
    return (
      <div className="dashboard-page">
        <h1>Booking not found</h1>

        <button
          className="primary-btn"
          onClick={() => navigate("/dashboard")}
          style={{ marginTop: "20px" }}
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div
      className="dashboard-page"
      style={{
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "20px",
          padding: "35px",
          textAlign: "center",
        }}
      >
        <CheckCircle2
          size={65}
          strokeWidth={1.5}
          style={{ marginBottom: "15px" }}
        />

        <p className="eyebrow">PAYMENT SUCCESSFUL</p>

        <h1>Booking Confirmed!</h1>

        <p style={{ color: "#64748b" }}>
          Your parking space has been successfully reserved.
        </p>

        <div
          style={{
            margin: "30px auto",
            padding: "20px",
            maxWidth: "300px",
            border: "1px dashed #cbd5e1",
            borderRadius: "16px",
          }}
        >
          <p
            style={{
              marginBottom: "8px",
              color: "#64748b",
            }}
          >
            Booking ID
          </p>

          <h2>{id}</h2>

          <div style={{ marginTop: "20px" }}>
            <QRCodeCanvas
              value={`SmartPark Booking ID: ${id}`}
              size={180}
            />
          </div>

          <p
            style={{
              marginTop: "12px",
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            Show this QR code at the parking entrance.
          </p>
        </div>

        <div
          style={{
            textAlign: "left",
            background: "#f8fafc",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Booking Details
          </h2>

          <div
            style={{
              display: "grid",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "12px" }}>
              <MapPin size={19} />
              <div>
                <small>Parking</small>
                <strong style={{ display: "block" }}>
                  {booking.parking.name}
                </strong>
                <span>{booking.parking.address}</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <CalendarDays size={19} />
              <div>
                <small>Date</small>
                <strong style={{ display: "block" }}>
                  {booking.date}
                </strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <Clock size={19} />
              <div>
                <small>Time</small>
                <strong style={{ display: "block" }}>
                  {booking.startTime} - {booking.endTime}
                </strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <Car size={19} />
              <div>
                <small>Parking Slot</small>
                <strong style={{ display: "block" }}>
                  {booking.selectedSlot}
                </strong>
              </div>
            </div>
          </div>

          <hr style={{ margin: "22px 0" }} />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <strong>Total Paid</strong>
            <strong>₹{booking.totalAmount}</strong>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: "25px",
          }}
        >
          <button
            className="secondary-btn"
            onClick={() => navigate("/my-bookings")}
          >
            My Bookings
          </button>

          <button
            className="primary-btn"
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;