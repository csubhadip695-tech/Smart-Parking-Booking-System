import {
  CalendarCheck,
  Car,
  MapPin,
  Clock,
} from "lucide-react";

const bookings = [
  {
    id: "SPB1024",
    parking: "City Center Parking",
    address: "Central Avenue, Kolkata",
    slot: "A-12",
    date: "17 Sep 2026",
    time: "10:00 AM - 01:00 PM",
    amount: 130,
    status: "Confirmed",
  },
  {
    id: "SPB1018",
    parking: "Airport Parking",
    address: "Airport Road, Kolkata",
    slot: "B-08",
    date: "15 Sep 2026",
    time: "08:00 AM - 12:00 PM",
    amount: 250,
    status: "Completed",
  },
];

function MyBookings() {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">BOOKINGS</p>

          <h1>My Bookings</h1>

          <p>
            View and manage your parking reservations.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: "18px",
        }}
      >
        {bookings.map((booking) => (
          <div
            key={booking.id}
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <CalendarCheck size={21} />

                  <strong>{booking.id}</strong>

                  <span className="status confirmed">
                    {booking.status}
                  </span>
                </div>

                <h2>{booking.parking}</h2>

                <p
                  style={{
                    color: "#64748b",
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    marginTop: "8px",
                  }}
                >
                  <MapPin size={16} />
                  {booking.address}
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <small>Total Paid</small>

                <h2>₹{booking.amount}</h2>
              </div>
            </div>

            <hr
              style={{
                margin: "20px 0",
                border: "none",
                borderTop: "1px solid #e5e7eb",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "30px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <small>Parking Slot</small>

                <strong
                  style={{
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  <Car
                    size={16}
                    style={{
                      verticalAlign: "middle",
                      marginRight: "6px",
                    }}
                  />

                  {booking.slot}
                </strong>
              </div>

              <div>
                <small>Date</small>

                <strong
                  style={{
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  {booking.date}
                </strong>
              </div>

              <div>
                <small>Time</small>

                <strong
                  style={{
                    display: "block",
                    marginTop: "5px",
                  }}
                >
                  <Clock
                    size={16}
                    style={{
                      verticalAlign: "middle",
                      marginRight: "6px",
                    }}
                  />

                  {booking.time}
                </strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;