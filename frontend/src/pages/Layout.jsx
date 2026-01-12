import { useContext, useState, useEffect} from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { UserContext } from "../contexts/UserContext";
import Footer from "../components/Footer";
import ErrorModal from "./Components/ErrorModal";

const Layout = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

useEffect(() => {
    const handleExpired = (e) => {
      setModalMessage(e.detail); // Ambil pesan dari interceptor
      setShowExpiredModal(true);
    };

    // Dengarkan event dari api.js
    window.addEventListener("token-expired", handleExpired);

    return () => window.removeEventListener("token-expired", handleExpired);
  }, []);

  const handleCloseAndLogout = () => {
    setShowExpiredModal(false);
    sessionStorage.removeItem("token");
    sessionStorage.clear(); // Bersihkan semua sisa session
    window.location.href = "/login"; // Tendang ke login
  };

  const handleLogout = () => {
    if (confirm("Confirm Logout?")) {
      setUser({ username: null });
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("token");
      navigate("/");
    }
  };

  return (
    // 'min-h-screen' memastikan background penuh hingga bawah
    // 'flex-col' supaya footer selalu terdorong ke bawah
    <div className="flex flex-col min-h-screen bg-gray-50 overflow-x-hidden">
      
      {/* Navbar: Biarkan dia mengontrol containernya sendiri di dalam */}
      <Navbar user={user} onLogout={handleLogout} />

      {/* Main Content:
          'flex-1' mengambil sisa ruang. 
          Hapus 'container' di sini agar konten dashboard bisa Full Width.
      */}
      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
      <ErrorModal 
        show={showExpiredModal} 
        message={modalMessage} 
        onClose={handleCloseAndLogout} 
      />
    </div>
  );
};

export default Layout;