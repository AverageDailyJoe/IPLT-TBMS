import React, { useContext, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { UserContext } from "@/contexts/UserContext";
import {
  Users,
  CheckSquare,
  BarChart,
  AlertTriangle,
  Menu,
  X,
  LogOut,
  ClipboardPlus,
  BookCheck,
  UsersRound
} from "lucide-react";
const Dashboard = () => {
  const { user } = useContext(UserContext);
  const [navOpen, setNavOpen] = useState(false);

  const openNav = () => {
    setNavOpen(true);
  };

  const closeNav = () => {
    setNavOpen(false);
  };

  return (
    // Padding p-6 atau p-8 sudah cukup untuk memberi jarak dari tepi layar
    <div className="flex min-h-screen bg-gray-50 overflow-hidden font-sans">
      {" "}
      {/* SIDEBAR */}
      <aside
        className={`bg-white shadow-xl transition-all duration-300 ease-in-out flex flex-col z-50 shrink-0
      ${navOpen ? "w-64" : "w-20"}`}
      >
        {/* Logo Section */}
        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            {navOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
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
            to="/ticket"
            icon={<BookCheck size={22} />}
            label="Ticket List"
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
      {/* AREA KONTEN UTAMA: Gunakan flex-1 agar mengisi sisa layar */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <div className="w-full">
          {/* Header Section */}
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Main Dashboard</h1>
          </header>

          {/* Stats Cards: Gunakan grid 4 kolom untuk layar besar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <Users size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500 font-medium">Total Users</p>
                <p className="text-2xl font-bold text-gray-800">1,234</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="bg-green-100 p-3 rounded-lg text-green-600">
                <CheckSquare size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500 font-medium">
                  Tickets Solved
                </p>
                <p className="text-2xl font-bold text-gray-800">85</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg text-yellow-600">
                <AlertTriangle size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500 font-medium">
                  Open Tickets
                </p>
                <p className="text-2xl font-bold text-gray-800">12</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                <BarChart size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500 font-medium">
                  System Status
                </p>
                <p className="text-lg font-bold text-emerald-600">
                  All Systems Go
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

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

export default Dashboard;
