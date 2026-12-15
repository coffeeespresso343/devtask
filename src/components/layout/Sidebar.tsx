import { cn } from "@/lib/cn";
import { navItems } from "@/lib/nav";
import { useUiStore } from "@/store/uiStore";
import { CodeXml, Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { useAuthStore } from "@/store/authStore";

const Sidebar = () => {
  const { theme, toggleTheme } = useUiStore();
  const user = useAuthStore((s) => s.user);
  const name = user?.name ?? "?";
  const role = user?.role ?? "";
  const color = user?.avatarColor;

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-line bg-sidebar p-4">
      <div className="mb-8 flex items-center gap-2 px-2 text-xl font-extrabold">
        <span className="rounded-lg bg-linear-to-br from-primary to-secondary p-1.5 text-white">
          <CodeXml size={20} />
        </span>
        DevTask
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                isActive
                  ? "bg-linear-to-r from-primary to-secondary text-white shadow-glow"
                  : "text-muted hover:bg-elevated hover:text-fg active:scale-98",
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={toggleTheme}
        className="mb-3 flex items-center gap-3 rounded-xl bg-elevated px-3 py-2.5 text-sm text-muted hover:text-fg"
      >
        {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
        {theme === "dark" ? "Dark Mode" : "Light Mode"}
      </button>

      <div className="flex items-center gap-4 border-t border-line px-2 pt-4">
        <Avatar name={name} color={color} />
        <div className="leading-tight">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-muted">{role}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
