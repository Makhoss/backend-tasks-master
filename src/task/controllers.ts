import { Router } from "express";
import {
  createTask,
  deleteByID,
  findAll,
  findByID,
  finishingTask,
  startingTask,
} from "./service.js";

export const TaskRouter = Router();

TaskRouter.get("/", async (req: any, res: any) => {
  try {
    const filters = {
      status: req.query.status || "",
      search: req.query.search || "",
      sortBy: req.query.sortBy || "",
      sortOrder: req.query.sortOrder || "asc",
    };

    const tasks = await findAll(filters, req.userID);
    res.json(tasks);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
});

TaskRouter.get("/:id", async (req, res) => {
  const task = await findByID(req.params.id);
  res.json({ task });
});

TaskRouter.post("/", async (req: any, res: any) => {
  try {
    const task = await createTask({ ...req.body, userID: req.userID });
    res.json({ task });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

TaskRouter.patch("/starting/:id", async (req, res) => {
  try {
    const taskUpdated = await startingTask(req.params.id);
    res.json({ taskUpdated });
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
});

TaskRouter.patch("/finishing/:id", async (req, res) => {
  try {
    const taskUpdated = await finishingTask(req.params.id);
    res.json({ taskUpdated });
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
});

TaskRouter.delete("/:id", async (req, res) => {
  const task = await deleteByID(req.params.id);
  res.json({ task });
});
