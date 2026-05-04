import { Router } from 'express';
import {
  listSubtipos,
  getSubtipo,
  addSubtipo,
  editSubtipo,
  removeSubtipo,
} from '../controllers/subtipoController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/tipo/:id_tipo', listSubtipos);
router.get('/:id', getSubtipo);

router.post('/', authRequired, adminOnly, addSubtipo);
router.put('/:id', authRequired, adminOnly, editSubtipo);
router.delete('/:id', authRequired, adminOnly, removeSubtipo);

export default router;
