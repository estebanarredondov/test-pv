import { SearchRequestBase } from '../../../../../shared/model/paging/search-request-base';

export interface FiltroDto {
  id: number;
  descripcion: string | null;
}

export interface GetFiltrosCoberturaResponse {
  ramos: FiltroDto[] | null;
  coberturaTipos: FiltroDto[] | null;
}

export interface SearchCoberturaRequest extends SearchRequestBase {
  busqueda?: string | null;
  ramoId?: number | null;
  coberturaTipoId?: number | null;
}

export interface SearchCoberturaResponse {
  id: number;
  codigo: string | null;
  descripcion: string | null;
  descripcionComercial: string | null;
  coberturaTipo: string | null;
  coberturaClase: string | null;
  ramo: string | null;
}

export interface SearchCoberturaResponsePagedResult {
  items: SearchCoberturaResponse[] | null;
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface GetParametrosCoberturaResponse {
  ramos: FiltroDto[] | null;
  coberturaTipos: FiltroDto[] | null;
  coberturaClases: FiltroDto[] | null;
  tiposCalculo: FiltroDto[] | null;
}

export interface GetCoberturaResponse {
  id: number;
  codigo: string | null;
  descripcion: string | null;
  descripcionComercial: string | null;
  coberturaTipoId: number | null;
  coberturaTipo: string | null;
  coberturaClaseId: number | null;
  coberturaClase: string | null;
  codigoCondicionado: string | null;
  flagMultiasegurado: number | null;
  flagAfectaIva: number | null;
  flagHistograma: number | null;
  ramoId: number | null;
  ramo: string | null;
  tipoCalculoCcId: number | null;
  tipoCalculoCc: string | null;
}

export interface SaveCoberturaRequest {
  codigo?: string | null;
  descripcion: string;
  descripcionComercial?: string | null;
  coberturaTipoId?: number | null;
  coberturaClaseId?: number | null;
  codigoCondicionado?: string | null;
  flagMultiasegurado?: number | null;
  flagAfectaIva?: number | null;
  flagHistograma?: number | null;
  ramoId?: number | null;
  tipoCalculoCcId?: number | null;
}

export interface CreateCoberturaResponse {
  coberturaId: number;
}

export interface UpdateCoberturaResponse {
  coberturaId: number;
}
