import { Router } from "express";
import * as userService from "./user.service.js";
import { authenticateion } from "../../middleware/auth.middleware.js";
const router = Router();
router.get("/", authenticateion(), userService.getProfile);
export default router;
