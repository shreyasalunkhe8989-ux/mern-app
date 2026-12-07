import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const Student = mongoose.model("Student", new mongoose.Schema({
  name: { type: String, required: true },
  branch: String,
}, { timestamps: true }));

app.get("/api/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/api/students", async (req, res) => {
  try {
    const s = await Student.create(req.body);
    res.status(201).json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log("Server running on port " + process.env.PORT));
  })
  .catch(err => console.error("DB error:", err.message));