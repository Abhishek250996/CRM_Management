import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  getDeals,
  getDealById,
  createDeal,
  updateDeal,
  deleteDeal,
} from "../controllers/deal.controller.js";
import {
  getPipelineDeals,
  updateDealStage,
} from "../controllers/deal.controller.js";
    
const router = express.Router();

router.get("/", authMiddleware, getDeals);
router.get("/:id", authMiddleware, getDealById);
router.post("/", authMiddleware, createDeal);
router.put("/:id", authMiddleware, updateDeal);
router.delete("/:id", authMiddleware, deleteDeal);

router.get("/pipeline", authMiddleware, getPipelineDeals);
router.put("/:id/stage", authMiddleware, updateDealStage);

export default router;
