import express from "express";
import { logIn, signUp, logOut } from "../controllers/user.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { apiRateLimiter } from "../middlewares/rateLimiting.middleware.js";

const router = express.Router();

router.post('/signup', apiRateLimiter, signUp);

router.post('/login', apiRateLimiter, logIn);
router.post('/logout', verifyToken, logOut);

export default router;