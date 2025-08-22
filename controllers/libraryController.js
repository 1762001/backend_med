// controllers/libraryController.js
import Library from "../models/UserLibrary.js";

// POST /library/add → Add book/note to user library
export const addToLibrary = async (req, res) => {
  try {
    const { userId, itemId, type } = req.body; // type = 'book' or 'note'
    const libraryItem = new Library({ userId, itemId, type });
    await libraryItem.save();
    res.status(201).json({ success: true, libraryItem });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /library → Get all books/notes from user library
export const getLibrary = async (req, res) => {
  try {
    const { userId } = req.query;
    const library = await Library.find({ userId }).populate("itemId");
    res.status(200).json({ success: true, library });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
