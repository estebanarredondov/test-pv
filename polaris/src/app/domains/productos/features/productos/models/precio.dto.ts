export interface CargarPrecioErrorDetalle {
  fila: number;
  mensaje: string;
}

export interface CargarPrecioResumenResponse {
  hoja: string;
  totalFilas: number;
  filasOk: number;
  filasConError: number;
  errores: CargarPrecioErrorDetalle[];
}

export interface CargarPrecioExcelResponse {
  multiasegurado: CargarPrecioResumenResponse;
  noMultiasegurado: CargarPrecioResumenResponse;
}
