import { Routes, Route } from "react-router-dom";
import ProjectDashboard from "./pages/ProjectDashboard";
import TaskList from "./pages/TaskList";
import TaskComments from "./pages/TaskDetails";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProjectDashboard />} />
      <Route path="/project/:projectId" element={<TaskList />} />
      <Route path="/task/:taskId" element={<TaskComments />} />
    </Routes>
  );
}
