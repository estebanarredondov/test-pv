import { Injectable, inject } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { NotificationService } from '../services/notification.service';
import { mapHttpError, mapBlobError } from './http-error.mapper';
import { SKIP_GLOBAL_ERROR } from './http-context-tokens';

/**
 * Interceptor global de errores HTTP.
 *
 * Responsabilidades:
 * 1. Detectar si el request tiene SKIP_GLOBAL_ERROR = true.
 *    - Si true: relanza el error sin notificación para que el componente lo maneje.
 *    - Si false: traduce el error a mensaje amigable y muestra snackbar.
 * 2. Manejar el caso especial de responseType 'blob', donde el cuerpo del error
 *    puede ser un Blob con JSON dentro.
 * 3. SIEMPRE relanzar el error después de notificar, para que el Observable
 *    del componente también lo reciba (sin esto no puede hacer cleanup local).
 *
 * Lo que NO hace este interceptor:
 * - No navega ni redirige (eso lo hace un AuthInterceptor dedicado si se necesita).
 * - No decide mensajes de negocio específicos por pantalla.
 * - No suprime el error: siempre relanza con throwError.
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private notificationService = inject(NotificationService);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    const skipGlobal = request.context.get(SKIP_GLOBAL_ERROR);

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (skipGlobal) {
          // El componente/facade maneja este error de forma contextual.
          // Solo relanzamos sin notificar.
          return throwError(() => error);
        }

        return this.handleGlobalError(error);
      }),
    );
  }

  private handleGlobalError(error: HttpErrorResponse): Observable<never> {
    if (error.error instanceof Blob) {
      // Caso especial: responseType 'blob'. El body puede ser JSON de error.
      // Usamos Observable para poder hacer async/await internamente.
      return new Observable<never>(observer => {
        mapBlobError(error).then(mapped => {
          this.notificationService.error(mapped.message);
          observer.error(error); // Relanza el error original
        });
      });
    }

    const mapped = mapHttpError(error);
    this.notificationService.error(mapped.message);
    return throwError(() => error); // Siempre relanzar
  }
}
