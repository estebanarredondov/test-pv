import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';

import { ProductoAlternativaInversionService } from '../../services/producto-alternativa-inversion.service';
import {
  GetParametrosProductoAlternativaInversionResponse,
  GetProductoAlternativaInversionResponse,
  SearchProductoAlternativaInversionResponse,
  CreateProductoAlternativaInversionRequest,
  UpdateProductoAlternativaInversionRequest
} from '../../models/producto-alternativa-inversion.dto';

export interface ProductoAlternativaInversionFormDialogData {
  mode: 'crear' | 'editar';
  productoId: number;
  row?: SearchProductoAlternativaInversionResponse;
}

@Component({
  selector: 'app-producto-alternativa-inversion-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './producto-alternativa-inversion-form-dialog.component.html',
  styleUrl: './producto-alternativa-inversion-form-dialog.component.css'
})
export class ProductoAlternativaInversionFormDialogComponent implements OnInit, OnDestroy {
  private dialogRef = inject(MatDialogRef<ProductoAlternativaInversionFormDialogComponent>);
  data: ProductoAlternativaInversionFormDialogData = inject(MAT_DIALOG_DATA);
  private service = inject(ProductoAlternativaInversionService);
  private destroy$ = new Subject<void>();

  get mode() { return this.data.mode; }
  get title(): string { return this.mode === 'crear' ? 'Nueva Alternativa de Inversión' : 'Editar Alternativa de Inversión'; }

  parametros: GetParametrosProductoAlternativaInversionResponse = { alternativasInversion: [] };

  form = new FormGroup({
    alternativaInversionId: new FormControl<number | null>(null, Validators.required),
    valorFijo: new FormControl<number | null>(null),
    tasaGarantizadaMinima: new FormControl<number | null>(null),
    tasaGarantizadaMaxima: new FormControl<number | null>(null),
    fondoMutuoId: new FormControl<number | null>(null),
    tipoUnidadId: new FormControl<number | null>(null),
    valorDescuentoTasa: new FormControl<number | null>(null),
    tasaProyeccionCotizacion: new FormControl<number | null>(null),
    tasaProyeccionCotizacionReal: new FormControl<number | null>(null),
    fechaInicioVigencia: new FormControl<string | null>(null),
    fechaFinVigencia: new FormControl<string | null>(null),
    recargoRescate: new FormControl<boolean | null>(null),
    unidadRecargoRescateId: new FormControl<number | null>(null),
    valorRecargoRescate: new FormControl<number | null>(null),
    recargoDistribucion: new FormControl<boolean | null>(null),
    unidadRecargoDistribucionId: new FormControl<number | null>(null),
    valorRecargoDistribucion: new FormControl<number | null>(null)
  });

  ngOnInit(): void {
    this.service.getParametros()
      .pipe(takeUntil(this.destroy$))
      .subscribe(p => this.parametros = p);

    if (this.mode === 'editar' && this.data.row) {
      const row = this.data.row;
      this.form.controls.alternativaInversionId.disable();

      this.service.getById(row.productoId, row.alternativaInversionId)
        .pipe(takeUntil(this.destroy$))
        .subscribe(detalle => this.patchForm(detalle));
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private patchForm(detalle: GetProductoAlternativaInversionResponse): void {
    this.form.patchValue({
      alternativaInversionId: detalle.alternativaInversionId,
      valorFijo: detalle.valorFijo ?? null,
      tasaGarantizadaMinima: detalle.tasaGarantizadaMinima ?? null,
      tasaGarantizadaMaxima: detalle.tasaGarantizadaMaxima ?? null,
      fondoMutuoId: detalle.fondoMutuoId ?? null,
      tipoUnidadId: detalle.tipoUnidadId ?? null,
      valorDescuentoTasa: detalle.valorDescuentoTasa ?? null,
      tasaProyeccionCotizacion: detalle.tasaProyeccionCotizacion ?? null,
      tasaProyeccionCotizacionReal: detalle.tasaProyeccionCotizacionReal ?? null,
      fechaInicioVigencia: detalle.fechaInicioVigencia ? detalle.fechaInicioVigencia.substring(0, 10) : null,
      fechaFinVigencia: detalle.fechaFinVigencia ? detalle.fechaFinVigencia.substring(0, 10) : null,
      recargoRescate: detalle.recargoRescate ?? null,
      unidadRecargoRescateId: detalle.unidadRecargoRescateId ?? null,
      valorRecargoRescate: detalle.valorRecargoRescate ?? null,
      recargoDistribucion: detalle.recargoDistribucion ?? null,
      unidadRecargoDistribucionId: detalle.unidadRecargoDistribucionId ?? null,
      valorRecargoDistribucion: detalle.valorRecargoDistribucion ?? null
    });
  }

  onGuardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    if (this.mode === 'crear') {
      const request: CreateProductoAlternativaInversionRequest = {
        productoId: this.data.productoId,
        alternativaInversionId: v.alternativaInversionId!,
        valorFijo: v.valorFijo,
        tasaGarantizadaMinima: v.tasaGarantizadaMinima,
        tasaGarantizadaMaxima: v.tasaGarantizadaMaxima,
        fondoMutuoId: v.fondoMutuoId,
        tipoUnidadId: v.tipoUnidadId,
        valorDescuentoTasa: v.valorDescuentoTasa,
        tasaProyeccionCotizacion: v.tasaProyeccionCotizacion,
        tasaProyeccionCotizacionReal: v.tasaProyeccionCotizacionReal,
        fechaInicioVigencia: v.fechaInicioVigencia,
        fechaFinVigencia: v.fechaFinVigencia,
        recargoRescate: v.recargoRescate,
        unidadRecargoRescateId: v.unidadRecargoRescateId,
        valorRecargoRescate: v.valorRecargoRescate,
        recargoDistribucion: v.recargoDistribucion,
        unidadRecargoDistribucionId: v.unidadRecargoDistribucionId,
        valorRecargoDistribucion: v.valorRecargoDistribucion
      };
      this.service.create(request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.dialogRef.close(true));
    } else {
      const row = this.data.row!;
      const request: UpdateProductoAlternativaInversionRequest = {
        valorFijo: v.valorFijo,
        tasaGarantizadaMinima: v.tasaGarantizadaMinima,
        tasaGarantizadaMaxima: v.tasaGarantizadaMaxima,
        fondoMutuoId: v.fondoMutuoId,
        tipoUnidadId: v.tipoUnidadId,
        valorDescuentoTasa: v.valorDescuentoTasa,
        tasaProyeccionCotizacion: v.tasaProyeccionCotizacion,
        tasaProyeccionCotizacionReal: v.tasaProyeccionCotizacionReal,
        fechaInicioVigencia: v.fechaInicioVigencia,
        fechaFinVigencia: v.fechaFinVigencia,
        recargoRescate: v.recargoRescate,
        unidadRecargoRescateId: v.unidadRecargoRescateId,
        valorRecargoRescate: v.valorRecargoRescate,
        recargoDistribucion: v.recargoDistribucion,
        unidadRecargoDistribucionId: v.unidadRecargoDistribucionId,
        valorRecargoDistribucion: v.valorRecargoDistribucion
      };
      this.service.update(row.productoId, row.alternativaInversionId, request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.dialogRef.close(true));
    }
  }

  onCancelar(): void {
    this.dialogRef.close(false);
  }
}
