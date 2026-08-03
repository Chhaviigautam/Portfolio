import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    organization: { type: String, required: true },
    role: { type: String, required: true },
    period: String,
    type: {
      type: String,
      enum: ["work", "leadership"],
      default: "work",
    },
    points: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Experience", experienceSchema);