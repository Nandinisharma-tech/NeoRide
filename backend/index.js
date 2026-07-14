import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config(); // loads .env into process.env — must run before anything uses it

const app = express();

app.use(cors());              // allow frontend to call this API
app.use(express.json());      // parse incoming JSON bodies (req.body)

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "NeoRide API" });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();          // wait for DB before accepting requests
  app.listen(PORT, () => console.log(`🚗 NeoRide API running on port ${PORT}`));
};

startServer();