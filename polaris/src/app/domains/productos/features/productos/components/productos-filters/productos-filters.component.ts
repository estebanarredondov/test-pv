import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import { FiltroDto } from '../../models/producto.dto';
import { ProductoFilter } from '../../models/producto.model';

@Component({
  selector: 'app-productos-filters',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './productos-filters.component.html',
  styleUrl: './productos-filters.component.css'
})
export class ProductosFiltersComponent implements OnInit, OnDestroy {
  @Input() ramos: FiltroDto[] = [];
  @Output() filterChange = new EventEmitter<ProductoFilter>();

  filterForm = new FormGroup({
    busqueda: new FormControl<string>(''),
    ramoId: new FormControl<number | null>(null)
  });

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(400), takeUntil(this.destroy$))
      .subscribe(value => {
        this.filterChange.emit({
          busqueda: value.busqueda ?? '',
          ramoId: value.ramoId ?? null
        });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  reset(): void {
    this.filterForm.reset({ busqueda: '', ramoId: null });
  }
}
