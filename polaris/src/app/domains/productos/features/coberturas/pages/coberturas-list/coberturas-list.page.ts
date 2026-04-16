import { Component, OnInit, OnDestroy, ViewChild, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PageEvent } from '@angular/material/paginator';
import { Router, ActivatedRoute } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';

import { CoberturaService } from '../../services/cobertura.service';
import { FiltroDto, SearchCoberturaResponse } from '../../models/cobertura.dto';
import { CoberturaFilter } from '../../models/cobertura.model';
import { CoberturasFiltersComponent } from '../../components/coberturas-filters/coberturas-filters.component';
import { CoberturasTableComponent } from '../../components/coberturas-table/coberturas-table.component';

@Component({
  selector: 'app-coberturas-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    SectionCardComponent,
    SectionHeaderComponent,
    CoberturasFiltersComponent,
    CoberturasTableComponent
  ],
  templateUrl: './coberturas-list.page.html',
  styleUrl: './coberturas-list.page.css'
})
export class CoberturasListPage implements OnInit, OnDestroy {
  @ViewChild('filtrosComponent') filtrosComponent!: CoberturasFiltersComponent;

  private coberturaService = inject(CoberturaService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroy$ = new Subject<void>();

  ramos: FiltroDto[] = [];
  coberturaTipos: FiltroDto[] = [];

  private currentFilter: CoberturaFilter = { busqueda: '', ramoId: null, coberturaTipoId: null };

  dataSource: SearchCoberturaResponse[] = [];
  totalCount = 0;
  page = 0;
  pageSize = 10;

  ngOnInit(): void {
    this.coberturaService.getFiltros()
      .pipe(takeUntil(this.destroy$))
      .subscribe(filtros => {
        this.ramos = filtros.ramos ?? [];
        this.coberturaTipos = filtros.coberturaTipos ?? [];
      });

    this.loadCoberturas();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCoberturas(): void {
    this.coberturaService.search({
      page: this.page + 1,
      pageSize: this.pageSize,
      busqueda: this.currentFilter.busqueda || null,
      ramoId: this.currentFilter.ramoId,
      coberturaTipoId: this.currentFilter.coberturaTipoId
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this.dataSource = result.items ?? [];
        this.totalCount = result.totalCount;
      });
  }

  onFilterChange(filter: CoberturaFilter): void {
    this.currentFilter = filter;
    this.page = 0;
    this.loadCoberturas();
  }

  onLimpiarFiltros(): void {
    this.filtrosComponent.reset();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadCoberturas();
  }

  onNueva(): void {
    this.router.navigate(['nueva'], { relativeTo: this.route });
  }

  onVer(cobertura: SearchCoberturaResponse): void {
    this.router.navigate([cobertura.id], { relativeTo: this.route });
  }

  onEditar(cobertura: SearchCoberturaResponse): void {
    this.router.navigate([cobertura.id, 'editar'], { relativeTo: this.route });
  }
}
