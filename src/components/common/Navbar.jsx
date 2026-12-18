import {
  Bell,
  Search,
  CheckCircle2,
  CalendarCheck,
  AlertCircle,
} from "lucide-react";

import { useEffect, useState } from "react";

const notifications = [
  {
    id: 1,
    type: "success",
    title: "Booking Confirmed",
    message:
      "Your parking booking has been confirmed successfully.",
    time: "5 min ago",
  },
  {
    id: 2,
    type: "booking",
    title: "Parking Reminder",
    message:
      "Your parking slot booking starts in 30 minutes.",
    time: "25 min ago",
  },
  {
    id: 3,
    type: "alert",
    title: "Booking Update",
    message:
      "Your parking booking details have been updated.",
    time: "1 hour ago",
  },
];

function Navbar() {
  const [notificationOpen, setNotificationOpen] =
    useState(false);

  const [items, setItems] =
    useState(notifications);

  const [user, setUser] = useState({
    name: "User",
    email: "",
  });

  useEffect(() => {
    const loadUser = () => {
      const savedUser =
        localStorage.getItem(
          "smartparkCurrentUser"
        );

      if (savedUser) {
        const parsedUser =
          JSON.parse(savedUser);

        setUser(parsedUser);
        return;
      }

      const registeredUser =
        localStorage.getItem(
          "smartparkRegisteredUser"
        );

      if (registeredUser) {
        const parsedUser =
          JSON.parse(registeredUser);

        setUser({
          name: parsedUser.name,
          email: parsedUser.email,
        });
      }
    };

    loadUser();

    // Profile update hole Navbar-o update hobe
    window.addEventListener(
      "storage",
      loadUser
    );

    window.addEventListener(
      "profileUpdated",
      loadUser
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadUser
      );

      window.removeEventListener(
        "profileUpdated",
        loadUser
      );
    };
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const markAllRead = () => {
    setItems([]);
  };

  return (
    <header className="top-navbar">
      <div className="nav-left">
        <div className="mobile-logo">
          <span>SP</span>
          SmartPark
        </div>

        <div className="nav-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search parking..."
          />
        </div>
      </div>

      <div className="nav-actions">
        <div className="notification-wrapper">
          <button
            className="icon-btn"
            onClick={() =>
              setNotificationOpen(
                !notificationOpen
              )
            }
            aria-label="Notifications"
          >
            <Bell size={20} />

            {items.length > 0 && (
              <span className="notification-dot" />
            )}
          </button>

          {notificationOpen && (
            <div className="notification-panel">
              <div className="notification-header">
                <div>
                  <h3>Notifications</h3>

                  <span>
                    {items.length} unread
                  </span>
                </div>

                <button
                  type="button"
                  onClick={markAllRead}
                >
                  Mark all read
                </button>
              </div>

              <div className="notification-list">
                {items.length === 0 ? (
                  <div className="notification-empty">
                    <Bell size={25} />

                    <strong>
                      No new notifications
                    </strong>

                    <span>
                      You're all caught up.
                    </span>
                  </div>
                ) : (
                  items.map((notification) => {
                    let Icon = AlertCircle;

                    if (
                      notification.type ===
                      "success"
                    ) {
                      Icon = CheckCircle2;
                    }

                    if (
                      notification.type ===
                      "booking"
                    ) {
                      Icon = CalendarCheck;
                    }

                    return (
                      <div
                        className="notification-item"
                        key={notification.id}
                      >
                        <div className="notification-icon">
                          <Icon size={17} />
                        </div>

                        <div className="notification-content">
                          <strong>
                            {notification.title}
                          </strong>

                          <p>
                            {notification.message}
                          </p>

                          <span>
                            {notification.time}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="notification-footer">
                <button
                  type="button"
                  onClick={() =>
                    setNotificationOpen(false)
                  }
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic User Information */}
        <div className="user-mini">
          <div className="avatar">
            {getInitials(user.name)}
          </div>

          <div className="user-info">
            <strong>
              {user.name || "User"}
            </strong>

            <span>User</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;