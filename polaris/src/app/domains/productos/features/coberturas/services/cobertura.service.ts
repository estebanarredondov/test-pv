import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import {
  GetFiltrosCoberturaResponse,
  GetParametrosCoberturaResponse,
  SearchCoberturaRequest,
  SearchCoberturaResponsePagedResult,
  GetCoberturaResponse,
  SaveCoberturaRequest,
  CreateCoberturaResponse,
  UpdateCoberturaResponse
} from '../models/cobertura.dto';

@Injectable({ providedIn: 'root' })
export class CoberturaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Cobertura`;

  getFiltros(): Observable<GetFiltrosCoberturaResponse> {
    return this.http.get<GetFiltrosCoberturaResponse>(`${this.apiUrl}/filtros`);
  }

  getParametros(): Observable<GetParametrosCoberturaResponse> {
    return this.http.get<GetParametrosCoberturaResponse>(`${this.apiUrl}/parametros`);
  }

  search(request: SearchCoberturaRequest): Observable<SearchCoberturaResponsePagedResult> {
    return this.http.post<SearchCoberturaResponsePagedResult>(`${this.apiUrl}/search`, request);
  }

  getById(id: number): Observable<GetCoberturaResponse> {
    return this.http.get<GetCoberturaResponse>(`${this.apiUrl}/${id}`);
  }

  create(request: SaveCoberturaRequest): Observable<CreateCoberturaResponse> {
    return this.http.post<CreateCoberturaResponse>(this.apiUrl, request);
  }

  update(id: number, request: SaveCoberturaRequest): Observable<UpdateCoberturaResponse> {
    return this.http.put<UpdateCoberturaResponse>(`${this.apiUrl}/${id}`, request);
  }
}
