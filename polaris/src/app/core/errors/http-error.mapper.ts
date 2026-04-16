import { HttpErrorResponse } from '@angular/common/http';

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

export interface MappedHttpError {
  /** Mensaje amigable para mostrar al usuario. */
  message: string;
  /** HTTP status code original. */
  status: number;
  /** Detalles adicionales (ej: campos con errores de validación). */
  details?: string[];
}

// ---------------------------------------------------------------------------
// Tabla de mensajes por código HTTP
// ---------------------------------------------------------------------------

const STATUS_MESSAGES: Record<number, string> = {
  0:   'No se pudo conectar con el servidor. Verifique su conexión a internet.',
  400: 'La solicitud contiene datos inválidos.',
  401: 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.',
  403: 'No tiene permisos para realizar esta acción.',
  404: 'El recurso solicitado no fue encontrado.',
  408: 'La solicitud tardó demasiado. Intente nuevamente.',
  409: 'La operación entró en conflicto con el estado actual del recurso.',
  422: 'Los datos enviados no pudieron ser procesados.',
  429: 'Demasiadas solicitudes. Espere un momento e intente nuevamente.',
  500: 'Error interno del servidor. Por favor, intente más tarde.',
  502: 'El servicio no está disponible en este momento.',
  503: 'El servicio está en mantenimiento. Intente más tarde.',
  504: 'El servidor tardó demasiado en responder.',
};

// ---------------------------------------------------------------------------
// Mapper síncrono — para respuestas JSON normales
// ---------------------------------------------------------------------------

/**
 * Transforma un `HttpErrorResponse` en un `MappedHttpError` con mensaje amigable.
 *
 * Soporta:
 * - `ApiResult<T>` → `{ isSuccess: false, error: "mensaje" }`
 * - ASP.NET Core ValidationProblemDetails → `{ title, errors: { campo: [msgs] } }`
 * - Objeto genérico con propiedad `message`
 * - Mensajes string directos del backend
 * - Fallback a tabla de códigos HTTP
 */
export function mapHttpError(error: HttpErrorResponse): MappedHttpError {
  const status = error.status;

  if (error.error && typeof error.error === 'object') {
    const body = error.error as Record<string, unknown>;

    // Patrón ApiResult<T>: { isSuccess: false, error: "..." }
    if (typeof body['error'] === 'string' && body['error']) {
      return { status, message: body['error'] };
    }

    // ASP.NET Core ValidationProblemDetails: { title: "...", errors: { campo: ["msg"] } }
    if (typeof body['title'] === 'string' && body['title']) {
      const errorsMap = body['errors'];
      const details =
        errorsMap && typeof errorsMap === 'object'
          ? Object.values(errorsMap as Record<string, string[]>).flat()
          : undefined;
      return { status, message: body['title'], details };
    }

    // Objeto genérico: { message: "..." }
    if (typeof body['message'] === 'string' && body['message']) {
      return { status, message: body['message'] };
    }
  }

  // Backend devolvió un string plano
  if (typeof error.error === 'string' && error.error.trim()) {
    return { status, message: error.error };
  }

  // Fallback por código HTTP
  return {
    status,
    message: STATUS_MESSAGES[status] ?? 'Ocurrió un error inesperado. Por favor, intente nuevamente.',
  };
}

// ---------------------------------------------------------------------------
// Mapper asíncrono — para respuestas Blob (exportar/descargar archivos)
// ---------------------------------------------------------------------------

/**
 * Igual que `mapHttpError` pero primero intenta leer el JSON dentro del Blob.
 *
 * Cuando el responseType es `'blob'` y el backend responde con un error,
 * Angular pone el cuerpo como `Blob` en `error.error`.
 * Esta función intenta parsearlo como JSON antes de hacer el fallback.
 *
 * @example
 * catchError(async (err: HttpErrorResponse) => {
 *   const mapped = await mapBlobError(err);
 *   this.notificationService.error(mapped.message);
 *   throw err;
 * })
 */
export async function mapBlobError(error: HttpErrorResponse): Promise<MappedHttpError> {
  if (error.error instanceof Blob) {
    try {
      const text = await error.error.text();
      if (text.trim()) {
        try {
          const json = JSON.parse(text) as unknown;
          // El backend devolvió un string JSON ("mensaje de error")
          if (typeof json === 'string') {
            return { status: error.status, message: json };
          }
          // El backend devolvió un objeto JSON (ApiResult, ValidationProblemDetails, etc.)
          if (typeof json === 'object' && json !== null) {
            const fakeError = new HttpErrorResponse({
              error: json,
              status: error.status,
              statusText: error.statusText,
              url: error.url ?? undefined,
            });
            return mapHttpError(fakeError);
          }
        } catch {
          // No es JSON — usar el texto plano directamente
          return { status: error.status, message: text.trim() };
        }
      }
    } catch {
      // No se pudo leer el Blob — continúa al fallback
    }
  }

  return mapHttpError(error);
}
