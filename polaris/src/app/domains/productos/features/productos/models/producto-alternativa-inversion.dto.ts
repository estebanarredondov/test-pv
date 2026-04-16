export interface GetAlternativaInversionResponse {
  id: number;
  descripcion: string | null;
}

export interface GetParametrosProductoAlternativaInversionResponse {
  alternativasInversion: GetAlternativaInversionResponse[] | null;
}

export interface SearchProductoAlternativaInversionResponse {
  productoId: number;
  alternativaInversionId: number;
  descripcionAlternativaInversion: string | null;
  tasaGarantizadaMinima: number | null;
  tasaGarantizadaMaxima: number | null;
  fechaInicioVigencia: string | null;
  fechaFinVigencia: string | null;
}

export interface GetProductoAlternativaInversionResponse {
  productoId: number;
  alternativaInversionId: number;
  valorFijo: number | null;
  tasaGarantizadaMinima: number | null;
  tasaGarantizadaMaxima: number | null;
  fondoMutuoId: number | null;
  tipoUnidadId: number | null;
  valorDescuentoTasa: number | null;
  tasaProyeccionCotizacion: number | null;
  fechaInicioVigencia: string | null;
  fechaFinVigencia: string | null;
  recargoRescate: boolean | null;
  unidadRecargoRescateId: number | null;
  valorRecargoRescate: number | null;
  recargoDistribucion: boolean | null;
  unidadRecargoDistribucionId: number | null;
  valorRecargoDistribucion: number | null;
  tasaProyeccionCotizacionReal: number | null;
}

export interface CreateProductoAlternativaInversionRequest {
  productoId: number;
  alternativaInversionId: number;
  valorFijo?: number | null;
  tasaGarantizadaMinima?: number | null;
  tasaGarantizadaMaxima?: number | null;
  fondoMutuoId?: number | null;
  tipoUnidadId?: number | null;
  valorDescuentoTasa?: number | null;
  tasaProyeccionCotizacion?: number | null;
  fechaInicioVigencia?: string | null;
  fechaFinVigencia?: string | null;
  recargoRescate?: boolean | null;
  unidadRecargoRescateId?: number | null;
  valorRecargoRescate?: number | null;
  recargoDistribucion?: boolean | null;
  unidadRecargoDistribucionId?: number | null;
  valorRecargoDistribucion?: number | null;
  tasaProyeccionCotizacionReal?: number | null;
}

export interface CreateProductoAlternativaInversionResponse {
  productoId: number;
  alternativaInversionId: number;
}

export interface UpdateProductoAlternativaInversionRequest {
  valorFijo?: number | null;
  tasaGarantizadaMinima?: number | null;
  tasaGarantizadaMaxima?: number | null;
  fondoMutuoId?: number | null;
  tipoUnidadId?: number | null;
  valorDescuentoTasa?: number | null;
  tasaProyeccionCotizacion?: number | null;
  fechaInicioVigencia?: string | null;
  fechaFinVigencia?: string | null;
  recargoRescate?: boolean | null;
  unidadRecargoRescateId?: number | null;
  valorRecargoRescate?: number | null;
  recargoDistribucion?: boolean | null;
  unidadRecargoDistribucionId?: number | null;
  valorRecargoDistribucion?: number | null;
  tasaProyeccionCotizacionReal?: number | null;
}

export interface UpdateProductoAlternativaInversionResponse {
  productoId: number;
  alternativaInversionId: number;
}
