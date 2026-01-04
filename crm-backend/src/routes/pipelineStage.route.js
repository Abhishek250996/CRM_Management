import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getPipelineStages,
  createPipelineStage,
  deletePipelineStage,
} from "../controllers/pipelineStage.controller.js";

const router = express.Router();

router.get("/", auth, getPipelineStages);
router.post("/", auth, createPipelineStage);
router.delete("/:id", auth, deletePipelineStage);

export default router;
