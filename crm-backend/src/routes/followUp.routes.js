import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  createFollowUp,
  getFollowUps,
  getFollowUpStats,
  updateFollowUp,
} from "../controllers/followUp.controller.js";

const router = express.Router();

router.post("/", auth, createFollowUp);
router.get("/", auth, getFollowUps);
router.get("/stats", auth, getFollowUpStats);
router.put("/:id", auth, updateFollowUp);



export default router;
