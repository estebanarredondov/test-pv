import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { CargarPrecioExcelResponse } from '../models/precio.dto';

@Injectable({ providedIn: 'root' })
export class PrecioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Precio`;

  cargarPrecios(productoId: number, archivo: File): Observable<CargarPrecioExcelResponse> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    return this.http.post<CargarPrecioExcelResponse>(`${this.apiUrl}/${productoId}/cargar`, formData);
  }

  exportarPrecios(productoId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${productoId}/exportar`, { responseType: 'blob' });
  }
}
