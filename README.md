# API REST de tareas y contactos

Proyecto académico de una API REST construida con Node.js y Express. Permite
crear, consultar, actualizar y eliminar tareas y contactos. Los datos se
guardan localmente con SQLite, por lo que sobreviven al reinicio del servidor.

## Requisitos

- Node.js 22.13 o superior; el proyecto usa el módulo integrado `node:sqlite`.
- npm, incluido con Node.js.

## Instalación y ejecución

Desde la carpeta del proyecto, instala las dependencias:

```bash
npm install
```

Inicia la API:

```bash
npm start
```

El servidor queda escuchando en <http://localhost:3000>. Abre
<http://localhost:3000/tareas> para comprobar que responde y muestra las tareas.
La primera ejecución crea `data/app.db` y carga datos iniciales de ejemplo.

Para desarrollo, `npm run dev` reinicia automáticamente el servidor cuando
guardas cambios. Detén ese proceso con `Ctrl + C` antes de correr las pruebas:

```bash
npm test
```

Los ejercicios SQL se pueden ejecutar aparte en una base temporal en memoria:

```bash
npm run sql
```

La práctica SQL contiene dos `INSERT` que fallan intencionalmente para mostrar
las restricciones `NOT NULL`; esos dos errores son esperados.

## Endpoints

### Tareas

| Método | Ruta | Acción |
| --- | --- | --- |
| GET | `/tareas` | Listar todas las tareas |
| GET | `/tareas?completada=true\|false` | Filtrar por estado (opcional) |
| GET | `/tareas/:id` | Consultar una tarea |
| POST | `/tareas` | Crear con `titulo` obligatorio |
| PUT | `/tareas/:id` | Actualizar `titulo` y/o `completada` |
| DELETE | `/tareas/:id` | Eliminar una tarea |

Una tarea tiene la forma `{ "id": 1, "titulo": "Estudiar", "completada": false }`.
El título debe ser texto no vacío; `completada`, si se envía, debe ser booleano.
El filtro de listado acepta únicamente `true` o `false`; sin el parámetro, se
devuelve la lista completa.

Ejemplo para crear una tarea:

```http
POST /tareas
Content-Type: application/json

{
  "titulo": "Repasar Express"
}
```

La respuesta es `201 Created` e incluye el id asignado por la base de datos
(el valor puede variar):

```json
{
  "id": 4,
  "titulo": "Repasar Express",
  "completada": false
}
```

`PUT /tareas/:id` permite cambiar el título, el estado de completitud o ambos.
Los campos omitidos conservan su valor actual. Si el título está vacío o
`completada` no es booleano, responde `400`; si el id no existe, responde `404`.

### Contactos

| Método | Ruta | Acción |
| --- | --- | --- |
| GET | `/contactos` | Listar todos los contactos |
| GET | `/contactos?ciudad=Cali` | Filtrar por ciudad (opcional) |
| GET | `/contactos/:id` | Consultar un contacto |
| POST | `/contactos` | Crear un contacto |
| PUT | `/contactos/:id` | Actualizar los campos enviados |
| DELETE | `/contactos/:id` | Eliminar un contacto |

`nombre` y `telefono` son obligatorios. El teléfono debe contener entre 7 y 10
dígitos; el email es opcional, pero debe contener `@` si se envía. `apellido` y
`ciudad` son opcionales. El servidor asigna el id. El filtro por ciudad devuelve
coincidencias exactas y rechaza el parámetro vacío.

Ejemplo para crear un contacto:

```http
POST /contactos
Content-Type: application/json

{
  "nombre": "Elena",
  "apellido": "Mora",
  "telefono": "3001234567",
  "email": "elena@correo.com",
  "ciudad": "Cali"
}
```

La respuesta `201 Created` devuelve el contacto guardado, incluido el id
generado. En una actualización con `PUT /contactos/:id` se pueden enviar solo
los campos que se desean cambiar; los demás se conservan. Si falta `nombre` o
`telefono` al crear, o alguno de los valores enviados no es válido, la API
responde `400`. Un id inexistente devuelve `404`.

Las operaciones exitosas responden con `200`, `201` o `204`; los datos inválidos
con `400`; y los recursos que no existen con `404`. Los ejemplos de solicitudes,
incluidos casos de error, están en [api.http](api.http).

### Códigos de respuesta

| Código | Significado en esta API |
| --- | --- |
| `200 OK` | Consulta o actualización completada |
| `201 Created` | Recurso creado; el cuerpo contiene el nuevo registro |
| `204 No Content` | Recurso eliminado correctamente; la respuesta no tiene cuerpo |
| `400 Bad Request` | Faltan datos obligatorios o algún valor no pasa la validación |
| `404 Not Found` | No existe el recurso solicitado o la ruta no está definida |
| `500 Internal Server Error` | Ocurrió un fallo inesperado en el servidor |

Los errores se devuelven como JSON con la propiedad `error`. Por ejemplo, al
crear una tarea sin título:

