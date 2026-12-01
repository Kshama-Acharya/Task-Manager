const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET: Fetch all tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
});
// GET: Fetch a single task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json(task);

  } catch (error) {
    res.status(400).json({
      message: 'Invalid task ID'
    });
  }
});
// POST: Add a new task
router.post('/', async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;

    if (!title || title.trim().length < 3) {
      return res.status(400).json({
        message: 'Title must contain at least 3 characters'
      });
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      priority
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Update a task
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Invalid task ID' });
  }
});

module.exports = router;