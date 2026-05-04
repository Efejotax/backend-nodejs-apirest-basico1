import {
  getAllArticulos,
  getArticuloById,
  createArticulo,
  updateArticulo,
  deleteArticulo,
} from '../models/articuloModel.js';

export const listArticulos = async (req, res) => {
  const articulos = await getAllArticulos();
  res.json(articulos);
};

export const getArticulo = async (req, res) => {
  const articulo = await getArticuloById(req.params.id);
  if (!articulo) return res.status(404).json({ error: 'Artículo no encontrado' });
  res.json(articulo);
};

export const addArticulo = async (req, res) => {
  try {
    const newArticulo = await createArticulo(req.body);
    res.status(201).json({ message: 'Artículo creado', articulo: newArticulo });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear artículo' });
  }
};

export const editArticulo = async (req, res) => {
  const updated = await updateArticulo(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Artículo no encontrado' });
  res.json({ message: 'Artículo actualizado' });
};

export const removeArticulo = async (req, res) => {
  const deleted = await deleteArticulo(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Artículo no encontrado' });
  res.json({ message: 'Artículo eliminado' });
};
