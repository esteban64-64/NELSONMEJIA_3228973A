import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/informes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM informe');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/informes', async (req, res) => {
  try {
    const { id_inspeccion, numero_informe, fecha_generacion,
            fecha_revision, fecha_aprobacion, estado,
            id_revisor, observaciones_revisor } = req.body;
    const [result] = await pool.query(
      `INSERT INTO informe (id_inspeccion, numero_informe, fecha_generacion,
        fecha_revision, fecha_aprobacion, estado, id_revisor, observaciones_revisor)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id_inspeccion, numero_informe, fecha_generacion,
       fecha_revision, fecha_aprobacion, estado, id_revisor, observaciones_revisor]
    );
    res.status(201).json({ id: result.insertId, message: 'Informe creado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;