import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';

import { ProductoCoberturaService } from '../../services/producto-cobertura.service';
import {
  GetParametrosProductoCoberturaResponse,
  GetProductoCoberturaResponse,
  SearchProductoCoberturaResponse,
  CreateProductoCoberturaRequest,
  UpdateProductoCoberturaRequest
} from '../../models/producto-cobertura.dto';

export interface ProductoCoberturaFormDialogData {
  mode: 'crear' | 'editar';
  productoId: number;
  row?: SearchProductoCoberturaResponse;
}

type FormMode = 'crear' | 'editar';

@Component({
  selector: 'app-producto-cobertura-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './producto-cobertura-form-dialog.component.html',
  styleUrl: './producto-cobertura-form-dialog.component.css'
})
export class ProductoCoberturaFormDialogComponent implements OnInit, OnDestroy {
  private dialogRef = inject(MatDialogRef<ProductoCoberturaFormDialogComponent>);
  data: ProductoCoberturaFormDialogData = inject(MAT_DIALOG_DATA);
  private service = inject(ProductoCoberturaService);
  private destroy$ = new Subject<void>();

  get mode(): FormMode { return this.data.mode; }
  get title(): string { return this.mode === 'crear' ? 'Nueva Cobertura' : 'Editar Cobertura'; }

  parametros: GetParametrosProductoCoberturaResponse = {
    coberturas: [],
    parentescos: [],
    modalidadesCobroSalud: [],
    mecanismosCalculoPrecio: []
  };

  readonly flagOpciones = [
    { value: null, label: '—' },
    { value: 0, label: 'No' },
    { value: 1, label: 'Sí' }
  ];

  readonly snOpciones = [
    { value: null, label: '—' },
    { value: 'N', label: 'No' },
    { value: 'S', label: 'Sí' }
  ];

  form = new FormGroup({
    coberturaId: new FormControl<number | null>(null, Validators.required),
    parentescoId: new FormControl<number | null>(null, Validators.required),
    fechaInicioVigenteVenta: new FormControl<string | null>(null),
    fechaFinVigenteVenta: new FormControl<string | null>(null),
    flagVigenteVenta: new FormControl<number | null>(null),
    edadMinimoIngreso: new FormControl<number | null>(null),
    edadTopeIngreso: new FormControl<number | null>(null),
    edadTopePermanencia: new FormControl<number | null>(null),
    capitalMinimo: new FormControl<number | null>(null),
    capitalMaximo: new FormControl<number | null>(null),
    numeroVecesCapital: new FormControl<number | null>(null),
    flagIgualCapitalPrincipal: new FormControl<number | null>(null),
    modalidadCobroSaludId: new FormControl<number | null>(null),
    flagRenovacion: new FormControl<string | null>(null),
    flagPrimaNivel: new FormControl<string | null>(null),
    diasAvisoAnticipacion: new FormControl<number | null>(null),
    flagAvisoCambioPrecio: new FormControl<number | null>(null),
    flagCambioPrecioAnoPoliza: new FormControl<number | null>(null),
    flagDisponibleEndoso: new FormControl<number | null>(null),
    mecanismoCalculoPrecioId: new FormControl<number | null>(null)
  });

