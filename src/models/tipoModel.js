import pool from '../config/db.js';

export const getAllTipos = async () => {
  const [rows] = await pool.query('SELECT * FROM tipos ORDER BY nombre');
  return rows;
};

export const getTipoById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM tipos WHERE id = ?', [id]);
  return rows[0];
};

export const createTipo = async (nombre) => {
  const [result] = await pool.query('INSERT INTO tipos (nombre) VALUES (?)', [nombre]);
  return { id: result.insertId, nombre };
};

export const updateTipo = async (id, nombre) => {
  const [result] = await pool.query('UPDATE tipos SET nombre = ? WHERE id = ?', [nombre, id]);
  return result.affectedRows > 0;
};

export const deleteTipo = async (id) => {
  const [result] = await pool.query('DELETE FROM tipos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
