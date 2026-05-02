import express from "express";
import { login, logout, signup } from "../controllers/authController.js";

const router = express.Router();
// User Signup
router.post("/signup", signup);

// User Login
router.post("/login", login);

// User Logout
router.get("/logout", logout);

export default router;