  ngOnInit(): void {
    this.service.getParametros()
      .pipe(takeUntil(this.destroy$))
      .subscribe(parametros => this.parametros = parametros);

    if (this.mode === 'editar' && this.data.row) {
      const row = this.data.row;
      this.form.controls.coberturaId.disable();
      this.form.controls.parentescoId.disable();

      this.service.getById(row.productoId, row.coberturaId, row.parentescoId)
        .pipe(takeUntil(this.destroy$))
        .subscribe(detalle => this.patchForm(detalle));
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private patchForm(detalle: GetProductoCoberturaResponse): void {
    this.form.patchValue({
      coberturaId: detalle.coberturaId,
      parentescoId: detalle.parentescoId,
      fechaInicioVigenteVenta: detalle.fechaInicioVigenteVenta
        ? detalle.fechaInicioVigenteVenta.substring(0, 10) : null,
      fechaFinVigenteVenta: detalle.fechaFinVigenteVenta
        ? detalle.fechaFinVigenteVenta.substring(0, 10) : null,
      flagVigenteVenta: detalle.flagVigenteVenta ?? null,
      edadMinimoIngreso: detalle.edadMinimoIngreso ?? null,
      edadTopeIngreso: detalle.edadTopeIngreso ?? null,
      edadTopePermanencia: detalle.edadTopePermanencia ?? null,
      capitalMinimo: detalle.capitalMinimo ?? null,
      capitalMaximo: detalle.capitalMaximo ?? null,
      numeroVecesCapital: detalle.numeroVecesCapital ?? null,
      flagIgualCapitalPrincipal: detalle.flagIgualCapitalPrincipal ?? null,
      modalidadCobroSaludId: detalle.modalidadCobroSaludId ?? null,
      flagRenovacion: detalle.flagRenovacion ?? null,
      flagPrimaNivel: detalle.flagPrimaNivel ?? null,
      diasAvisoAnticipacion: detalle.diasAvisoAnticipacion ?? null,
      flagAvisoCambioPrecio: detalle.flagAvisoCambioPrecio ?? null,
      flagCambioPrecioAnoPoliza: detalle.flagCambioPrecioAnoPoliza ?? null,
      flagDisponibleEndoso: detalle.flagDisponibleEndoso ?? null,
      mecanismoCalculoPrecioId: detalle.mecanismoCalculoPrecioId ?? null
    });
  }

  onGuardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    if (this.mode === 'crear') {
      const request: CreateProductoCoberturaRequest = {
        productoId: this.data.productoId,
        coberturaId: v.coberturaId!,
        parentescoId: v.parentescoId!,
        fechaInicioVigenteVenta: v.fechaInicioVigenteVenta,
        fechaFinVigenteVenta: v.fechaFinVigenteVenta,
        flagVigenteVenta: v.flagVigenteVenta,
        edadMinimoIngreso: v.edadMinimoIngreso,
        edadTopeIngreso: v.edadTopeIngreso,
        edadTopePermanencia: v.edadTopePermanencia,
        capitalMinimo: v.capitalMinimo,
        capitalMaximo: v.capitalMaximo,
        numeroVecesCapital: v.numeroVecesCapital,
        flagIgualCapitalPrincipal: v.flagIgualCapitalPrincipal,
        modalidadCobroSaludId: v.modalidadCobroSaludId,
        flagRenovacion: v.flagRenovacion,
        flagPrimaNivel: v.flagPrimaNivel,
        diasAvisoAnticipacion: v.diasAvisoAnticipacion,
        flagAvisoCambioPrecio: v.flagAvisoCambioPrecio,
        flagCambioPrecioAnoPoliza: v.flagCambioPrecioAnoPoliza,
        flagDisponibleEndoso: v.flagDisponibleEndoso,
        mecanismoCalculoPrecioId: v.mecanismoCalculoPrecioId
      };
      this.service.create(request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.dialogRef.close(true));
    } else {
      const row = this.data.row!;
      const request: UpdateProductoCoberturaRequest = {
        fechaInicioVigenteVenta: v.fechaInicioVigenteVenta,
        fechaFinVigenteVenta: v.fechaFinVigenteVenta,
        flagVigenteVenta: v.flagVigenteVenta,
        edadMinimoIngreso: v.edadMinimoIngreso,
        edadTopeIngreso: v.edadTopeIngreso,
        edadTopePermanencia: v.edadTopePermanencia,
        capitalMinimo: v.capitalMinimo,
        capitalMaximo: v.capitalMaximo,
        numeroVecesCapital: v.numeroVecesCapital,
        flagIgualCapitalPrincipal: v.flagIgualCapitalPrincipal,
        modalidadCobroSaludId: v.modalidadCobroSaludId,
        flagRenovacion: v.flagRenovacion,
        flagPrimaNivel: v.flagPrimaNivel,
        diasAvisoAnticipacion: v.diasAvisoAnticipacion,
        flagAvisoCambioPrecio: v.flagAvisoCambioPrecio,
        flagCambioPrecioAnoPoliza: v.flagCambioPrecioAnoPoliza,
        flagDisponibleEndoso: v.flagDisponibleEndoso,
        mecanismoCalculoPrecioId: v.mecanismoCalculoPrecioId
      };
      this.service.update(row.productoId, row.coberturaId, row.parentescoId, request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.dialogRef.close(true));
    }
  }

  onCancelar(): void {
    this.dialogRef.close(false);
  }
}
