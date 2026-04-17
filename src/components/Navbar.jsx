import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Clock, BarChart2, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
      isActive
        ? "bg-emerald-700 text-white"
        : "text-gray-600 hover:bg-gray-100 hover:text-emerald-700"
    }`;

  return (
    <nav className="bg-white border-b shadow-sm px-6 md:px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
          K
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          KeenKeeper
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-3">
        <NavLink to="/" className={linkClass}>
          <Home size={18} /> Home
        </NavLink>
        <NavLink to="/timeline" className={linkClass}>
          <Clock size={18} /> Timeline
        </NavLink>
        <NavLink to="/stats" className={linkClass}>
          <BarChart2 size={18} /> Stats
        </NavLink>
      </div>

      {/* Mobile Button */}
      <button
        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white border-b shadow-md flex flex-col gap-2 p-4 md:hidden">
          <NavLink onClick={() => setOpen(false)} to="/" className={linkClass}>
            <Home size={18} /> Home
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/timeline" className={linkClass}>
            <Clock size={18} /> Timeline
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/stats" className={linkClass}>
            <BarChart2 size={18} /> Stats
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;