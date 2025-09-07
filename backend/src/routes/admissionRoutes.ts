import express from "express";
import {
  getAdmissions,
  getAdmissionById,
  addAdmission,
  updateAdmission,
  deleteAdmissionById,
} from "../sheets/admission";

const router = express.Router();

// GET all admissions
router.get("/", async (req, res) => {
  try {
    const data = await getAdmissions();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch admissions" });
  }
});

// GET admission by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await getAdmissionById(req.params.id);
    if (!data) return res.status(404).json({ error: "Admission not found" });
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch admission" });
  }
});

// POST → Add new admission
router.post("/", async (req, res) => {
  try {
    const result = await addAdmission(req.body);
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to add admission" });
  }
});

// PUT → Update admission by ID
router.put("/:id", async (req, res) => {
  try {
    const result = await updateAdmission(req.params.id, req.body);
    if (!result)
      return res.status(404).json({ error: "Admission not found" });
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to update admission" });
  }
});

// DELETE → Delete admission by ID
router.delete("/:id", async (req, res) => {
  try {
    const result = await deleteAdmissionById(req.params.id);
    if (!result)
      return res.status(404).json({ error: "Admission not found" });
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to delete admission" });
  }
});

export default router;
