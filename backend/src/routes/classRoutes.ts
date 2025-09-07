import express from "express";
import {
  getClasses,
  addClass,
  updateClass,
  deleteClass,
} from "../sheets/class";

const router = express.Router();

// GET all classes
router.get("/", async (req, res) => {
  try {
    const data = await getClasses();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch classes" });
  }
});

// POST → Add new class
router.post("/", async (req, res) => {
  try {
    const result = await addClass(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to add class" });
  }
});

// PUT → Update class by row
router.put("/:rowNumber", async (req, res) => {
  try {
    const updated = await updateClass(Number(req.params.rowNumber), req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update class" });
  }
});

// DELETE → Delete class by row
router.delete("/:rowNumber", async (req, res) => {
  try {
    const result = await deleteClass(Number(req.params.rowNumber));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to delete class" });
  }
});

export default router;
