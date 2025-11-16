import express from "express";
import { addVoter } from "../controllers/addvoter.js";

const router = express.Router();

// POST route for adding a new voter
router.post("/addVoter", addVoter);

export default router;
