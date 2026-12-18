import {
  LayoutDashboard,
  Car,
  SquareParking,
  CalendarCheck,
  Users,
  BarChart3,
  LogOut,
  X,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

function AdminSidebar({
  mobileOpen,
  setMobileOpen,
}) {
  const navigate = useNavigate();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Parking",
      path: "/admin/parking",
      icon: Car,
    },
    {
      label: "Slots",
      path: "/admin/slots",
      icon: SquareParking,
    },
    {
      label: "Bookings",
      path: "/admin/bookings",
      icon: CalendarCheck,
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      label: "Reports",
      path: "/admin/reports",
      icon: BarChart3,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem(
      "smartparkAdminToken"
    );

    localStorage.removeItem(
      "smartparkAdminUser"
    );

    setMobileOpen?.(false);

    navigate("/login", {
      replace: true,
    });
  };

  const handleNavigation = () => {
    setMobileOpen?.(false);
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() =>
            setMobileOpen(false)
          }
        />
      )}

      <aside
        className={`admin-sidebar ${
          mobileOpen
            ? "mobile-open"
            : ""
        }`}
      >

        {/* BRAND */}

        <div className="admin-sidebar-brand">

          <div className="admin-brand-icon">
            <Car size={23} />
          </div>

          <div className="admin-brand-text">
            <h2>
              SmartPark
            </h2>

            <span>
              Admin Panel
            </span>
          </div>

          <button
            type="button"
            className="admin-mobile-close"
            onClick={() =>
              setMobileOpen(false)
            }
          >
            <X size={21} />
          </button>

        </div>

        {/* NAVIGATION */}

        <div className="admin-nav-label">
          MAIN MENU
        </div>

        <nav className="admin-nav">

          {menuItems.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <NavLink
                  key={
                    item.path
                  }
                  to={
                    item.path
                  }
                  onClick={
                    handleNavigation
                  }
                  className={({
                    isActive,
                  }) =>
                    `admin-nav-link ${
                      isActive
                        ? "active"
                        : ""
                    }`
                  }
                >
                  <Icon size={19} />

                  <span>
                    {
                      item.label
                    }
                  </span>
                </NavLink>
              );
            }
          )}

        </nav>

        {/* BOTTOM */}

        <div className="admin-sidebar-bottom">

          <div className="admin-sidebar-help">
            <div className="admin-help-dot"></div>

            <div>
              <strong>
                System Online
              </strong>

              <span>
                Everything is working
              </span>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={
              handleLogout
            }
          >
            <LogOut size={18} />

            <span>
              Logout
            </span>
          </button>

        </div>

      </aside>
    </>
  );
}

export default AdminSidebar;