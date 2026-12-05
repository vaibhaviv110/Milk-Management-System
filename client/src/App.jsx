
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { ThemeProvider } from "./context/ThemeContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";

// Customer Pages
import DailyRecords from "./pages/customer/DailyRecords";
import MonthlyBill from "./pages/customer/MonthlyBill";
import Profile from "./pages/customer/Profile";

// Admin Pages
import AdminLayout from "./admin/components/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Customers from "./admin/pages/Customers";
import DailyMilkEntry from "./admin/pages/DailyMilkEntry";
import MonthlyBills from "./admin/pages/MonthlyBills";
import Payments from "./admin/pages/Payments";
import Reports from "./admin/pages/Reports";
import Settings from "./admin/pages/Settings";

// =====================================
// GET AUTH USER
// =====================================

function getAuthUser() {
  try {
    return JSON.parse(sessionStorage.getItem("user"));
  } catch {
    return null;
  }
}

// =====================================
// CUSTOMER PROTECTED ROUTE
// =====================================

function CustomerRoute() {
  const token = sessionStorage.getItem("token");
  const user = getAuthUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "customer") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Outlet />;
}

// =====================================
// ADMIN PROTECTED ROUTE
// =====================================

function AdminRoute() {
  const token = sessionStorage.getItem("token");
  const user = getAuthUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

// =====================================
// CLIENT LAYOUT
// =====================================

function ClientLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

// =====================================
// AUTH LAYOUT
// =====================================

function AuthLayout() {
  return (
    <main>
      <Outlet />
    </main>
  );
}

// =====================================
// MAIN APP
// =====================================

function App() {
  return (
    <BrowserRouter>

      <ThemeProvider>

        <Routes>

          {/* Public Pages */}
          <Route element={<ClientLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Route>

          {/* Login and Register */}
          <Route element={<AuthLayout />}>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Customer Protected Pages */}
          <Route element={<CustomerRoute />}>

            <Route element={<ClientLayout />}>

              <Route
                path="/milk-records"
                element={<DailyRecords />}
              />

              <Route
                path="/monthly-bill"
                element={<MonthlyBill />}
              />

              <Route
                path="/profile"
                element={<Profile />}
              />

            </Route>

          </Route>

          {/* Admin Protected Pages */}
          <Route element={<AdminRoute />}>

            <Route path="/admin" element={<AdminLayout />}>

              <Route
                path="dashboard"
                element={<Dashboard />}
              />

              <Route
                path="customers"
                element={<Customers />}
              />

              <Route
                path="daily-entry"
                element={<DailyMilkEntry />}
              />

              <Route
                path="monthly-bills"
                element={<MonthlyBills />}
              />

              <Route
                path="payments"
                element={<Payments />}
              />

              <Route
                path="reports"
                element={<Reports />}
              />

              <Route
                path="settings"
                element={<Settings />}
              />

            </Route>

          </Route>

          {/* Unknown URL */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </ThemeProvider>

    </BrowserRouter>
  );
}

export default App;
