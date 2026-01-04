import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getNotificationSettings,
  updateNotificationSettings,
} from "../controllers/notificationSettings.controller.js";

const router = express.Router();

router.get("/", auth, getNotificationSettings);
router.put("/", auth, updateNotificationSettings);

export default router;
