import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/ascensores', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM ascensor');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/ascensores', async (req, res) => {
  try {
    const { id_cliente, codigo_interno, marca, modelo, numero_serie,
            tipo_ascensor, capacidad_kg, capacidad_personas,
            numero_pisos } = req.body;
    const [result] = await pool.query(
      `INSERT INTO ascensor (id_cliente, codigo_interno, marca, modelo, numero_serie,
        tipo_ascensor, capacidad_kg, capacidad_personas, numero_pisos)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id_cliente, codigo_interno, marca, modelo, numero_serie,
       tipo_ascensor, capacidad_kg, capacidad_personas, numero_pisos]
    );
    res.status(201).json({ id: result.insertId, message: 'Ascensor creado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;