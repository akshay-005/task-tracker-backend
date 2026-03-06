const express = require('express');
const cors = require('cors');
const app = express();

// Allow requests from your frontend
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/auth',  require('./routes/auth.routes'));
app.use('/users', require('./routes/user.routes'));
app.use('/tasks', require('./routes/task.routes'));

// Health check
app.get('/', (req, res) => res.json({ message: 'Task Tracker API is running!' }));

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

module.exports = app;