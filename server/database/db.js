import mongoose from "mongoose";

export const connectDB = () => {
    mongoose
    .connect(process.env.MONGO_URI, {
        dbName: "MERN_STACK_LIBRARY_SYSTEM_MANAGEMENT",
    })
    .then(() => {
        console.log("Database connected succesfully")
    })
    .catch((err) => {
        console.log("Error connecting to database", err)
    });
};