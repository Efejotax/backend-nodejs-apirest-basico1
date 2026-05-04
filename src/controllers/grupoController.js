import {
  getAllGrupos,
  getGrupoById,
  createGrupo,
  updateGrupo,
  deleteGrupo,
} from '../models/grupoModel.js';

export const listGrupos = async (req, res) => {
  const grupos = await getAllGrupos();
  res.json(grupos);
};

export const getGrupo = async (req, res) => {
  const grupo = await getGrupoById(req.params.id);
  if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
  res.json(grupo);
};

export const addGrupo = async (req, res) => {
  const { nombre } = req.body;
  const newGrupo = await createGrupo(nombre);
  res.status(201).json({ message: 'Grupo creado', grupo: newGrupo });
};

export const editGrupo = async (req, res) => {
  const { nombre } = req.body;
  const updated = await updateGrupo(req.params.id, nombre);
  if (!updated) return res.status(404).json({ error: 'Grupo no encontrado' });
  res.json({ message: 'Grupo actualizado' });
};

export const removeGrupo = async (req, res) => {
  const deleted = await deleteGrupo(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Grupo no encontrado' });
  res.json({ message: 'Grupo eliminado' });
};
