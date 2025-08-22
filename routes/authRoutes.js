import express from 'express';
import { registerUser, loginUser, getProfile } from '../controllers/authController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getProfile);
router.post('/admin/login', loginUser);
router.get("/admin/dashboard", protect, adminOnly, (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});


export default router;
