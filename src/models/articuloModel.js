import pool from '../config/db.js';

export const getAllArticulos = async () => {
  const [rows] = await pool.query(`
    SELECT a.*, 
           t.nombre AS tipo,
           st.nombre AS subtipo,
           g.nombre AS grupo,
           sg.nombre AS subgrupo
    FROM articulos a
    LEFT JOIN tipos t ON a.id_tipo = t.id
    LEFT JOIN subtipos st ON a.id_subtipo = st.id
    LEFT JOIN grupos g ON a.id_grupo = g.id
    LEFT JOIN subgrupos sg ON a.id_subgrupo = sg.id
  `);
  return rows;
};

export const getArticuloById = async (id) => {
  const [rows] = await pool.query(
    `SELECT a.*, 
            t.nombre AS tipo,
            st.nombre AS subtipo,
            g.nombre AS grupo,
            sg.nombre AS subgrupo
     FROM articulos a
     LEFT JOIN tipos t ON a.id_tipo = t.id
     LEFT JOIN subtipos st ON a.id_subtipo = st.id
     LEFT JOIN grupos g ON a.id_grupo = g.id
     LEFT JOIN subgrupos sg ON a.id_subgrupo = sg.id
     WHERE a.id = ?`,
    [id],
  );
  return rows[0];
};

export const createArticulo = async (data) => {
  const { nombre, descripcion, id_tipo, id_subtipo, id_grupo, id_subgrupo } = data;

  const [result] = await pool.query(
    `INSERT INTO articulos (nombre, descripcion, id_tipo, id_subtipo, id_grupo, id_subgrupo)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [nombre, descripcion, id_tipo, id_subtipo, id_grupo, id_subgrupo],
  );

  return { id: result.insertId, ...data };
};

export const updateArticulo = async (id, data) => {
  const { nombre, descripcion, id_tipo, id_subtipo, id_grupo, id_subgrupo } = data;

  const [result] = await pool.query(
    `UPDATE articulos 
     SET nombre = ?, descripcion = ?, id_tipo = ?, id_subtipo = ?, id_grupo = ?, id_subgrupo = ?
     WHERE id = ?`,
    [nombre, descripcion, id_tipo, id_subtipo, id_grupo, id_subgrupo, id],
  );

  return result.affectedRows > 0;
};

export const deleteArticulo = async (id) => {
  const [result] = await pool.query('DELETE FROM articulos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
