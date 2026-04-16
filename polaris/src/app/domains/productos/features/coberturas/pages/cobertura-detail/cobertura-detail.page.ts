import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';

import { CoberturaService } from '../../services/cobertura.service';
import { GetCoberturaResponse } from '../../models/cobertura.dto';

@Component({
  selector: 'app-cobertura-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    SectionCardComponent,
    SectionHeaderComponent
  ],
  templateUrl: './cobertura-detail.page.html',
  styleUrl: './cobertura-detail.page.css'
})
export class CoberturaDetailPage implements OnInit, OnDestroy {
  private coberturaService = inject(CoberturaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  cobertura: GetCoberturaResponse | null = null;

  flagLabel(value: number | null | undefined): string {
    if (value === 1) return 'Sí';
    if (value === 0) return 'No';
    return '—';
  }

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id'];

    this.coberturaService.getById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(cobertura => {
        this.cobertura = cobertura;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onEditar(): void {
    this.router.navigate(['editar'], { relativeTo: this.route, queryParams: { from: 'detail' } });
  }

  onVolver(): void {
    this.router.navigate(['..'], { relativeTo: this.route });
  }
}
