import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "@/contexts/UserContext";
import {
  Users,
  CheckSquare,
  AlertTriangle,
  Menu,
  X,
  ClipboardPlus,
  BookCheck,
  UsersRound,
  Clock,
  TicketIcon,
  ShieldAlert,
  XCircle,
  BarChart2,
  Timer,
} from "lucide-react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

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

// ─── Stat Card ────────────────────────────────────────────────────────────────
// onClick prop opsional — kalau diisi, card jadi clickable dengan hover effect

const StatCard = ({ icon, bg, color, label, value, sub, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 transition-all
      ${onClick ? "cursor-pointer hover:shadow-md hover:border-indigo-200 hover:-translate-y-0.5" : ""}`}
  >
    <div className={`${bg} ${color} p-3 rounded-xl shrink-0`}>{icon}</div>
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="text-2xl font-bold text-gray-800 leading-none mt-0.5">
        {value ?? "—"}
      </p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
    {/* Indikator panah kecil kalau card clickable */}
    {onClick && (
      <div className="ml-auto text-indigo-300">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    )}
  </div>
);

// ─── Chart Card ───────────────────────────────────────────────────────────────

const ChartCard = ({ title, subtitle, children, className = "" }) => (
  <div
    className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 ${className}`}
  >
    <p className="text-sm font-semibold text-gray-800">{title}</p>
    <p className="text-xs text-gray-400 mt-0.5 mb-4">{subtitle}</p>
    {children}
  </div>
);

const Spinner = () => (
  <div className="flex items-center justify-center h-64 w-full">
    <div className="w-9 h-9 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
  </div>
);

const EmptyChart = () => (
  <div className="h-full flex flex-col items-center justify-center gap-2">
    <BarChart2 size={32} className="text-gray-200" />
    <span className="text-xs text-gray-300">Belum ada data</span>
  </div>
);

// ─── Shared chart styles ──────────────────────────────────────────────────────

const tooltipStyle = {
  backgroundColor: "rgba(15,23,42,0.88)",
  padding: 10,
  cornerRadius: 8,
  titleFont: { size: 11 },
  bodyFont: { size: 13, weight: "bold" },
};

