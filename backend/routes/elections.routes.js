import { Router } from "express";
import { addElection } from "../controllers/elections/addElection.js";
import { getElections } from "../controllers/elections/getElections.js";

const router = Router();

router.post("/", addElection);
router.get("/", getElections);

export default router;
