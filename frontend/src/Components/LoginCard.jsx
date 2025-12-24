import { useState, useContext } from "react";
import { loginUser } from "@/controllers/usersController";
import { UserContext } from "@/contexts/UserContext";
import Alert from "@/Components/Alert";
import { useNavigate } from "react-router-dom";

function LoginCard() {
  // State untuk menyimpan nilai input
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  // Fungsi untuk menangani submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!username || !password) {
      setError("Isi Username dan Password Anda !");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Login the user
      const data = await loginUser(username, password);
      setUser({
        username: data.username,
        nama: data.nama,
        lokasi: data.lokasi,
        role: data.role,
      });

      // Navigate to dashboard
      navigate("/gate");
    } catch (error) {
      // More specific error messages
      if (
        error.message.includes("user-not-found") ||
        error.message.includes("wrong-password")
      ) {
        setError("Invalid username or password");
      } else {
        setError(error.message || "Gagal Masuk. Coba Refresh Halaman Ini.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-card">
      <h2>Masuk ke Akun Anda</h2>

      {/* Gunakan onSubmit pada form */}
      <form id="loginForm" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Username</label>
          <input
            type="username"
            id="username"
            name="username"
            value={username} // Hubungkan ke state
            onChange={(e) => setUsername(e.target.value)} // Update state
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password} // Hubungkan ke state
            onChange={(e) => setPassword(e.target.value)} // Update state
            required
          />
        </div>
        <div className="form-options">
          <a href="#" className="forgot-password">
            Lupa password?
          </a>
        </div>
        <button type="submit" className="login-button">
          Login
        </button>
        <p className="signup-link">
          Belum punya akun? <a>Hubungi IT IPLT</a>
        </p>
      </form>
      {error && (
        <Alert msg={error} type="error" onClose={() => setError(null)} />
      )}
    </div>
  );
}

export default LoginCard;
