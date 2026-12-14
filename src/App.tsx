import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import { DesignSystemPreview } from "@/pages/PlaceholderPage";
import ProjectsPage from "./pages/project/ProjectsPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectDetailsPage from "./pages/project/ProjectDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import MyTaskPage from "./pages/task/MyTaskPage";
import CalendarPage from "./pages/calendar/CalendarPage";
import AnalyticsPage from "./pages/analytics/AnalyticsPage";
import SettingsPage from "./pages/setting/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="tasks" element={<MyTaskPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="preview" element={<DesignSystemPreview />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