const baseScales = {
  x: {
    grid: { display: false },
    ticks: { font: { size: 11 }, color: "#94a3b8" },
  },
  y: {
    grid: { color: "rgba(148,163,184,0.1)" },
    ticks: { font: { size: 11 }, color: "#94a3b8", precision: 0 },
    beginAtZero: true,
  },
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

useEffect(() => {
  const fetchStats = async () => {
    try {
      const res = await fetch("/api/dashboard/stats");
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setStats(data);
      setLastUpdated(new Date()); // ← pindah ke sini
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  fetchStats(); // fetch pertama

  // Auto refresh setiap 1 menit
  const interval = setInterval(fetchStats, 60000);

  // Cleanup saat unmount
  return () => clearInterval(interval);
}, []);

  // ── Chart data ───────────────────────────────────────────────────────────

  const weekLabels = stats?.weeklyComparison?.map((w) => w.label) ?? [];

  // Chart 1 — Doughnut
  const statusMap = stats?.ticketsByStatus ?? {};
  const doughnutData = {
    labels: ["Baru", "Buka", "Tutup", "Escalated", "Batal"],
    datasets: [
      {
        data: [
          statusMap["Baru"] ?? 0,
          statusMap["Buka"] ?? 0,
          statusMap["Tutup"] ?? 0,
          statusMap["Escalated"] ?? 0,
          statusMap["Batal"] ?? 0,
        ],
        backgroundColor: [
          "rgba(28, 32, 221, 0.85)",
          "rgba(251,191,36,0.85)",
          "rgba(52,211,153,0.85)",
          "rgba(239,68,68,0.85)",
          "rgba(148,163,184,0.85)",
        ],
        borderColor: [
          "rgba(28, 32, 221, 0.85)",
          "rgba(245,158,11,1)",
          "rgba(16,185,129,1)",
          "rgba(220,38,38,1)",
          "rgba(100,116,139,1)",
        ],
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const doughnutOpts = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { size: 12 },
          padding: 14,
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 10,
          boxHeight: 10,
        },
      },
      tooltip: tooltipStyle,
    },
  };

  // Chart 2 — Grouped Bar: Dibuat vs Selesai vs Escalated
  const comparisonData = {
    labels: weekLabels,
    datasets: [
      {
        label: "Tiket Dibuat",
        data: stats?.weeklyComparison?.map((w) => w.created) ?? [],
        backgroundColor: "rgba(99,102,241,0.85)",
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Tiket Selesai",
        data: stats?.weeklyComparison?.map((w) => w.resolved) ?? [],
        backgroundColor: "rgba(16,185,129,0.85)",
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Escalated",
        data: stats?.weeklyComparison?.map((w) => w.escalatedWeek) ?? [],
        backgroundColor: "rgba(239,68,68,0.85)",
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const comparisonOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          font: { size: 12 },
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 10,
          boxHeight: 10,
          padding: 16,
        },
      },
      tooltip: tooltipStyle,
    },
    scales: baseScales,
  };

  // Chart 3 — Line: Rata-rata waktu penyelesaian (jam)
  const avgResolutionData = {
    labels: weekLabels,
    datasets: [
      {
        label: "Rata-rata (jam)",
        data: stats?.avgResolutionTime?.map((w) => w.avgHours) ?? [],
        backgroundColor: "rgba(99,102,241,0.10)",
        borderColor: "rgba(99,102,241,1)",
        borderWidth: 2.5,
        pointBackgroundColor: "rgba(99,102,241,1)",
        pointRadius: 5,
        pointHoverRadius: 7,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const avgResolutionOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltipStyle,
        callbacks: { label: (ctx) => ` ${ctx.parsed.y} jam` },
      },
    },
    scales: {
      ...baseScales,
      y: {
        ...baseScales.y,
        ticks: { ...baseScales.y.ticks, callback: (val) => `${val}j` },
      },
    },
  };

  const hasDoughnutData = Object.values(statusMap).some((v) => v > 0);

  // ── Render ────────────────────────────────────────────────────────────────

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
            to="/register"
            icon={<Users size={20} />}
            label="Register User"
            isOpen={navOpen}
          />
          <NavItem
            to="/edit-user"
            icon={<CheckSquare size={20} />}
            label="Edit User"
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
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <header className="mb-7">
          <h1 className="text-2xl font-bold text-gray-800">Main Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">
            Ringkasan tiket · 30 hari terakhir
          </p>
          <p className="text-xs text-gray-400">
            Diperbarui: {lastUpdated.toLocaleTimeString("id-ID")}
          </p>
        </header>

        {loading ? (
          <Spinner />
        ) : error ? (
          <div className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            ⚠️ {error}
          </div>
        ) : (
          <>
            {/* ── Stat Cards row 1 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              {/* ↓ Card ini clickable → navigate ke /ticket */}
              <StatCard
                icon={<TicketIcon size={20} />}
                bg="bg-indigo-50"
                color="text-indigo-500"
                label="Tiket Baru (30 hari)"
                value={stats?.newTicketsLast30}
                sub={`${stats?.totalTickets ?? 0} total keseluruhan`}
                onClick={() => navigate("/ticket")}
              />
              <StatCard
                icon={<AlertTriangle size={20} />}
                bg="bg-amber-50"
                color="text-amber-500"
                label="Tiket Buka"
                value={stats?.buka}
              />
              <StatCard
                icon={<ShieldAlert size={20} />}
                bg="bg-red-50"
                color="text-red-500"
                label="Escalated"
                value={stats?.escalated}
              />
              <StatCard
                icon={<CheckSquare size={20} />}
                bg="bg-emerald-50"
                color="text-emerald-500"
                label="Tiket Tutup"
                value={stats?.tutup}
              />
            </div>

            {/* ── Stat Cards row 2 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <StatCard
                icon={<Clock size={20} />}
                bg="bg-violet-50"
                color="text-violet-500"
                label="Menunggu (Baru)"
                value={stats?.baru}
              />
              <StatCard
                icon={<XCircle size={20} />}
                bg="bg-slate-100"
                color="text-slate-500"
                label="Dibatalkan"
                value={stats?.batal}
              />
              <StatCard
                icon={<Users size={20} />}
                bg="bg-blue-50"
                color="text-blue-500"
                label="Total User"
                value={stats?.totalUsers}
              />
            </div>

            {/* ── Charts row 1: Doughnut + Grouped Bar ─────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">
              <ChartCard
                title="Tiket per Status"
                subtitle="Distribusi semua tiket saat ini"
                className="lg:col-span-2"
              >
                <div className="h-72">
                  {hasDoughnutData ? (
                    <Doughnut data={doughnutData} options={doughnutOpts} />
                  ) : (
                    <EmptyChart />
                  )}
                </div>
              </ChartCard>

              <ChartCard
                title="Perbandingan Tiket Masuk, Selesai & Escalated"
                subtitle="Perbandingan dalam 4 minggu terakhir"
                className="lg:col-span-3"
              >
                <div className="h-80">
                  <Bar data={comparisonData} options={comparisonOpts} />
                </div>
              </ChartCard>
            </div>

            {/* ── Chart row 2: Line rata-rata waktu penyelesaian ───────────── */}
            <ChartCard
              title="Rata-rata Waktu Penyelesaian Tiket"
              subtitle="Dalam jam · dihitung dari tiket dengan status Tutup per minggu - Lower is better"
            >
              <div className="h-56">
                {stats?.avgResolutionTime?.some((w) => w.avgHours > 0) ? (
                  <Line data={avgResolutionData} options={avgResolutionOpts} />
                ) : (
                  <EmptyChart />
                )}
              </div>
            </ChartCard>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
