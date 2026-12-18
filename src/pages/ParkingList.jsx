import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const parkingPlaces = [
  {
    id: "1",
    name: "City Center Parking",
    address: "Central Avenue, Kolkata",
    distance: "0.8 km",
    available: 18,
    total: 50,
    price: 40,
  },
  {
    id: "2",
    name: "Airport Parking",
    address: "Airport Road, Kolkata",
    distance: "2.4 km",
    available: 32,
    total: 80,
    price: 60,
  },
  {
    id: "3",
    name: "Mall Parking",
    address: "Park Street, Kolkata",
    distance: "1.5 km",
    available: 12,
    total: 40,
    price: 50,
  },
  {
    id: "4",
    name: "Railway Station Parking",
    address: "Station Road, Kolkata",
    distance: "3.1 km",
    available: 7,
    total: 30,
    price: 35,
  },
  {
    id: "5",
    name: "Business Hub Parking",
    address: "Sector V, Kolkata",
    distance: "4.2 km",
    available: 25,
    total: 60,
    price: 45,
  },
  {
    id: "6",
    name: "Hospital Parking",
    address: "EM Bypass, Kolkata",
    distance: "5.0 km",
    available: 4,
    total: 25,
    price: 30,
  },
];

function ParkingList() {
  const [search, setSearch] = useState("");
  const [availability, setAvailability] = useState("all");
  const [maxPrice, setMaxPrice] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredParking = useMemo(() => {
    return parkingPlaces.filter((parking) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        parking.name.toLowerCase().includes(searchText) ||
        parking.address.toLowerCase().includes(searchText);

      let matchesAvailability = true;

      if (availability === "available") {
        matchesAvailability = parking.available > 0;
      }

      if (availability === "limited") {
        matchesAvailability =
          parking.available > 0 && parking.available <= 10;
      }

      const matchesPrice =
        maxPrice === "all" ||
        parking.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesAvailability &&
        matchesPrice
      );
    });
  }, [search, availability, maxPrice]);

  const clearFilters = () => {
    setSearch("");
    setAvailability("all");
    setMaxPrice("all");
  };

  const hasFilters =
    search.trim() !== "" ||
    availability !== "all" ||
    maxPrice !== "all";

  return (
    <div className="dashboard-page">
      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <p className="eyebrow">SMART PARKING</p>

          <h1>Find Parking</h1>

          <p>
            Search and book an available parking space.
          </p>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="parking-search-section">
        <div className="parking-search-box">
          <span className="search-symbol">⌕</span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search parking name or location..."
          />

          {search && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <button
          type="button"
          className="filter-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          ☷
          <span>Filters</span>
        </button>
      </div>

      {/* FILTER PANEL */}
      {showFilters && (
        <div className="parking-filter-panel">
          <div className="filter-group">
            <label htmlFor="availability">
              Availability
            </label>

            <select
              id="availability"
              value={availability}
              onChange={(e) =>
                setAvailability(e.target.value)
              }
            >
              <option value="all">All Parking</option>
              <option value="available">Available</option>
              <option value="limited">
                Limited Availability
              </option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="maxPrice">
              Maximum Price / Hour
            </label>

            <select
              id="maxPrice"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(e.target.value)
              }
            >
              <option value="all">Any Price</option>
              <option value="30">₹30 / hour</option>
              <option value="40">₹40 / hour</option>
              <option value="50">₹50 / hour</option>
              <option value="60">₹60 / hour</option>
            </select>
          </div>

          {hasFilters && (
            <button
              type="button"
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              × Clear Filters
            </button>
          )}
        </div>
      )}

      {/* RESULT COUNT */}
      <div className="parking-result-header">
        <div>
          <strong>
            {filteredParking.length} Parking
            {filteredParking.length !== 1 ? "s" : ""}
          </strong>

          <span>
            {" "}
            available for your search
          </span>
        </div>

        {hasFilters && (
          <button
            type="button"
            className="text-btn"
            onClick={clearFilters}
          >
            Clear all
          </button>
        )}
      </div>

      {/* PARKING CARDS */}
      {filteredParking.length > 0 ? (
        <div className="parking-grid">
          {filteredParking.map((parking) => {
            const isLimited =
              parking.available <= 10;

            return (
              <div
                className="parking-card"
                key={parking.id}
              >
                {/* ICON */}
                <div className="parking-icon">
                  🚗
                </div>

                {/* NAME */}
                <h2>{parking.name}</h2>

                {/* LOCATION */}
                <p className="parking-location">
                  <span>📍</span>
                  {parking.address}
                </p>

                {/* DISTANCE */}
                <p className="parking-location">
                  <span>🕒</span>
                  {parking.distance} away
                </p>

                {/* INFO */}
                <div className="parking-info">
                  <div>
                    <small>Available</small>

                    <strong
                      className={
                        isLimited
                          ? "limited-slots"
                          : ""
                      }
                    >
                      {parking.available}/
                      {parking.total}
                    </strong>
                  </div>

                  <div>
                    <small>
                      Starting from
                    </small>

                    <strong>
                      ₹{parking.price}/hr
                    </strong>
                  </div>
                </div>

                {/* STATUS */}
                <div className="parking-availability">
                  <span
                    className={
                      isLimited
                        ? "availability-dot limited"
                        : "availability-dot"
                    }
                  />

                  {isLimited
                    ? "Limited availability"
                    : "Slots available"}
                </div>

                {/* BUTTON */}
                <Link
                  to={`/parking/${parking.id}`}
                  className="primary-btn parking-btn"
                >
                  View Parking
                  <span>→</span>
                </Link>
              </div>
            );
          })}
        </div>
      ) : (
        /* NO RESULT */
        <div className="no-parking">
          <div className="no-parking-icon">
            🚗
          </div>

          <h2>No parking found</h2>

          <p>
            Try changing your search or filters.
          </p>

          <button
            type="button"
            className="primary-btn"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default ParkingList;