import { Component, Input, OnInit, OnDestroy, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { GastoService } from '../../services/gasto.service';
import { CargarGastosExcelResponse, CargarGastosResumenResponse } from '../../models/gasto.dto';

@Component({
  selector: 'app-producto-gastos-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './producto-gastos-tab.component.html',
  styleUrl: './producto-gastos-tab.component.css'
})
export class ProductoGastosTabComponent implements OnDestroy {
  @Input() productoVersionId!: number;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private gastoService = inject(GastoService);
  private destroy$ = new Subject<void>();

  resultadoCarga: CargarGastosExcelResponse | null = null;

  get resumenes(): CargarGastosResumenResponse[] {
    if (!this.resultadoCarga) return [];
    return [
      this.resultadoCarga.cargoPorRescate,
      this.resultadoCarga.gastosAdministracion,
      this.resultadoCarga.gastosAdministracionAlternativa
    ];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onExportarGastos(): void {
    this.gastoService.exportarGastos(this.productoVersionId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gastos-producto-${this.productoVersionId}.xlsx`;
        a.click();
        URL.revokeObjectURL(url);
      });
  }

  onCargarGastosClick(): void {
    this.fileInput.nativeElement.value = '';
    this.fileInput.nativeElement.click();
  }

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) return;

    this.resultadoCarga = null;
    this.gastoService.cargarGastos(this.productoVersionId, archivo)
      .pipe(takeUntil(this.destroy$))
      .subscribe(resultado => {
        this.resultadoCarga = resultado;
      });
  }
}
