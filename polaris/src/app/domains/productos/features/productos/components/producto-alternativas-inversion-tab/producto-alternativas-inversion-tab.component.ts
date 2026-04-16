import { Component, Input, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { ProductoAlternativaInversionService } from '../../services/producto-alternativa-inversion.service';
import { SearchProductoAlternativaInversionResponse } from '../../models/producto-alternativa-inversion.dto';
import {
  ProductoAlternativaInversionFormDialogComponent,
  ProductoAlternativaInversionFormDialogData
} from '../producto-alternativa-inversion-form-dialog/producto-alternativa-inversion-form-dialog.component';

@Component({
  selector: 'app-producto-alternativas-inversion-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule
  ],
  templateUrl: './producto-alternativas-inversion-tab.component.html',
  styleUrl: './producto-alternativas-inversion-tab.component.css'
})
export class ProductoAlternativasInversionTabComponent implements OnInit, OnDestroy {
  @Input() productoId!: number;

  private service = inject(ProductoAlternativaInversionService);
  private dialog = inject(MatDialog);
  private destroy$ = new Subject<void>();

  alternativas: SearchProductoAlternativaInversionResponse[] = [];

  displayedColumns = ['descripcionAlternativaInversion', 'tasaGarantizadaMinima', 'tasaGarantizadaMaxima', 'fechaInicioVigencia', 'fechaFinVigencia', 'acciones'];

  ngOnInit(): void {
    this.loadAlternativas();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadAlternativas(): void {
    this.service.getByProducto(this.productoId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(alternativas => this.alternativas = alternativas);
  }

  onCrear(): void {
    const data: ProductoAlternativaInversionFormDialogData = {
      mode: 'crear',
      productoId: this.productoId
    };
    this.dialog.open(ProductoAlternativaInversionFormDialogComponent, { data, width: '680px' })
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => { if (result) this.loadAlternativas(); });
  }

  onEditar(row: SearchProductoAlternativaInversionResponse): void {
    const data: ProductoAlternativaInversionFormDialogData = {
      mode: 'editar',
      productoId: this.productoId,
      row
    };
    this.dialog.open(ProductoAlternativaInversionFormDialogComponent, { data, width: '680px' })
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => { if (result) this.loadAlternativas(); });
  }

  onEliminar(row: SearchProductoAlternativaInversionResponse): void {
    this.service.delete(row.productoId, row.alternativaInversionId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.loadAlternativas());
  }
}
