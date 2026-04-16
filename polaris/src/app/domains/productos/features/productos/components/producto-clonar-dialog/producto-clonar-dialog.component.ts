import { Component, OnDestroy, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';

import { ProductoService } from '../../services/producto.service';
import { CloneProductoResponse } from '../../models/producto.dto';
import { mapHttpError } from '../../../../../../core/errors/http-error.mapper';

export interface ProductoClonarDialogData {
  productoVersionId: number;
}

@Component({
  selector: 'app-producto-clonar-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './producto-clonar-dialog.component.html',
  styleUrl: './producto-clonar-dialog.component.css'
})
export class ProductoClonarDialogComponent implements OnDestroy {
  private dialogRef = inject(MatDialogRef<ProductoClonarDialogComponent>);
  data: ProductoClonarDialogData = inject(MAT_DIALOG_DATA);
  private productoService = inject(ProductoService);
  private destroy$ = new Subject<void>();

  errorMessage: string | null = null;

  form = new FormGroup({
    codigoDestino: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
    descripcion: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
    descripcionComercial: new FormControl<string>('', { nonNullable: true, validators: Validators.required })
  });

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onClonar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage = null;
    const v = this.form.getRawValue();

    this.productoService.clonar({
      productoVersionId: this.data.productoVersionId,
      codigoDestino: v.codigoDestino,
      descripcion: v.descripcion,
      descripcionComercial: v.descripcionComercial
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result: CloneProductoResponse) => this.dialogRef.close(result),
        error: (err: HttpErrorResponse) => {
          this.errorMessage = mapHttpError(err).message;
        }
      });
  }

  onCancelar(): void {
    this.dialogRef.close(null);
  }
}
