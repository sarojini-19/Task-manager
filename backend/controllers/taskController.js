const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, status, dueDate } = req.body;

  if (!title || !description || !dueDate) {
    res.status(400);
    throw new Error('Please provide title, description, and due date');
  }

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    priority,
    status,
    dueDate
  });

  res.status(201).json(task);
});

// @desc    Get all tasks for current user
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search } = req.query;

  const query = { user: req.user._id };
  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (search) query.title = { $regex: search, $options: 'i' };

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  res.json(tasks);
});

// @desc    Get task statistics for dashboard
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const total = await Task.countDocuments({ user: userId });
  const pending = await Task.countDocuments({ user: userId, status: 'Pending' });
  const inProgress = await Task.countDocuments({ user: userId, status: 'In Progress' });
  const completed = await Task.countDocuments({ user: userId, status: 'Completed' });
  const highPriority = await Task.countDocuments({ user: userId, priority: 'High' });
  const mediumPriority = await Task.countDocuments({ user: userId, priority: 'Medium' });
  const lowPriority = await Task.countDocuments({ user: userId, priority: 'Low' });

  res.json({
    total,
    pending,
    inProgress,
    completed,
    highPriority,
    mediumPriority,
    lowPriority
  });
});

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Task not found');
  }
  res.json(task);
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const { title, description, priority, status, dueDate } = req.body;

  const task = await Task.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Task not found');
  }

  task.title = title || task.title;
  task.description = description || task.description;
  task.priority = priority || task.priority;
  task.status = status || task.status;
  task.dueDate = dueDate || task.dueDate;

  const updatedTask = await task.save();
  res.json(updatedTask);
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task || task.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Task not found');
  }

  await task.remove();
  res.json({ message: 'Task removed' });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};
