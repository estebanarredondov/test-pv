import { SearchRequestBase } from '../../../../../shared/model/paging/search-request-base';

export interface FiltroDto {
  id: number;
  nombre: string | null;
}

export interface ParametroDto {
  id: number;
  descripcion: string | null;
}

export interface GetProductoClasificacionDto {
  id: number;
  productoTipoId: number | null;
  descripcion: string | null;
}

export interface GetFiltrosProductoResponse {
  ramos: FiltroDto[] | null;
}

export interface GetCalculoRescateTipoDto {
  id: number;
  descripcion: string | null;
  detalleCalculo: string | null;
}

export interface GetParametrosProductoResponse {
  ramos: ParametroDto[] | null;
  productosTipo: ParametroDto[] | null;
  productosClasificacion: GetProductoClasificacionDto[] | null;
  tiposUnidad: ParametroDto[] | null;
  tiposGastosAdministracion: ParametroDto[] | null;
  calculosRescateTipo: GetCalculoRescateTipoDto[] | null;
  cargosRescateAplicacion: ParametroDto[] | null;
}

export interface GetProductoResponse {
  productoId: number;
  codigo: string | null;
  descripcion: string | null;
  descripcionComercial: string | null;
  productoClasificacionId: number | null;
  clasificacionProducto: string | null;
  productoTipoId: number | null;
  tipoProducto: string | null;
  ramoId: number;
  ramo: string | null;
  lineaProducto: number | null;
  productoVersionId: number;
  version: number;
  fechaInicioVigenteVenta: string | null;
  fechaFinVigenteVenta: string | null;
  flagVigenteVenta: number | null;
  anosPagoMinimo: number | null;
  tipoUnidadId: number | null;
  tipoUnidad: string | null;
  primaMinimaAnual: number | null;
  anosPlazoRescateParcial: number | null;
  porcentajeRescateParcial: number | null;
  diasPlazoGracia: number | null;
  plazoMinimoTemporal: number | null;
  plazoMaximoTemporal: number | null;
  tasaProyeccionPoliza: number | null;
  flagEmiteProyeccion: number | null;
  flagSegmentaCuenta: number | null;
  flagRescateAnticipado: number | null;
  flagSuscripcion: number | null;
  flagRequiereCuotaInicial: number | null;
  cargoRescateAplicacionId: number | null;
  calculoRescateTipoId: number | null;
  maximoRescatesParciales: number | null;
  tipoGastosAdministracionId: number | null;
  tipoGastosAdministracion: string | null;
  flagNoDevengo: boolean | null;
  flagDescuentoVp: boolean | null;
  devengoMonedaTipoId: number | null;
}

export interface CreateProductoRequest {
  codigo?: string | null;
  descripcion?: string | null;
  descripcionComercial?: string | null;
  productoClasificacionId?: number | null;
  ramoId: number;
  lineaProducto?: number | null;
  version: number;
  fechaInicioVigenteVenta?: string | null;
  fechaFinVigenteVenta?: string | null;
  flagVigenteVenta?: number | null;
  anosPagoMinimo?: number | null;
  tipoUnidadId?: number | null;
  primaMinimaAnual?: number | null;
  anosPlazoRescateParcial?: number | null;
  porcentajeRescateParcial?: number | null;
  diasPlazoGracia?: number | null;
  plazoMinimoTemporal?: number | null;
  plazoMaximoTemporal?: number | null;
  tasaProyeccionPoliza?: number | null;
  flagEmiteProyeccion?: number | null;
  flagSegmentaCuenta?: number | null;
  flagRescateAnticipado?: number | null;
  flagSuscripcion?: number | null;
  flagRequiereCuotaInicial?: number | null;
  cargoRescateAplicacionId?: number | null;
  calculoRescateTipoId?: number | null;
  maximoRescatesParciales?: number | null;
  tipoGastosAdministracionId?: number | null;
  flagNoDevengo?: boolean | null;
  flagDescuentoVp?: boolean | null;
  devengoMonedaTipoId?: number | null;
}

export interface UpdateProductoRequest {
  codigo?: string | null;
  descripcion?: string | null;
  descripcionComercial?: string | null;
  productoClasificacionId?: number | null;
  ramoId?: number | null;
  lineaProducto?: number | null;
  fechaInicioVigenteVenta?: string | null;
  fechaFinVigenteVenta?: string | null;
  flagVigenteVenta?: number | null;
  anosPagoMinimo?: number | null;
  tipoUnidadId?: number | null;
  primaMinimaAnual?: number | null;
  anosPlazoRescateParcial?: number | null;
  porcentajeRescateParcial?: number | null;
  diasPlazoGracia?: number | null;
  plazoMinimoTemporal?: number | null;
  plazoMaximoTemporal?: number | null;
  tasaProyeccionPoliza?: number | null;
  flagEmiteProyeccion?: number | null;
  flagSegmentaCuenta?: number | null;
  flagRescateAnticipado?: number | null;
  flagSuscripcion?: number | null;
  flagRequiereCuotaInicial?: number | null;
  cargoRescateAplicacionId?: number | null;
  calculoRescateTipoId?: number | null;
  maximoRescatesParciales?: number | null;
  tipoGastosAdministracionId?: number | null;
  flagNoDevengo?: boolean | null;
  flagDescuentoVp?: boolean | null;
  devengoMonedaTipoId?: number | null;
}

export interface CreateProductoResponse {
  productoVersionId: number;
}

export interface UpdateProductoResponse {
  productoVersionId: number;
}

export interface SearchProductoRequest extends SearchRequestBase {
  busqueda?: string | null;
  ramoId?: number | null;
}

export interface SearchProductoResponse {
  id: number;
  codigoProducto: string | null;
  producto: string | null;
  ramo: string | null;
  clasificacionProducto: string | null;
  tipoProducto: string | null;
  version: string | null;
  estado: string | null;
  fechaInicioVigencia: string | null;
}

export interface SearchProductoResponsePagedResult {
  items: SearchProductoResponse[] | null;
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CloneProductoRequest {
  productoVersionId: number;
  codigoDestino: string;
  descripcion: string;
  descripcionComercial: string;
}

export interface CloneProductoResponse {
  productoId: number;
  productoVersionId: number;
}
