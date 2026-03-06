const prisma = require('../config/prisma');

// POST /tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await prisma.task.create({
      data: { title, description, status: status || 'pending', userId: req.user.id },
    });
    res.status(201).json({ message: 'Task created', task });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /tasks
const getTasks = async (req, res) => {
  try {
    const where = req.user.role === 'admin' ? {} : { userId: req.user.id };
    const tasks = await prisma.task.findMany({
      where,
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// PUT /tasks/:id
const updateTask = async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) return res.status(404).json({ message: 'Task not found.' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this task.' });
    }

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: { ...req.body },
    });
    res.json({ message: 'Task updated', task: updated });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// DELETE /tasks/:id
const deleteTask = async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) return res.status(404).json({ message: 'Task not found.' });
    if (req.user.role !== 'admin' && task.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this task.' });
    }

    await prisma.task.delete({ where: { id: taskId } });
    res.json({ message: 'Task deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };