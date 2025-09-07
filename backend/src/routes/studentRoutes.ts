import express from "express";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../sheets/students";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const students = await getStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

router.post("/", async (req, res) => {
  try {
    const result = await addStudent(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to add student" });
  }
});

router.put("/:rowNumber", async (req, res) => {
  try {
    const result = await updateStudent(Number(req.params.rowNumber), req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to update student" });
  }
});

router.delete("/:rowNumber", async (req, res) => {
  try {
    const rowNumber = Number(req.params.rowNumber);
    const result = await deleteStudent(rowNumber);
    res.json(result);
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;
