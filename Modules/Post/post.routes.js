import { validate } from "../../Middleware/validation.middleware.js";
import { createPostSchema } from "./post.validation.js";

import express from "express";
import { auth } from "../../Middleware/auth.middleware.js";
import { createPost, deletePost, getMyPosts, updatePost } from "./post.controller.js";

const router = express.Router();

router.use(auth);
router.post("/posts", validate(createPostSchema), createPost);
router.get("/posts", getMyPosts);
router.put("/posts/:id", updatePost);
router.delete("/posts/:id", deletePost);

export default router;
