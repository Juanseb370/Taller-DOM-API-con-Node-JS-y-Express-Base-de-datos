# Respuestas de la Parte 1

1. `??` usa el valor de la derecha solo si el de la izquierda es `null` o
   `undefined`. Con `||`, un valor válido pero falso como `false` sería
   reemplazado por el valor anterior, por lo que no se podría marcar una tarea
   como pendiente.
2. `204 No Content` confirma que la eliminación funcionó y comunica que no hay
   contenido que devolver. Por eso se responde con `.send()` vacío y no con JSON.
3. `splice(indice, 1)` elimina del arreglo un elemento desde `indice`, en este
   caso exactamente una tarea.
4. `PUT` actualiza los campos enviados del recurso; en esta API se conservan
   los campos que no se enviaron. `PATCH` suele representar una actualización
   parcial explícita, por ejemplo cambiar únicamente el estado de completitud.
5. `Number('1abc')` produce `NaN`; `parseInt('1abc')` produce `1`. Validar con
   `Number` evita interpretar un identificador mal formado como el id `1`.
