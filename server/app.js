import cookieParser from "cookie-parser";
import { config } from "dotenv";
import express from "express";
import cors from "cors";

import { connectDB } from "./database/db.js";
import { errorMiddleware } from "./middlewares/errorMiddlewares.js";

import authRouter from "./routes/authRouter.js";
import bookRouter from "./routes/bookRouter.js";
import borrowRouter from "./routes/borrowedRouter.js";
import userRouter from "./routes/userRouter.js";
import { notifyUsers } from "./services/notifyUser.js";

import expressFileupload from "express-fileupload"
import { removeUnverifiedAccounts } from "./services/removeUnverifiedAccounts.js";

export const app = express();
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url, "| cookie:", req.headers.cookie ? "yes" : "NO");
  next();
});

config({ path: "./config/config.env" });

console.log("Frontend URL:", process.env.FRONTEND_URL);

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
}));
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    expressFileupload({
        useTempFiles: true,
        tempFileDir: "/tmp",
    })
);

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/borrow", borrowRouter);
app.use("/api/v1/user", userRouter);

removeUnverifiedAccounts();
notifyUsers();

connectDB();

app.use(errorMiddleware);