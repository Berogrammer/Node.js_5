import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "./Database/connection.js";
import { globalErrorHandler } from "./Middleware/error.middleware.js";
import userRouter from "./Modules/User/user.routes.js";
const app = express();
app.use("/auth", userRouter);

dotenv.config();


app.use(express.json());

dbConnection();

app.use(globalErrorHandler);

app.listen(process.env.PORT, () => {
    console.log("Server Running...");
});
