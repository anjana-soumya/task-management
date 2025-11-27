import React from "react";
import TasksPage from "./pages/TasksPage";
import { TaskProvider } from "./context/TaskContext";

const App = () => {
  return (
    // Pass your logged-in user ID here later
    <TaskProvider userId="12345">
      <TasksPage />
    </TaskProvider>
  );
};

export default App;
