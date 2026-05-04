import pool from '../config/db.js';

export const getAllInstalaciones = async () => {
  const [rows] = await pool.query(`
    SELECT *
    FROM instalaciones
    ORDER BY fecha DESC
  `);
  return rows;
};

export const getInstalacionById = async (id) => {
  const [rows] = await pool.query(
    `SELECT *
     FROM instalaciones
     WHERE id = ?`,
    [id],
  );
  return rows[0];
};

export const createInstalacion = async (data) => {
  const { nombre, descripcion, fecha, ubicacion } = data;

  const [result] = await pool.query(
    `INSERT INTO instalaciones (nombre, descripcion, fecha, ubicacion)
     VALUES (?, ?, ?, ?)`,
    [nombre, descripcion, fecha, ubicacion],
  );

  return { id: result.insertId, ...data };
};

export const updateInstalacion = async (id, data) => {
  const { nombre, descripcion, fecha, ubicacion } = data;

  const [result] = await pool.query(
    `UPDATE instalaciones
     SET nombre = ?, descripcion = ?, fecha = ?, ubicacion = ?
     WHERE id = ?`,
    [nombre, descripcion, fecha, ubicacion, id],
  );

  return result.affectedRows > 0;
};

export const deleteInstalacion = async (id) => {
  const [result] = await pool.query('DELETE FROM instalaciones WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
