// import built-in packages
import dotenv from "dotenv";
import express, { urlencoded } from "express";
import cors from "cors";
import CookieParser from "cookie-parser";

// load env FIRST
dotenv.config();
// import custom files
import { connectDB } from "./config/db.config.js";
import userRoutes from "./routes/user.route.js";

const app = express();
const port = Number(process.env.PORT) || 3000;
// middleware
app.use(express.json());
app.use(cors());
app.use(CookieParser());
app.use(urlencoded({ extended: true }));
// connect database
connectDB();
// routes
app.use("/api/auth", userRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
