import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";

import client from "./apollo";
import Dashboard from "./pages/ProjectDashboard";
import TaskListPage from "./pages/TaskListPage";
import TaskDetails from "./pages/TaskDetails";
import CreateTaskPage from "./pages/CreateTaskPage";
import EditTaskPage from "./pages/EditTaskPage";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ApolloProvider client={client}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/project/:id" element={<TaskListPage />} />
        <Route path="/project/:id/create-task" element={<CreateTaskPage />} />
        <Route path="/task/:id" element={<TaskDetails />} />
        <Route path="/task/:id/edit" element={<EditTaskPage />} />
      </Routes>
    </BrowserRouter>
  </ApolloProvider>
);
