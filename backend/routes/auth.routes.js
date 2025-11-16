import { Router } from "express";
import { register } from "../controllers/voter/register.js";
import { Login } from "../controllers/voter/Login.js";
import { adminLogin } from "../controllers/admin.js";

const router = Router();
router.post("/register", register);
router.post("/login", Login);
router.post("/admin/login", adminLogin);

export default router;
