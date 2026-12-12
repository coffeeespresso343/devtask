import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import { DesignSystemPreview, PlaceholderPage } from "@/pages/PlaceholderPage";
import ProjectsPage from "./pages/project/ProjectsPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectDetailsPage from "./pages/project/ProjectDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import MyTaskPage from "./pages/task/MyTaskPage";
import CalendarPage from "./pages/calendar/CalendarPage";
import AnalyticsPage from "./pages/analytics/AnalyticsPage";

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
          <Route
            path="settings"
            element={<PlaceholderPage title="Settings" />}
          />
          <Route path="preview" element={<DesignSystemPreview />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
