import pool from '../config/db.js';

export const getTagsByInstalacion = async (id_instalacion) => {
  const [rows] = await pool.query(
    `SELECT it.id_instalacion, it.id_tag, t.nombre AS tag
     FROM instalaciones_tags it
     INNER JOIN tags t ON it.id_tag = t.id
     WHERE it.id_instalacion = ?`,
    [id_instalacion],
  );
  return rows;
};

export const addTagToInstalacion = async (id_instalacion, id_tag) => {
  const [result] = await pool.query(
    `INSERT INTO instalaciones_tags (id_instalacion, id_tag)
     VALUES (?, ?)`,
    [id_instalacion, id_tag],
  );
  return result.insertId;
};

export const removeTagFromInstalacion = async (id_instalacion, id_tag) => {
  const [result] = await pool.query(
    `DELETE FROM instalaciones_tags
     WHERE id_instalacion = ? AND id_tag = ?`,
    [id_instalacion, id_tag],
  );
  return result.affectedRows > 0;
};
