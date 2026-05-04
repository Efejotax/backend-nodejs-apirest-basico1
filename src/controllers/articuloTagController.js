import {
  getTagsByArticulo,
  addTagToArticulo,
  removeTagFromArticulo,
} from '../models/articuloTagModel.js';

export const listTagsArticulo = async (req, res) => {
  const { id_articulo } = req.params;
  const tags = await getTagsByArticulo(id_articulo);
  res.json(tags);
};

export const addTag = async (req, res) => {
  const { id_articulo } = req.params;
  const { id_tag } = req.body;

  const insertId = await addTagToArticulo(id_articulo, id_tag);

  res.status(201).json({
    message: 'Tag añadido al artículo',
    id: insertId,
  });
};

export const removeTag = async (req, res) => {
  const { id_articulo, id_tag } = req.params;

  const deleted = await removeTagFromArticulo(id_articulo, id_tag);

  if (!deleted) return res.status(404).json({ error: 'No existe esa relación artículo-tag' });

  res.json({ message: 'Tag eliminado del artículo' });
};
