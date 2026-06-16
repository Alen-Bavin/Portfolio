import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, LogOut, Menu, X } from "lucide-react";
import { useAdmin } from "../context/AdminContext";

function Navbar() {
  const { isAdmin, setShowAdminModal, logout } = useAdmin();
  const [isOpen, setIsOpen] = useState(false);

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

        {/* Desktop Navigation Links */}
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

        {/* Mobile Menu Buttons */}
        <div className="flex items-center md:hidden gap-2">
          {isAdmin ? (
            <button onClick={logout} className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 text-rose-600 rounded-lg font-bold text-xs uppercase hover:bg-rose-100 transition-colors border border-rose-200" title="End Admin Session">
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <button onClick={() => setShowAdminModal(true)} className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Admin Access">
              <Shield size={20} />
            </button>
          )}
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden border-b border-blue-100 bg-white/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-sm font-bold tracking-wide uppercase transition-colors duration-200 flex items-center ${
                      isActive
                        ? "bg-blue-50 text-blue-900 border border-blue-100/50"
                        : "text-slate-600 hover:text-blue-700 hover:bg-blue-50/50"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;