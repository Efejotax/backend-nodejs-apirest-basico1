import { Router } from 'express';
import {
  listTipos,
  getTipo,
  addTipo,
  editTipo,
  removeTipo,
} from '../controllers/tipoController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', listTipos);
router.get('/:id', getTipo);

router.post('/', authRequired, adminOnly, addTipo);
router.put('/:id', authRequired, adminOnly, editTipo);
router.delete('/:id', authRequired, adminOnly, removeTipo);

export default router;
