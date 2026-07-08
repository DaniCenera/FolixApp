import { CalendarDays, Heart, Map, Menu, PlusCircle, Search, X } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Inicio", icon: CalendarDays },
  { to: "/explorar", label: "Explorar", icon: Search },
  { to: "/mapa", label: "Mapa", icon: Map },
  { to: "/mis-folixas", label: "Mis folixas", icon: Heart },
  { to: "/publicar", label: "Publicar evento", icon: PlusCircle },
];

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-crema text-pizarra">
      <header className="sticky top-0 z-50 border-b border-white/70 bg-crema/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-asturias text-xl font-black text-white shadow-soft">
              F
            </span>
            <span>
              <span className="block text-xl font-black tracking-tight text-asturias">Folixapp</span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-cantabrico sm:block">
                Agenda cultural asturiana
              </span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>

          <button className="icon-button lg:hidden" aria-label="Abrir menú" onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="grid gap-2 border-t border-white/70 px-4 py-3 lg:hidden">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main>{children}</main>
    </div>
  );
}
