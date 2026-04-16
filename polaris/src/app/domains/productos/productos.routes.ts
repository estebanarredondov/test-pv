import { Routes } from '@angular/router';

export const PRODUCTOS_DOMAIN_ROUTES: Routes = [
  {
    path: 'productos',
    loadChildren: () => import('./features/productos/productos.routes')
      .then(m => m.PRODUCTOS_ROUTES)
  },
  {
    path: 'coberturas',
    loadChildren: () => import('./features/coberturas/coberturas.routes')
      .then(m => m.COBERTURAS_ROUTES)
  }
];
