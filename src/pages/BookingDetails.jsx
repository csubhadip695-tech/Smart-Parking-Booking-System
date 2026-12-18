import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Car,
  MapPin,
  CalendarDays,
  Clock3,
  CreditCard,
  CheckCircle2,
  QrCode,
} from "lucide-react";

function BookingDetails() {
  const { id } = useParams();

  const booking = {
    id: id || "SPB1024",
    location: "City Center Parking",
    address: "12 Park Street, Kolkata",
    slot: "A-12",
    date: "17 Sep 2026",
    time: "10:00 AM - 01:00 PM",
    vehicle: "Hyundai i20",
    vehicleNumber: "WB 02 AB 1234",
    amount: "₹150",
    payment: "Paid",
    status: "Confirmed",
  };

  return (
    <div className="dashboard-page booking-details-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <p className="eyebrow">BOOKING DETAILS</p>
          <h1>Booking Details</h1>
          <p>View your parking reservation information.</p>
        </div>

        <Link to="/my-bookings" className="secondary-btn">
          <ArrowLeft size={17} />
          Back to Bookings
        </Link>
      </div>

      {/* Status */}
      <div className="booking-details-status">
        <div className="booking-status-icon">
          <CheckCircle2 size={25} />
        </div>

        <div>
          <span>Booking Status</span>
          <strong>{booking.status}</strong>
        </div>

        <div className="booking-number">
          <span>Booking ID</span>
          <strong>#{booking.id}</strong>
        </div>
      </div>

      <div className="booking-details-grid">

        {/* Main Details */}
        <section className="booking-detail-card">

          <div className="detail-card-header">
            <div>
              <h2>{booking.location}</h2>
              <p>
                <MapPin size={14} />
                {booking.address}
              </p>
            </div>

            <div className="parking-detail-icon">
              <MapPin size={21} />
            </div>
          </div>

          <div className="detail-divider"></div>

          {/* Date & Time */}
          <div className="detail-info-grid">

            <div className="detail-info-item">
              <div className="detail-info-icon">
                <CalendarDays size={18} />
              </div>

              <div>
                <span>Date</span>
                <strong>{booking.date}</strong>
              </div>
            </div>

            <div className="detail-info-item">
              <div className="detail-info-icon">
                <Clock3 size={18} />
              </div>

              <div>
                <span>Parking Time</span>
                <strong>{booking.time}</strong>
              </div>
            </div>

            <div className="detail-info-item">
              <div className="detail-info-icon">
                <MapPin size={18} />
              </div>

              <div>
                <span>Parking Slot</span>
                <strong>{booking.slot}</strong>
              </div>
            </div>

            <div className="detail-info-item">
              <div className="detail-info-icon">
                <Car size={18} />
              </div>

              <div>
                <span>Vehicle</span>
                <strong>{booking.vehicle}</strong>
              </div>
            </div>

          </div>

          <div className="detail-divider"></div>

          {/* Vehicle */}
          <div className="vehicle-booking-info">
            <div className="vehicle-booking-icon">
              <Car size={22} />
            </div>

            <div>
              <span>Vehicle Registration</span>
              <strong>{booking.vehicleNumber}</strong>
            </div>
          </div>

        </section>

        {/* Right Side */}
        <aside className="booking-details-side">

          {/* QR */}
          <div className="qr-booking-card">
            <div className="qr-header">
              <div>
                <h3>Parking QR</h3>
                <p>Show this QR at the parking entrance.</p>
              </div>

              <QrCode size={20} />
            </div>

            <div className="fake-qr">
              <div className="qr-pattern">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <strong className="qr-id">
              #{booking.id}
            </strong>
          </div>

          {/* Payment */}
          <div className="payment-detail-card">
            <div className="payment-header">
              <div>
                <h3>Payment</h3>
                <p>Booking payment information</p>
              </div>

              <CreditCard size={20} />
            </div>

            <div className="payment-row">
              <span>Parking Fee</span>
              <strong>{booking.amount}</strong>
            </div>

            <div className="payment-row">
              <span>Payment Status</span>
              <strong className="paid-status">
                {booking.payment}
              </strong>
            </div>

            <div className="payment-total">
              <span>Total Paid</span>
              <strong>{booking.amount}</strong>
            </div>
          </div>

        </aside>
      </div>
    </div>
  );
}

export default BookingDetails;