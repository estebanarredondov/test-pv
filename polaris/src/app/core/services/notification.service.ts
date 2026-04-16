import { Injectable, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

const DURATION_MS = 4500;
const DURATION_ERROR_MS = 6000; // Los errores se quedan más tiempo

const PANEL_CLASS: Record<NotificationSeverity, string> = {
  success: 'snack-success',
  error:   'snack-error',
  warning: 'snack-warning',
  info:    'snack-info',
};

/**
 * Servicio centralizado de notificaciones basado en MatSnackBar.
 *
 * Reglas de uso:
 * - Este servicio es el ÚNICO punto de contacto con MatSnackBar en la app.
 * - Los servicios HTTP NO deben inyectarlo; es exclusivo de componentes,
 *   páginas, facades e interceptores.
 * - Para errores transversales, el ErrorInterceptor lo llama directamente.
 * - Para errores contextuales, el componente/page lo llama tras capturar localmente.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private snackBar = inject(MatSnackBar);

  success(message: string, duration = DURATION_MS): void {
    this.open(message, 'success', duration);
  }

  error(message: string, duration = DURATION_ERROR_MS): void {
    this.open(message, 'error', duration);
  }

  warning(message: string, duration = DURATION_MS): void {
    this.open(message, 'warning', duration);
  }

  info(message: string, duration = DURATION_MS): void {
    this.open(message, 'info', duration);
  }

  private open(message: string, severity: NotificationSeverity, duration: number): void {
    const config: MatSnackBarConfig = {
      duration,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: [PANEL_CLASS[severity]],
    };
    this.snackBar.open(message, 'Cerrar', config);
  }
}
