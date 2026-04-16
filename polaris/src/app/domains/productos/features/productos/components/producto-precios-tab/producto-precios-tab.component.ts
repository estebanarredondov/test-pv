import { Component, Input, OnDestroy, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { PrecioService } from '../../services/precio.service';
import { CargarPrecioExcelResponse } from '../../models/precio.dto';

@Component({
  selector: 'app-producto-precios-tab',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './producto-precios-tab.component.html',
  styleUrl: './producto-precios-tab.component.css'
})
export class ProductoPreciosTabComponent implements OnDestroy {
  @Input() productoId!: number;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private precioService = inject(PrecioService);
  private destroy$ = new Subject<void>();

  resultadoCarga: CargarPrecioExcelResponse | null = null;

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onDescargar(): void {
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

  onCargarClick(): void {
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
