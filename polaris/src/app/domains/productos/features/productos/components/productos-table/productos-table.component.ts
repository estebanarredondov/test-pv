import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { SearchProductoResponse } from '../../models/producto.dto';

@Component({
  selector: 'app-productos-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './productos-table.component.html',
  styleUrl: './productos-table.component.css'
})
export class ProductosTableComponent {
  @Input() productos: SearchProductoResponse[] = [];
  @Input() totalCount = 0;
  @Input() page = 0;
  @Input() pageSize = 10;
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() ver = new EventEmitter<SearchProductoResponse>();
  @Output() editar = new EventEmitter<SearchProductoResponse>();

  displayedColumns = [
    'codigoProducto',
    'producto',
    'ramo',
    'clasificacionProducto',
    'tipoProducto',
    'version',
    'estado',
    'fechaInicioVigencia',
    'acciones'
  ];

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}
