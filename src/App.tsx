import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import { DesignSystemPreview, PlaceholderPage } from "@/pages/PlaceholderPage";
import ProjectsPage from "./pages/project/ProjectsPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectDetailsPage from "./pages/project/ProjectDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import MyTaskPage from "./pages/task/MyTaskPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="tasks" element={<MyTaskPage />} />
          <Route
            path="calendar"
            element={<PlaceholderPage title="Calendar" />}
          />
          <Route
            path="analytics"
            element={<PlaceholderPage title="Analytics" />}
          />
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
