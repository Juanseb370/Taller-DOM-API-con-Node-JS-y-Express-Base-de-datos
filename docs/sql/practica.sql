-- =====================================================================
-- Onboarding SQL: tareas y contactos
-- Ejecutar con: npm run sql
-- Cada sentencia termina con ; al final de la línea.
-- =====================================================================

-- PARTE 1 · TAREAS
CREATE TABLE tareas (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo     TEXT    NOT NULL,
  completada INTEGER NOT NULL DEFAULT 0
);

INSERT INTO tareas (titulo) VALUES ('Aprender Express');
INSERT INTO tareas (titulo) VALUES ('Crear una API REST');
INSERT INTO tareas (titulo, completada) VALUES ('Probar la API', 1);
SELECT * FROM tareas;
SELECT id, titulo FROM tareas WHERE completada = 0;
UPDATE tareas SET completada = 1 WHERE id = 1;
DELETE FROM tareas WHERE id = 2;
SELECT * FROM tareas;

-- Error intencional: titulo no admite NULL.
INSERT INTO tareas (completada) VALUES (0);

-- PARTE 2 · CONTACTOS
-- 1. id autoincremental; nombre y telefono obligatorios.
CREATE TABLE contactos (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre   TEXT    NOT NULL,
  apellido TEXT,
  telefono TEXT    NOT NULL,
  email    TEXT,
  ciudad   TEXT
);

-- 2. Cinco contactos inventados; tres son de Cali.
INSERT INTO contactos (nombre, apellido, telefono, email, ciudad)
VALUES ('Valentina', 'López', '3001112233', 'valentina@correo.com', 'Cali');
INSERT INTO contactos (nombre, apellido, telefono, email, ciudad)
VALUES ('Mateo', 'García', '3102223344', 'mateo@correo.com', 'Palmira');
INSERT INTO contactos (nombre, apellido, telefono, email, ciudad)
VALUES ('Camila', 'Pérez', '3153334455', 'camila@correo.com', 'Cali');
INSERT INTO contactos (nombre, apellido, telefono, email, ciudad)
VALUES ('Andrés', 'Ruiz', '3204445566', 'andres@correo.com', 'Jamundí');
INSERT INTO contactos (nombre, apellido, telefono, email, ciudad)
VALUES ('Sofía', 'Torres', '3015556677', NULL, 'Cali');

-- 3. Listar todos los contactos.
SELECT * FROM contactos;

-- 4. Nombre y teléfono de los contactos de Cali.
SELECT nombre, telefono FROM contactos WHERE ciudad = 'Cali';

-- 5. Ordenar por apellido.
SELECT * FROM contactos ORDER BY apellido;

-- 6. Cambiar el teléfono del contacto con id 3.
UPDATE contactos SET telefono = '3009998877' WHERE id = 3;

-- 7. Eliminar el contacto con id 5.
DELETE FROM contactos WHERE id = 5;

-- 8. Contar los contactos restantes (deben quedar 4).
SELECT COUNT(*) AS total FROM contactos;

-- 9. Error intencional para comprobar la restricción NOT NULL de telefono.
INSERT INTO contactos (nombre, apellido, email, ciudad)
VALUES ('Contacto sin teléfono', 'Prueba', 'sin-telefono@correo.com', 'Cali');
-- Error esperado: NOT NULL constraint failed: contactos.telefono.
-- La columna telefono se definió NOT NULL, por eso SQLite rechaza el INSERT.
