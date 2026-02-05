import { postModel } from "../../Database/Models/post.model.js";

export const createPost = async (req, res, next) => {
    try {

        const post = await postModel.create({
            ...req.body,
            user: req.userId
        });

        res.status(201).json(post);

    } catch (error) {
        next(error);
    }
};

export const getMyPosts = async (req, res) => {
    const posts = await postModel.find({ user: req.userId });
    res.json(posts);
};

export const updatePost = async (req, res) => {
    const { id } = req.params;
    const post = await postModel.findOneAndUpdate(
        { _id: id, user: req.userId },
        req.body,
        { new: true }
    );
    if (!post) return res.status(403).json({ message: "Not allowed" });
    res.json(post);
};

export const deletePost = async (req, res) => {
    const { id } = req.params;
    const post = await postModel.findOneAndDelete({ _id: id, user: req.userId });
    if (!post) return res.status(403).json({ message: "Not allowed" });
    res.json({ message: "Post deleted" });
};
