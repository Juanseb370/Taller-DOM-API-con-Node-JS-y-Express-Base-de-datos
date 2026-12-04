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

  const status = Number(error.status) >= 400 && Number(error.status) < 500
    ? Number(error.status)
    : 500;

  if (status === 500) console.error(error);
  res.status(status).json({
    error: status === 400 ? 'La solicitud contiene JSON inválido' : 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
