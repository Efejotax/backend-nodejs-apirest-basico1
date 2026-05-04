import {
  getTagsByInstalacion,
  addTagToInstalacion,
  removeTagFromInstalacion,
} from '../models/instalacionTagModel.js';

export const listTagsInstalacion = async (req, res) => {
  const { id_instalacion } = req.params;
  const tags = await getTagsByInstalacion(id_instalacion);
  res.json(tags);
};

export const addTag = async (req, res) => {
  const { id_instalacion } = req.params;
  const { id_tag } = req.body;

  const insertId = await addTagToInstalacion(id_instalacion, id_tag);

  res.status(201).json({
    message: 'Tag añadido a la instalación',
    id: insertId,
  });
};

export const removeTag = async (req, res) => {
  const { id_instalacion, id_tag } = req.params;

  const deleted = await removeTagFromInstalacion(id_instalacion, id_tag);

  if (!deleted) return res.status(404).json({ error: 'No existe esa relación instalación-tag' });

  res.json({ message: 'Tag eliminado de la instalación' });
};
