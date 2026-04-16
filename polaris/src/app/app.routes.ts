import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'productos',
    loadChildren: () => import('./domains/productos/productos.routes')
      .then(m => m.PRODUCTOS_DOMAIN_ROUTES)
  }
];
