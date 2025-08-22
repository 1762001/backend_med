// controllers/bookController.js
import Book from "../models/Books.js";

// POST /books → Add a new book
export const addBook = async (req, res) => {
  try {
    const { title, author, description,price } = req.body;
    const book = new Book({ title, author, description,price });
    await book.save();
    res.status(201).json({ success: true, book });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /books → Get all books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json({ success: true, books });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
