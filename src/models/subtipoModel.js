import pool from '../config/db.js';

export const getSubtiposByTipo = async (id_tipo) => {
  const [rows] = await pool.query('SELECT * FROM subtipos WHERE id_tipo = ? ORDER BY nombre', [
    id_tipo,
  ]);
  return rows;
};

export const getSubtipoById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM subtipos WHERE id = ?', [id]);
  return rows[0];
};

export const createSubtipo = async (nombre, id_tipo) => {
  const [result] = await pool.query('INSERT INTO subtipos (nombre, id_tipo) VALUES (?, ?)', [
    nombre,
    id_tipo,
  ]);
  return { id: result.insertId, nombre, id_tipo };
};

export const updateSubtipo = async (id, nombre, id_tipo) => {
  const [result] = await pool.query('UPDATE subtipos SET nombre = ?, id_tipo = ? WHERE id = ?', [
    nombre,
    id_tipo,
    id,
  ]);
  return result.affectedRows > 0;
};

export const deleteSubtipo = async (id) => {
  const [result] = await pool.query('DELETE FROM subtipos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
