import {
  Navigate,
  Outlet,
} from "react-router-dom";

function AdminProtectedRoute() {
  const adminToken =
    localStorage.getItem(
      "smartparkAdminToken"
    );

  const adminUser =
    localStorage.getItem(
      "smartparkAdminUser"
    );

  // ========================================
  // NO ADMIN SESSION
  // ========================================

  if (
    !adminToken ||
    !adminUser
  ) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // ========================================
  // CHECK ADMIN USER
  // ========================================

  try {
    const user =
      JSON.parse(adminUser);

    if (
      !user ||
      user.role !== "admin"
    ) {
      localStorage.removeItem(
        "smartparkAdminToken"
      );

      localStorage.removeItem(
        "smartparkAdminUser"
      );

      return (
        <Navigate
          to="/login"
          replace
        />
      );
    }

    return <Outlet />;
  } catch (error) {
    console.error(
      "Admin Session Error:",
      error
    );

    localStorage.removeItem(
      "smartparkAdminToken"
    );

    localStorage.removeItem(
      "smartparkAdminUser"
    );

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }
}

export default AdminProtectedRoute;