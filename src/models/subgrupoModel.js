import pool from '../config/db.js';

export const getSubgruposByGrupo = async (id_grupo) => {
  const [rows] = await pool.query('SELECT * FROM subgrupos WHERE id_grupo = ? ORDER BY nombre', [
    id_grupo,
  ]);
  return rows;
};

export const getSubgrupoById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM subgrupos WHERE id = ?', [id]);
  return rows[0];
};

export const createSubgrupo = async (nombre, id_grupo) => {
  const [result] = await pool.query('INSERT INTO subgrupos (nombre, id_grupo) VALUES (?, ?)', [
    nombre,
    id_grupo,
  ]);
  return { id: result.insertId, nombre, id_grupo };
};

export const updateSubgrupo = async (id, nombre, id_grupo) => {
  const [result] = await pool.query('UPDATE subgrupos SET nombre = ?, id_grupo = ? WHERE id = ?', [
    nombre,
    id_grupo,
    id,
  ]);
  return result.affectedRows > 0;
};

export const deleteSubgrupo = async (id) => {
  const [result] = await pool.query('DELETE FROM subgrupos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
