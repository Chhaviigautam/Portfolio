import express from "express";
import Skill from "../models/skill.js";

const router = express.Router();

// GET /api/skills
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;