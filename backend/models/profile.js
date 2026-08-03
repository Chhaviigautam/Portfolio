import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    institute: String,
    degree: String,
    score: String,
    period: String,
  },
  { _id: false }
);

const socialSchema = new mongoose.Schema(
  {
    github: String,
    linkedin: String,
    leetcode: String,
    email: String,
    phone: String,
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    bio: [{ type: String }],
    location: String,
    resumeUrl: String,
    education: [educationSchema],
    socials: socialSchema,
    stats: {
      cgpa: String,
      problemsSolved: String,
      hackathonWins: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);