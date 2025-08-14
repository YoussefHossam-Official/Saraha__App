import { Router } from "express";
import * as authService from "./auth.service.js";

const router = Router();
router.post("/signup", authService.signup);
router.post("/login", authService.login);

router.post("/request-email-code", authService.requestEmailCode);
router.post("/confirm-email", authService.confirmEmail);
export default router;

