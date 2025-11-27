import { createContext, useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi";

export const TaskContext = createContext();

export const TaskProvider = ({ children, userId }) => {
  const [tasks, setTasks] = useState([]);

  // Load tasks when userId changes
  useEffect(() => {
    if (!userId) return;
    fetchTasks();
  }, [userId]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks(userId);
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ⭐ FIXED: renamed to addTask
  const addTask = async (task) => {
    const res = await createTask(task);
    setTasks((prev) => [...prev, res.data]);
  };

  const modifyTask = async (taskId, updates) => {
    const res = await updateTask(taskId, updates);
    setTasks((prev) =>
      prev.map((t) => (t._id === taskId ? res.data : t))
    );
  };

  const removeTask = async (taskId) => {
    await deleteTask(taskId);
    setTasks((prev) => prev.filter((t) => t._id !== taskId));
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,      // ⭐ updated
        modifyTask,
        removeTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
