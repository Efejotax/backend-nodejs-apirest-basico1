import { Router } from 'express';
import {
  listArticulosInstalacion,
  addArticulo,
  updateArticulo,
  removeArticulo,
} from '../controllers/instalacionArticuloController.js';

import { authRequired, adminOnly } from '../middlewares/authMiddleware.js';

const router = Router();

// Obtener artículos de una instalación
router.get('/:id_instalacion', listArticulosInstalacion);

// Añadir artículo a instalación (ADMIN)
router.post('/:id_instalacion', authRequired, adminOnly, addArticulo);

// Actualizar cantidad
router.put('/:id_instalacion/:id_articulo', authRequired, adminOnly, updateArticulo);

// Eliminar artículo de instalación
router.delete('/:id_instalacion/:id_articulo', authRequired, adminOnly, removeArticulo);

export default router;
