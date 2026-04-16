import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../../../../environments/environment';
import {
  CreateProductoCoberturaRequest,
  CreateProductoCoberturaResponse,
  UpdateProductoCoberturaRequest,
  UpdateProductoCoberturaResponse,
  GetProductoCoberturaResponse,
  SearchProductoCoberturaResponse,
  GetCoberturaSimpleDto,
  GetParametrosProductoCoberturaResponse
} from '../models/producto-cobertura.dto';

@Injectable({ providedIn: 'root' })
export class ProductoCoberturaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/ProductoCobertura`;
  private coberturaApiUrl = `${environment.apiUrl}/Cobertura`;

  getByProducto(productoId: number): Observable<SearchProductoCoberturaResponse[]> {
    return this.http.get<SearchProductoCoberturaResponse[]>(`${this.apiUrl}/${productoId}`)
      .pipe(map(items => items.filter(c => c.productoId === productoId)));
  }

  getById(productoId: number, coberturaId: number, parentescoId: number): Observable<GetProductoCoberturaResponse> {
    return this.http.get<GetProductoCoberturaResponse>(`${this.apiUrl}/${productoId}/${coberturaId}/${parentescoId}`);
  }

  create(request: CreateProductoCoberturaRequest): Observable<CreateProductoCoberturaResponse> {
    return this.http.post<CreateProductoCoberturaResponse>(this.apiUrl, request);
  }

  update(
    productoId: number,
    coberturaId: number,
    parentescoId: number,
    request: UpdateProductoCoberturaRequest
  ): Observable<UpdateProductoCoberturaResponse> {
    return this.http.put<UpdateProductoCoberturaResponse>(
      `${this.apiUrl}/${productoId}/${coberturaId}/${parentescoId}`,
      request
    );
  }

  getParametros(): Observable<GetParametrosProductoCoberturaResponse> {
    return this.http.get<GetParametrosProductoCoberturaResponse>(`${this.apiUrl}/parametros`);
  }

  getCoberturas(busqueda?: string): Observable<GetCoberturaSimpleDto[]> {
    const params: Record<string, string> = {};
    if (busqueda) params['busqueda'] = busqueda;
    return this.http.get<GetCoberturaSimpleDto[]>(this.coberturaApiUrl, { params });
  }
}
