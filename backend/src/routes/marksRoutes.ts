import express from "express";
import {
  getMarks,
  getMarkById,
  addMark,
  updateMark,
  deleteMark,
} from "../sheets/marks";

const router = express.Router();

// ✅ Get all marks
router.get("/", async (req, res) => {
  try {
    const data = await getMarks();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch marks" });
  }
});

// ✅ Get single mark by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await getMarkById(req.params.id);
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ error: "Mark not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch mark" });
  }
});

// ✅ Add new mark
router.post("/", async (req, res) => {
  try {
    const result = await addMark(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to add mark" });
  }
});

// ✅ Update mark
router.put("/:id", async (req, res) => {
  try {
    const result = await updateMark(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to update mark" });
  }
});

// ✅ Delete mark
router.delete("/:id", async (req, res) => {
  try {
    const result = await deleteMark(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to delete mark" });
  }
});

export default router;
