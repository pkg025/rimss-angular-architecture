import { Routes } from '@angular/router';

/**
 * Core application routes. Plugin routes (e.g. `plugin/offers`) are NOT listed here —
 * they are contributed at bootstrap by the PluginRegistry via the `ROUTES` provider in
 * app.config.ts. The `**` wildcard is also provided there so it stays after plugin routes.
 */
export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/product-search/product-search.component')
        .then(m => m.ProductSearchComponent)
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./features/product-detail/product-detail.component')
        .then(m => m.ProductDetailComponent)
  },
];

/** Catch-all, provided after plugin routes so it never shadows them. */
export const fallbackRoutes: Routes = [
  { path: '**', redirectTo: 'search' },
];
