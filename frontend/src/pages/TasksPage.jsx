import React, { useState, useEffect } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "../api/taskApi";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");
  const [mood, setMood] = useState("Calm"); // ⭐ REQUIRED
  const [loading, setLoading] = useState(false);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create a new task
  const handleAddTask = async () => {
    if (!newTask.trim()) return;

    const payload = {
      title: newTask,
      priority: newPriority,
      mood: mood, // ⭐ REQUIRED
    };

    console.log("Sending payload:", payload);

    try {
      setLoading(true);
      await createTask(payload);
      setNewTask("");
      fetchTasks();
    } catch (err) {
      console.error("Error creating task:", err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle completed status
  const toggleComplete = async (task) => {
    try {
      await updateTask(task._id, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Task Manager</h2>

      {/* Input Section */}
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={styles.input}
        />

        {/* Priority Dropdown */}
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value)}
          style={styles.select}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {/* ⭐ Mood Dropdown — REQUIRED */}
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          style={styles.select}
        >
          <option value="Calm">Calm</option>
          <option value="Focused">Focused</option>
          <option value="Energetic">Energetic</option>
          <option value="Relaxed">Relaxed</option>
        </select>

        <button onClick={handleAddTask} disabled={loading} style={styles.button}>
          {loading ? "Adding..." : "Add Task"}
        </button>
      </div>

      {/* Task List */}
      <ul style={styles.list}>
        {tasks.map((task) => (
          <li key={task._id} style={styles.taskItem}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />

            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginLeft: "10px",
              }}
            >
              {task.title} — ({task.mood})
            </span>

            <button onClick={() => handleDelete(task._id)} style={styles.deleteBtn}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Simple CSS styles
const styles = {
  container: { padding: "20px", maxWidth: "600px", margin: "auto" },
  inputContainer: { display: "flex", gap: "10px", marginBottom: "20px" },
  input: { flex: 1, padding: "10px" },
  select: { padding: "10px" },
  button: { padding: "10px 15px" },
  list: { listStyle: "none", padding: 0 },
  taskItem: {
    padding: "10px",
    background: "#f5f5f5",
    marginBottom: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  deleteBtn: {
    padding: "5px 10px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default TasksPage;
