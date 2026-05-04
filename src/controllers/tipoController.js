import {
  getAllTipos,
  getTipoById,
  createTipo,
  updateTipo,
  deleteTipo,
} from '../models/tipoModel.js';

export const listTipos = async (req, res) => {
  const tipos = await getAllTipos();
  res.json(tipos);
};

export const getTipo = async (req, res) => {
  const tipo = await getTipoById(req.params.id);
  if (!tipo) return res.status(404).json({ error: 'Tipo no encontrado' });
  res.json(tipo);
};

export const addTipo = async (req, res) => {
  const { nombre } = req.body;
  const newTipo = await createTipo(nombre);
  res.status(201).json({ message: 'Tipo creado', tipo: newTipo });
};

export const editTipo = async (req, res) => {
  const { nombre } = req.body;
  const updated = await updateTipo(req.params.id, nombre);
  if (!updated) return res.status(404).json({ error: 'Tipo no encontrado' });
  res.json({ message: 'Tipo actualizado' });
};

export const removeTipo = async (req, res) => {
  const deleted = await deleteTipo(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Tipo no encontrado' });
  res.json({ message: 'Tipo eliminado' });
};
