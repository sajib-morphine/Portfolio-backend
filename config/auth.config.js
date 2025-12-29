import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const encodeToken = (id, email) => {
  const payload = { id, email };
  const secretKey = process.env.SECRET_KEY;
  const expiresIn = { expiresIn: "7d" };
  return jwt.sign(payload, secretKey, expiresIn);
};
const authConfig = { encodeToken };
export default authConfig;
