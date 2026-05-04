import { Router } from 'express';
import {
  listSubgrupos,
  getSubgrupo,
  addSubgrupo,
  editSubgrupo,
  removeSubgrupo,
} from '../controllers/subgrupoController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/grupo/:id_grupo', listSubgrupos);
router.get('/:id', getSubgrupo);

router.post('/', authRequired, adminOnly, addSubgrupo);
router.put('/:id', authRequired, adminOnly, editSubgrupo);
router.delete('/:id', authRequired, adminOnly, removeSubgrupo);

export default router;
