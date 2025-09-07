import express from "express";
import {
  getNotifications,
  getNotificationById,
  addNotification,
  updateNotification,
  deleteNotification,
} from "../sheets/notifications";

const router = express.Router();

// GET all notifications
router.get("/", async (req, res) => {
  try {
    const data = await getNotifications();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// GET notification by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await getNotificationById(req.params.id);
    if (!data) return res.status(404).json({ error: "Notification not found" });
    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch notification" });
  }
});

// POST → Add new notification
router.post("/", async (req, res) => {
  try {
    const result = await addNotification(req.body);
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to add notification" });
  }
});

// PUT → Update notification
router.put("/:id", async (req, res) => {
  try {
    const result = await updateNotification(req.params.id, req.body);
    if (!result)
      return res.status(404).json({ error: "Notification not found" });
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to update notification" });
  }
});

// DELETE → Delete notification
router.delete("/:id", async (req, res) => {
  try {
    const result = await deleteNotification(req.params.id);
    if (!result)
      return res.status(404).json({ error: "Notification not found" });
    res.json(result);
  } catch {
    res.status(500).json({ error: "Failed to delete notification" });
  }
});

export default router;
