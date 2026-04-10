import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/auditorias', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM auditoria');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/auditorias', async (req, res) => {
  try {
    const { id_usuario, tabla_afectada, operacion,
            id_registro, datos_anteriores, datos_nuevos,
            ip_origen, user_agent } = req.body;
    const [result] = await pool.query(
      `INSERT INTO auditoria (id_usuario, tabla_afectada, operacion,
        id_registro, datos_anteriores, datos_nuevos, ip_origen, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id_usuario, tabla_afectada, operacion,
       id_registro, datos_anteriores, datos_nuevos, ip_origen, user_agent]
    );
    res.status(201).json({ id: result.insertId, message: 'Auditoría creada' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;