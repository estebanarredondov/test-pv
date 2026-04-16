import { Routes } from '@angular/router';

export const COBERTURAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/coberturas-list/coberturas-list.page')
      .then(m => m.CoberturasListPage)
  },
  {
    path: 'nueva',
    loadComponent: () => import('./pages/cobertura-form/cobertura-form.page')
      .then(m => m.CoberturaFormPage)
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/cobertura-detail/cobertura-detail.page')
      .then(m => m.CoberturaDetailPage)
  },
  {
    path: ':id/editar',
    loadComponent: () => import('./pages/cobertura-form/cobertura-form.page')
      .then(m => m.CoberturaFormPage)
  }
];
