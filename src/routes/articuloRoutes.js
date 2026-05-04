import { Router } from 'express';
import {
  listArticulos,
  getArticulo,
  addArticulo,
  editArticulo,
  removeArticulo,
} from '../controllers/articuloController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Público (si quieres puedes protegerlo)
router.get('/', listArticulos);
router.get('/:id', listArticulos);

// Solo admin
router.post('/', authRequired, adminOnly, addArticulo);
router.put('/:id', authRequired, adminOnly, editArticulo);
router.delete('/:id', authRequired, adminOnly, removeArticulo);

export default router;
