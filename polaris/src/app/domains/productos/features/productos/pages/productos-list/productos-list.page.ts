import { Component, OnInit, OnDestroy, ViewChild, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PageEvent } from '@angular/material/paginator';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';
import { ProductosFiltersComponent } from '../../components/productos-filters/productos-filters.component';
import { ProductosTableComponent } from '../../components/productos-table/productos-table.component';

import { ProductoService } from '../../services/producto.service';
import { FiltroDto, SearchProductoResponse } from '../../models/producto.dto';
import { ProductoFilter } from '../../models/producto.model';

@Component({
  selector: 'app-productos-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    SectionCardComponent,
    SectionHeaderComponent,
    ProductosFiltersComponent,
    ProductosTableComponent
  ],
  templateUrl: './productos-list.page.html',
  styleUrl: './productos-list.page.css'
})
export class ProductosListPage implements OnInit, OnDestroy {
  @ViewChild('filtrosComponent') filtrosComponent!: ProductosFiltersComponent;

  private productoService = inject(ProductoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroy$ = new Subject<void>();

  ramos: FiltroDto[] = [];

  private currentFilter: ProductoFilter = { busqueda: '', ramoId: null };

  dataSource: SearchProductoResponse[] = [];
  totalCount = 0;
  page = 0;
  pageSize = 10;

  ngOnInit(): void {
    this.productoService.getFiltros()
      .pipe(takeUntil(this.destroy$))
      .subscribe(filtros => {
        this.ramos = filtros.ramos ?? [];
      });

    this.loadProductos();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onFilterChange(filter: ProductoFilter): void {
    this.currentFilter = filter;
    this.page = 0;
    this.loadProductos();
  }

  onLimpiarFiltros(): void {
    this.filtrosComponent.reset();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadProductos();
  }

  onNuevo(): void {
    this.router.navigate(['nuevo'], { relativeTo: this.route });
  }

  onVer(producto: SearchProductoResponse): void {
    this.router.navigate([producto.id, 'ver'], { relativeTo: this.route });
  }

  onEditar(producto: SearchProductoResponse): void {
    this.router.navigate([producto.id, 'editar'], { relativeTo: this.route });
  }

  loadProductos(): void {
    this.productoService.search({
      page: this.page + 1,
      pageSize: this.pageSize,
      busqueda: this.currentFilter.busqueda || null,
      ramoId: this.currentFilter.ramoId
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this.dataSource = result.items ?? [];
        this.totalCount = result.totalCount;
      });
  }
}
