import express from "express";
import {
  getAttendance,
  getAttendanceByStudent, // 👈 use this
  addAttendance,
  updateAttendance,
  deleteAttendance,
} from "../sheets/attendance";

const router = express.Router();

// GET all attendance
router.get("/", async (req, res) => {
  try {
    const data = await getAttendance();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});

// ✅ GET attendance by StudentID (cleaner now)
router.get("/student/:studentId", async (req, res) => {
  try {
    const data = await getAttendanceByStudent(req.params.studentId);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch attendance for student" });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const result = await addAttendance(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to add attendance" });
  }
});

// ✅ PUT update attendance
router.put("/:rowNumber", async (req, res) => {
  try {
    const { rowNumber } = req.params;
    const updated = await updateAttendance(Number(rowNumber), req.body);
    res.json(updated);
  } catch (err) {
    console.error("Error updating attendance:", err);
    res.status(500).json({ error: "Failed to update attendance" });
  }
});

// DELETE
router.delete("/:rowNumber", async (req, res) => {
  try {
    const result = await deleteAttendance(Number(req.params.rowNumber));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to delete attendance" });
  }
});

export default router;
