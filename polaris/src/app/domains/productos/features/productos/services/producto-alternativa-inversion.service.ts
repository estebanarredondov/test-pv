import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import {
  GetParametrosProductoAlternativaInversionResponse,
  SearchProductoAlternativaInversionResponse,
  GetProductoAlternativaInversionResponse,
  CreateProductoAlternativaInversionRequest,
  CreateProductoAlternativaInversionResponse,
  UpdateProductoAlternativaInversionRequest,
  UpdateProductoAlternativaInversionResponse
} from '../models/producto-alternativa-inversion.dto';

@Injectable({ providedIn: 'root' })
export class ProductoAlternativaInversionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/ProductoAlternativaInversion`;

  getParametros(): Observable<GetParametrosProductoAlternativaInversionResponse> {
    return this.http.get<GetParametrosProductoAlternativaInversionResponse>(`${this.apiUrl}/parametros`);
  }

  getByProducto(productoId: number): Observable<SearchProductoAlternativaInversionResponse[]> {
    return this.http.get<SearchProductoAlternativaInversionResponse[]>(`${this.apiUrl}/${productoId}`);
  }

  getById(productoId: number, alternativaInversionId: number): Observable<GetProductoAlternativaInversionResponse> {
    return this.http.get<GetProductoAlternativaInversionResponse>(`${this.apiUrl}/${productoId}/${alternativaInversionId}`);
  }

  create(request: CreateProductoAlternativaInversionRequest): Observable<CreateProductoAlternativaInversionResponse> {
    return this.http.post<CreateProductoAlternativaInversionResponse>(this.apiUrl, request);
  }

  update(
    productoId: number,
    alternativaInversionId: number,
    request: UpdateProductoAlternativaInversionRequest
  ): Observable<UpdateProductoAlternativaInversionResponse> {
    return this.http.put<UpdateProductoAlternativaInversionResponse>(
      `${this.apiUrl}/${productoId}/${alternativaInversionId}`,
      request
    );
  }

  delete(productoId: number, alternativaInversionId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${productoId}/${alternativaInversionId}`);
  }
}
