import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { LoadingService } from '../../../../../../core/services/loading.service';

import { SectionCardComponent } from '../../../../../../shared/components/layout/section-card/section-card.component';
import { SectionHeaderComponent } from '../../../../../../shared/components/layout/section-header/section-header.component';
import { ProductoInfoTabComponent } from '../../components/producto-info-tab/producto-info-tab.component';
import { ProductoCoberturasTabComponent } from '../../components/producto-coberturas-tab/producto-coberturas-tab.component';
import { ProductoAlternativasInversionTabComponent } from '../../components/producto-alternativas-inversion-tab/producto-alternativas-inversion-tab.component';

type ProductoFormMode = 'crear' | 'editar';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [
    AsyncPipe,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    SectionCardComponent,
    SectionHeaderComponent,
    ProductoInfoTabComponent,
    ProductoCoberturasTabComponent,
    ProductoAlternativasInversionTabComponent
  ],
  templateUrl: './producto-form.page.html',
  styleUrl: './producto-form.page.css'
})
export class ProductoFormPage implements OnInit {
  @ViewChild(ProductoInfoTabComponent) infoTab!: ProductoInfoTabComponent;

  private route = inject(ActivatedRoute);
  private loadingService = inject(LoadingService);

  loading$ = this.loadingService.loading$;

  mode: ProductoFormMode = 'crear';
  productoVersionId: number | null = null;
  productoId: number | null = null;
  selectedTabIndex = 0;

  get title(): string {
    return this.mode === 'crear' ? 'Nuevo Producto' : 'Editar Producto';
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.mode = 'editar';
      this.productoVersionId = +id;
    }
  }

  onProductoIdLoaded(productoId: number): void {
    this.productoId = productoId;
  }

  onGuardar(): void {
    this.infoTab.onGuardar();
  }

  onVolver(): void {
    this.infoTab.onVolver();
  }

  onExportarGastos(): void {
    this.infoTab.onExportarGastos();
  }

  onCargarGastosClick(): void {
    this.infoTab.onCargarGastosClick();
  }

  onClonarProducto(): void {
    this.infoTab.onClonarProducto();
  }
}
