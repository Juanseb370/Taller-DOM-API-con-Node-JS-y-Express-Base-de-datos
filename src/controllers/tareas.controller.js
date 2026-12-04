const Tarea = require('../models/tarea.model');

function idValido(valor) {
  const id = Number(valor);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function objetoValido(body) {
  return body !== null && typeof body === 'object' && !Array.isArray(body);
}

async function listar(req, res) {
  res.json(await Tarea.obtenerTodas());
}

async function obtener(req, res) {
  const id = idValido(req.params.id);
  const tarea = id === null ? null : await Tarea.obtenerPorId(id);
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function crear(req, res) {
  const body = objetoValido(req.body) ? req.body : {};
  const { titulo } = body;
  if (typeof titulo !== 'string' || !titulo.trim()) {
    return res.status(400).json({ error: 'El título es obligatorio y debe ser texto' });
  }

  const nueva = await Tarea.crear({ titulo: titulo.trim() });
  res.status(201).json(nueva);
}

async function actualizar(req, res) {
  const body = objetoValido(req.body) ? req.body : {};
  const tieneTitulo = Object.hasOwn(body, 'titulo');
  const tieneCompletada = Object.hasOwn(body, 'completada');

  if (!tieneTitulo && !tieneCompletada) {
    return res.status(400).json({ error: 'Envía titulo y/o completada para actualizar' });
  }
  if (tieneTitulo && (typeof body.titulo !== 'string' || !body.titulo.trim())) {
    return res.status(400).json({ error: 'El título debe ser texto y no estar vacío' });
  }
  if (tieneCompletada && typeof body.completada !== 'boolean') {
    return res.status(400).json({ error: 'completada debe ser booleano' });
  }

  const id = idValido(req.params.id);
  const tarea = id === null ? null : await Tarea.actualizar(id, {
    ...(tieneTitulo ? { titulo: body.titulo.trim() } : {}),
    ...(tieneCompletada ? { completada: body.completada } : {})
  });
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function eliminar(req, res) {
  const id = idValido(req.params.id);
  const eliminada = id !== null && await Tarea.eliminar(id);
  if (!eliminada) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
