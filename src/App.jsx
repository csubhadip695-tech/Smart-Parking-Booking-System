import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ParkingList from "./pages/ParkingList";
import ParkingDetails from "./pages/ParkingDetails";
import BookingPage from "./pages/BookingPage";
import BookingSuccess from "./pages/BookingSuccess";
import MyBookings from "./pages/MyBookings";
import BookingDetails from "./pages/BookingDetails";
import Vehicles from "./pages/Vehicles";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import HelpSupport from "./pages/HelpSupport";
import NotFound from "./pages/NotFound";

import AdminLayout from "./layouts/AdminLayout";
import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageParking from "./pages/admin/ManageParking";
import AddParking from "./pages/admin/AddParking";
import EditParking from "./pages/admin/EditParking";
import ManageSlots from "./pages/admin/ManageSlots";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =========================
            USER PROTECTED ROUTES
        ========================== */}

        <Route
          element={
            <ProtectedRoute />
          }
        >
          <Route
            element={
              <MainLayout />
            }
          >

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/parking"
              element={<ParkingList />}
            />

            <Route
              path="/parking/:id"
              element={<ParkingDetails />}
            />

            <Route
              path="/booking/:parkingId"
              element={<BookingPage />}
            />

            <Route
              path="/booking-success/:id"
              element={<BookingSuccess />}
            />

            <Route
              path="/my-bookings"
              element={<MyBookings />}
            />

            <Route
              path="/booking-details/:id"
              element={<BookingDetails />}
            />

            <Route
              path="/vehicles"
              element={<Vehicles />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

            <Route
              path="/help"
              element={<HelpSupport />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Route>
        </Route>


        {/* =========================
            ADMIN PROTECTED ROUTES
        ========================== */}

        <Route
          element={
            <AdminProtectedRoute />
          }
        >
          <Route
            element={
              <AdminLayout />
            }
          >

            {/* Admin Dashboard */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminDashboard />
              }
            />

            {/* Admin Parking */}
            <Route
              path="/admin/parking"
              element={
                <ManageParking />
              }
            />

            {/* Add Parking */}
            <Route
              path="/admin/parking/add"
              element={
                <AddParking />
              }
            />

            {/* Edit Parking */}
            <Route
              path="/admin/parking/edit/:id"
              element={
                <EditParking />
              }
            />

            {/* Admin Slots */}
            <Route
              path="/admin/slots"
              element={
                <ManageSlots />
              }
            />

          </Route>
        </Route>


        {/* =========================
            FALLBACK
        ========================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;