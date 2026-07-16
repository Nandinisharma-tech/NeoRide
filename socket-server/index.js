import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import User from "./models/User.js";

const app = express();
app.use(cors());

// Socket.IO needs a raw http server to attach to — Express alone isn't enough
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*", // during dev only — lock this down to your frontend URL in production
    methods: ["GET", "POST"],
  },
});

// Fires every time a new client (rider or driver app) connects
io.on("connection", (socket) => {
  console.log(`🔌 New client connected: ${socket.id}`);

  // Client should emit this right after connecting, with their user ID
  socket.on("identity", async (userId) => {
    try {
      await User.findByIdAndUpdate(userId, {
        socketId: socket.id,
        isOnline: true,
      });
      console.log(`✅ User ${userId} linked to socket ${socket.id}`);
    } catch (err) {
      console.error("Error setting identity:", err.message);
    }
  });

  // Client joins a private "room" for a specific booking (Phase 6 will use this)
  socket.on("joinBookingRoom", (bookingId) => {
    socket.join("booking-" + bookingId);
    console.log(`📍 Socket ${socket.id} joined room booking-${bookingId}`);
  });

  // Driver/rider sends a live location update while inside a booking room
  socket.on("locationUpdate", ({ bookingId, coordinates }) => {
    // broadcast to everyone else in that booking's room (not back to sender)
    socket.to("booking-" + bookingId).emit("locationUpdate", coordinates);
  });

  // Fires automatically when a client closes the app/tab or loses connection
  socket.on("disconnect", async () => {
    try {
      await User.findOneAndUpdate({ socketId: socket.id }, { isOnline: false, socketId: null });
      console.log(`❌ Client disconnected: ${socket.id}`);
    } catch (err) {
      console.error("Error on disconnect:", err.message);
    }
  });
});

const PORT = process.env.SOCKET_PORT || 5001;

const startServer = async () => {
  await connectDB();
  httpServer.listen(PORT, () => {
    console.log(`🔴 NeoRide Socket Server running on port ${PORT}`);
  });
};

startServer();