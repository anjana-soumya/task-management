import React, { useState } from "react";

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedText, setUpdatedText] = useState(task.title);
  const [updatedPriority, setUpdatedPriority] = useState(task.priority);
  const [updatedStatus, setUpdatedStatus] = useState(task.status);

  const handleSave = () => {
    onUpdate(task._id, {
      title: updatedText,
      priority: updatedPriority,
      status: updatedStatus,
    });
    setIsEditing(false);
  };

  return (
    <div
      style={{
        padding: "12px",
        margin: "10px 0",
        background: "#f4f4f4",
        borderRadius: "8px",
      }}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={updatedText}
            onChange={(e) => setUpdatedText(e.target.value)}
            style={{ padding: "6px", width: "60%" }}
          />

          <select
            value={updatedPriority}
            onChange={(e) => setUpdatedPriority(e.target.value)}
            style={{ marginLeft: "10px", padding: "6px" }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            value={updatedStatus}
            onChange={(e) => setUpdatedStatus(e.target.value)}
            style={{ marginLeft: "10px", padding: "6px" }}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <button onClick={handleSave} style={{ marginLeft: "10px" }}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>Priority: {task.priority}</p>
          <p>Status: {task.status}</p>

          <button
            onClick={() => setIsEditing(true)}
            style={{ marginRight: "10px" }}
          >
            Edit
          </button>
          <button onClick={() => onDelete(task._id)} style={{ color: "red" }}>
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default TaskItem;
