import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';

import { CoberturaService } from '../../services/cobertura.service';
import { FiltroDto, SaveCoberturaRequest } from '../../models/cobertura.dto';

type CoberturaFormMode = 'crear' | 'editar';

@Component({
  selector: 'app-cobertura-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    SectionCardComponent,
    SectionHeaderComponent
  ],
  templateUrl: './cobertura-form.page.html',
  styleUrl: './cobertura-form.page.css'
})
export class CoberturaFormPage implements OnInit, OnDestroy {
  private coberturaService = inject(CoberturaService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  mode: CoberturaFormMode = 'crear';
  coberturaId: number | null = null;

  ramos: FiltroDto[] = [];
  coberturaTipos: FiltroDto[] = [];
  coberturaClases: FiltroDto[] = [];
  tiposCalculo: FiltroDto[] = [];

  readonly flagOpciones = [
    { value: null, label: '—' },
    { value: 0, label: 'No' },
    { value: 1, label: 'Sí' }
  ];

  form = new FormGroup({
    codigo: new FormControl<string | null>(null),
    descripcion: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.minLength(1)] }),
    descripcionComercial: new FormControl<string | null>(null),
    ramoId: new FormControl<number | null>(null),
    coberturaTipoId: new FormControl<number | null>(null),
    coberturaClaseId: new FormControl<number | null>(null),
    codigoCondicionado: new FormControl<string | null>(null),
    tipoCalculoCcId: new FormControl<number | null>(null),
    flagMultiasegurado: new FormControl<number | null>(null),
    flagAfectaIva: new FormControl<number | null>(null),
    flagHistograma: new FormControl<number | null>(null)
  });

  get title(): string {
    return this.mode === 'crear' ? 'Nueva Cobertura' : 'Editar Cobertura';
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    if (id) {
      this.mode = 'editar';
      this.coberturaId = +id;

      forkJoin({
        parametros: this.coberturaService.getParametros(),
        cobertura: this.coberturaService.getById(this.coberturaId)
      })
        .pipe(takeUntil(this.destroy$))
        .subscribe(({ parametros, cobertura }) => {
          this.ramos = parametros.ramos ?? [];
          this.coberturaTipos = parametros.coberturaTipos ?? [];
          this.coberturaClases = parametros.coberturaClases ?? [];
          this.tiposCalculo = parametros.tiposCalculo ?? [];

          this.form.patchValue({
            codigo: cobertura.codigo,
            descripcion: cobertura.descripcion ?? '',
            descripcionComercial: cobertura.descripcionComercial,
            ramoId: cobertura.ramoId,
            coberturaTipoId: cobertura.coberturaTipoId,
            coberturaClaseId: cobertura.coberturaClaseId,
            codigoCondicionado: cobertura.codigoCondicionado,
            tipoCalculoCcId: cobertura.tipoCalculoCcId,
            flagMultiasegurado: cobertura.flagMultiasegurado,
            flagAfectaIva: cobertura.flagAfectaIva,
            flagHistograma: cobertura.flagHistograma
          });
        });
    } else {
      this.coberturaService.getParametros()
        .pipe(takeUntil(this.destroy$))
        .subscribe(p => {
          this.ramos = p.ramos ?? [];
          this.coberturaTipos = p.coberturaTipos ?? [];
          this.coberturaClases = p.coberturaClases ?? [];
          this.tiposCalculo = p.tiposCalculo ?? [];
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onGuardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const request: SaveCoberturaRequest = {
      codigo: v.codigo,
      descripcion: v.descripcion!,
      descripcionComercial: v.descripcionComercial,
      ramoId: v.ramoId,
      coberturaTipoId: v.coberturaTipoId,
      coberturaClaseId: v.coberturaClaseId,
      codigoCondicionado: v.codigoCondicionado,
      tipoCalculoCcId: v.tipoCalculoCcId,
      flagMultiasegurado: v.flagMultiasegurado,
      flagAfectaIva: v.flagAfectaIva,
      flagHistograma: v.flagHistograma
    };

    if (this.mode === 'crear') {
      this.coberturaService.create(request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.onVolver());
    } else {
      this.coberturaService.update(this.coberturaId!, request)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => this.onVolver());
    }
  }

  onVolver(): void {
    if (this.mode === 'editar' && this.route.snapshot.queryParams['from'] !== 'detail') {
      this.router.navigate(['../..'], { relativeTo: this.route });
    } else {
      this.router.navigate(['..'], { relativeTo: this.route });
    }
  }
}
