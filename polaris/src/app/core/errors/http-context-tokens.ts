import { HttpContextToken } from '@angular/common/http';

/**
 * Establece en `true` para omitir el manejo global de errores HTTP.
 *
 * Úsalo cuando el componente, página o facade necesita capturar el error
 * localmente (validaciones de negocio, mensajes contextuales, mat-error).
 *
 * @example
 * this.http.post(url, body, {
 *   context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
 * })
 */
export const SKIP_GLOBAL_ERROR = new HttpContextToken<boolean>(() => false);
