import React, { useState } from "react";
import { Plus } from "lucide-react";
import "./AddTask.css";

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(""); // <-- Correct lowercase

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) return;

    onAddTask({
      id: Date.now(),
      title,
      description,
      date,       // <-- Send date properly
      completed: false,
    });

    // Reset fields
    setTitle("");
    setDescription("");
    setDate("");
  };

  return (
    <div className="add-task-form">
      <div className="input-group">
        <input
          type="text"
          className="task-input"
          placeholder="Enter Task Title."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          className="task-input"
          placeholder="Enter Task Description."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <label>Date</label>
      <input
        type="date"
        className="task-input"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="add-button" onClick={handleSubmit}>
        <Plus size={20} />
        Add Task
      </button>
    </div>
  );
}

export default AddTaskForm;
