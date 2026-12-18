import {
  useState,
} from "react";

import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/Sidebar";

import AdminTopbar from "../components/admin/Topbar";

function AdminLayout() {
  const [
    mobileOpen,
    setMobileOpen,
  ] = useState(false);

  return (
    <div className="admin-app-shell">

      <AdminSidebar
        mobileOpen={mobileOpen}
        setMobileOpen={
          setMobileOpen
        }
      />

      <div className="admin-main-area">

        <AdminTopbar
          onMenuClick={() =>
            setMobileOpen(true)
          }
        />

        <main className="admin-main-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;