import { Routes } from '@angular/router';

export const PRODUCTOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/productos-list/productos-list.page')
      .then(m => m.ProductosListPage)
  },
  {
    path: 'nuevo',
    loadComponent: () => import('./pages/producto-form/producto-form.page')
      .then(m => m.ProductoFormPage)
  },
  {
    path: ':id/ver',
    loadComponent: () => import('./pages/producto-detail/producto-detail.page')
      .then(m => m.ProductoDetailPage)
  },
  {
    path: ':id/editar',
    loadComponent: () => import('./pages/producto-form/producto-form.page')
      .then(m => m.ProductoFormPage)
  }
];
