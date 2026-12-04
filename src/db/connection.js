const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const carpetaDatos = path.join(__dirname, '..', '..', 'data');
fs.mkdirSync(carpetaDatos, { recursive: true });

const db = new DatabaseSync(path.join(carpetaDatos, 'app.db'));
const existiaTabla = nombre =>
  db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(nombre) !== undefined;

const esquema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

db.exec('BEGIN IMMEDIATE');
try {
  const existianTareas = existiaTabla('tareas');
  const existianContactos = existiaTabla('contactos');
  db.exec(esquema);

  if (!existianTareas) {
    const insertar = db.prepare('INSERT INTO tareas (titulo) VALUES (?)');
    insertar.run('Aprender Express');
    insertar.run('Crear una API REST');
    insertar.run('Conectar una base de datos');
  }

  if (!existianContactos) {
    const insertar = db.prepare(
      'INSERT INTO contactos (nombre, apellido, telefono, email, ciudad) VALUES (?, ?, ?, ?, ?)'
    );
    insertar.run('Ana', 'Gómez', '3001234567', 'ana@correo.com', 'Cali');
    insertar.run('Luis', 'Rojas', '3107654321', 'luis@correo.com', 'Palmira');
    insertar.run('Sara', 'Méndez', '3155551234', null, 'Cali');
  }

  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}

module.exports = db;
