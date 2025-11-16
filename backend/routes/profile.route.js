import express from "express";
import { updateUser } from "../controllers/profile.js";

const router = express.Router();

router.post("/update", updateUser);

export default router;
