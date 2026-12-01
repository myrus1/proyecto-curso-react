const MENSAJES_POR_ESTADO = {
  400: 'Revisá los datos ingresados e intentá de nuevo.',
  404: 'No encontramos la información solicitada.',
  409: 'No pudimos completar la acción.',
};

/**
 * Traduce errores técnicos a mensajes que puede entender un cliente.
 * Los errores 400 conservan el mensaje del servidor porque son validaciones
 * de negocio escritas en español.
 */
export const getFriendlyError = (error, fallback = 'Ocurrió un error. Intentá de nuevo.') => {
  if (!error) {
    return fallback;
  }

  if (error.status === 400 && error.message) {
    return error.message;
  }

  if (MENSAJES_POR_ESTADO[error.status]) {
    return MENSAJES_POR_ESTADO[error.status];
  }

  if (error.status >= 500) {
    return 'Tuvimos un problema. Intentá de nuevo en unos minutos.';
  }

  if (error.name === 'TypeError') {
    return 'No pudimos conectarnos. Revisá tu conexión e intentá de nuevo.';
  }

  return fallback;
};
