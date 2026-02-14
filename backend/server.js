import express from "express";
import mongoose from "mongoose";

const app = express();

// Middleware
app.use(express.json());

// MongoDB Local Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/hospitalDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

// Test Route
app.get("/", (req, res) => {
  res.send("Server Running with MongoDB Connected");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
