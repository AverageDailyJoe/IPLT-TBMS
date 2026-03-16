import Layout from "./pages/Layout";
import Login from "./pages/users/Login";
import Home from "./pages/users/Home";
import Register from "./pages/users/Sa/RegisterUser";
import UserUpdateForm from "./pages/users/Sa/UserUpdateForm";
import Gate from "./pages/users/Gate";
import UserManagement from "./pages/users/Sa/UserManagement";
import EditUser from "./pages/users/Sa/EditUser";
import GateSA from "./pages/users/GateSA";
import AuthRoutes from "./Routes/AuthRoutes"; // <-- Ini akan dipakai
import GuestRoutes from "./Routes/GuestRoutes";
import ForbiddenPage from "./pages/ForbiddenPage";
import Profile from "./pages/users/Profile";
import Dashboard from "./pages/users/Sa/Dashboard.jsx";
import About from "./pages/users/About.jsx";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  Outlet,
} from "react-router-dom";
import TicketForm from "./pages/users/employee/formTicket";
import TicketList from "./pages/users/employee/ticketList";
import EmployeeDashboard from "./pages/users/employee/EmployeeDashboard";
import SaTicketForm from "./pages/users/Sa/saFormTicket.jsx";
import { useState, useEffect } from "react";
import Modal from "./pages/Components/Modal";
import { Toaster } from "react-hot-toast";
import { useContext } from "react";
import { UserContext } from "./contexts/UserContext";

const App = () => {
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: "error",
    title: "",
    message: "",
  });
  const { user } = useContext(UserContext);
  useEffect(() => {
    const handleAuthError = (e) => {
      // Set state modal berdasarkan data dari interceptor
      setModalConfig({
        isOpen: true,
        type: e.detail.type,
        title: e.detail.title,
        message: e.detail.message,
      });
    };

    window.addEventListener("auth-error", handleAuthError);
    return () => window.removeEventListener("auth-error", handleAuthError);
  }, []);

  const RoleRoute = ({ allowedRoles }) => {
    const { user } = useContext(UserContext);
    if (!user) return <Navigate to="/login" replace />;
    if (!allowedRoles.includes(user.role)) return <ForbiddenPage />;
    return <Outlet />;
  };

  const handleCloseAndRedirect = () => {
    setModalConfig({ ...modalConfig, isOpen: false });

    // Eksekusi pembersihan session
    sessionStorage.clear();
    window.location.href = "/login";
  };

  return (
    <BrowserRouter>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        {/* --- Guest Routes (Hanya untuk yang BELUM login) --- */}
        <Route element={<GuestRoutes />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* --- Public App Routes (Semua orang bisa lihat, TANPA Layout) --- */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gate" element={<Gate />} />
        <Route path="/role" element={<GateSA />} />

        {/* --- Authenticated Routes (HARUS login DAN pakai Layout) --- */}
        {/* Di sinilah penggabungannya:
          1. <AuthRoutes> mengecek login.
          2. Jika lolos, <Layout> akan ditampilkan.
          3. <Outlet> di dalam <Layout> akan diisi oleh rute anak (misal: <DashboardSA />)
        */}
        <Route element={<AuthRoutes />}>
          <Route element={<Layout />}>
            {/* SA Only */}
            <Route element={<RoleRoute allowedRoles={["SA"]} />}>
              <Route path="/main-sa-dashboard" element={<Dashboard />} />
              <Route path="/register" element={<Register />} />
              <Route path="/usermanagement" element={<UserManagement />} />
              <Route path="/edit-user" element={<EditUser />} />
              <Route
                path="/ticket/sa/create-ticket"
                element={<SaTicketForm key={user?.id || "Loading"} />}
              />
            </Route>

            {/* SA + User */}
            <Route element={<RoleRoute allowedRoles={["SA", "User"]} />}>
              <Route path="/ticket" element={<TicketList />} />
            </Route>

            {/* Semua role yang sudah login */}
            <Route path="/dashboard" element={<EmployeeDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/update-user-profile" element={<UserUpdateForm />} />
            <Route
              path="/ticket/user/create-ticket"
              element={<TicketForm key={user?.id || "Loading"} />}
            />
          </Route>
        </Route>

        {/* <Route path="*" element={<NotFoundPage />} /> */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center min-h-screen text-gray-400">
              <p className="text-6xl font-bold">404</p>
              <p className="text-lg mt-2">Halaman tidak ditemukan</p>
            </div>
          }
        />
      </Routes>{" "}
    </BrowserRouter>
  );
};
export default App;
