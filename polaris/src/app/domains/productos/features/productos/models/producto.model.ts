export interface ProductoFiltros {
  ramos: { id: number; nombre: string }[];
}

export interface ProductoRow {
  id: number;
  codigoProducto: string;
  producto: string;
  ramo: string;
  clasificacionProducto: string;
  tipoProducto: string;
  version: string;
  estado: string;
  fechaInicioVigencia: string | null;
}

export interface ProductoFilter {
  busqueda: string;
  ramoId: number | null;
}
