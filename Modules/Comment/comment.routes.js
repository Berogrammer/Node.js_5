import { validate } from "../../Middleware/validation.middleware.js";
import { createCommentSchema } from "./comment.validation.js";

import express from "express";
import { auth } from "../../Middleware/auth.middleware.js";
import {
    createComment,
    deleteComment,
    getMyComments,
    updateComment
} from "./comment.controller.js";

const router = express.Router();

router.use(auth);
router.post("/comments", validate(createCommentSchema), createComment);
router.get("/comments", getMyComments);
router.put("/comments/:id", updateComment);
router.delete("/comments/:id", deleteComment);

export default router;
