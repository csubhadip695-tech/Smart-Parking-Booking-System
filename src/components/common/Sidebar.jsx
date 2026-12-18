import {
  LayoutDashboard,
  MapPin,
  CalendarCheck,
  User,
  Car,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Find Parking",
    path: "/parking",
    icon: MapPin,
  },
  {
    name: "My Bookings",
    path: "/my-bookings",
    icon: CalendarCheck,
  },
  {
    name: "My Vehicles",
    path: "/vehicles",
    icon: Car,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: User,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Sidebar() {
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("smartparkAuth");
    localStorage.removeItem("smartparkCurrentUser");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        ☰
      </button>

      <aside
        className={`sidebar ${
          collapsed ? "collapsed" : ""
        } ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        <div className="sidebar-logo">
          <div className="logo-mark">
            SP
          </div>

          {!collapsed && (
            <div>
              <strong>SmartPark</strong>
              <span>Parking System</span>
            </div>
          )}

          <button
            className="mobile-close"
            onClick={() =>
              setMobileOpen(false)
            }
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">
            {!collapsed && "MAIN MENU"}
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={({ isActive }) =>
                  `sidebar-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon size={20} />

                {!collapsed && (
                  <span>{item.name}</span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          {!collapsed && (
            <NavLink
              to="/help"
              className="sidebar-help"
              onClick={() =>
                setMobileOpen(false)
              }
            >
              <div className="help-question-icon">
                ?
              </div>

              <div>
                <strong>Need help?</strong>
                <span>
                  Contact support
                </span>
              </div>
            </NavLink>
          )}

          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={19} />

            {!collapsed && (
              <span>Logout</span>
            )}
          </button>
        </div>

        <button
          className="collapse-btn"
          onClick={() =>
            setCollapsed(!collapsed)
          }
          aria-label="Collapse sidebar"
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </aside>
    </>
  );
}

export default Sidebar;