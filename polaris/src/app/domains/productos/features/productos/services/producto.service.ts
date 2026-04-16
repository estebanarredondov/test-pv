import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SKIP_GLOBAL_ERROR } from '../../../../../core/errors/http-context-tokens';
import { environment } from '../../../../../../environments/environment';
import {
  GetFiltrosProductoResponse,
  GetParametrosProductoResponse,
  GetProductoResponse,
  CreateProductoRequest,
  CreateProductoResponse,
  UpdateProductoRequest,
  UpdateProductoResponse,
  SearchProductoRequest,
  SearchProductoResponsePagedResult,
  CloneProductoRequest,
  CloneProductoResponse
} from '../models/producto.dto';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Producto`;

  getFiltros(): Observable<GetFiltrosProductoResponse> {
    return this.http.get<GetFiltrosProductoResponse>(`${this.apiUrl}/filtros`);
  }

  getParametros(): Observable<GetParametrosProductoResponse> {
    return this.http.get<GetParametrosProductoResponse>(`${this.apiUrl}/parametros`);
  }

  search(request: SearchProductoRequest): Observable<SearchProductoResponsePagedResult> {
    return this.http.post<SearchProductoResponsePagedResult>(`${this.apiUrl}/search`, request);
  }

  getById(id: number): Observable<GetProductoResponse> {
    return this.http.get<GetProductoResponse>(`${this.apiUrl}/${id}`);
  }

  create(request: CreateProductoRequest): Observable<CreateProductoResponse> {
    return this.http.post<CreateProductoResponse>(this.apiUrl, request, {
      context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
    });
  }

  update(id: number, request: UpdateProductoRequest): Observable<UpdateProductoResponse> {
    return this.http.put<UpdateProductoResponse>(`${this.apiUrl}/${id}`, request, {
      context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
    });
  }

  clonar(request: CloneProductoRequest): Observable<CloneProductoResponse> {
    return this.http.post<CloneProductoResponse>(`${this.apiUrl}/clonar`, request, {
      context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
    });
  }
}
