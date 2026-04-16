export interface CargarGastosErrorDetalle {
  fila: number;
  mensaje: string | null;
}

export interface CargarGastosResumenResponse {
  hoja: string | null;
  totalFilas: number;
  filasOk: number;
  filasConError: number;
  errores: CargarGastosErrorDetalle[] | null;
}

export interface CargarGastosExcelResponse {
  cargoPorRescate: CargarGastosResumenResponse;
  gastosAdministracion: CargarGastosResumenResponse;
  gastosAdministracionAlternativa: CargarGastosResumenResponse;
}
