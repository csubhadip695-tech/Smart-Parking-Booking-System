import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Clock,
  Car,
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const bookingData = location.state;

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  if (!bookingData) {
    return (
      <div className="dashboard-page">
        <h1>Booking information not found</h1>

        <button
          className="primary-btn"
          onClick={() => navigate("/parking")}
          style={{ marginTop: "20px" }}
        >
          Back to Parking
        </button>
      </div>
    );
  }

  const {
    parking,
    date,
    startTime,
    endTime,
    selectedSlot,
  } = bookingData;

  const calculateHours = () => {
    if (!startTime || !endTime) return 1;

    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);

    const start = startHour * 60 + startMinute;
    const end = endHour * 60 + endMinute;

    const difference = end - start;

    if (difference <= 0) return 1;

    return Math.ceil(difference / 60);
  };

  const hours = calculateHours();
  const parkingAmount = parking.price * hours;
  const serviceFee = 10;
  const totalAmount = parkingAmount + serviceFee;

  const handlePayment = () => {
    setProcessing(true);

    setTimeout(() => {
      const bookingId = `SPB${Date.now().toString().slice(-6)}`;

      navigate(`/booking-success/${bookingId}`, {
        state: {
          bookingId,
          parking,
          date,
          startTime,
          endTime,
          selectedSlot,
          hours,
          totalAmount,
          paymentMethod,
        },
      });
    }, 1200);
  };

  return (
    <div className="dashboard-page">
      <button
        className="secondary-btn"
        onClick={() => navigate(-1)}
        style={{ marginBottom: "20px" }}
      >
        <ArrowLeft size={17} />
        Back
      </button>

      <div className="page-header">
        <div>
          <p className="eyebrow">BOOKING</p>
          <h1>Complete Your Booking</h1>
          <p>Review your booking details and complete payment.</p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(300px, 0.8fr)",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* LEFT */}
        <div>
          <div
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "24px",
              marginBottom: "20px",
            }}
          >
            <h2 style={{ marginBottom: "20px" }}>
              Booking Summary
            </h2>

            <div
              style={{
                display: "grid",
                gap: "18px",
              }}
            >
              <div style={{ display: "flex", gap: "14px" }}>
                <MapPin size={20} />

                <div>
                  <small>Parking Location</small>
                  <strong style={{ display: "block" }}>
                    {parking.name}
                  </strong>
                  <span>{parking.address}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px" }}>
                <CalendarDays size={20} />

                <div>
                  <small>Date</small>
                  <strong style={{ display: "block" }}>
                    {date}
                  </strong>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px" }}>
                <Clock size={20} />

                <div>
                  <small>Parking Time</small>
                  <strong style={{ display: "block" }}>
                    {startTime} - {endTime}
                  </strong>
                  <span>{hours} hour(s)</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px" }}>
                <Car size={20} />

                <div>
                  <small>Selected Slot</small>
                  <strong style={{ display: "block" }}>
                    {selectedSlot}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* PAYMENT */}
          <div
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "24px",
            }}
          >
            <h2 style={{ marginBottom: "8px" }}>
              <CreditCard
                size={21}
                style={{
                  verticalAlign: "middle",
                  marginRight: "8px",
                }}
              />
              Payment
            </h2>

            <p
              style={{
                color: "#64748b",
                marginBottom: "20px",
              }}
            >
              Choose your preferred payment method.
            </p>

            <div
              style={{
                display: "grid",
                gap: "12px",
              }}
            >
              <button
                onClick={() => setPaymentMethod("card")}
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border:
                    paymentMethod === "card"
                      ? "2px solid #111827"
                      : "1px solid #d1d5db",
                  background:
                    paymentMethod === "card"
                      ? "#f8fafc"
                      : "#fff",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <strong>💳 Credit / Debit Card</strong>
                <span
                  style={{
                    display: "block",
                    color: "#64748b",
                    marginTop: "4px",
                  }}
                >
                  Pay securely using your card
                </span>
              </button>

              <button
                onClick={() => setPaymentMethod("upi")}
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border:
                    paymentMethod === "upi"
                      ? "2px solid #111827"
                      : "1px solid #d1d5db",
                  background:
                    paymentMethod === "upi"
                      ? "#f8fafc"
                      : "#fff",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <strong>📱 UPI</strong>
                <span
                  style={{
                    display: "block",
                    color: "#64748b",
                    marginTop: "4px",
                  }}
                >
                  Pay using UPI
                </span>
              </button>

              <button
                onClick={() => setPaymentMethod("wallet")}
                style={{
                  padding: "16px",
                  borderRadius: "12px",
                  border:
                    paymentMethod === "wallet"
                      ? "2px solid #111827"
                      : "1px solid #d1d5db",
                  background:
                    paymentMethod === "wallet"
                      ? "#f8fafc"
                      : "#fff",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <strong>👛 Wallet</strong>
                <span
                  style={{
                    display: "block",
                    color: "#64748b",
                    marginTop: "4px",
                  }}
                >
                  Pay using digital wallet
                </span>
              </button>
            </div>

            <div
              style={{
                marginTop: "20px",
                padding: "14px",
                background: "#f8fafc",
                borderRadius: "10px",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              <ShieldCheck size={19} />
              <span>
                Your payment information is securely protected.
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "18px",
            padding: "24px",
            position: "sticky",
            top: "90px",
          }}
        >
          <h2>Price Details</h2>

          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>
                Parking ({hours} hr)
              </span>
              <strong>₹{parkingAmount}</strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Service Fee</span>
              <strong>₹{serviceFee}</strong>
            </div>

            <hr />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "20px",
              }}
            >
              <strong>Total</strong>
              <strong>₹{totalAmount}</strong>
            </div>
          </div>

          <button
            className="primary-btn"
            onClick={handlePayment}
            disabled={processing}
            style={{
              width: "100%",
              justifyContent: "center",
              marginTop: "24px",
            }}
          >
            {processing ? (
              <>
                <CheckCircle2 size={18} />
                Processing...
              </>
            ) : (
              <>
                Pay ₹{totalAmount}
                <CreditCard size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;