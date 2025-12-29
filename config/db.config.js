import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      `mongodb+srv://${process.env.USER_DB}:${process.env.PASS}@cluster0.bacdlme.mongodb.net/Users?`
    );
    console.log(`Database is connected on host ${conn.connection.host}`);
    console.log(`Database is conncected on host ${conn.connection.name}`);
  } catch (error) {
    console.log(`Error is ${error.message}`);
    process.exit(1);
  }
};
