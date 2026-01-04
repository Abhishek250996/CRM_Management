import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  assignLead,
} from "../controllers/lead.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getLeads);
router.get("/:id", authMiddleware, getLeadById);
router.post("/", authMiddleware, createLead);
router.put("/:id", authMiddleware, updateLead);
router.put("/:id/assign", authMiddleware, assignLead);
router.delete("/:id", authMiddleware, deleteLead);

export default router;
