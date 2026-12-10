import { Bell, ChevronDown, Search, Settings, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Avatar from "../ui/Avatar";
import { currentUser } from "@/lib/nav";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const [menu, setMenu] = useState<"profile" | "notifications" | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (menu === null) return;

    const onDown = (e: MouseEvent) => {
      if (!profileRef.current?.contains(e.target as Node)) setMenu(null);
    };

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);

    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const toggle = (m: "profile" | "notifications") =>
    setMenu((cur) => (cur === m ? null : m));

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-bg/80 backdrop-blur px-4 py-3 lg:px-8">
      <div className="relative max-w-md flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          ref={searchRef}
          type="search"
          placeholder="Search tasks, projects"
          className="min-h-10 w-full rounded-xl border border-line bg-bg-2 pl-9 pr-16 text-sm placeholder:text-muted focus:border-primary"
        />
        <kbd className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 rounded border border-line px-1.5 py-0.5 font-mono text-muted text-[10px]">
          Ctrl + K
        </kbd>
      </div>

      <div className="relative ml-auto">
        <button
          onClick={() => toggle("notifications")}
          className="relative rounded-xl bg-elevated p-2.5 text-muted hover:text-fg active:scale-98 transition"
        >
          <Bell size={18} />
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
            3
          </span>
        </button>

        {menu === "notifications" && (
          <div className="absolute right-2 mt-2 w-72 rounded-card border border-line bg-card p-4 text-sm shadow-xl">
            <p className="font-semibold">Notifications</p>
            <p className="mt-2 text-muted">Wired to real data in later.</p>
          </div>
        )}
      </div>

      <div ref={profileRef} className="relative">
        <button
          onClick={() => toggle("profile")}
          className="flex items-center gap-1"
        >
          <Avatar name={currentUser.name} color={currentUser.color} />
          <ChevronDown size={14} className="text-muted hidden sm:block" />
        </button>

        {menu === "profile" && (
          <div className="absolute right-2 mt-2 w-48 rounded-card border border-line bg-card p-2 text-sm shadow-xl">
            <button
              onClick={() => {
                setMenu(null);
                navigate("/settings");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-elevated"
            >
              <User size={16} /> Profile
            </button>

            <button
              onClick={() => {
                setMenu(null);
                navigate("/settings");
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-elevated"
            >
              <Settings size={16} /> Settings
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
