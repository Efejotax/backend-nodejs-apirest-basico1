import {
  getAllInstalaciones,
  getInstalacionById,
  createInstalacion,
  updateInstalacion,
  deleteInstalacion,
} from '../models/instalacionModel.js';

export const listInstalaciones = async (req, res) => {
  const instalaciones = await getAllInstalaciones();
  res.json(instalaciones);
};

export const getInstalacion = async (req, res) => {
  const instalacion = await getInstalacionById(req.params.id);
  if (!instalacion) return res.status(404).json({ error: 'Instalación no encontrada' });
  res.json(instalacion);
};

export const addInstalacion = async (req, res) => {
  try {
    const newInstalacion = await createInstalacion(req.body);
    res.status(201).json({ message: 'Instalación creada', instalacion: newInstalacion });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear instalación' });
  }
};

export const editInstalacion = async (req, res) => {
  const updated = await updateInstalacion(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Instalación no encontrada' });
  res.json({ message: 'Instalación actualizada' });
};

export const removeInstalacion = async (req, res) => {
  const deleted = await deleteInstalacion(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Instalación no encontrada' });
  res.json({ message: 'Instalación eliminada' });
};
