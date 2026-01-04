import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getAgentPerformance,
  getLeadConversionReport,
} from "../controllers/report.controller.js";
import { getSalesReport } from "../controllers/report.controller.js";

const router = express.Router();

router.get("/agent-performance", auth, getAgentPerformance);
router.get("/lead-conversion", auth, getLeadConversionReport);
router.get("/sales", auth, getSalesReport);

export default router;
