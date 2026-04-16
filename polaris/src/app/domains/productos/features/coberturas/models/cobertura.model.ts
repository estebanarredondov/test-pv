export interface CoberturaFiltros {
  ramos: { id: number; nombre: string }[];
  coberturaTipos: { id: number; nombre: string }[];
}

export interface CoberturaRow {
  id: number;
  codigo: string;
  descripcion: string;
  descripcionComercial: string;
  coberturaTipo: string;
  coberturaClase: string;
  ramo: string;
}

export interface CoberturaFilter {
  busqueda: string;
  ramoId: number | null;
  coberturaTipoId: number | null;
}
