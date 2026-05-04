import { Router } from 'express';
import { register, login, listUsers, getUser, removeUser } from '../controllers/userController.js';
import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Auth
router.post('/register', register);
router.post('/login', login);

// CRUD (solo admin)
router.get('/', authRequired, adminOnly, listUsers);
router.get('/:id', authRequired, adminOnly, getUser);
router.delete('/:id', authRequired, adminOnly, removeUser);

export default router;
