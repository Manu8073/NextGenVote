import express from "express";
import { sendOtp } from "../controllers/forgot/sendotp.js";
import { verifyOtp } from "../controllers/forgot/verifyotp.js";
import { resetPassword } from "../controllers/forgot/resetpass.js";

const router = express.Router();

router.post("/forgot-password", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);

export default router;
