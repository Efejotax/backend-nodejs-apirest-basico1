import {
  getSubtiposByTipo,
  getSubtipoById,
  createSubtipo,
  updateSubtipo,
  deleteSubtipo,
} from '../models/subtipoModel.js';

export const listSubtipos = async (req, res) => {
  const { id_tipo } = req.params;
  const subtipos = await getSubtiposByTipo(id_tipo);
  res.json(subtipos);
};

export const getSubtipo = async (req, res) => {
  const subtipo = await getSubtipoById(req.params.id);
  if (!subtipo) return res.status(404).json({ error: 'Subtipo no encontrado' });
  res.json(subtipo);
};

export const addSubtipo = async (req, res) => {
  const { nombre, id_tipo } = req.body;
  const newSubtipo = await createSubtipo(nombre, id_tipo);
  res.status(201).json({ message: 'Subtipo creado', subtipo: newSubtipo });
};

export const editSubtipo = async (req, res) => {
  const { nombre, id_tipo } = req.body;
  const updated = await updateSubtipo(req.params.id, nombre, id_tipo);
  if (!updated) return res.status(404).json({ error: 'Subtipo no encontrado' });
  res.json({ message: 'Subtipo actualizado' });
};

export const removeSubtipo = async (req, res) => {
  const deleted = await deleteSubtipo(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Subtipo no encontrado' });
  res.json({ message: 'Subtipo eliminado' });
};
