import { Router } from 'express';
import {
  listInstalaciones,
  getInstalacion,
  addInstalacion,
  editInstalacion,
  removeInstalacion,
} from '../controllers/instalacionController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Público (si quieres luego lo protegemos)
router.get('/', listInstalaciones);
router.get('/:id', getInstalacion);

// Solo admin
router.post('/', authRequired, adminOnly, addInstalacion);
router.put('/:id', authRequired, adminOnly, editInstalacion);
router.delete('/:id', authRequired, adminOnly, removeInstalacion);

export default router;
