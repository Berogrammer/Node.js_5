import express from "express";
import { signUp, signIn } from "./user.controller.js";
import { validate } from "../../Middleware/validation.middleware.js";
import { signUpSchema, signInSchema } from "./user.validation.js";

const router = express.Router();

router.post("/signup", validate(signUpSchema), signUp);
router.post("/signin", validate(signInSchema), signIn);

export default router;
