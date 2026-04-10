import express from 'express';
import { pool } from './db.js';
import ascensorRoutes from './routes/ascensor.routes.js';
import informeRoutes from './routes/informe.routes.js';
import auditoriaRoutes from './routes/auditoria.routes.js';
import 'dotenv/config';

const app = express();
app.use(express.json());

app.use('/api', ascensorRoutes);
app.use('/api', informeRoutes);
app.use('/api', auditoriaRoutes);

pool.getConnection((err, connection) => {
  if (err) {
    console.log('Error conectando a MySQL:', err.message);
  } else {
    console.log('✅ Conectado a MySQL correctamente');
    connection.release();
  }
});

app.listen(3000, () => {
  console.log('Servidor escuchando en el puerto 3000');
});