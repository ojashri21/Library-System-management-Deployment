import { isAuthenticated, isAuthorised } from "../middlewares/authMiddleware.js";
import {
    addBooks, deleteBooks, getAllBooks,
} from "../controllers/bookController.js";

import express from "express";

const router = express.Router();

router.post("/admin/add", isAuthenticated, isAuthorised("Admin"), addBooks);
router.get("/all", isAuthenticated, getAllBooks);
router.delete(
    "/delete/:id",
     isAuthenticated, 
     isAuthorised("Admin"),
     deleteBooks
    );

export default router;