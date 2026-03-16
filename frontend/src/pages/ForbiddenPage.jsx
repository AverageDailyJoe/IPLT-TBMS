// pages/ForbiddenPage.jsx
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { ShieldX, ArrowLeft, LogOut } from "lucide-react";

const ForbiddenPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  // Sesuaikan value role "SA" dengan yang ada di database kamu
  const isSA = user?.role === "SA";

  const handleGoHome = () => {
    if (isSA) navigate("/main-sa-dashboard");
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 max-w-md w-full p-10 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center">
              <ShieldX size={44} className="text-red-500" strokeWidth={1.5} />
            </div>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              403
            </span>
          </div>
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Akses Ditolak
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed mb-1">
          Kamu tidak memiliki izin untuk mengakses halaman ini.
        </p>
        {user && (
          <p className="text-xs text-slate-400 mb-8">
            Login sebagai{" "}
            <span className="font-semibold text-slate-600">{user.nama}</span>
            {" · "}
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
              {user.role}
            </span>
          </p>
        )}

        <div className="border-t border-slate-100 mb-8" />

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleGoHome}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-150"
          >
            <ArrowLeft size={18} />
            Kembali ke Halaman Utama
          </button>
          <button
            onClick={() => {
              setUser({ username: null });
              sessionStorage.removeItem("username");
              sessionStorage.removeItem("token");
              navigate("/");
            }}
            className="w-full flex items-center justify-center gap-2 text-slate-500 hover:text-slate-700 hover:bg-slate-50 font-medium py-3 px-6 rounded-xl border border-slate-200 transition-colors duration-150"
          >
            <LogOut size={18} />
            Login dengan Akun Lain
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForbiddenPage;
