import express from "express";
import {
  getExams,
  getExamById,
  addExam,
  updateExam,
  deleteExam,
} from "../sheets/exam";

const router = express.Router();

// GET all exams
router.get("/", async (req, res) => {
  try {
    const data = await getExams();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

// GET exam by ExamID
router.get("/:examId", async (req, res) => {
  try {
    const exam = await getExamById(req.params.examId);
    if (!exam) return res.status(404).json({ error: "Exam not found" });
    res.json(exam);
  } catch {
    res.status(500).json({ error: "Failed to fetch exam" });
  }
});

// POST → Add new exam
router.post("/", async (req, res) => {
  try {
    const result = await addExam(req.body);
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to add exam" });
  }
});

// PUT → Update exam by row
router.put("/:rowNumber", async (req, res) => {
  try {
    const updated = await updateExam(Number(req.params.rowNumber), req.body);
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed to update exam" });
  }
});

// DELETE → Delete exam by row
router.delete("/:rowNumber", async (req, res) => {
  try {
    const result = await deleteExam(Number(req.params.rowNumber));
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to delete exam" });
  }
});

export default router;
