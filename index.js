import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import emailRoutes from "./routes/emailRoutes.js";
import { verifyEmailConnection } from "./service/emailService.js";

dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/", emailRoutes);
connectDB();
verifyEmailConnection();
app.get("/", (req, res) => {
  res.send("Running");
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
