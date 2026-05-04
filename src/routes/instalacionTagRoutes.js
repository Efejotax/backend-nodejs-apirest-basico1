import { Router } from 'express';
import { listTagsInstalacion, addTag, removeTag } from '../controllers/instalacionTagController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Obtener tags de una instalación
router.get('/:id_instalacion', listTagsInstalacion);

// Añadir tag (ADMIN)
router.post('/:id_instalacion', authRequired, adminOnly, addTag);

// Eliminar tag
router.delete('/:id_instalacion/:id_tag', authRequired, adminOnly, removeTag);

export default router;
