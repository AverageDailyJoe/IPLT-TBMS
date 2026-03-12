import { useState, useEffect, useContext } from "react";
import { UserContext } from "@/contexts/UserContext.jsx";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  Upload,
  X,
  CheckCircle,
  Menu,
  Users,
  CheckSquare,
  BarChart,
  Gauge,
} from "lucide-react";
import { createTicket } from "@/controllers/ticketControllers.js";
import Modal from "@/pages/Components/Modal";

export default function SaTicketForm() {
  const { user } = useContext(UserContext);

useEffect(() => {
  // 1. Ambil hitungan attempt dari storage (bukan state React)
  const currentAttempt = parseInt(sessionStorage.getItem("auth_retry") || "0");

  // 2. Jika user masih kosong padahal harusnya ada (karena ada token)
  const token = sessionStorage.getItem("token");
  
  if (token && !user && currentAttempt < 3) {
    const timer = setTimeout(() => {
      sessionStorage.setItem("auth_retry", (currentAttempt + 1).toString());
      window.location.reload();
    }, 1500); // Beri jeda 1.5 detik agar backend sempat bernapas

    return () => clearTimeout(timer);
  }

  // 3. Jika user akhirnya muncul, reset hitungannya
  if (user) {
    sessionStorage.removeItem("auth_retry");
  }
}, [user]);

if (!user) {
  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <div className="text-center space-y-4">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-slate-600 font-medium">Menghubungkan ke server...</p>
        <p className="text-xs text-slate-400 italic">Mencoba sinkronisasi otomatis (Attempt {sessionStorage.getItem("auth_retry") || 0}/3)</p>
      </div>
    </div>
  );
}

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
  });

  //console.log("--- DEBUG UI COMPONENT ---");
  //console.log("Current User Object:", user);
  const [formData, setFormData] = useState({
    reportType: "",
    ticketTitle: "",
    ticketDescription: "",
    // Kita masukkan userLocation ke state jika user diperbolehkan
    // mengubah lokasi spesifik (misal: "Gedung A" ke "Gedung B")
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        userLocation: user.location || "", // Isi otomatis saat user sudah ada
      }));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-500">Memuat data user...</div>
    );
  }
  const NavItem = ({ to, icon, label, isOpen }) => (
    <Link
      to={to}
      className="flex items-center p-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all group"
    >
      <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      {isOpen && <span className="ml-4 font-medium truncate">{label}</span>}
    </Link>
  );

  const [navOpen, setNavOpen] = useState(false);

  const openNav = () => {
    setNavOpen(true);
  };

  const closeNav = () => {
    setNavOpen(false);
  };
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const reportTypes = [
    "PC",
    "Display",
    "Jaringan",
    "Printer",
    "Software",
    "Lainnya",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          attachment: "Ukuran file maksimal 5MB",
        }));
        return;
      }
      setAttachment(file);
      setErrors((prev) => ({
        ...prev,
        attachment: "",
      }));
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
    const fileInput = document.getElementById("file-upload");
    if (fileInput) fileInput.value = "";
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.reportType) {
      newErrors.reportType = "Tipe laporan harus dipilih";
    }
    if (!formData.ticketTitle.trim()) {
      newErrors.ticketTitle = "Judul tiket harus diisi";
    }
    if (!formData.ticketDescription.trim()) {
      newErrors.ticketDescription = "Deskripsi tiket harus diisi";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateTicketId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `TKT-${timestamp}-${random}`;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    const token = sessionStorage.getItem("token");

    try {
      // Payload hanya berisi data yang relevan dengan masalah (Ticket)
      const result = await createTicket(formData, attachment, token);

      if (result.success) {
        setModalConfig({
          isOpen: true,
          type: "success",
          title: "Berhasil!",
          message: `Tiket ${result.data.ticketId} telah berhasil dibuat.`,
        });
        handleReset();
      }
    } catch (err) {
      setModalConfig({
        isOpen: true,
        type: "error",
        title: "Gagal Mengirim",
        message: err.message || "Terjadi kesalahan pada server.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      reportType: "",
      ticketTitle: "",
      ticketDescription: "",
    });
    setAttachment(null);
    setErrors({});
    const fileInput = document.getElementById("file-upload");
    if (fileInput) fileInput.value = "";
  };

  return (
    // Background diubah menjadi abu-abu cerah, padding ditambahkan
    <div className="flex min-h-screen bg-gray-50">
      {/* --- SIDEBAR --- */}
      <aside
        className={`bg-white shadow-xl transition-all duration-300 ease-in-out flex flex-col z-50 shrink-0
      ${navOpen ? "w-64" : "w-20"}`}
      >
        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            {navOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
          <NavItem
            to="/dashboard"
            icon={<Gauge size={22} />}
            label="Dashboard"
            isOpen={navOpen}
          />
          <NavItem
            to="/register"
            icon={<Users size={22} />}
            label="Register User"
            isOpen={navOpen}
          />
          <NavItem
            to="/edit-user"
            icon={<CheckSquare size={22} />}
            label="Edit User"
            isOpen={navOpen}
          />
          <NavItem
            to="/sa-search-sample"
            icon={<BarChart size={22} />}
            label="Search Samples"
            isOpen={navOpen}
          />
        </nav>
      </aside>
      {/* --- AREA KONTEN UTAMA --- */}
      {/* Tanpa bg-slate-50 */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
          {" "}
          {/* Card diubah ke shadow-md, text-gray -> text-slate */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            {" "}
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Buat Tiket Maintenance
            </h1>
            <p className="text-slate-600">
              Laporkan masalah teknis yang Anda alami
            </p>
          </div>
          {submitSuccess && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
              <CheckCircle className="text-green-600 w-5 h-5" />
              <p className="text-green-800 font-medium">
                Tiket berhasil dibuat!
              </p>
            </div>
          )}
          {/* Card diubah ke shadow-md, text-gray -> text-slate */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Informasi Pelapor
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-500">Nama</p>
                <p className="font-medium text-slate-700">{user.nama}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Telepon</p>
                <p className="font-medium text-slate-700">{user.phone}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Departemen</p>
                <p className="font-medium text-slate-700">{user.dept}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-slate-500">Lokasi</p>
                <p className="font-medium text-slate-700">{user.location}</p>
              </div>
            </div>
          </div>
          {/* Card diubah ke shadow-md, text-gray -> text-slate */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Detail Tiket
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tipe Laporan <span className="text-red-500">*</span>
              </label>
              <select
                name="reportType"
                value={formData.reportType}
                onChange={handleInputChange}
                // Fokus diubah ke ring-primary-blue
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition ${
                  errors.reportType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Pilih tipe laporan</option>
                {reportTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.reportType && (
                <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.reportType}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Keluhan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="ticketTitle"
                value={formData.ticketTitle}
                onChange={handleInputChange}
                placeholder="Contoh: Komputer tidak bisa menyala"
                // Fokus diubah ke ring-primary-blue
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition ${
                  errors.ticketTitle ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.ticketTitle && (
                <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.ticketTitle}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Deskripsi Keluhan <span className="text-red-500">*</span>
              </label>
              <textarea
                name="ticketDescription"
                value={formData.ticketDescription}
                onChange={handleInputChange}
                rows="5"
                placeholder="Jelaskan masalah yang Anda alami secara detail..."
                // Fokus diubah ke ring-primary-blue
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition resize-none ${
                  errors.ticketDescription
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              {errors.ticketDescription && (
                <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.ticketDescription}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Lampiran (Opsional)
              </label>
              {/* Hover diubah ke border-primary-blue */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-blue transition">
                {attachment ? (
                  // Warna file ter-upload diubah ke tema
                  <div className="flex items-center justify-between bg-primary-blue/10 p-3 rounded">
                    <div className="flex items-center gap-2">
                      <Upload className="w-5 h-5 text-primary-blue" />
                      <span className="text-sm text-slate-700">
                        {attachment.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({(attachment.size / 1024).toFixed(2)} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeAttachment}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-600">
                      Klik untuk upload atau drag & drop
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      PNG, JPG, PDF (Max 5MB)
                    </p>
                    <input
                      id="file-upload"
                      type="file"
                      onChange={handleFileChange}
                      accept="image/*,.pdf"
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              {errors.attachment && (
                <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.attachment}
                </p>
              )}
            </div>

            {errors.submit && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  {errors.submit}
                </p>
              </div>
            )}

            <div className="flex gap-4">
              {/* --- TOMBOL UTAMA ---
                Warna diubah ke bg-primary-blue dan hover:bg-primary-blue-dark
            */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-primary-blue text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-blue-dark focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Mengirim..." : "Kirim Tiket"}
              </button>

              {/* Tombol sekunder ini sudah bagus, tidak perlu diubah */}
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-slate-700 hover:bg-gray-50 transition"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </main>
      <Modal
        {...modalConfig}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
      />
    </div>
  );
}
