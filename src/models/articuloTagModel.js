import pool from '../config/db.js';

export const getTagsByArticulo = async (id_articulo) => {
  const [rows] = await pool.query(
    `SELECT atg.id_articulo, atg.id_tag, t.nombre AS tag
     FROM articulos_tags atg
     INNER JOIN tags t ON atg.id_tag = t.id
     WHERE atg.id_articulo = ?`,
    [id_articulo],
  );
  return rows;
};

export const addTagToArticulo = async (id_articulo, id_tag) => {
  const [result] = await pool.query(
    `INSERT INTO articulos_tags (id_articulo, id_tag)
     VALUES (?, ?)`,
    [id_articulo, id_tag],
  );
  return result.insertId;
};

export const removeTagFromArticulo = async (id_articulo, id_tag) => {
  const [result] = await pool.query(
    `DELETE FROM articulos_tags
     WHERE id_articulo = ? AND id_tag = ?`,
    [id_articulo, id_tag],
  );
  return result.affectedRows > 0;
};
