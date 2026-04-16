export interface CreateProductoCoberturaRequest {
  productoId: number;
  coberturaId: number;
  parentescoId: number;
  fechaInicioVigenteVenta?: string | null;
  fechaFinVigenteVenta?: string | null;
  flagVigenteVenta?: number | null;
  edadMinimoIngreso?: number | null;
  edadTopeIngreso?: number | null;
  edadTopePermanencia?: number | null;
  capitalMinimo?: number | null;
  capitalMaximo?: number | null;
  numeroVecesCapital?: number | null;
  flagIgualCapitalPrincipal?: number | null;
  modalidadCobroSaludId?: number | null;
  flagRenovacion?: string | null;
  flagPrimaNivel?: string | null;
  diasAvisoAnticipacion?: number | null;
  flagAvisoCambioPrecio?: number | null;
  flagCambioPrecioAnoPoliza?: number | null;
  flagDisponibleEndoso?: number | null;
  mecanismoCalculoPrecioId?: number | null;
}

export interface CreateProductoCoberturaResponse {
  productoId: number;
  coberturaId: number;
  parentescoId: number;
}

export interface UpdateProductoCoberturaRequest {
  fechaInicioVigenteVenta?: string | null;
  fechaFinVigenteVenta?: string | null;
  flagVigenteVenta?: number | null;
  edadMinimoIngreso?: number | null;
  edadTopeIngreso?: number | null;
  edadTopePermanencia?: number | null;
  capitalMinimo?: number | null;
  capitalMaximo?: number | null;
  numeroVecesCapital?: number | null;
  flagIgualCapitalPrincipal?: number | null;
  modalidadCobroSaludId?: number | null;
  flagRenovacion?: string | null;
  flagPrimaNivel?: string | null;
  diasAvisoAnticipacion?: number | null;
  flagAvisoCambioPrecio?: number | null;
  flagCambioPrecioAnoPoliza?: number | null;
  flagDisponibleEndoso?: number | null;
  mecanismoCalculoPrecioId?: number | null;
}

export interface UpdateProductoCoberturaResponse {
  productoId: number;
  coberturaId: number;
  parentescoId: number;
}

export interface GetProductoCoberturaResponse {
  productoId: number;
  coberturaId: number;
  parentescoId: number;
  descripcionParentesco?: string | null;
  codigoCobertura?: string | null;
  cobertura?: string | null;
  descripcionComercial?: string | null;
  fechaInicioVigenteVenta?: string | null;
  fechaFinVigenteVenta?: string | null;
  flagVigenteVenta?: number | null;
  edadMinimoIngreso?: number | null;
  edadTopeIngreso?: number | null;
  edadTopePermanencia?: number | null;
  capitalMinimo?: number | null;
  capitalMaximo?: number | null;
  numeroVecesCapital?: number | null;
  flagIgualCapitalPrincipal?: number | null;
  modalidadCobroSaludId?: number | null;
  flagRenovacion?: string | null;
  flagPrimaNivel?: string | null;
  diasAvisoAnticipacion?: number | null;
  flagAvisoCambioPrecio?: number | null;
  flagCambioPrecioAnoPoliza?: number | null;
  flagDisponibleEndoso?: number | null;
  mecanismoCalculoPrecioId?: number | null;
}

export interface SearchProductoCoberturaResponse {
  productoId: number;
  coberturaId: number;
  parentescoId: number;
  descripcionParentesco?: string | null;
  codigoCobertura?: string | null;
  cobertura?: string | null;
  descripcionTipoCobertura?: string | null;
}

export interface GetCoberturaSimpleDto {
  id: number;
  codigo: string | null;
  descripcion: string | null;
}

export interface ParametroCoberturaDto {
  id: number;
  codigo: string;
  descripcion: string;
}

export interface ParametroParentescoDto {
  id: number;
  descripcion: string;
}

export interface ParametroModalidadCobroSaludDto {
  id: number;
  descripcion: string;
}

export interface ParametroMecanismoCalculoPrecioDto {
  id: number;
  descripcion: string;
}

export interface GetParametrosProductoCoberturaResponse {
  coberturas: ParametroCoberturaDto[];
  parentescos: ParametroParentescoDto[];
  modalidadesCobroSalud: ParametroModalidadCobroSaludDto[];
  mecanismosCalculoPrecio: ParametroMecanismoCalculoPrecioDto[];
}
