import { cn } from "@/lib/cn";
import { navItems } from "@/lib/nav";
import { NavLink } from "react-router-dom";

const MobileNavigation = () => {
  return (
    <nav className="fixed inset-x-0 flex bottom-0 z-40 border-t border-line bg-bg/80 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden">
      {navItems
        .filter((i) => i.to !== "/settings")
        .map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 font-semibold text-[11px] transition active:scale-95",
                isActive ? "text-primary" : "text-muted",
              )
            }
          >
            <Icon size={20} />
            {label === "My Tasks" ? "Tasks" : label}
          </NavLink>
        ))}
    </nav>
  );
};

export default MobileNavigation;