```json
{
  "error": "El título es obligatorio y debe ser texto"
}
```

## Pruebas de la API

El archivo [api.http](api.http) reúne peticiones de ejemplo para probar tareas,
contactos y rutas inexistentes. En VS Code, instala la extensión REST Client,
abre el archivo y pulsa **Send Request** sobre cada bloque. Revisa tanto el
código HTTP como el cuerpo de la respuesta; los bloques marcados con `400` o
`404` son pruebas de error esperadas.

También puedes ejecutar las pruebas automáticas desde la terminal:

```bash
npm test
```

Estas pruebas inician la API y verifican los CRUD, las validaciones y la
estructura requerida. Deja libre el puerto `3000` (detén `npm run dev`) antes
de ejecutarlas.

## Organización

```text
src/
├── server.js
├── routes/         # Métodos HTTP y rutas
├── controllers/    # Validación y respuestas HTTP
├── models/         # Acceso a datos con consultas parametrizadas
├── db/             # Esquema e inicialización de SQLite
└── utils/          # Validaciones reutilizadas en las peticiones
docs/
├── modelo-datos.md
├── respuestas.md
└── sql/practica.sql
```

La API separa rutas, controladores y modelos. SQLite se conecta mediante
`node:sqlite`; las consultas usan parámetros `?` y los datos de la base local no
se suben al repositorio.

El recorrido de una petición es:

```text
Cliente HTTP → ruta → controlador → modelo → SQLite
```

| Capa | Responsabilidad |
| --- | --- |
| `routes/` | Asocia cada método y URL con su controlador |
| `controllers/` | Valida la petición, llama al modelo y elige la respuesta HTTP |
| `models/` | Lee y modifica los registros sin depender de `req` ni `res` |
| `db/` | Define el esquema, abre la base y carga datos iniciales |

Así, las consultas y la persistencia quedan fuera de los controladores, y las
validaciones HTTP no se mezclan con el SQL.

## Persistencia con SQLite

El esquema de las tablas está en [`src/db/schema.sql`](src/db/schema.sql) y la
conexión crea la base local `data/app.db` al iniciar la API. Las tablas se crean
si aún no existen y se insertan datos de ejemplo solo en la primera creación.
El archivo de base de datos está excluido de Git; cada persona conserva sus
propios datos locales.

Las tareas guardan `completada` como `0` o `1` en SQLite, y el modelo lo
convierte a `false` o `true` en las respuestas JSON. Las consultas que reciben
valores de la API usan parámetros `?` en vez de concatenar texto SQL.

## Onboarding de bases de datos

- [`docs/sql/practica.sql`](docs/sql/practica.sql) practica la creación de tablas,
  inserción, consulta, filtros, ordenamiento, actualización y eliminación de
  registros para tareas y contactos.
- [`docs/modelo-datos.md`](docs/modelo-datos.md) describe las columnas, tipos y
  restricciones de ambas tablas.
- [`docs/respuestas.md`](docs/respuestas.md) reúne las respuestas a las
  preguntas conceptuales de la práctica.

Ejecuta `npm run sql` para recorrer la práctica. Los dos errores de inserción
son intencionales: muestran que SQLite rechaza filas sin `titulo` o `telefono`
cuando esas columnas están declaradas `NOT NULL`.

## Aprendizajes

- Aprendí a relacionar las operaciones CRUD con los métodos HTTP y a responder
  con códigos de estado que describen el resultado de cada petición.
- Entendí cómo separar rutas, controladores y modelos para que las validaciones
  y respuestas HTTP no dependan del mecanismo de almacenamiento.
- Practiqué validación de datos, SQL parametrizado y la conversión de
  `completada` entre booleanos de JavaScript y valores `0`/`1` de SQLite.

### Dificultad y solución

Una dificultad fue aceptar `false` al actualizar el estado de una tarea, sin
confundirlo con un campo que no se envió. El modelo comprueba si el valor es
`undefined` para conservar el dato anterior; así, `false` sigue siendo un valor
válido. La prueba `PUT /tareas/:id` del archivo `api.http` permite verificarlo.

**Antes de entregar, ajusta estos aprendizajes y la dificultad para que
describan tu experiencia real y puedas explicarlos en clase.**

## Uso de IA

La herramienta utilizada fue **Copilot en VS Code**. Se usó como apoyo para
entender los requisitos, completar el CRUD y las validaciones, organizar el
código por capas y documentar el uso de SQLite.

Algunos ejemplos de solicitudes:

- «Según este repositorio, ayúdame a resolver paso a paso lo que pide el taller».
- «Actualiza el README por partes para poder guardar varios commits».

La solución generada se contrastó con `npm test` (27 pruebas aprobadas),
`npm run sql` (incluidos los errores `NOT NULL` esperados) y pruebas de la API
para validar persistencia tras reiniciar y respuestas ante datos inválidos.
Antes de entregar, revisa el código y vuelve a ejecutar estas comprobaciones
para poder explicar las decisiones tomadas.
