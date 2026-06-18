import { Router } from "express";

import {
  signup,
  verifySignupOtp,
  resendSignupOtp,
} from "../controllers/signup.controller.js";

import {
  signin,
  logout,
} from "../controllers/signin.controller.js";

import {
  getCurrentUser,
} from "../controllers/user.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/signup", signup);

router.post(
  "/signup/verify",
  verifySignupOtp
);

router.post(
  "/signup/resend",
  resendSignupOtp
);

router.post("/signin", signin);

router.post("/logout", logout);

router.get(
  "/me",
  verifyJWT,
  getCurrentUser
);
import {
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} from "../controllers/forgotPassword.controller.js";

router.post("/forgot-password", forgotPassword);

router.post(
  "/verify-reset-otp",
  verifyResetOtp
);

router.post(
  "/reset-password",
  resetPassword
);

export default router;