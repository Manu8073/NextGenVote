// contactRoute.js
import express from "express";
import { submitContact } from "../controllers/contactus.js";

const router = express.Router();

router.post("/contacts", submitContact);

export default router;
