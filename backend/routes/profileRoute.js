import express from "express";
import Profile from "../models/profile.js";

const router = express.Router();

// GET /api/profile
router.get("/", async (req, res) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: "Profile not found. Run the seed script." });
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;