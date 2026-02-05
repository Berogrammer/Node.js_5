import { commentModel } from "../../Database/Models/comment.model.js";

export const createComment = async (req, res, next) => {
    try {

        const comment = await commentModel.create({
            ...req.body,
            user: req.userId
        });

        res.status(201).json(comment);

    } catch (error) {
        next(error);
    }
};


export const getMyComments = async (req, res) => {
    const comments = await commentModel.find({ user: req.userId });
    res.json(comments);
};

export const updateComment = async (req, res) => {
    const { id } = req.params;
    const comment = await commentModel.findOneAndUpdate(
        { _id: id, user: req.userId },
        req.body,
        { new: true }
    );
    if (!comment) return res.status(403).json({ message: "Not allowed" });
    res.json(comment);
};

export const deleteComment = async (req, res) => {
    const { id } = req.params;
    const comment = await commentModel.findOneAndDelete({ _id: id, user: req.userId });
    if (!comment) return res.status(403).json({ message: "Not allowed" });
    res.json({ message: "Comment deleted" });
};
