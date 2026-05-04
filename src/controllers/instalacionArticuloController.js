import {
  getArticulosByInstalacion,
  addArticuloToInstalacion,
  updateArticuloInInstalacion,
  removeArticuloFromInstalacion,
} from '../models/instalacionArticuloModel.js';

export const listArticulosInstalacion = async (req, res) => {
  const { id_instalacion } = req.params;
  const articulos = await getArticulosByInstalacion(id_instalacion);
  res.json(articulos);
};

export const addArticulo = async (req, res) => {
  const { id_instalacion } = req.params;
  const { id_articulo, cantidad } = req.body;

  const insertId = await addArticuloToInstalacion(id_instalacion, id_articulo, cantidad);

  res.status(201).json({
    message: 'Artículo añadido a la instalación',
    id: insertId,
  });
};

export const updateArticulo = async (req, res) => {
  const { id_instalacion, id_articulo } = req.params;
  const { cantidad } = req.body;

  const updated = await updateArticuloInInstalacion(id_instalacion, id_articulo, cantidad);

  if (!updated)
    return res.status(404).json({ error: 'No existe esa relación instalación-artículo' });

  res.json({ message: 'Cantidad actualizada' });
};

export const removeArticulo = async (req, res) => {
  const { id_instalacion, id_articulo } = req.params;

  const deleted = await removeArticuloFromInstalacion(id_instalacion, id_articulo);

  if (!deleted)
    return res.status(404).json({ error: 'No existe esa relación instalación-artículo' });

  res.json({ message: 'Artículo eliminado de la instalación' });
};
