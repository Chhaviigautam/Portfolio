import express from "express";
import Achievement from "../models/achievement.js";

const router = express.Router();

// GET /api/achievements
router.get("/", async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ order: 1 });
    res.json(achievements);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;