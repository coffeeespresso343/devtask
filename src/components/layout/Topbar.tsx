import { motion } from "framer-motion";
import {
  ArrowUpRightFromSquare,
  Bell,
  ChevronDown,
  Search,
  Settings,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Avatar from "../ui/Avatar";
import { currentUser } from "@/lib/nav";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "@/hooks/useNotifications";
import { cn } from "@/lib/cn";

const Topbar = () => {
  const [menu, setMenu] = useState<"profile" | "notifications" | null>(null);
  const { items, readIds, unreadCount, markRead, markAllRead } =
    useNotifications();

  const searchRef = useRef<HTMLInputElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const notiRef = useRef<HTMLDivElement>(null);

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
      if (
        !profileRef.current?.contains(e.target as Node) &&
        !notiRef.current?.contains(e.target as Node)
      )
        setMenu(null);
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
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-bg/80 backdrop-blur px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))] lg:px-8">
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

      <div ref={notiRef} className="ml-auto sm:relative">
        <button
          onClick={() => toggle("notifications")}
          className="relative rounded-xl bg-elevated p-2.5 text-muted hover:text-fg active:scale-98 transition"
        >
          <Bell size={18} />

          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </button>

        {menu === "notifications" && (
          <motion.div
            initial={{ y: 0, opacity: "50%" }}
            animate={{ y: "1%", opacity: "100%" }}
            transition={{ type: "tween", duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "absolute inset-x-0 top-full mt-2 overflow-y-auto scrollbar-none max-h-[calc(100vh-12rem)] max-w-[calc(100vw-2rem)]",
              "rounded-card border border-line bg-card p-3 text-sm shadow-xl sm:inset-x-auto sm:right-0 sm:w-80",
            )}
          >
            <div className="mb-2 flex items-center justify-between px-px">
              <p className="font-semibold">Notifications</p>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-primary hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>
            {items.length === 0 ? (
              <p className="px-1 py-4 text-center text-muted">
                You're all caught up.
              </p>
            ) : (
              <ul className="space-y-1">
                {items.map((n) => (
                  <li key={n.id}>
                    <button
                      onClick={() => {
                        markRead(n.id);
                        setMenu(null);
                        navigate(`/projects/${n.projectId}?task=${n.taskId}`);
                      }}
                      className="group flex w-full text-left items-start justify-between gap-2 rounded-lg px-2 py-2 text-xs hover:bg-elevated"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`size-1.5 shrink-0 rounded-full ${n.tone === "danger" ? "bg-danger" : "bg-warning"}`}
                        />
                        <span
                          className={`${readIds.includes(n.id) ? "text-muted" : "text-xs font-semibold"}`}
                        >
                          {n.text}
                        </span>
                      </span>
                      <span className="text-muted shrink-0 opacity-20 group-hover:opacity-100">
                        <ArrowUpRightFromSquare size={12} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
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
