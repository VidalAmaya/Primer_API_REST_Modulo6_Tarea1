import 'dotenv/config'
import express from 'express'

const app = express()
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
// Base de datos temporal en memoria (Tus 20 estudiantes con ID asignado)
let estudiantes = [
  { id: 1, nombre: "Alejandro García", correo: "alejandro.garcia@email.com", nota: 8.5 },
  { id: 2, nombre: "Beatriz López", correo: "b.lopez99@email.com", nota: 9.2 },
  { id: 3, nombre: "Carlos Mendoza", correo: "mendoza.carlos@email.com", nota: 7.8 },
  { id: 4, nombre: "Diana Martínez", correo: "diana.mtz@email.com", nota: 9.5 },
  { id: 5, nombre: "Eduardo Torres", correo: "e.torres.edu@email.com", nota: 6.4 },
  { id: 6, nombre: "Fernanda Ruiz", correo: "fer.ruiz.v@email.com", nota: 8.8 },
  { id: 7, nombre: "Gabriel Soto", correo: "g.soto_prof@email.com", nota: 7.3 },
  { id: 8, nombre: "Helena Castro", correo: "helena.castro@email.com", nota: 4.1 },
  { id: 9, nombre: "Iván Delgado", correo: "delgado.ivan@email.com", nota: 8.2 },
  { id: 10, nombre: "Julia Ortega", correo: "j.ortega.msn@email.com", nota: 9.7 },
  { id: 11, nombre: "Kevin Blanca", correo: "k.blanca88@email.com", nota: 5.0 },
  { id: 12, nombre: "Laura Méndez", correo: "laura.mendez@email.com", nota: 8.9 },
  { id: 13, nombre: "Mario Silva", correo: "silva.mario@email.com", nota: 7.5 },
  { id: 14, nombre: "Natalia Ríos", correo: "n.rios.academia@email.com", nota: 9.3 },
  { id: 15, merge: "Oscar Peña", correo: "oscar.pena@email.com", nota: 3.5 },
  { id: 16, nombre: "Patricia Luna", correo: "p.luna.vance@email.com", nota: 8.6 },
  { id: 17, nombre: "Quique Jara", correo: "quique.jara@email.com", nota: 7.0 },
  { id: 18, nombre: "Rosa Valdés", correo: "r.valdes.g@email.com", nota: 9.4 },
  { id: 19, nombre: "Sergio Pardo", correo: "sergio.pardo@email.com", nota: 6.8 },
  { id: 20, nombre: "Teresa Vega", correo: "t.vega.solis@email.com", nota: 9.0 }
];
// Variable para generar el id autoincremental
let idActual = 21;
//GET Mensaje de bienvenida
app.get('/', (req, res) => {
  res.json({ message: 'API de Administración de Estudiantes - Colegio San Marcos' });
});
// Ruta de bienvenida
app.get('/estudiantes', (req, res) => {
  const notaMinima = req.query.notaMinima;
  const resultado = notaMinima ? estudiantes.filter((e) => e.nota >= Number(notaMinima)) : estudiantes;
  res.json(resultado);
});
// GET ALL /estudiantes
app.get('/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find((e) => e.id === Number(req.params.id));
  if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
  res.json(estudiante);
});
// POST: Registra un nuevo estudiante
app.post('/estudiantes', (req, res) => {
  if (!req.body || !req.body.nombre || !req.body.correo || req.body.nota === undefined) {
    return res.status(400).json({ error: 'Todos los campos son requeridos: nombre, correo, nota' });
  }
  const { nombre, correo, nota } = req.body;
  const nuevoEstudiante = { id: idActual++, nombre, correo, nota: Number(nota) };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json({ message: 'Estudiante registrado exitosamente', estudiante: nuevoEstudiante });
});
// PUT: Actualiza completamente a un estudiante
app.put('/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find((e) => e.id === Number(req.params.id));
  if (!estudiante) return res.status(404).json({ error: 'Estudiante no encontrado' });
  if (!req.body.nombre || !req.body.correo || req.body.nota === undefined) {
    return res.status(400).json({ error: 'Para actualizar (PUT) se requieren todos los campos: nombre, correo, nota' });
  }
  const { nombre, correo, nota } = req.body;
  estudiante.nombre = nombre;
  estudiante.correo = correo;
  estudiante.nota = Number(nota);
  res.json({ message: 'Estudiante actualizado completamente', estudiante });
});
// DELETE: Elimina a un estudiante por su ID
app.delete('/estudiantes/:id', (req, res) => {
  const estudianteIndex = estudiantes.findIndex((e) => e.id === Number(req.params.id));
  if (estudianteIndex === -1) return res.status(404).json({ error: 'Estudiante no encontrado' });
  estudiantes.splice(estudianteIndex, 1);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto: ${PORT}`);
});