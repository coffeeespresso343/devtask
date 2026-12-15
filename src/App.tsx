import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import ProjectsPage from "./pages/project/ProjectsPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectDetailsPage from "./pages/project/ProjectDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import MyTaskPage from "./pages/task/MyTaskPage";
import CalendarPage from "./pages/calendar/CalendarPage";
import AnalyticsPage from "./pages/analytics/AnalyticsPage";
import SettingsPage from "./pages/setting/SettingsPage";
import DevTest from "./pages/Dev";
import { useEffect, type ReactNode } from "react";
import { useDataStore } from "./store/dataStore";
import { useAuthStore } from "./store/authStore";
import { isConfigured } from "./lib/supabase";
import LoginPage from "./pages/login/LoginPage";
import { Button } from "./components/ui/Button";
import { RotateCcw } from "lucide-react";

function Centered({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6 text-center text-muted">
      {children}
    </main>
  );
}

function Gate() {
  const status = useAuthStore((s) => s.status);
  const init = useAuthStore((s) => s.init);
  const { status: dataStatus, error, load, reset } = useDataStore();

  useEffect(() => (isConfigured ? init() : undefined), [init]);
  useEffect(() => {
    if (status === "signedIn") void load();
    if (status === "signedOut") reset();
  }, [status, load, reset]);

  if (!isConfigured) {
    return (
      <Centered>
        <div className="max-w-sm">
          <p className="font-bold text-fg">Supabase isn't configured.</p>
          <p className="mt-1 text-sm">
            Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local, then
            restart the dev server.
          </p>
        </div>
      </Centered>
    );
  }

  if (status === "loading") return <Centered>Loading...</Centered>;
  if (status === "signedOut") return <LoginPage />;
  if (dataStatus === "error") {
    return (
      <Centered>
        <div className="space-y-3">
          <p className="text-danger">{error}</p>
          <Button variant="ghost" onClick={() => void load()}>
            <RotateCcw size={16} />
            Try again
          </Button>
        </div>
      </Centered>
    );
  }

  if (dataStatus !== "ready")
    return <Centered>Loading your workspace...</Centered>;

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
        <Route path="tasks" element={<MyTaskPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="dev" element={<DevTest />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Gate />
    </BrowserRouter>
  );
}

export default App;
