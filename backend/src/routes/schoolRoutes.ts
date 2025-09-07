import express from "express";
import {
  getSchools,
  getSchoolById,
  addSchool,
  updateSchool,
  deleteSchool,
} from "../sheets/school";

const router = express.Router();

// GET all schools
router.get("/", async (req, res) => {
  try {
    const data = await getSchools();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch schools" });
  }
});

// GET school by SchoolID
router.get("/:schoolId", async (req, res) => {
  try {
    const school = await getSchoolById(req.params.schoolId);
    if (!school) return res.status(404).json({ error: "School not found" });
    res.json(school);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch school" });
  }
});

// POST → Add new school
router.post("/", async (req, res) => {
  try {
    const result = await addSchool(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add school" });
  }
});

// PUT → Update school by row
router.put("/:rowNumber", async (req, res) => {
  try {
    const updated = await updateSchool(Number(req.params.rowNumber), req.body);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update school" });
  }
});

// DELETE → Delete school by row
router.delete("/:rowNumber", async (req, res) => {
  try {
    const result = await deleteSchool(Number(req.params.rowNumber));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete school" });
  }
});

export default router;
