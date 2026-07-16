import mongoose from "mongoose";

const { Schema, model } = mongoose;

const UserSchema = new Schema(
  {
    name: String,
    email: String,
    password: String,
    role: { type: String, enum: ["rider", "driver", "admin"], default: "rider" },
    isEmailVerified: { type: Boolean, default: false },
    isOnline: { type: Boolean, default: false },
    socketId: { type: String, default: null },
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] },
    },
  },
  { timestamps: true }
);

UserSchema.index({ location: "2dsphere" });

const User = model("User", UserSchema);
export default User;