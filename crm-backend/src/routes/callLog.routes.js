import express from "express";
import {
  createCallLog,
  getCallLogs,
  getCallLogStats,
} from "../controllers/calllog.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createCallLog);
router.get("/", authMiddleware, getCallLogs);
router.get("/stats", authMiddleware, getCallLogStats);

export default router;
