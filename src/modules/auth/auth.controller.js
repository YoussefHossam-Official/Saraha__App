import { Router } from "express";
<<<<<<< HEAD
import * as authService from "./auth.service.js";

const router = Router();
router.post("/signup", authService.signup);
router.post("/login", authService.login);

router.post("/request-email-code", authService.requestEmailCode);
router.post("/confirm-email", authService.confirmEmail);
export default router;
=======
import * as registrationService from "./service/registration.service.js"
import * as loginService from "./service/login.service.js"
import * as validators from "./auth.validation.js"
import { validation } from "../../middleware/validation.middleware.js";
const router = Router();


router.post("/signup",validation(validators.signup ),registrationService.signup)
router.patch("/confirm-email",registrationService.confirmEmail)
router.post("/login",validation(validators.login),loginService.login)
export default router
>>>>>>> ca7f91de6b36c1dddbdd53c6367332f3bcd41985

