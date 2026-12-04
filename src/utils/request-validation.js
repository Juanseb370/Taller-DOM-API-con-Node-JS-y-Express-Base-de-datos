function idValido(valor) {
  if (typeof valor !== 'string' || !/^\d+$/.test(valor)) return null;
  const id = Number(valor);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function objetoValido(body) {
  return body !== null && typeof body === 'object' && !Array.isArray(body);
}

module.exports = { idValido, objetoValido };
