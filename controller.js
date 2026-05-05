import { readTasks, writeTasks } from "./fileHandler.js";

const validStatuses = ["To Do", "In Progress", "Completed"];

export const createTask = (req, res) => {
  const tasks = readTasks();
  const { title, description = "", status } = req.body;

  if (!title || !status) {
    return res
      .status(400)
      .json({ message: "Title and status are required" });
  }

  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      message: "Status must be To Do, In Progress, or Completed"
    });
  }

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description,
    status
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
};

export const getAllTasks = (req, res) => {
  const tasks = readTasks();

  const { status, search } = req.query;

  let filteredTasks = tasks;

  if (status) {
    filteredTasks = filteredTasks.filter(
      (task) => task.status.toLowerCase() === status.toLowerCase()
    );
  }

  if (search) {
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description?.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.status(200).json(filteredTasks);
};

export const getTaskById = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.status(200).json(task);
};

export const updateTask = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);
  const { title, description, status } = req.body;

  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      message: "Status must be To Do, In Progress, or Completed"
    });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title ?? tasks[taskIndex].title,
    description: description ?? tasks[taskIndex].description,
    status: status ?? tasks[taskIndex].status
  };

  writeTasks(tasks);

  res.status(200).json(tasks[taskIndex]);
};

export const deleteTask = (req, res) => {
  const tasks = readTasks();
  const id = Number(req.params.id);

  const filteredTasks = tasks.filter((task) => task.id !== id);

  if (tasks.length === filteredTasks.length) {
    return res.status(404).json({ message: "Task not found" });
  }

  writeTasks(filteredTasks);

  res.status(200).json({ message: "Task deleted successfully" });
};