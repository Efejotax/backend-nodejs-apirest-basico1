import { Router } from 'express';
import { listTagsArticulo, addTag, removeTag } from '../controllers/articuloTagController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Obtener tags de un artículo
router.get('/:id_articulo', listTagsArticulo);

// Añadir tag (ADMIN)
router.post('/:id_articulo', authRequired, adminOnly, addTag);

// Eliminar tag
router.delete('/:id_articulo/:id_tag', authRequired, adminOnly, removeTag);

export default router;
