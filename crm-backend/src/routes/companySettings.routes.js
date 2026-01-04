import express from "express";
import auth from "../middleware/auth.middleware.js";

import {
  getCompanySettings,
  updateCompanySettings,
} from "../controllers/companySettings.controller.js";

const router = express.Router();

router.get("/", auth, getCompanySettings);
router.put("/", auth, updateCompanySettings);

export default router;
