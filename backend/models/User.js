import mongoose from "mongoose";

const { Schema, model } = mongoose;

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // select:false = never leaks in queries by default
    role: { type: String, enum: ["rider", "driver", "admin"], default: "rider" },
    isEmailVerified: { type: Boolean, default: false },
    otp: { type: String, select: false },
    otpExpires: { type: Date, select: false },
    isOnline: { type: Boolean, default: false },

    // GeoJSON Point — required format for geospatial queries later
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: { type: [Number], default: [0, 0] }, // [longitude, latitude] — note the order!
    },

    // Driver onboarding fields (Phase 5)
    vehicleType: { type: String, default: null }, // e.g. "sedan", "bike", "auto"
    licenseNumber: { type: String, default: null },
    licenseImageUrl: { type: String, default: null },
    vehicleRegistrationUrl: { type: String, default: null },
    bankAccountNumber: { type: String, default: null },
    bankIFSC: { type: String, default: null },
    onboardingStep: { type: Number, default: 0 }, // 0 = not started, 1 = profile done, 2 = docs done, 3 = bank done
    isApproved: { type: Boolean, default: false }, // admin approves after Phase 7's Video KYC
  },
  { timestamps: true } // auto-adds createdAt / updatedAt
);

// Critical for Phase 6 "find nearby drivers" queries
UserSchema.index({ location: "2dsphere" });

const User = model("User", UserSchema);
export default User;