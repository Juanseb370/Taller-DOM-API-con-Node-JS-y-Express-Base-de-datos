# Modelo de datos

## Tabla: `tareas`

| Columna | Tipo | Obligatoria | Notas |
| --- | --- | --- | --- |
| `id` | INTEGER | Sí | Clave primaria autoincremental |
| `titulo` | TEXT | Sí | Texto no vacío validado por la API |
| `completada` | INTEGER | Sí | `0` = pendiente, `1` = completada; valor inicial `0` |

## Tabla: `contactos`

| Columna | Tipo | Obligatoria | Notas |
| --- | --- | --- | --- |
| `id` | INTEGER | Sí | Clave primaria autoincremental |
| `nombre` | TEXT | Sí | Nombre del contacto |
| `apellido` | TEXT | No | Apellido del contacto |
| `telefono` | TEXT | Sí | Entre 7 y 10 dígitos, validado por la API |
| `email` | TEXT | No | Si se envía, debe contener `@` |
| `ciudad` | TEXT | No | Ciudad de residencia |

Los teléfonos son `TEXT`, no `INTEGER`, porque son identificadores: no se realizan
operaciones matemáticas con ellos y deben conservarse posibles ceros iniciales.
