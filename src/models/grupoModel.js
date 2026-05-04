import pool from '../config/db.js';

export const getAllGrupos = async () => {
  const [rows] = await pool.query('SELECT * FROM grupos ORDER BY nombre');
  return rows;
};

export const getGrupoById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM grupos WHERE id = ?', [id]);
  return rows[0];
};

export const createGrupo = async (nombre) => {
  const [result] = await pool.query('INSERT INTO grupos (nombre) VALUES (?)', [nombre]);
  return { id: result.insertId, nombre };
};

export const updateGrupo = async (id, nombre) => {
  const [result] = await pool.query('UPDATE grupos SET nombre = ? WHERE id = ?', [nombre, id]);
  return result.affectedRows > 0;
};

export const deleteGrupo = async (id) => {
  const [result] = await pool.query('DELETE FROM grupos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
