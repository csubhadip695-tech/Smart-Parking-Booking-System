import { useState } from "react";

import {
  Bell,
  ShieldCheck,
  Menu,
  CalendarCheck,
  Car,
  Users,
  X,
} from "lucide-react";

function AdminTopbar({
  onMenuClick,
}) {
  const [
    notificationOpen,
    setNotificationOpen,
  ] = useState(false);

  let admin = null;

  try {
    const savedAdmin =
      localStorage.getItem(
        "smartparkAdminUser"
      );

    if (savedAdmin) {
      admin =
        JSON.parse(savedAdmin);
    }
  } catch {
    admin = null;
  }

  const adminName =
    admin?.name ||
    "Administrator";

  const initials =
    adminName
      .split(" ")
      .map(
        (word) =>
          word.charAt(0)
      )
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const notifications = [
    {
      id: 1,
      icon: CalendarCheck,
      title: "Booking System",
      message:
        "Booking management is ready.",
    },
    {
      id: 2,
      icon: Car,
      title: "Parking",
      message:
        "Manage your parking locations.",
    },
    {
      id: 3,
      icon: Users,
      title: "Users",
      message:
        "User management is available.",
    },
  ];

  return (
    <header className="admin-topbar">

      <button
        type="button"
        className="admin-mobile-menu"
        onClick={onMenuClick}
      >
        <Menu size={22} />
      </button>

      <div className="admin-topbar-info">
        <h1>
          Admin Panel
        </h1>

        <p>
          Smart Parking Management
          System
        </p>
      </div>

      <div className="admin-topbar-actions">

        <div className="admin-notification-wrapper">

          <button
            type="button"
            className="admin-notification-btn"
            onClick={() =>
              setNotificationOpen(
                !notificationOpen
              )
            }
            aria-label="Notifications"
          >
            <Bell size={20} />

            <span className="notification-dot"></span>
          </button>

          {notificationOpen && (
            <div className="admin-notification-dropdown">

              <div className="notification-header">
                <div>
                  <strong>
                    Notifications
                  </strong>

                  <span>
                    Recent system updates
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotificationOpen(
                      false
                    )
                  }
                >
                  <X size={17} />
                </button>
              </div>

              <div className="notification-list">

                {notifications.map(
                  (notification) => {
                    const Icon =
                      notification.icon;

                    return (
                      <div
                        key={
                          notification.id
                        }
                        className="notification-item"
                      >
                        <div className="notification-icon">
                          <Icon
                            size={17}
                          />
                        </div>

                        <div>
                          <strong>
                            {
                              notification.title
                            }
                          </strong>

                          <p>
                            {
                              notification.message
                            }
                          </p>
                        </div>
                      </div>
                    );
                  }
                )}

              </div>

              <div className="notification-footer">
                <button
                  type="button"
                  onClick={() =>
                    setNotificationOpen(
                      false
                    )
                  }
                >
                  Close
                </button>
              </div>

            </div>
          )}

        </div>

        <div className="admin-topbar-divider"></div>

        <div className="admin-profile">

          <div className="admin-avatar">
            {initials}
          </div>

          <div className="admin-profile-info">

            <strong>
              {adminName}
            </strong>

            <span>
              <ShieldCheck
                size={13}
              />

              Administrator
            </span>

          </div>

        </div>

      </div>
    </header>
  );
}

export default AdminTopbar;