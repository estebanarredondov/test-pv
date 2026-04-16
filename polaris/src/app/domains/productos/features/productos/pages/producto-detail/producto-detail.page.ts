import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';

import { ProductoService } from '../../services/producto.service';
import { GetProductoResponse } from '../../models/producto.dto';

@Component({
  selector: 'app-producto-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    SectionCardComponent,
    SectionHeaderComponent
  ],
  templateUrl: './producto-detail.page.html',
  styleUrl: './producto-detail.page.css'
})
export class ProductoDetailPage implements OnInit, OnDestroy {
  private productoService = inject(ProductoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  producto: GetProductoResponse | null = null;

  flagLabel(value: number | null | undefined): string {
    if (value === 1) return 'Sí';
    if (value === 0) return 'No';
    return '—';
  }

  boolLabel(value: boolean | null | undefined): string {
    if (value === true) return 'Sí';
    if (value === false) return 'No';
    return '—';
  }

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id'];

    this.productoService.getById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(producto => {
        this.producto = producto;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onEditar(): void {
    this.router.navigate(['..', 'editar'], { relativeTo: this.route });
  }

  onVolver(): void {
    this.router.navigate(['../..'], { relativeTo: this.route });
  }
}
