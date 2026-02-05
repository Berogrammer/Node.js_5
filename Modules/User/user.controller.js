import { userModel } from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../Services/email.service.js";


// ================= SIGN UP =================
export const signUp = async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        const isExist = await userModel.findOne({ email });
        if (isExist) throw new Error("Email already exists");

        const hashedPassword = bcrypt.hashSync(password, 8);

        const user = await userModel.create({
            name,
            email,
            password: hashedPassword
        });

        // Send Welcome Email
        await sendEmail(
            email,
            "Welcome To Social App",
            `<h2>Welcome ${name}</h2><p>Your account created successfully</p>`
        );

        res.status(201).json({
            message: "User created successfully"
        });

    } catch (error) {
        next(error);
    }

};


// ================= SIGN IN =================
export const signIn = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) throw new Error("Invalid email or password");

        const match = bcrypt.compareSync(password, user.password);
        if (!match) throw new Error("Invalid email or password");

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET
        );

        res.json({
            message: "Login success",
            token
        });

    } catch (error) {
        next(error);
    }

};
