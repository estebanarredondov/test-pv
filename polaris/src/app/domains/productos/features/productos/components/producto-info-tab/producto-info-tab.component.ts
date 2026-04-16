import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { mapBlobError, mapHttpError } from '../../../../../../core/errors/http-error.mapper';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

import { ProductoService } from '../../services/producto.service';
import { GastoService } from '../../services/gasto.service';
import { NotificationService } from '../../../../../../core/services/notification.service';
import { ProductoClonarDialogComponent } from '../producto-clonar-dialog/producto-clonar-dialog.component';
import { CloneProductoResponse } from '../../models/producto.dto';
import { CargarGastosExcelResponse, CargarGastosResumenResponse } from '../../models/gasto.dto';
import {
  ParametroDto,
  GetProductoClasificacionDto,
  GetCalculoRescateTipoDto,
  CreateProductoRequest,
  UpdateProductoRequest
} from '../../models/producto.dto';

type ProductoFormMode = 'crear' | 'editar';

@Component({
  selector: 'app-producto-info-tab',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './producto-info-tab.component.html',
  styleUrl: './producto-info-tab.component.css'
})
export class ProductoInfoTabComponent implements OnInit, OnDestroy {
  @Input() productoVersionId: number | null = null;
  @Input() mode: ProductoFormMode = 'crear';
  @Output() productoIdLoaded = new EventEmitter<number>();
  @ViewChild('fileInputGastos') fileInputGastos!: ElementRef<HTMLInputElement>;

  private productoService = inject(ProductoService);
  private gastoService = inject(GastoService);
  private notificationService = inject(NotificationService);
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  resultadoCargaGastos: CargarGastosExcelResponse | null = null;
  errorMessage: string | null = null;

  get resumenesGastos(): CargarGastosResumenResponse[] {
    if (!this.resultadoCargaGastos) return [];
    return [
      this.resultadoCargaGastos.cargoPorRescate,
      this.resultadoCargaGastos.gastosAdministracion,
      this.resultadoCargaGastos.gastosAdministracionAlternativa
    ];
  }

  ramos: ParametroDto[] = [];
  productosTipo: ParametroDto[] = [];
  productosClasificacion: GetProductoClasificacionDto[] = [];
  tiposUnidad: ParametroDto[] = [];
  tiposGastosAdministracion: ParametroDto[] = [];
  calculosRescateTipo: GetCalculoRescateTipoDto[] = [];
  cargosRescateAplicacion: ParametroDto[] = [];

  readonly flagOpciones = [
    { value: null, label: '—' },
    { value: 0, label: 'No' },
    { value: 1, label: 'Sí' }
  ];

  readonly boolOpciones = [
    { value: null, label: '—' },
    { value: false, label: 'No' },
    { value: true, label: 'Sí' }
  ];

  form = new FormGroup({
    codigo: new FormControl<string | null>(null),
    descripcion: new FormControl<string | null>(null),
    descripcionComercial: new FormControl<string | null>(null),
    ramoId: new FormControl<number | null>(null, Validators.required),
    productoClasificacionId: new FormControl<number | null>(null),
    lineaProducto: new FormControl<number | null>(null),
    version: new FormControl<number | null>(null, Validators.required),
    fechaInicioVigenteVenta: new FormControl<string | null>(null),
    fechaFinVigenteVenta: new FormControl<string | null>(null),
    flagVigenteVenta: new FormControl<number | null>(null),
    anosPagoMinimo: new FormControl<number | null>(null),
    tipoUnidadId: new FormControl<number | null>(null),
    primaMinimaAnual: new FormControl<number | null>(null),
    diasPlazoGracia: new FormControl<number | null>(null),
    plazoMinimoTemporal: new FormControl<number | null>(null),
    plazoMaximoTemporal: new FormControl<number | null>(null),
    tasaProyeccionPoliza: new FormControl<number | null>(null),
    tipoGastosAdministracionId: new FormControl<number | null>(null),
    devengoMonedaTipoId: new FormControl<number | null>(null),
    anosPlazoRescateParcial: new FormControl<number | null>(null),
    porcentajeRescateParcial: new FormControl<number | null>(null),
    cargoRescateAplicacionId: new FormControl<number | null>(null),
    calculoRescateTipoId: new FormControl<number | null>(null),
    maximoRescatesParciales: new FormControl<number | null>(null),
    flagEmiteProyeccion: new FormControl<number | null>(null),
    flagSegmentaCuenta: new FormControl<number | null>(null),
    flagRescateAnticipado: new FormControl<number | null>(null),
    flagSuscripcion: new FormControl<number | null>(null),
    flagRequiereCuotaInicial: new FormControl<number | null>(null),
    flagNoDevengo: new FormControl<boolean | null>(null),
    flagDescuentoVp: new FormControl<boolean | null>(null)
  });

