import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getLeadStatuses,
  createLeadStatus,
  deleteLeadStatus,
} from "../controllers/leadStatus.controller.js";

const router = express.Router();

router.get("/", auth, getLeadStatuses);
router.post("/", auth, createLeadStatus);
router.delete("/:id", auth, deleteLeadStatus);

export default router;
