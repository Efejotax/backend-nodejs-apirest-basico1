import { Router } from 'express';
import {
  listGrupos,
  getGrupo,
  addGrupo,
  editGrupo,
  removeGrupo,
} from '../controllers/grupoController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', listGrupos);
router.get('/:id', getGrupo);

router.post('/', authRequired, adminOnly, addGrupo);
router.put('/:id', authRequired, adminOnly, editGrupo);
router.delete('/:id', authRequired, adminOnly, removeGrupo);

export default router;
