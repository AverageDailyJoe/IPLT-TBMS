import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "@/contexts/UserContext";
import {
  Users,
  CheckSquare,
  BarChart2,
  AlertTriangle,
  Menu,
  X,
  ClipboardPlus,
  BookCheck,
  UsersRound,
  TrendingUp,
  Activity,
} from "lucide-react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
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
    className="flex items-center p-3 text-gray-500 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all group"
  >
    <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    {isOpen && (
      <span className="ml-4 font-medium truncate text-sm">{label}</span>
    )}
  </Link>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────

const StatCard = ({ icon, iconBg, iconColor, label, value }) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`${iconBg} p-3 rounded-xl ${iconColor}`}>{icon}</div>
    <div>
      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">
        {label}
      </p>
      <p className="text-2xl font-bold text-gray-800 leading-tight">{value}</p>
    </div>
  </div>
);

// ─── Chart Card ───────────────────────────────────────────────────────────────

const ChartCard = ({ title, subtitle, children }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <div className="mb-4">
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// ─── Main Dashboard ───────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const [navOpen, setNavOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dashboard/stats");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // ── Chart Configs ──────────────────────────────────────────────────────────

  const monthLabels = stats?.usersPerMonth?.map((m) => m.label) ?? [];

  const usersPerMonthChart = {
    labels: monthLabels,
    datasets: [
      {
        label: "New Users",
        data: stats?.usersPerMonth?.map((m) => m.count) ?? [],
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
        pointBackgroundColor: "rgba(59, 130, 246, 1)",
        pointRadius: 4,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const ticketsPerMonthChart = {
    labels: monthLabels,
    datasets: [
      {
        label: "Tickets Created",
        data: stats?.ticketsPerMonth?.map((m) => m.count) ?? [],
        backgroundColor: [
          "rgba(99, 102, 241, 0.8)",
          "rgba(139, 92, 246, 0.8)",
          "rgba(168, 85, 247, 0.8)",
          "rgba(192, 132, 252, 0.8)",
          "rgba(216, 180, 254, 0.8)",
          "rgba(233, 213, 255, 0.8)",
        ],
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const statusColors = {
    Baru: { bg: "rgba(149, 19, 236, 0.85)", border: "rgb(0, 0, 0)" },
    Buka: { bg: "rgba(36, 86, 251, 0.85)", border: "rgb(0, 0, 0)" },
    Tutup: { bg: "rgba(12, 230, 12, 0.85)", border: "rgb(0, 0, 0)" },
    Escalated: { bg: "rgba(235, 201, 9, 0.85)", border: "rgb(0, 0, 0)" },
    Batal: { bg: "rgba(239, 68, 68, 0.85)", border: "rgb(0, 0, 0)" },
  };

  const statusKeys = Object.keys(stats?.ticketsByStatus ?? {});
  const ticketsByStatusChart = {
    labels: statusKeys.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    datasets: [
      {
        data: statusKeys.map((s) => stats.ticketsByStatus[s]),
        backgroundColor: statusKeys.map(
          (s) => statusColors[s]?.bg ?? "rgba(13, 114, 236, 0.85)",
        ),
        borderColor: statusKeys.map(
          (s) => statusColors[s]?.border ?? "rgb(0, 0, 0)",
        ),
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  };

  const priorityColors = {
    low: "rgba(52, 211, 153, 0.8)",
    medium: "rgba(59, 130, 246, 0.8)",
    high: "rgba(251, 191, 36, 0.8)",
    critical: "rgba(239, 68, 68, 0.8)",
  };

  const priorityKeys = Object.keys(stats?.ticketsByPriority ?? {});
  const ticketsByPriorityChart = {
    labels: priorityKeys.map((p) => p.charAt(0).toUpperCase() + p.slice(1)),
    datasets: [
      {
        label: "Tickets",
        data: priorityKeys.map((p) => stats.ticketsByPriority[p]),
        backgroundColor: priorityKeys.map(
          (p) => priorityColors[p] ?? "rgba(148,163,184,0.8)",
        ),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const baseChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.9)",
        padding: 10,
        cornerRadius: 8,
        titleFont: { size: 12 },
        bodyFont: { size: 13, weight: "bold" },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 }, color: "#94a3b8" },
      },
      y: {
        grid: { color: "rgba(148,163,184,0.1)" },
        ticks: { font: { size: 11 }, color: "#94a3b8" },
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: { font: { size: 12 }, padding: 16, usePointStyle: true },
      },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.9)",
        padding: 10,
        cornerRadius: 8,
      },
    },
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans overflow-hidden">
      {/* SIDEBAR */}
      <aside
        className={`bg-white shadow-xl transition-all duration-300 ease-in-out flex flex-col z-50 shrink-0
          ${navOpen ? "w-56" : "w-[68px]"}`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            {navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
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

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Main Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">Overview · Last 6 months</p>
        </header>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <StatCard
                icon={<Users size={22} />}
                iconBg="bg-blue-50"
                iconColor="text-blue-500"
                label="Total Users"
                value={stats?.totalUsers?.toLocaleString() ?? "—"}
              />
              <StatCard
                icon={<CheckSquare size={22} />}
                iconBg="bg-emerald-50"
                iconColor="text-emerald-500"
                label="Tickets Solved"
                value={stats?.solvedTickets?.toLocaleString() ?? "—"}
              />
              <StatCard
                icon={<AlertTriangle size={22} />}
                iconBg="bg-amber-50"
                iconColor="text-amber-500"
                label="Open Tickets"
                value={stats?.openTickets?.toLocaleString() ?? "—"}
              />
              <StatCard
                icon={<Activity size={22} />}
                iconBg="bg-violet-50"
                iconColor="text-violet-500"
                label="Total Tickets"
                value={stats?.totalTickets?.toLocaleString() ?? "—"}
              />
            </div>

            {/* ── Charts Row 1: Line + Bar ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <ChartCard
                title="New Users per Month"
                subtitle="Registrations over the last 6 months"
              >
                <div className="h-56">
                  <Line data={usersPerMonthChart} options={baseChartOptions} />
                </div>
              </ChartCard>

              <ChartCard
                title="Tickets Created per Month"
                subtitle="Volume trend over the last 6 months"
              >
                <div className="h-56">
                  <Bar data={ticketsPerMonthChart} options={baseChartOptions} />
                </div>
              </ChartCard>
            </div>

            {/* ── Charts Row 2: Doughnut + Bar ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ChartCard
                title="Tickets by Status"
                subtitle="Distribution of ticket statuses"
              >
                <div className="h-64">
                  {statusKeys.length > 0 ? (
                    <Doughnut
                      data={ticketsByStatusChart}
                      options={doughnutOptions}
                    />
                  ) : (
                    <EmptyState />
                  )}
                </div>
              </ChartCard>

              <ChartCard
                title="Tickets by Priority"
                subtitle="Breakdown by priority level"
              >
                <div className="h-64">
                  {priorityKeys.length > 0 ? (
                    <Bar
                      data={ticketsByPriorityChart}
                      options={{
                        ...baseChartOptions,
                        plugins: {
                          ...baseChartOptions.plugins,
                          legend: { display: false },
                        },
                      }}
                    />
                  ) : (
                    <EmptyState />
                  )}
                </div>
              </ChartCard>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const EmptyState = () => (
  <div className="h-full flex flex-col items-center justify-center text-gray-300">
    <BarChart2 size={36} />
    <p className="text-sm mt-2">No data available</p>
  </div>
);

export default Dashboard;
