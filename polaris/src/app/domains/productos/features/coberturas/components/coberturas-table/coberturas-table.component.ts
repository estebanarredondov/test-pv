import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageEvent } from '@angular/material/paginator';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { SearchCoberturaResponse } from '../../models/cobertura.dto';

@Component({
  selector: 'app-coberturas-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './coberturas-table.component.html',
  styleUrl: './coberturas-table.component.css'
})
export class CoberturasTableComponent {
  @Input() items: SearchCoberturaResponse[] = [];
  @Input() totalCount = 0;
  @Input() page = 0;
  @Input() pageSize = 10;
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() ver = new EventEmitter<SearchCoberturaResponse>();
  @Output() editar = new EventEmitter<SearchCoberturaResponse>();

  displayedColumns = [
    'codigo',
    'descripcion',
    'descripcionComercial',
    'coberturaTipo',
    'coberturaClase',
    'ramo',
    'acciones'
  ];

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}
