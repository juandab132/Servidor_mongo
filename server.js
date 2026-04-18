const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


let historiales = [
  {
    _id: '1',
    paciente_id: 'P001',
    nombre: 'Juan Pérez',
    consultas: [
      {
        fecha: '2024-01-15',
        motivo: 'Dolor de cabeza',
        diagnostico: 'Migraña',
        medico: 'Dr. García'
      }
    ]
  }
];

// Buscar por ID de paciente
app.get('/historial/:pacienteId', (req, res) => {
  const historial = historiales.find(h => h.paciente_id === req.params.pacienteId);
  if (!historial) return res.status(404).json({ error: 'No encontrado' });
  res.json(historial);
});

// Agregar consulta con $push simulado
app.post('/historial/:pacienteId/consulta', (req, res) => {
  const historial = historiales.find(h => h.paciente_id === req.params.pacienteId);
  if (!historial) return res.status(404).json({ error: 'No encontrado' });
  historial.consultas.push(req.body);
  res.json({ ok: true });
});

// Filtrar por rango de fechas
app.get('/historial', (req, res) => {
  const { gte, lte } = req.query;
  const resultado = historiales.filter(h =>
    h.consultas.some(c => c.fecha >= gte && c.fecha <= lte)
  );
  res.json(resultado);
});

app.listen(3000, () => console.log(' Servidor corriendo en puerto 3000'));