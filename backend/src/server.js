require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const packagingRoutes = require("./routes/packagingRoutes");
const copilotRoutes = require("./routes/copilotRoutes");
const comparisonRoutes = require("./routes/comparisonRoutes");
const optimizationRoutes = require("./routes/optimizationRoutes");
const foodProfileRoutes = require("./routes/foodProfileRoutes");
const designRoutes = require("./routes/designRoutes");
const app = express();

const PORT = process.env.PORT || 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "PackLab backend is running 🚀",
    database: "MongoDB",
  });
});

// APIs
app.use("/api/packaging", packagingRoutes);
app.use("/api/copilot", copilotRoutes);
app.use("/api/comparison", comparisonRoutes);
app.use("/api/optimization", optimizationRoutes);
app.use("/api/food-profiles", foodProfileRoutes);
app.use("/api/designs", designRoutes);
// Connect MongoDB first, then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `🚀 PackLab server running on http://localhost:${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error("❌ Failed to start PackLab:", error.message);
    process.exit(1);
  });