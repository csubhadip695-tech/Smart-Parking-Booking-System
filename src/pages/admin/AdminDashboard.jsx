import {
  useEffect,
  useState,
} from "react";

import {
  Car,
  Users,
  SquareParking,
  CalendarCheck,
  IndianRupee,
  Plus,
  ArrowRight,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import {
  getAdminDashboard,
} from "../../services/adminService";

function AdminDashboard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    totalParking: 0,
    activeParking: 0,
    totalUsers: 0,
    totalAdmins: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  // ========================================
  // LOAD DASHBOARD
  // ========================================

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminDashboard();

      console.log(
        "Admin Dashboard Response:",
        response
      );

      if (response && response.success) {
        const dashboardStats =
          response.stats || {};

        setStats({
          totalParking:
            Number(
              dashboardStats.totalParking
            ) || 0,

          activeParking:
            Number(
              dashboardStats.activeParking
            ) || 0,

          totalUsers:
            Number(
              dashboardStats.totalUsers
            ) || 0,

          totalAdmins:
            Number(
              dashboardStats.totalAdmins
            ) || 0,

          totalBookings:
            Number(
              dashboardStats.totalBookings
            ) || 0,

          totalRevenue:
            Number(
              dashboardStats.totalRevenue
            ) || 0,
        });
      } else {
        setError(
          response?.message ||
            "Unable to load dashboard."
        );
      }
    } catch (error) {
      console.error(
        "Dashboard Error:",
        error
      );

      if (
        error.code === "ECONNABORTED"
      ) {
        setError(
          "Server response timeout. Please make sure the backend server and MongoDB are running."
        );
      } else if (
        error.response?.data?.message
      ) {
        setError(
          error.response.data.message
        );
      } else {
        setError(
          "Unable to load dashboard. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // INITIAL LOAD
  // ========================================

  useEffect(() => {
    loadDashboard();
  }, []);

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          Loading dashboard...
        </div>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <div className="admin-page">

        <div className="admin-page-header">
          <div>
            <h2>
              Dashboard
            </h2>

            <p>
              Smart Parking Management
              Overview
            </p>
          </div>
        </div>

        <div className="admin-error">
          {error}
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={loadDashboard}
        >
          Try Again
        </button>

      </div>
    );
  }

  // ========================================
  // DASHBOARD
  // ========================================

  return (
    <div className="admin-page">

      {/* PAGE HEADER */}

      <div className="admin-page-header">

        <div>
          <h2>
            Dashboard
          </h2>

          <p>
            Monitor your Smart Parking
            system.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() =>
            navigate(
              "/admin/parking/add"
            )
          }
        >
          <Plus size={18} />

          Add Parking
        </button>

      </div>


      {/* STAT CARDS */}

      <div className="admin-stats-grid">

        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <Car size={22} />
          </div>

          <div>
            <span>
              Total Parking
            </span>

            <strong>
              {stats.totalParking}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <SquareParking
              size={22}
            />
          </div>

          <div>
            <span>
              Active Parking
            </span>

            <strong>
              {stats.activeParking}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <Users size={22} />
          </div>

          <div>
            <span>
              Total Users
            </span>

            <strong>
              {stats.totalUsers}
            </strong>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon">
            <CalendarCheck
              size={22}
            />
          </div>

          <div>
            <span>
              Total Bookings
            </span>

            <strong>
              {stats.totalBookings}
            </strong>
          </div>

        </div>

      </div>


      {/* QUICK ACTIONS */}

      <div className="admin-dashboard-grid">

        <div className="admin-dashboard-card">

          <div className="admin-card-header">

            <div>
              <h3>
                Quick Actions
              </h3>

              <p>
                Manage your parking
                system.
              </p>
            </div>

          </div>


          <div className="admin-quick-actions">

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/admin/parking"
                )
              }
            >
              <Car size={19} />

              <span>
                Manage Parking
              </span>

              <ArrowRight
                size={17}
              />
            </button>


            <button
              type="button"
              onClick={() =>
                navigate(
                  "/admin/parking/add"
                )
              }
            >
              <Plus size={19} />

              <span>
                Add New Parking
              </span>

              <ArrowRight
                size={17}
              />
            </button>


            <button
              type="button"
              onClick={() =>
                navigate(
                  "/admin/users"
                )
              }
            >
              <Users size={19} />

              <span>
                Manage Users
              </span>

              <ArrowRight
                size={17}
              />
            </button>

          </div>

        </div>


        {/* SYSTEM STATUS */}

        <div className="admin-dashboard-card">

          <div className="admin-card-header">

            <div>
              <h3>
                System Status
              </h3>

              <p>
                Current system
                information.
              </p>
            </div>

          </div>


          <div className="admin-system-status">

            <div>
              <span>
                Parking System
              </span>

              <strong>
                Online
              </strong>
            </div>

            <div>
              <span>
                Active Locations
              </span>

              <strong>
                {stats.activeParking}
              </strong>
            </div>

            <div>
              <span>
                Registered Users
              </span>

              <strong>
                {stats.totalUsers}
              </strong>
            </div>

            <div>
              <span>
                Revenue
              </span>

              <strong>
                ₹
                {stats.totalRevenue}
              </strong>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;