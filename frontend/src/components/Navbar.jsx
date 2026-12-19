import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TbcLogo from "./TbcLogo";

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const handleLogout = () => {
    logout();
    close();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <TbcLogo />
          <Link to="/" onClick={close} className="hidden text-sm font-bold text-brand-900 sm:block">
            გზამკვლევი
          </Link>
        </div>

        {/* დესკტოპი */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="მთავარი ნავიგაცია">
          <NavLink to="/" end className={linkClass}>მთავარი</NavLink>
          <NavLink to="/careers" className={linkClass}>პროფესიები</NavLink>
          <NavLink to="/advisor" className={linkClass}>AI მრჩეველი</NavLink>
          <NavLink to="/plans" className={linkClass}>ჩემი გეგმები</NavLink>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-sm text-slate-600">{user.name}</span>
              <button type="button" onClick={handleLogout} className="btn-secondary">გასვლა</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">შესვლა</Link>
              <Link to="/register" className="btn-primary">რეგისტრაცია</Link>
            </>
          )}
        </div>

        {/* მობილური მენიუს ღილაკი */}
        <button
          type="button"
          className="btn-secondary px-3 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="მენიუს გახსნა"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="container-page flex flex-col gap-1 border-t border-brand-100 pb-4 pt-2 md:hidden" aria-label="მობილური ნავიგაცია">
          <NavLink to="/" end className={linkClass} onClick={close}>მთავარი</NavLink>
          <NavLink to="/careers" className={linkClass} onClick={close}>პროფესიები</NavLink>
          <NavLink to="/advisor" className={linkClass} onClick={close}>AI მრჩეველი</NavLink>
          <NavLink to="/plans" className={linkClass} onClick={close}>ჩემი გეგმები</NavLink>
          <div className="mt-2 flex flex-col gap-2">
            {user ? (
              <>
                <span className="px-3 text-sm text-slate-600">{user.name}</span>
                <button type="button" onClick={handleLogout} className="btn-secondary">გასვლა</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={close} className="btn-secondary">შესვლა</Link>
                <Link to="/register" onClick={close} className="btn-primary">რეგისტრაცია</Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
