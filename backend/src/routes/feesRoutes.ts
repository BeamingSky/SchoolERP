import express from "express";
import {
  getFees,
  getFeesByStudent,
  addFee,
  updateFee,
  deleteFee,
} from "../sheets/fees";

const router = express.Router();

// GET all fees
router.get("/", async (req, res) => {
  try {
    const data = await getFees();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});

// GET fees by StudentID
router.get("/:studentId", async (req, res) => {
  try {
    const data = await getFeesByStudent(req.params.studentId);
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch student fees" });
  }
});

// POST → Add new fee
router.post("/", async (req, res) => {
  try {
    const result = await addFee(req.body);
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to add fee" });
  }
});

// PUT → Update fee by row
router.put("/:rowNumber", async (req, res) => {
  try {
    const updated = await updateFee(Number(req.params.rowNumber), req.body);
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Failed to update fee" });
  }
});

// DELETE → Delete fee by row
router.delete("/:rowNumber", async (req, res) => {
  try {
    const result = await deleteFee(Number(req.params.rowNumber));
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to delete fee" });
  }
});

export default router;
