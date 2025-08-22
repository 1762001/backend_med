import express from "express";
import { addBook, getBooks } from "../controllers/bookController.js";
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/", protect, addBook); // POST /books
router.get("/books", protect, getBooks); // GET /books

export default router;
