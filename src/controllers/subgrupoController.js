import {
  getSubgruposByGrupo,
  getSubgrupoById,
  createSubgrupo,
  updateSubgrupo,
  deleteSubgrupo,
} from '../models/subgrupoModel.js';

export const listSubgrupos = async (req, res) => {
  const { id_grupo } = req.params;
  const subgrupos = await getSubgruposByGrupo(id_grupo);
  res.json(subgrupos);
};

export const getSubgrupo = async (req, res) => {
  const subgrupo = await getSubgrupoById(req.params.id);
  if (!subgrupo) return res.status(404).json({ error: 'Subgrupo no encontrado' });
  res.json(subgrupo);
};

export const addSubgrupo = async (req, res) => {
  const { nombre, id_grupo } = req.body;
  const newSubgrupo = await createSubgrupo(nombre, id_grupo);
  res.status(201).json({ message: 'Subgrupo creado', subgrupo: newSubgrupo });
};

export const editSubgrupo = async (req, res) => {
  const { nombre, id_grupo } = req.body;
  const updated = await updateSubgrupo(req.params.id, nombre, id_grupo);
  if (!updated) return res.status(404).json({ error: 'Subgrupo no encontrado' });
  res.json({ message: 'Subgrupo actualizado' });
};

export const removeSubgrupo = async (req, res) => {
  const deleted = await deleteSubgrupo(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Subgrupo no encontrado' });
  res.json({ message: 'Subgrupo eliminado' });
};
