const db = require('../db/connection');

function aContacto(fila) {
  if (!fila) return null;
  return {
    id: fila.id,
    nombre: fila.nombre,
    apellido: fila.apellido,
    telefono: fila.telefono,
    email: fila.email,
    ciudad: fila.ciudad
  };
}

async function obtenerTodos(ciudad) {
  if (ciudad === undefined) {
    return db.prepare('SELECT * FROM contactos ORDER BY id').all().map(aContacto);
  }

  const filas = db.prepare('SELECT * FROM contactos WHERE ciudad = ? ORDER BY id')
    .all(ciudad);
  return filas.map(aContacto);
}

async function obtenerPorId(id) {
  return aContacto(db.prepare('SELECT * FROM contactos WHERE id = ?').get(id));
}

async function crear(contacto) {
  const resultado = db.prepare(
    'INSERT INTO contactos (nombre, apellido, telefono, email, ciudad) VALUES (?, ?, ?, ?, ?)'
  ).run(
    contacto.nombre,
    contacto.apellido ?? null,
    contacto.telefono,
    contacto.email ?? null,
    contacto.ciudad ?? null
  );
  return obtenerPorId(Number(resultado.lastInsertRowid));
}

async function actualizar(id, cambios) {
  const actual = await obtenerPorId(id);
  if (!actual) return null;
  const actualizado = { ...actual, ...cambios };

  db.prepare(
    'UPDATE contactos SET nombre = ?, apellido = ?, telefono = ?, email = ?, ciudad = ? WHERE id = ?'
  ).run(
    actualizado.nombre,
    actualizado.apellido ?? null,
    actualizado.telefono,
    actualizado.email ?? null,
    actualizado.ciudad ?? null,
    id
  );
  return obtenerPorId(id);
}

async function eliminar(id) {
  const resultado = db.prepare('DELETE FROM contactos WHERE id = ?').run(id);
  return resultado.changes > 0;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
