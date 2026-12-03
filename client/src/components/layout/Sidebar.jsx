import { NavLink } from "react-router-dom";
import { Activity, LayoutDashboard, Users, Building2 } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/departments", label: "Departments", icon: Building2 },
];

export default function Sidebar() {
  return (
    <aside className="bg-linear-to-b from-slate-900 via-slate-900 to-indigo-950 text-white md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
      <div className="flex items-center gap-3 px-5 py-4 md:px-6 md:py-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-900/40">
          <Activity size={22} />
        </div>
        <div>
          <p className="text-lg font-extrabold leading-tight tracking-tight">WorkPulse</p>
          <p className="text-xs text-slate-400">Employee Management</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:px-4 md:pb-0">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                isActive ? "bg-white/10 text-white shadow-inner" : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <p className="hidden px-6 py-5 text-xs text-slate-500 md:block">
        Built with MongoDB, Express, React and Node.js
      </p>
    </aside>
  );
}