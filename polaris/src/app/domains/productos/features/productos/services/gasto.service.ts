import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SKIP_GLOBAL_ERROR } from '../../../../../core/errors/http-context-tokens';
import { environment } from '../../../../../../environments/environment';
import { CargarGastosExcelResponse } from '../models/gasto.dto';

@Injectable({ providedIn: 'root' })
export class GastoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Gastos`;

  cargarGastos(productoVersionId: number, archivo: File): Observable<CargarGastosExcelResponse> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    return this.http.post<CargarGastosExcelResponse>(`${this.apiUrl}/${productoVersionId}/cargar`, formData);
  }

  exportarGastos(productoVersionId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${productoVersionId}/exportar`, {
      responseType: 'blob',
      context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
    });
  }
}
