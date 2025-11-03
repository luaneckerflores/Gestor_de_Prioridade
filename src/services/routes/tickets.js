const express = require('express');
const router = express.Router();
const db = require('../db'); // client pg
const { calculaUrgencia } = require('../services/sla');

router.post('/', async (req, res) => {
  const { titulo, descricao, tipo_cliente } = req.body;
  if (!titulo || !tipo_cliente) return res.status(400).json({ error: 'titulo e tipo_cliente obrigatorios' });
  const query = `INSERT INTO tickets (titulo, descricao, tipo_cliente) VALUES ($1,$2,$3) RETURNING *`;
  const { rows } = await db.query(query, [titulo, descricao || '', tipo_cliente]);
  res.status(201).json(rows[0]);
});

router.get('/', async (req, res) => {
  const { status } = req.query;
  const q = status ? 'WHERE status = $1' : '';
  const params = status ? [status] : [];
  const { rows } = await db.query(`SELECT * FROM tickets ${q} ORDER BY criado_em`, params);
  res.json(rows);
});

router.post('/process', async (req, res) => {
  // busca pendentes
  const { rows } = await db.query(`SELECT * FROM tickets WHERE status = 'PENDENTE'`);
  const updated = [];
  for (const t of rows) {
    const urg = calculaUrgencia(t.descricao, t.tipo_cliente);
    const upd = await db.query(`UPDATE tickets SET urgencia_calculada=$1, status='CLASSIFICADO' WHERE id=$2 RETURNING *`, [urg, t.id]);
    updated.push(upd.rows[0]);
  }
  res.json({ processed: updated.length, tickets: updated });
});

module.exports = router;
