import express from "express";
import { sendTestEmail } from "../controllers/emailController.js";

const router = express.Router();

router.post("/send-email", sendTestEmail);

export default router;
