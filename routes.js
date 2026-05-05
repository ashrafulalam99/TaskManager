import express from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "./controller.js";

const router = express.Router();

router.get("/view", getAllTasks);
router.get("/view/:id", getTaskById);
router.post("/create", createTask);
router.put("/update/:id", updateTask);
router.delete("/delete/:id", deleteTask);

export default router;