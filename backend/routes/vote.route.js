import { addVote } from "../controllers/votes.js";

import express from "express";

const router = express.Router();

router.post("/add", addVote);

export default router;
