const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());

// In-memory array
let tasks = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Build Node.js API", completed: true },
  { id: 3, title: "Complete internship project", completed: false }
];

let nextId = 4;

app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running!' });
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Post new task
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: nextId++,
    title: req.body.title,
    completed: req.body.completed || false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Put - update task (mark as completed/incomplete)
app.put('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }
  
  tasks[taskIndex] = { 
    ...tasks[taskIndex], 
    ...req.body 
  };
  
  res.json(tasks[taskIndex]);
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== taskId);
  
  if (tasks.length === initialLength) {
    return res.status(404).json({ message: 'Task not found' });
  }
  
  res.json({ message: 'Task deleted successfully', id: taskId });
});

// GET AI suggestions
app.get('/api/ai/suggestions', (req, res) => {
  const suggestions = [
    "Review and refactor your code",
    "Add error handling to your API",
    "Create unit tests for your components",
    "Organize your project folder structure",
    "Write documentation for your current project",
    "Learn one new React hook today",
    
  ];
  
  // Return 3 random suggestions
  const randomSuggestions = suggestions
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
  
  res.json({ suggestions: randomSuggestions });
});

// Start server
app.listen(PORT, () => {
  console.log(`server is running on ${PORT} port`);
});