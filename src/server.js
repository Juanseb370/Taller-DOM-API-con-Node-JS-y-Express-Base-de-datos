const express = require('express');
const tareasRoutes = require('./routes/tareas.routes');
const contactosRoutes = require('./routes/contactos.routes');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API de Tareas y Contactos: Fundamentos Web 611');
});

app.use('/tareas', tareasRoutes);
app.use('/contactos', contactosRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.originalUrl}` });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const errorStatus = Number(error.status);
  const status = Number.isInteger(errorStatus) && errorStatus >= 400 && errorStatus < 500
    ? errorStatus
    : 500;

  if (status === 500) console.error(error);
  const mensaje = status === 400
    ? 'La solicitud contiene JSON inválido'
    : status === 413
      ? 'El cuerpo de la solicitud es demasiado grande'
      : status < 500
        ? 'Solicitud inválida'
        : 'Error interno del servidor';

  res.status(status).json({
    error: mensaje
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
