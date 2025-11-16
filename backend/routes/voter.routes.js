import { getDescriptor } from "../controllers/voter/getDescriptor.js";
import { getAllVoters } from "../controllers/voter/getAllVoters.js";

import { check } from "../controllers/voter/check.js";
import express from "express";

const router = express.Router();

router.get("/descriptor", getDescriptor);
router.get("/all", getAllVoters);

router.post("/check", check);

export default router;
