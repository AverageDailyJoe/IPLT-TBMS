// components/TicketList.jsx
import { useState, useEffect, useContext } from "react";
import ReactDOM from "react-dom";
import { Link } from "react-router-dom";
import {
  getAllTickets,
  updateTicketStatus,
} from "@/controllers/ticketControllers";
import { UserContext } from "@/contexts/UserContext.jsx";
import {
  FileText,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreVertical,
  X,
  Menu,
  Gauge,
  Users,
  CheckSquare,
  ClipboardPlus,
  UsersRound,
} from "lucide-react";

const TicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    status: "",
    startDate: "",
    endDate: "",
  });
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
  const { user } = useContext(UserContext);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const fetchTickets = async () => {
    try {
      const data = await getAllTickets({ ...filters, page, limit: 10 });
      setTickets(data.tickets);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  // Di dalam komponen TicketList
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });

  // Fungsi untuk toggle dropdown
  const toggleDropdown = (id, e) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setDropdownPos({
      top: rect.bottom + 4, // ← hapus + window.scrollY
      right: window.innerWidth - rect.right,
    });
    setOpenDropdownId(id);
  };

  // Update juga fungsi updateStatus agar menutup dropdown setelah klik
  const handleUpdateStatus = async (id, status) => {
    await updateStatus(id, status);
    setOpenDropdownId(null); // Tutup dropdown setelah aksi selesai
  };

  // Tambahkan komponen ini di bawah atau di file terpisah
  const TicketDetailModal = ({ isOpen, ticket, onClose }) => {
    if (!isOpen || !ticket) return null;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Detail Tiket
              </span>
              <h2 className="text-xl font-bold text-slate-800">
                {ticket.ticketId}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Grid Informasi Pelapor */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Nama Pelapor
                </p>
                <p className="font-medium text-slate-700">{ticket.nama}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Departemen
                </p>
                <p className="font-medium text-slate-700">
                  {ticket.dept || "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Lokasi
                </p>
                <p className="font-medium text-slate-700">
                  {ticket.location || "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  No Telp
                </p>
                <p className="font-medium text-slate-700">
                  {ticket.phone || "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Update Terakhir
                </p>
                <p className="font-medium text-slate-700">
                  {new Date(ticket.updatedAt)
                    .toLocaleString("id-ID", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false, // Menggunakan format 24 jam
                    })
                    .replace(/\./g, ":")}{" "}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Dibuka Oleh
                </p>
                <p className="font-medium text-slate-700">
                  {ticket.openedBy || "Belum Dibuka"}
                </p>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Deskripsi Keluhan */}
            <div className="space-y-4">
              {/* Kategori & Judul — dipisah */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Tipe Keluhan
                    </p>
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">
                      {ticket.reportType}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Keluhan
                  </p>
                  <h3 className="text-lg font-bold text-slate-800 leading-snug">
                    {ticket.ticketTitle}
                  </h3>
                </div>
              </div>

              {/* Divider */}
              <hr className="border-slate-100" />

              {/* Deskripsi */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Detail Keluhan
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {ticket.ticketDescription}
                  </p>
                </div>
              </div>

              {/* Komentar */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Komentar
                </p>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {ticket.comments || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Lampiran Preview */}
            {ticket.attachment && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-400 uppercase">
                  Lampiran
                </p>
                <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-white hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <FileText size={24} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      Lihat dokumen terlampir
                    </span>
                  </div>
                  <a
                    href={`http://192.168.21.241:4000/${ticket.attachment}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-sm"
                  >
                    Buka File
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const updateStatus = async (id, newStatus) => {
    try {
      // Pastikan Anda membuat fungsi updateTicketStatus di frontend controller
      const response = await updateTicketStatus(id, newStatus);
      if (response.success) {
        // Refresh data setelah update berhasil
        fetchTickets();
        // Opsional: Berikan feedback berupa toast atau notifikasi sederhana
        console.log(`Tiket berhasil diupdate ke status: ${newStatus}`);
        console.log(`Update berhasil oleh: ${user.nama}`);
      }
    } catch (err) {
      console.error("Gagal update status:", err);
      alert("Gagal memperbarui status tiket.");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [page, filters]);

  const handleOpenDetail = (ticket) => {
    setSelectedTicket(ticket);
    setIsDetailOpen(true);
    // Optional: Tambahkan smooth scroll ke atas
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle untuk menutup detail ticket
  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedTicket(null);
  };

  // Helper untuk Badge Warna Status
  const getStatusBadge = (status) => {
    const colors = {
      Baru: "bg-blue-50 text-blue-700 border border-blue-200",
      Batal: "bg-gray-50 text-gray-700 border border-gray-200",
      Escalated: "bg-amber-50 text-amber-700 border border-amber-200",
      Buka: "bg-purple-50 text-purple-700 border border-purple-200",
      Tutup: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    };
    return `px-3 py-1.5 rounded-full text-xs font-semibold ${
      colors[status] || "bg-gray-50"
    }`;
  };

  return (
    /* 1. Wrapper Utama: Harus Flex dan memenuhi layar */
    <div className="flex h-screen bg-slate-50 overflow-hidden">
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
            to="/main-sa-dashboard"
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
            to="/ticket/sa/create-ticket"
            icon={<ClipboardPlus size={22} />}
            label="Create Ticket"
            isOpen={navOpen}
          />
          <NavItem
            to="/GateSA"
            icon={<UsersRound size={22} />}
            label="Login As"
            isOpen={navOpen}
          />
        </nav>
      </aside>

      {/* 1. Header & Filter Bar */}
      {/* --- KONTEN UTAMA --- */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Scrollable Container untuk Tabel & Filter */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Judul Halaman */}
            <div className="flex justify-between items-center mb-2">
              <h1 className="text-2xl font-bold text-slate-800">
                Manajemen Tiket
              </h1>
            </div>

            <TicketDetailModal
              isOpen={isDetailOpen}
              ticket={selectedTicket}
              onClose={handleCloseDetail}
            />

            {/* 1. Card Filter & Tabel */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              {/* Row Filter */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2 block">
                    Status
                  </label>
                  <select
                    className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    onChange={(e) =>
                      setFilters({ ...filters, status: e.target.value })
                    }
                  >
                    <option value="">Semua Status</option>
                    {["Baru", "Batal", "Escalated", "Buka", "Tutup"].map(
                      (s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2 block">
                    Mulai
                  </label>
                  <input
                    type="date"
                    className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    onChange={(e) =>
                      setFilters({ ...filters, startDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2 block">
                    Sampai
                  </label>
                  <input
                    type="date"
                    className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    onChange={(e) =>
                      setFilters({ ...filters, endDate: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* 2. Tabel Ticket */}
              <div className="overflow-x-auto rounded-lg border border-slate-100">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/80 text-slate-700 text-sm font-semibold border-b border-slate-200">
                      <th className="p-4">ID Tiket</th>
                      <th className="p-4">Nama Pelapor</th>
                      <th className="p-4">Tipe Laporan</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Tanggal</th>
                      <th className="p-4">Lampiran</th>
                      <th className="p-4">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((t) => (
                      <tr
                        key={t._id}
                        className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors duration-150"
                      >
                        <td className="p-4 font-mono text-sm font-semibold text-slate-800">
                          {t.ticketId}
                        </td>
                        <td className="p-4 text-sm font-medium text-slate-800">
                          {t.ticketTitle}
                        </td>
                        <td className="p-4 text-sm text-slate-600">
                          {t.reportType || "Umum"}
                        </td>
                        <td className="p-4">
                          <span className={getStatusBadge(t.ticketStatus)}>
                            {t.ticketStatus}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-slate-600">
                          {new Date(t.createdAt).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="p-4">
                          {t.attachment ? (
                            <a
                              href={`http://192.168.21.241:4000/${t.attachment}`}
                              target="_blank"
                              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors duration-150"
                            >
                              <FileText size={16} />
                              <span className="text-sm font-medium">
                                Lihat File
                              </span>
                            </a>
                          ) : (
                            <span className="text-sm text-slate-400">-</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            {/* Tombol Detail */}
                            <button
                              onClick={() => handleOpenDetail(t)}
                              className="p-2 text-blue-600 bg-blue-50 rounded-lg border border-blue-100 transition-all duration-150 hover:border-blue-200"
                              title="Lihat Detail"
                            >
                              <Eye size={18} />
                            </button>

                            {/* Tombol Aksi Cepat (Hanya untuk Admin/SA) */}
                            {/* Tombol Aksi Cepat */}
                            <div className="relative">
                              <button
                                onClick={(e) => toggleDropdown(t._id, e)} // ← tambah e
                                className={`p-2 rounded-lg border transition-all duration-150 ${
                                  openDropdownId === t._id
                                    ? "bg-blue-50 border-blue-200 text-blue-600"
                                    : "text-slate-600 hover:bg-slate-100 border-slate-100 hover:border-slate-200"
                                }`}
                              >
                                <MoreVertical size={18} />
                              </button>
                              {/* Dropdown Menu - Kontrol dengan state */}
                              {openDropdownId === t._id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setOpenDropdownId(null)}
                                  />
                                  {/* Pakai createPortal agar keluar dari overflow context */}
                                  {ReactDOM.createPortal(
                                    <div
                                      className="fixed bg-white shadow-xl border border-slate-200 rounded-xl z-50 w-48 overflow-hidden animate-in fade-in zoom-in duration-100"
                                      style={{
                                        top: dropdownPos.top,
                                        right: dropdownPos.right,
                                      }}
                                    >
                                      <div className="py-1">
                                        <button
                                          onClick={() =>
                                            handleUpdateStatus(t._id, "Buka")
                                          }
                                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-purple-50 text-purple-700 transition-colors flex items-center gap-2"
                                        >
                                          <div className="w-2 h-2 rounded-full bg-purple-500" />
                                          Buka Tiket
                                        </button>
                                        <button
                                          onClick={() =>
                                            handleUpdateStatus(
                                              t._id,
                                              "Escalated",
                                            )
                                          }
                                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-amber-50 text-amber-700 transition-colors flex items-center gap-2"
                                        >
                                          <div className="w-2 h-2 rounded-full bg-amber-500" />
                                          Escalated
                                        </button>
                                        <button
                                          onClick={() =>
                                            handleUpdateStatus(t._id, "Tutup")
                                          }
                                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-emerald-50 text-emerald-700 transition-colors flex items-center gap-2"
                                        >
                                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                          Tutup Tiket
                                        </button>
                                        <div className="border-t border-slate-100 my-1" />
                                        <button
                                          onClick={() =>
                                            handleUpdateStatus(t._id, "Batal")
                                          }
                                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-red-50 text-red-700 transition-colors flex items-center gap-2"
                                        >
                                          <div className="w-2 h-2 rounded-full bg-red-500" />
                                          Batalkan
                                        </button>
                                      </div>
                                    </div>,
                                    document.body, // ← render langsung ke body, keluar dari overflow context
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Pagination Controls */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-200">
          <p className="text-sm text-slate-600 font-medium">
            Menampilkan halaman{" "}
            <span className="text-slate-800 font-semibold">{page}</span> dari{" "}
            <span className="text-slate-800 font-semibold">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-2.5 border border-slate-300 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 hover:border-slate-400 transition-all duration-150 flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-2.5 border border-slate-300 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 hover:border-slate-400 transition-all duration-150 flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TicketList;
