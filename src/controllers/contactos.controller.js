const Contacto = require('../models/contacto.model');
const { idValido, objetoValido } = require('../utils/request-validation');

const CAMPOS_TEXTO = ['apellido', 'email', 'ciudad'];

function validarContacto(body, crear) {
  if (crear || Object.hasOwn(body, 'nombre')) {
    if (typeof body.nombre !== 'string' || !body.nombre.trim()) {
      return 'nombre es obligatorio y debe ser texto';
    }
  }
  if (crear || Object.hasOwn(body, 'telefono')) {
    if (typeof body.telefono !== 'string' || !/^\d{7,10}$/.test(body.telefono)) {
      return 'telefono es obligatorio y debe tener entre 7 y 10 dígitos';
    }
  }
  for (const campo of CAMPOS_TEXTO) {
    if (Object.hasOwn(body, campo) && body[campo] !== null && typeof body[campo] !== 'string') {
      return `${campo} debe ser texto`;
    }
  }
  if (body.email && !body.email.includes('@')) {
    return 'email debe contener @';
  }
  return null;
}

async function listar(req, res) {
  if (!Object.hasOwn(req.query, 'ciudad')) {
    return res.json(await Contacto.obtenerTodos());
  }

  const ciudad = req.query.ciudad;
  if (typeof ciudad !== 'string' || !ciudad.trim()) {
    return res.status(400).json({ error: 'ciudad debe ser un texto no vacío' });
  }

  res.json(await Contacto.obtenerTodos(ciudad.trim()));
}

async function obtener(req, res) {
  const id = idValido(req.params.id);
  const contacto = id === null ? null : await Contacto.obtenerPorId(id);
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function crear(req, res) {
  const body = objetoValido(req.body) ? req.body : {};
  const error = validarContacto(body, true);
  if (error) return res.status(400).json({ error });

  const { nombre, apellido, telefono, email, ciudad } = body;
  const nuevo = await Contacto.crear({
    nombre: nombre.trim(),
    apellido: typeof apellido === 'string' ? apellido.trim() : null,
    telefono,
    email: typeof email === 'string' ? email.trim() : null,
    ciudad: typeof ciudad === 'string' ? ciudad.trim() : null
  });
  res.status(201).json(nuevo);
}

async function actualizar(req, res) {
  const body = objetoValido(req.body) ? req.body : {};
  const cambios = Object.fromEntries(
    Object.entries(body).filter(([campo]) =>
      ['nombre', 'apellido', 'telefono', 'email', 'ciudad'].includes(campo)
    )
  );

  if (Object.keys(cambios).length === 0) {
    return res.status(400).json({ error: 'Envía al menos un campo para actualizar' });
  }
  const error = validarContacto(cambios, false);
  if (error) return res.status(400).json({ error });

  if (typeof cambios.nombre === 'string') cambios.nombre = cambios.nombre.trim();
  for (const campo of CAMPOS_TEXTO) {
    if (typeof cambios[campo] === 'string') cambios[campo] = cambios[campo].trim();
  }

  const id = idValido(req.params.id);
  const contacto = id === null ? null : await Contacto.actualizar(id, cambios);
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function eliminar(req, res) {
  const id = idValido(req.params.id);
  const eliminado = id !== null && await Contacto.eliminar(id);
  if (!eliminado) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
