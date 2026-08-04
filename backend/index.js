import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import partnerRoutes from "./routes/partner.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "NeoRide API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/partner", partnerRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`🚗 NeoRide API running on port ${PORT}`));
};

startServer();