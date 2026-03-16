import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../../controllers/usersController";
import { UserContext } from "../../../contexts/UserContext";
import Alert from "../../../Components/Alert";
import {
  Gauge,
  CheckSquare,
  ClipboardPlus,
  BookCheck,
  UsersRound,
  Menu,
  X,
} from "lucide-react";

// ─── Nav Item ─────────────────────────────────────────────────────────────────

const NavItem = ({ to, icon, label, isOpen }) => (
  <Link
    to={to}
    className="flex items-center p-3 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all group"
  >
    <div className="flex-shrink-0 group-hover:scale-110 transition-transform">{icon}</div>
    {isOpen && <span className="ml-3 font-medium text-sm truncate">{label}</span>}
  </Link>
);

// ─── Register Page ────────────────────────────────────────────────────────────

const RegisterUser = () => {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [navOpen, setNavOpen] = useState(false);

  const [formData, setFormData] = useState({
    nama: "",
    dept: "",
    phone: "",
    username: "",
    password: "",
    passwordConfirm: "",
    location: "",
    role: "",
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registerUser(
        formData.nama,
        formData.dept,
        formData.phone,
        formData.username,
        formData.password,
        formData.passwordConfirm,
        formData.location,
        formData.role
      );
      setUser({ nama: formData.nama, posts: [] });
      setSuccess("Registration successful! You can now log in.");
      navigate("/register");
    } catch (error) {
      setError(error.message);
      setSuccess(null);
    }
  };

  const handleChange = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans overflow-hidden">

      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <aside
        className={`bg-white shadow-xl transition-all duration-300 ease-in-out flex flex-col z-50 shrink-0
          ${navOpen ? "w-56" : "w-[68px]"}`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setNavOpen((v) => !v)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            {navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          <NavItem to="/main-sa-dashboard"       icon={<Gauge size={20} />}         label="Dashboard"     isOpen={navOpen} />
          <NavItem to="/edit-user"               icon={<CheckSquare size={20} />}   label="Edit User"     isOpen={navOpen} />
          <NavItem to="/ticket/sa/create-ticket" icon={<ClipboardPlus size={20} />} label="Create Ticket" isOpen={navOpen} />
          <NavItem to="/ticket"                  icon={<BookCheck size={20} />}     label="Ticket List"   isOpen={navOpen} />
          <NavItem to="/GateSA"                  icon={<UsersRound size={20} />}    label="Login As"      isOpen={navOpen} />
        </nav>
      </aside>

      {/* ── Main Content ───────────────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col items-center">

        <div className="w-full max-w-xl">

          {/* Page Header */}
          <header className="mb-7">
            <h1 className="text-2xl font-bold text-gray-800">Register User</h1>
            <p className="text-sm text-gray-400 mt-1">Buat akun pengguna baru</p>
          </header>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <form onSubmit={handleRegister} className="space-y-4">

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Nama
                </label>
                <input
                  type="text"
                  placeholder="Nama lengkap"
                  className="input block w-full"
                  value={formData.nama}
                  onChange={handleChange("nama")}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Departemen
                </label>
                <input
                  type="text"
                  placeholder="Departemen"
                  className="input block w-full"
                  value={formData.dept}
                  onChange={handleChange("dept")}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Telepon
                </label>
                <input
                  type="text"
                  placeholder="Nomor telepon"
                  className="input block w-full"
                  value={formData.phone}
                  onChange={handleChange("phone")}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Username"
                  className="input block w-full"
                  value={formData.username}
                  onChange={handleChange("username")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Password"
                    className="input block w-full"
                    value={formData.password}
                    onChange={handleChange("password")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Konfirmasi Password
                  </label>
                  <input
                    type="password"
                    placeholder="Ulangi password"
                    className="input block w-full"
                    value={formData.passwordConfirm}
                    onChange={handleChange("passwordConfirm")}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Lokasi
                </label>
                <input
                  type="text"
                  placeholder="Lokasi"
                  className="input block w-full"
                  value={formData.location}
                  onChange={handleChange("location")}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Role
                </label>
                <input
                  type="text"
                  placeholder="Role"
                  className="input block w-full"
                  value={formData.role}
                  onChange={handleChange("role")}
                />
              </div>

              <button className="btn w-full mt-2">Register</button>
            </form>

            {error   && <div className="mt-4"><Alert msg={error} /></div>}
            {success && <div className="mt-4"><Alert msg={success} type="success" /></div>}
          </div>

        </div>
      </main>
    </div>
  );
};

export default RegisterUser;