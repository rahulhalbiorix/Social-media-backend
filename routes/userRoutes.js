import express from 'express';
import { registerUser , loginUser } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();

// Register Route
router.post('/register', registerUser);
// Login Route
router.post('/login', loginUser);


export default router;