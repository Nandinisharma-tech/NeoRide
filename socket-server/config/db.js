import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ [Socket Server] MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ [Socket Server] MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;