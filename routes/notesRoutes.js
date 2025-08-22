import express from 'express';
import { addNote, getNotes } from '../controllers/noteController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();

// POST /notes → Add a new note
router.post('/', protect, addNote);
// GET /notes → Get all notes
router.get('/notes', protect, getNotes);

export default router;
