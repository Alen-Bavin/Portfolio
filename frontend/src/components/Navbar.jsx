import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, LogOut } from "lucide-react";
import { useAdmin } from "../context/AdminContext";

function Navbar() {
  const { isAdmin, setShowAdminModal, logout } = useAdmin();

  const navLinks = [
    { name: "Profile", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Achievements", path: "/achievements" },
    { name: "Experience", path: "/experience-education" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/80 border-b border-blue-100 shadow-sm">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-blue-700 via-blue-600 to-yellow-500 bg-clip-text text-transparent flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          <NavLink to="/">Alen Bavin</NavLink>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-2 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative px-5 py-2.5 rounded-lg text-sm font-bold tracking-wide uppercase transition-colors duration-300 ${
                  isActive
                    ? "text-blue-900"
                    : "text-slate-500 hover:text-blue-700 hover:bg-blue-50"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 bg-blue-100/50 rounded-lg shadow-sm border border-blue-200"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          
          <div className="w-px h-6 bg-slate-200 mx-4"></div>
          
          {isAdmin ? (
            <button onClick={logout} className="flex items-center gap-2 px-3 py-2 bg-rose-50 text-rose-600 rounded-lg font-bold text-xs uppercase hover:bg-rose-100 transition-colors border border-rose-200" title="End Admin Session">
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <button onClick={() => setShowAdminModal(true)} className="p-2 text-slate-300 hover:text-blue-500 transition-colors" title="Admin Access">
              <Shield size={20} />
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;