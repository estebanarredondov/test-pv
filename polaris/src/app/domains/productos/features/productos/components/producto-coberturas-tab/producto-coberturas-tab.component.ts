import { Component, Input, OnInit, OnDestroy, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { ProductoCoberturaService } from '../../services/producto-cobertura.service';
import { PrecioService } from '../../services/precio.service';
import { SearchProductoCoberturaResponse } from '../../models/producto-cobertura.dto';
import { CargarPrecioExcelResponse } from '../../models/precio.dto';
import {
  ProductoCoberturaFormDialogComponent,
  ProductoCoberturaFormDialogData
} from '../producto-cobertura-form-dialog/producto-cobertura-form-dialog.component';

@Component({
  selector: 'app-producto-coberturas-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule
  ],
  templateUrl: './producto-coberturas-tab.component.html',
  styleUrl: './producto-coberturas-tab.component.css'
})
export class ProductoCoberturasTabComponent implements OnInit, OnDestroy {
  @Input() productoId!: number;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private service = inject(ProductoCoberturaService);
  private precioService = inject(PrecioService);
  private dialog = inject(MatDialog);
  private destroy$ = new Subject<void>();

  coberturas: SearchProductoCoberturaResponse[] = [];
  resultadoCarga: CargarPrecioExcelResponse | null = null;

  displayedColumns = [
    'codigoCobertura',
    'cobertura',
    'descripcionTipoCobertura',
    'descripcionParentesco',
    'acciones'
  ];

  ngOnInit(): void {
    this.loadCoberturas();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCoberturas(): void {
    this.service.getByProducto(this.productoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(coberturas => this.coberturas = coberturas);
  }

  onCrear(): void {
    const data: ProductoCoberturaFormDialogData = {
      mode: 'crear',
      productoId: this.productoId
    };
    this.dialog.open(ProductoCoberturaFormDialogComponent, { data, width: '760px' })
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => { if (result) this.loadCoberturas(); });
  }

  onEditar(row: SearchProductoCoberturaResponse): void {
    const data: ProductoCoberturaFormDialogData = {
      mode: 'editar',
      productoId: this.productoId,
      row
    };
    this.dialog.open(ProductoCoberturaFormDialogComponent, { data, width: '760px' })
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => { if (result) this.loadCoberturas(); });
  }

  onDescargarPrecios(): void {
    this.precioService.exportarPrecios(this.productoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `precios-producto-${this.productoId}.xlsx`;
        a.click();
        URL.revokeObjectURL(url);
      });
  }

  onCargarPreciosClick(): void {
    this.fileInput.nativeElement.value = '';
    this.fileInput.nativeElement.click();
  }

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) return;

    this.resultadoCarga = null;
    this.precioService.cargarPrecios(this.productoId, archivo)
      .pipe(takeUntil(this.destroy$))
      .subscribe(resultado => {
        this.resultadoCarga = resultado;
      });
  }
}
