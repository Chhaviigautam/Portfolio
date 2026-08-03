import express from "express";
import Experience from "../models/experience.js";

const router = express.Router();

// GET /api/experience
router.get("/", async (req, res) => {
  try {
    const experience = await Experience.find().sort({ order: 1 });
    res.json(experience);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;