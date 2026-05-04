import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const authRequired = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Token no proporcionado' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, rol }
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Token inválido' });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user.rol !== 'admin')
    return res.status(403).json({ error: 'Acceso solo para administradores' });

  next();
};
