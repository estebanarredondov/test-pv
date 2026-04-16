import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import { FiltroDto } from '../../models/cobertura.dto';
import { CoberturaFilter } from '../../models/cobertura.model';

@Component({
  selector: 'app-coberturas-filters',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './coberturas-filters.component.html',
  styleUrl: './coberturas-filters.component.css'
})
export class CoberturasFiltersComponent implements OnInit, OnDestroy {
  @Input() ramos: FiltroDto[] = [];
  @Input() coberturaTipos: FiltroDto[] = [];
  @Output() filterChange = new EventEmitter<CoberturaFilter>();

  filterForm = new FormGroup({
    busqueda: new FormControl<string>(''),
    ramoId: new FormControl<number | null>(null),
    coberturaTipoId: new FormControl<number | null>(null)
  });

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(400), takeUntil(this.destroy$))
      .subscribe(value => {
        this.filterChange.emit({
          busqueda: value.busqueda ?? '',
          ramoId: value.ramoId ?? null,
          coberturaTipoId: value.coberturaTipoId ?? null
        });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  reset(): void {
    this.filterForm.reset({ busqueda: '', ramoId: null, coberturaTipoId: null });
  }
}
