import express from "express";
import { protect } from "../middleware/auth.js";
import { getLeads, getLead, stats } from "../controllers/leadController.js";

const router = express.Router();

router.get("/", protect, getLeads);
router.get("/stats", protect, stats);   // <----- ADD THIS
router.get("/:id", protect, getLead);

export default router;
