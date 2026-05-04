import pool from '../config/db.js';

export const getAllUsers = async () => {
  const [rows] = await pool.query('SELECT id, nombre, email, rol, creado_en FROM usuarios');
  return rows;
};

export const getUserByEmail = async (email) => {
  const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  return rows[0];
};

export const getUserById = async (id) => {
  const [rows] = await pool.query('SELECT id, nombre, email, rol FROM usuarios WHERE id = ?', [id]);
  return rows[0];
};

export const createUser = async (nombre, email, password, rol = 'user') => {
  const [result] = await pool.query(
    'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
    [nombre, email, password, rol],
  );
  return { id: result.insertId, nombre, email, rol };
};

export const deleteUser = async (id) => {
  const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
