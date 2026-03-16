import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../../contexts/UserContext";
import {
  searchUserByusername,
  updateUser,
  deleteUser,
} from "../../../controllers/usersController";
import {
  Users,
  Gauge,
  ClipboardPlus,
  BookCheck,
  UsersRound,
  Menu,
  X,
  Search,
  UserCog,
  Trash2,
  Save,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

// ─── Nav Item ─────────────────────────────────────────────────────────────────

const NavItem = ({ to, icon, label, isOpen }) => (
  <Link
    to={to}
    className="flex items-center p-3 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all group"
  >
    <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    {isOpen && (
      <span className="ml-3 font-medium text-sm truncate">{label}</span>
    )}
  </Link>
);

// ─── Toggle Field ─────────────────────────────────────────────────────────────

const ToggleField = ({
  label,
  id,
  type = "text",
  value,
  onChange,
  enabled,
  onToggle,
  toggleLabel,
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <label
        htmlFor={id}
        className="text-xs font-bold uppercase tracking-wide text-gray-400"
      >
        {label}
      </label>
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={enabled}
            onChange={onToggle}
          />
          <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-indigo-500 transition-colors" />
          <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
        </div>
        <span className="text-xs text-gray-400">{toggleLabel}</span>
      </label>
    </div>
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      disabled={!enabled}
      className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors
        ${
          enabled
            ? "border-indigo-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
            : "border-gray-100 bg-slate-50 text-gray-400 cursor-not-allowed"
        }`}
    />
  </div>
);

// ─── EditUser ─────────────────────────────────────────────────────────────────

const EditUser = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [navOpen, setNavOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    nama: "",
    lokasi: "",
    username: "",
    password: "",
    passwordConfirm: "",
    role: "",
  });

  // Toggle states — nama berbeda dari fungsi controller
  const [doChangeUsername, setDoChangeUsername] = useState(false);
  const [doChangePassword, setDoChangePassword] = useState(false);
  const [doChangeLokasi, setDoChangeLokasi] = useState(false);
  const [doChangeRole, setDoChangeRole] = useState(false);

  // ── Search ──────────────────────────────────────────────────────────────────

  const handleSearchUser = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!searchInput.trim()) {
      setError("Masukkan username untuk mencari.");
      return;
    }

    setIsLoading(true);
    try {
      const foundUser = await searchUserByusername(searchInput.trim());
      if (!foundUser) {
        setError("User tidak ditemukan.");
        return;
      }

      setSelectedUser(foundUser);
      setForm({
        nama: foundUser.nama || "",
        lokasi: foundUser.lokasi || "",
        username: foundUser.username || "",
        password: "",
        passwordConfirm: "",
        role: foundUser.role || "",
      });
      setIsEditMode(true);
      // Reset toggles
      setDoChangeUsername(false);
      setDoChangePassword(false);
      setDoChangeLokasi(false);
      setDoChangeRole(false);
    } catch (err) {
      setError(err.message || "Error saat mencari user.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── Update ──────────────────────────────────────────────────────────────────

  const handleEdit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (doChangePassword) {
      if (!form.password) {
        setError("Password baru tidak boleh kosong.");
        return;
      }
      if (form.password !== form.passwordConfirm) {
        setError("Password tidak cocok.");
        return;
      }
    }

    setIsLoading(true);
    try {
      // Bangun payload hanya dari field yang di-toggle
      const payload = { nama: form.nama }; // nama selalu bisa diubah
      if (doChangeUsername) payload.username = form.username;
      if (doChangePassword) payload.password = form.password;
      if (doChangeLokasi) payload.lokasi = form.lokasi;
      if (doChangeRole) payload.role = form.role;

      await updateUser(selectedUser._id, payload);

      setSuccessMessage("User berhasil diperbarui.");

      // Refresh data
      const usernameToSearch = doChangeUsername ? form.username : searchInput;
      const updatedUser = await searchUserByusername(usernameToSearch);
      setSelectedUser(updatedUser);
      setForm({
        nama: updatedUser.nama || "",
        lokasi: updatedUser.lokasi || "",
        username: updatedUser.username || "",
        password: "",
        passwordConfirm: "",
        role: updatedUser.role || "",
      });
      setDoChangeUsername(false);
      setDoChangePassword(false);
      setDoChangeLokasi(false);
      setDoChangeRole(false);
    } catch (err) {
      setError(err.message || "Error saat update user.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (
      !window.confirm(
        `Hapus user "${selectedUser.nama}"? Tindakan ini tidak bisa dibatalkan.`,
      )
    )
      return;

    setIsLoading(true);
    try {
      await deleteUser(selectedUser._id);
      setSuccessMessage("User berhasil dihapus.");
      setSelectedUser(null);
      setIsEditMode(false);
      setSearchInput("");
      setForm({
        nama: "",
        lokasi: "",
        username: "",
        password: "",
        passwordConfirm: "",
        role: "",
      });
    } catch (err) {
      setError(err.message || "Error saat menghapus user.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans overflow-hidden">
      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <aside
        className={`bg-white shadow-xl flex flex-col z-50 shrink-0 transition-all duration-300
          ${navOpen ? "w-56" : "w-[68px]"}`}
      >
        <div className="p-4 border-b border-gray-100">
          <button
            onClick={() => setNavOpen((v) => !v)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"
          >
            {navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          <NavItem
            to="/main-sa-dashboard"
            icon={<Gauge size={20} />}
            label="Dashboard"
            isOpen={navOpen}
          />
          <NavItem
            to="/register"
            icon={<Users size={20} />}
            label="Register User"
            isOpen={navOpen}
          />

          <NavItem
            to="/ticket/sa/create-ticket"
            icon={<ClipboardPlus size={20} />}
            label="Create Ticket"
            isOpen={navOpen}
          />
          <NavItem
            to="/ticket"
            icon={<BookCheck size={20} />}
            label="Ticket List"
            isOpen={navOpen}
          />
          <NavItem
            to="/GateSA"
            icon={<UsersRound size={20} />}
            label="Login As"
            isOpen={navOpen}
          />
        </nav>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col items-center">
        <div className="w-full max-w-lg">
          <header className="mb-7">
            <h1 className="text-2xl font-bold text-gray-800">Edit User</h1>
            <p className="text-sm text-gray-400 mt-1">
              Cari dan perbarui data pengguna
            </p>
          </header>

          {/* ── Search Bar ────────────────────────────────────────────────────── */}
          <form onSubmit={handleSearchUser} className="flex gap-3 mb-6">
            <input
              type="text"
              placeholder="Cari user berdasarkan username..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent shadow-sm"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-60"
            >
              <Search size={16} />
              Cari
            </button>
          </form>

          {/* ── Alert Messages ────────────────────────────────────────────────── */}
          {error && (
            <div className="flex items-center gap-3 mb-5 px-4 py-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm max-w-lg">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}
          {successMessage && (
            <div className="flex items-center gap-3 mb-5 px-4 py-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 text-sm max-w-lg">
              <CheckCircle2 size={16} className="shrink-0" />
              {successMessage}
            </div>
          )}

          {/* ── Edit Form ─────────────────────────────────────────────────────── */}
          {isEditMode && selectedUser ? (
            <form onSubmit={handleEdit}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 max-w-lg space-y-5">
                {/* Header user card */}
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                    <UserCog size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {selectedUser.nama}
                    </p>
                    <p className="text-xs text-gray-400">
                      @{selectedUser.username} · {selectedUser.role}
                    </p>
                  </div>
                </div>

                {/* Nama — selalu bisa diubah */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wide text-gray-400">
                    Nama
                  </label>
                  <input
                    type="text"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-indigo-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
                  />
                </div>

                {/* Username — toggle */}
                <ToggleField
                  label="Username"
                  id="username"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                  enabled={doChangeUsername}
                  onToggle={() => setDoChangeUsername((v) => !v)}
                  toggleLabel="Ubah username"
                />

                {/* Password — toggle */}
                <ToggleField
                  label="Password Baru"
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  enabled={doChangePassword}
                  onToggle={() => setDoChangePassword((v) => !v)}
                  toggleLabel="Ubah password"
                />

                {/* Confirm password — muncul hanya kalau toggle password aktif */}
                {doChangePassword && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wide text-gray-400">
                      Konfirmasi Password
                    </label>
                    <input
                      type="password"
                      value={form.passwordConfirm}
                      onChange={(e) =>
                        setForm({ ...form, passwordConfirm: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-indigo-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
                    />
                  </div>
                )}

                {/* Lokasi — toggle */}
                <ToggleField
                  label="Lokasi"
                  id="lokasi"
                  value={form.lokasi}
                  onChange={(e) => setForm({ ...form, lokasi: e.target.value })}
                  enabled={doChangeLokasi}
                  onToggle={() => setDoChangeLokasi((v) => !v)}
                  toggleLabel="Ubah lokasi"
                />

                {/* Role — toggle */}
                <ToggleField
                  label="Role"
                  id="role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  enabled={doChangeRole}
                  onToggle={() => setDoChangeRole((v) => !v)}
                  toggleLabel="Ubah role"
                />

                {/* Actions */}
                <div className="flex gap-3 pt-2 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-60"
                  >
                    <Save size={16} />
                    {isLoading ? "Menyimpan..." : "Update User"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 px-4 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-semibold py-2.5 rounded-xl border border-red-100 transition-colors disabled:opacity-60"
                  >
                    <Trash2 size={16} />
                    Hapus
                  </button>
                </div>
              </div>
            </form>
          ) : (
            !error && (
              <div className="flex flex-col items-center justify-center max-w-lg py-16 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                  <UserCog size={28} className="text-slate-300" />
                </div>
                <p className="text-sm text-gray-400">
                  Cari username pengguna untuk mulai mengedit.
                </p>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
};

export default EditUser;
