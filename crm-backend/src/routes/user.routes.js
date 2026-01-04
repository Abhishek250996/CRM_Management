// routes/user.routes.js
import express from "express";
import auth from "../middleware/auth.middleware.js";
import { getUsers, createUser } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", auth, getUsers);
router.post("/", auth, createUser);

export default router;
