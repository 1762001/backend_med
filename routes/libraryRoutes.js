import express from 'express';
import { addToLibrary, getLibrary } from '../controllers/libraryController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();

// POST /library/add → Add book/note to user library
router.post('/add', protect, addToLibrary);
// GET /library → Get all books/notes from user library
router.get('/library', protect, getLibrary);

export default router;
