import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getMeetings,
  createMeeting,
  getMeetingStats,
} from "../controllers/meeting.controller.js";

const router = express.Router();

router.get("/", auth, getMeetings);
router.get("/stats", auth, getMeetingStats);
router.post("/", auth, createMeeting);

export default router;
