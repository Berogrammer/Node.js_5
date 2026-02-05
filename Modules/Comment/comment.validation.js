import Joi from "joi";

export const createCommentSchema = Joi.object({
    content: Joi.string().required(),
    post: Joi.string().hex().length(24).required()
});
