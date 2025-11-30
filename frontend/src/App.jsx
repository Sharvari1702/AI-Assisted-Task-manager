import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import AISuggestions from './components/AISuggestions';
import StatsCard from './components/StatsCard';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // EDIT STATES
  const [editingTask, setEditingTask] = useState(null);
  const [editDescription, setEditDescription] = useState("");
  const [editProgress, setEditProgress] = useState(0);

  const API_URL = 'http://localhost:5000/api';

  // Load all tasks at start
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tasks`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const handleAddTask = async (taskData) => {
    const newTask = {
      title: taskData.title,
      description: taskData.description,
      date: taskData.date,
      completed: false,
      progress: 0,
    };

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      const addedTask = await response.json();
      setTasks([...tasks, addedTask]);
    } catch {
      // local fallback
      setTasks([...tasks, { id: Date.now(), ...newTask }]);
    }
  };

  // Toggle task complete
  const handleToggleTask = async (taskId) => {
    const t = tasks.find((x) => x.id === taskId);
    if (!t) return;

    const updated = { ...t, completed: !t.completed };

    try {
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: updated.completed }),
      });

      setTasks(tasks.map((x) => (x.id === taskId ? updated : x)));
    } catch {
      setTasks(tasks.map((x) => (x.id === taskId ? updated : x)));
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      await fetch(`${API_URL}/tasks/${taskId}`, { method: "DELETE" });
      setTasks(tasks.filter((t) => t.id !== taskId));
    } catch {
      setTasks(tasks.filter((t) => t.id !== taskId));
    }
  };

  // OPEN EDIT TASK MODAL
  const handleEditTask = (task) => {
    setEditingTask(task);
    setEditDescription(task.description);
    setEditProgress(task.progress || 0);
  };

  // SAVE EDITED TASK
  const handleSaveEdit = async () => {
    if (!editingTask) return;

    const updatedTask = {
      ...editingTask,
      description: editDescription,
      progress: editProgress,
    };

    try {
      await fetch(`${API_URL}/tasks/${editingTask.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });

      setTasks(tasks.map((t) =>
        t.id === editingTask.id ? updatedTask : t
      ));
    } catch {
      setTasks(tasks.map((t) =>
        t.id === editingTask.id ? updatedTask : t
      ));
    }

    setEditingTask(null);
  };

  // Stats
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="app-container">
      <div className="background-gradient"></div>

      <div className="main-card">
        <header className="app-header">
          <h1 className="app-title">AI TaskBuddy</h1>
          <p className="app-subtitle">Your Friendly task manager</p>
        </header>

        <StatsCard completed={completedCount} total={totalCount} />

        <AddTaskForm onAddTask={handleAddTask} />

        <AISuggestions apiUrl={API_URL} />

        {loading ? (
          <div className="loading-state"><p>Loading tasks...</p></div>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        )}
      </div>

      {/* EDIT MODAL */}
      {editingTask && (
        <div className="edit-modal">
          <div className="edit-box">

            <h2>Edit Task</h2>

            <label>Description</label>
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />

            <label>Progress (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={editProgress}
              onChange={(e) => setEditProgress(e.target.value)}
            />

            <div className="edit-actions">
              <button onClick={handleSaveEdit}>Save</button>
              <button onClick={() => setEditingTask(null)}>Cancel</button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
