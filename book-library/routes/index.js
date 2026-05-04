import { Router } from 'express';
import authRoutes from './auth.js';
import booksRoutes from './books.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Book Library API' });
});

router.use('/auth', authRoutes);
router.use('/books', booksRoutes);

export default router;