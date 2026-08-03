import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import profileRoutes from "./routes/profileRoute.js";
import projectRoutes from "./routes/projectRoute.js";
import skillRoutes from "./routes/skillRoute.js";
import experienceRoutes from "./routes/experienceRoute.js";
import achievementRoutes from "./routes/achievementRoute.js";

const app = express();
const PORT = process.env.PORT || 5000;

await connectDB();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/achievements", achievementRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
