import {
  Car,
  CalendarCheck,
  Clock3,
  MapPin,
  ArrowRight,
  ParkingSquare,
} from "lucide-react";

import { Link } from "react-router-dom";

const stats = [
  {
    title: "Active Bookings",
    value: "02",
    icon: CalendarCheck,
    description: "Currently active",
  },
  {
    title: "Total Bookings",
    value: "12",
    icon: Car,
    description: "All time bookings",
  },
  {
    title: "Hours Parked",
    value: "38",
    icon: Clock3,
    description: "Total parking time",
  },
];

const recentBookings = [
  {
    id: "#SPB1024",
    location: "City Center Parking",
    slot: "A-12",
    date: "17 Sep 2026",
    time: "10:00 AM - 01:00 PM",
    status: "Confirmed",
  },
  {
    id: "#SPB1018",
    location: "Airport Parking",
    slot: "B-08",
    date: "15 Sep 2026",
    time: "08:00 AM - 12:00 PM",
    status: "Completed",
  },
];

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">SMART PARKING</p>
          <h1>Welcome back 👋</h1>
          <p>
            Manage your parking bookings from one place.
          </p>
        </div>

        <Link to="/parking" className="primary-btn">
          <ParkingSquare size={18} />
          Find Parking
        </Link>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-icon">
                <Icon size={22} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <span>{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      <section className="quick-search">
        <div>
          <div className="search-icon">
            <MapPin size={22} />
          </div>

          <div>
            <h2>Find a parking spot</h2>
            <p>
              Search available parking spaces near your destination.
            </p>
          </div>
        </div>

        <Link to="/parking" className="secondary-btn">
          Search Parking
          <ArrowRight size={17} />
        </Link>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Recent Bookings</h2>
            <p>Your latest parking reservations</p>
          </div>

          <Link to="/my-bookings">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="booking-list">
          {recentBookings.map((booking) => (
            <div className="booking-row" key={booking.id}>
              <div className="booking-main">
                <div className="booking-car">
                  <Car size={21} />
                </div>

                <div>
                  <h3>{booking.location}</h3>
                  <p>
                    {booking.date} · {booking.time}
                  </p>
                </div>
              </div>

              <div className="booking-slot">
                <span>Slot</span>
                <strong>{booking.slot}</strong>
              </div>

              <div>
                <span className="status confirmed">
                  {booking.status}
                </span>
              </div>

              <strong className="booking-id">
                {booking.id}
              </strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;