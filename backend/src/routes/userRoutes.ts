import express from "express";
import {
  getUsers,
  getUserById,
  addUser,
  updateUserById,
  deleteUserById,
} from "../sheets/users";

const router = express.Router();

// GET all users
router.get("/", async (req, res) => {
  try {
    const data = await getUsers();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// GET user by UserID
router.get("/:userId", async (req, res) => {
  try {
    const user = await getUserById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// POST → Add new user
router.post("/", async (req, res) => {
  try {
    const result = await addUser(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add user" });
  }
});

// PUT → Update user by UserID
router.put("/:userId", async (req, res) => {
  try {
    const updated = await updateUserById(req.params.userId, req.body);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update user" });
  }
});

// DELETE → Delete user by UserID
router.delete("/:userId", async (req, res) => {
  try {
    const result = await deleteUserById(req.params.userId);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete user" });
  }
});

export default router;