  ngOnInit(): void {
    if (this.mode === 'editar' && this.productoVersionId !== null) {
      this.form.controls.ramoId.clearValidators();
      this.form.controls.version.clearValidators();

      forkJoin({
        parametros: this.productoService.getParametros(),
        producto: this.productoService.getById(this.productoVersionId)
      })
        .pipe(takeUntil(this.destroy$))
        .subscribe(({ parametros, producto }) => {
          this.productoIdLoaded.emit(producto.productoId);
          this.ramos = parametros.ramos ?? [];
          this.productosTipo = parametros.productosTipo ?? [];
          this.productosClasificacion = parametros.productosClasificacion ?? [];
          this.tiposUnidad = parametros.tiposUnidad ?? [];
          this.tiposGastosAdministracion = parametros.tiposGastosAdministracion ?? [];
          this.calculosRescateTipo = parametros.calculosRescateTipo ?? [];
          this.cargosRescateAplicacion = parametros.cargosRescateAplicacion ?? [];

          this.form.patchValue({
            codigo: producto.codigo,
            descripcion: producto.descripcion,
            descripcionComercial: producto.descripcionComercial,
            ramoId: producto.ramoId,
            productoClasificacionId: producto.productoClasificacionId,
            lineaProducto: producto.lineaProducto,
            version: producto.version,
            fechaInicioVigenteVenta: producto.fechaInicioVigenteVenta
              ? producto.fechaInicioVigenteVenta.substring(0, 10) : null,
            fechaFinVigenteVenta: producto.fechaFinVigenteVenta
              ? producto.fechaFinVigenteVenta.substring(0, 10) : null,
            flagVigenteVenta: producto.flagVigenteVenta,
            anosPagoMinimo: producto.anosPagoMinimo,
            tipoUnidadId: producto.tipoUnidadId,
            primaMinimaAnual: producto.primaMinimaAnual,
            diasPlazoGracia: producto.diasPlazoGracia,
            plazoMinimoTemporal: producto.plazoMinimoTemporal,
            plazoMaximoTemporal: producto.plazoMaximoTemporal,
            tasaProyeccionPoliza: producto.tasaProyeccionPoliza,
            tipoGastosAdministracionId: producto.tipoGastosAdministracionId,
            devengoMonedaTipoId: producto.devengoMonedaTipoId,
            anosPlazoRescateParcial: producto.anosPlazoRescateParcial,
            porcentajeRescateParcial: producto.porcentajeRescateParcial,
            cargoRescateAplicacionId: producto.cargoRescateAplicacionId,
            calculoRescateTipoId: producto.calculoRescateTipoId,
            maximoRescatesParciales: producto.maximoRescatesParciales,
            flagEmiteProyeccion: producto.flagEmiteProyeccion,
            flagSegmentaCuenta: producto.flagSegmentaCuenta,
            flagRescateAnticipado: producto.flagRescateAnticipado,
            flagSuscripcion: producto.flagSuscripcion,
            flagRequiereCuotaInicial: producto.flagRequiereCuotaInicial,
            flagNoDevengo: producto.flagNoDevengo,
            flagDescuentoVp: producto.flagDescuentoVp
          });
        });
    } else {
      this.productoService.getParametros()
        .pipe(takeUntil(this.destroy$))
        .subscribe(p => {
          this.ramos = p.ramos ?? [];
          this.productosTipo = p.productosTipo ?? [];
          this.productosClasificacion = p.productosClasificacion ?? [];
          this.tiposUnidad = p.tiposUnidad ?? [];
          this.tiposGastosAdministracion = p.tiposGastosAdministracion ?? [];
          this.calculosRescateTipo = p.calculosRescateTipo ?? [];
          this.cargosRescateAplicacion = p.cargosRescateAplicacion ?? [];
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onGuardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage = null;
    const v = this.form.getRawValue();

    if (this.mode === 'crear') {
      const request: CreateProductoRequest = {
        codigo: v.codigo,
        descripcion: v.descripcion,
        descripcionComercial: v.descripcionComercial,
        productoClasificacionId: v.productoClasificacionId,
        ramoId: v.ramoId!,
        lineaProducto: v.lineaProducto,
        version: v.version!,
        fechaInicioVigenteVenta: v.fechaInicioVigenteVenta,
        fechaFinVigenteVenta: v.fechaFinVigenteVenta,
        flagVigenteVenta: v.flagVigenteVenta,
        anosPagoMinimo: v.anosPagoMinimo,
        tipoUnidadId: v.tipoUnidadId,
        primaMinimaAnual: v.primaMinimaAnual,
        diasPlazoGracia: v.diasPlazoGracia,
        plazoMinimoTemporal: v.plazoMinimoTemporal,
        plazoMaximoTemporal: v.plazoMaximoTemporal,
        tasaProyeccionPoliza: v.tasaProyeccionPoliza,
        tipoGastosAdministracionId: v.tipoGastosAdministracionId,
        devengoMonedaTipoId: v.devengoMonedaTipoId,
        anosPlazoRescateParcial: v.anosPlazoRescateParcial,
        porcentajeRescateParcial: v.porcentajeRescateParcial,
        cargoRescateAplicacionId: v.cargoRescateAplicacionId,
        calculoRescateTipoId: v.calculoRescateTipoId,
        maximoRescatesParciales: v.maximoRescatesParciales,
        flagEmiteProyeccion: v.flagEmiteProyeccion,
        flagSegmentaCuenta: v.flagSegmentaCuenta,
        flagRescateAnticipado: v.flagRescateAnticipado,
        flagSuscripcion: v.flagSuscripcion,
        flagRequiereCuotaInicial: v.flagRequiereCuotaInicial,
        flagNoDevengo: v.flagNoDevengo,
        flagDescuentoVp: v.flagDescuentoVp
      };
      this.productoService.create(request)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => this.onVolver(),
          error: (err: HttpErrorResponse) => {
            const serverErrors = (err.error as Record<string, Record<string, string[]>>)?.['errors'] ?? {};
            Object.entries(serverErrors).forEach(([campo, mensajes]) => {
              const key = campo.charAt(0).toLowerCase() + campo.slice(1);
              this.form.get(key)?.setErrors({ serverError: mensajes[0] });
            });
            this.errorMessage = mapHttpError(err).message;
          }
        });
    } else {
      const request: UpdateProductoRequest = {
        codigo: v.codigo,
        descripcion: v.descripcion,
        descripcionComercial: v.descripcionComercial,
        productoClasificacionId: v.productoClasificacionId,
        ramoId: v.ramoId,
        lineaProducto: v.lineaProducto,
        fechaInicioVigenteVenta: v.fechaInicioVigenteVenta,
        fechaFinVigenteVenta: v.fechaFinVigenteVenta,
        flagVigenteVenta: v.flagVigenteVenta,
        anosPagoMinimo: v.anosPagoMinimo,
        tipoUnidadId: v.tipoUnidadId,
        primaMinimaAnual: v.primaMinimaAnual,
        diasPlazoGracia: v.diasPlazoGracia,
        plazoMinimoTemporal: v.plazoMinimoTemporal,
        plazoMaximoTemporal: v.plazoMaximoTemporal,
        tasaProyeccionPoliza: v.tasaProyeccionPoliza,
        tipoGastosAdministracionId: v.tipoGastosAdministracionId,
        devengoMonedaTipoId: v.devengoMonedaTipoId,
        anosPlazoRescateParcial: v.anosPlazoRescateParcial,
        porcentajeRescateParcial: v.porcentajeRescateParcial,
        cargoRescateAplicacionId: v.cargoRescateAplicacionId,
        calculoRescateTipoId: v.calculoRescateTipoId,
        maximoRescatesParciales: v.maximoRescatesParciales,
        flagEmiteProyeccion: v.flagEmiteProyeccion,
        flagSegmentaCuenta: v.flagSegmentaCuenta,
        flagRescateAnticipado: v.flagRescateAnticipado,
        flagSuscripcion: v.flagSuscripcion,
        flagRequiereCuotaInicial: v.flagRequiereCuotaInicial,
        flagNoDevengo: v.flagNoDevengo,
        flagDescuentoVp: v.flagDescuentoVp
      };
      this.productoService.update(this.productoVersionId!, request)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => this.onVolver(),
          error: (err: HttpErrorResponse) => {
            const serverErrors = (err.error as Record<string, Record<string, string[]>>)?.['errors'] ?? {};
            Object.entries(serverErrors).forEach(([campo, mensajes]) => {
              const key = campo.charAt(0).toLowerCase() + campo.slice(1);
              this.form.get(key)?.setErrors({ serverError: mensajes[0] });
            });
            this.errorMessage = mapHttpError(err).message;
          }
        });
    }
  }

  onVolver(): void {
    const steps = this.mode === 'crear' ? ['..'] : ['../..'];
    this.router.navigate(steps, { relativeTo: this.route });
  }

  onClonarProducto(): void {
    const dialogRef = this.dialog.open(ProductoClonarDialogComponent, {
      data: { productoVersionId: this.productoVersionId! },
      disableClose: true
    });

    dialogRef.afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result: CloneProductoResponse | null) => {
        if (result) {
          this.notificationService.success('Producto clonado correctamente');
          this.router.navigate(['../../', result.productoVersionId, 'ver'], { relativeTo: this.route });
        }
      });
  }

  onExportarGastos(): void {
    this.gastoService.exportarGastos(this.productoVersionId!)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: blob => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `gastos-producto-${this.productoVersionId}.xlsx`;
          a.click();
          URL.revokeObjectURL(url);
        },
        error: async (err: HttpErrorResponse) => {
          const mapped = await mapBlobError(err);
          this.notificationService.error(mapped.message);
        }
      });
  }

  onCargarGastosClick(): void {
    this.fileInputGastos.nativeElement.value = '';
    this.fileInputGastos.nativeElement.click();
  }

  onArchivoGastosSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) return;

    this.resultadoCargaGastos = null;
    this.gastoService.cargarGastos(this.productoVersionId!, archivo)
      .pipe(takeUntil(this.destroy$))
      .subscribe(resultado => {
        this.resultadoCargaGastos = resultado;
      });
  }
}
