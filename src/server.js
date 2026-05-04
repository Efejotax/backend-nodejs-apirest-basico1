import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import pool from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import articuloRoutes from './routes/articuloRoutes.js';
import instalacionRoutes from './routes/instalacionRoutes.js';
import instalacionArticuloRoutes from './routes/instalacionArticuloRoutes.js';
import instalacionTagRoutes from './routes/instalacionTagRoutes.js';
import articuloTagRoutes from './routes/articuloTagRoutes.js';
import tipoRoutes from './routes/tipoRoutes.js';
import subtipoRoutes from './routes/subtipoRoutes.js';
import grupoRoutes from './routes/grupoRoutes.js';
import subgrupoRoutes from './routes/subgrupoRoutes.js';

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Error de conexión a la base de datos:', err);
  } else {
    console.log('Conexión exitosa a la base de datos');
    connection.release();
  }
});

const app = express();
app.use(cors());
app.use(express.json());

// Rutas:
app.use('/api/users', userRoutes);
app.use('/api/articulos', articuloRoutes);
app.use('/api/instalaciones', instalacionRoutes);
app.use('/api/instalaciones-articulos', instalacionArticuloRoutes);
app.use('/api/instalaciones-tags', instalacionTagRoutes);
app.use('/api/articulos-tags', articuloTagRoutes);
app.use('/api/tipos', tipoRoutes);
app.use('/api/subtipos', subtipoRoutes);
app.use('/api/grupos', grupoRoutes);
app.use('/api/subgrupos', subgrupoRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
