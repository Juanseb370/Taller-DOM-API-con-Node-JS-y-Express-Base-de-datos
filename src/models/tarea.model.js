const db = require('../db/connection');

function aTarea(fila) {
  if (!fila) return null;
  return {
    id: fila.id,
    titulo: fila.titulo,
    completada: fila.completada === 1
  };
}

async function obtenerTodas(completada) {
  if (completada === undefined) {
    return db.prepare('SELECT * FROM tareas ORDER BY id').all().map(aTarea);
  }

  const filas = db.prepare('SELECT * FROM tareas WHERE completada = ? ORDER BY id')
    .all(completada ? 1 : 0);
  return filas.map(aTarea);
}

async function obtenerPorId(id) {
  return aTarea(db.prepare('SELECT * FROM tareas WHERE id = ?').get(id));
}

async function crear({ titulo }) {
  const resultado = db.prepare('INSERT INTO tareas (titulo) VALUES (?)').run(titulo);
  return obtenerPorId(Number(resultado.lastInsertRowid));
}

async function actualizar(id, cambios) {
  const actual = await obtenerPorId(id);
  if (!actual) return null;

  const titulo = cambios.titulo === undefined ? actual.titulo : cambios.titulo;
  const completada = cambios.completada === undefined ? actual.completada : cambios.completada;
  db.prepare('UPDATE tareas SET titulo = ?, completada = ? WHERE id = ?')
    .run(titulo, completada ? 1 : 0, id);

  return obtenerPorId(id);
}

async function eliminar(id) {
  const resultado = db.prepare('DELETE FROM tareas WHERE id = ?').run(id);
  return resultado.changes > 0;
}

module.exports = { obtenerTodas, obtenerPorId, crear, actualizar, eliminar };
