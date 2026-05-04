import pool from '../config/db.js';

export const getArticulosByInstalacion = async (id_instalacion) => {
  const [rows] = await pool.query(
    `SELECT ia.id_instalacion, ia.id_articulo, ia.cantidad,
            a.nombre AS articulo, a.descripcion
     FROM instalaciones_articulos ia
     INNER JOIN articulos a ON ia.id_articulo = a.id
     WHERE ia.id_instalacion = ?`,
    [id_instalacion],
  );
  return rows;
};

export const addArticuloToInstalacion = async (id_instalacion, id_articulo, cantidad) => {
  const [result] = await pool.query(
    `INSERT INTO instalaciones_articulos (id_instalacion, id_articulo, cantidad)
     VALUES (?, ?, ?)`,
    [id_instalacion, id_articulo, cantidad],
  );
  return result.insertId;
};

export const updateArticuloInInstalacion = async (id_instalacion, id_articulo, cantidad) => {
  const [result] = await pool.query(
    `UPDATE instalaciones_articulos
     SET cantidad = ?
     WHERE id_instalacion = ? AND id_articulo = ?`,
    [cantidad, id_instalacion, id_articulo],
  );
  return result.affectedRows > 0;
};

export const removeArticuloFromInstalacion = async (id_instalacion, id_articulo) => {
  const [result] = await pool.query(
    `DELETE FROM instalaciones_articulos
     WHERE id_instalacion = ? AND id_articulo = ?`,
    [id_instalacion, id_articulo],
  );
  return result.affectedRows > 0;
};
