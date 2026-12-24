import { Routes } from '@angular/router';

/**
 * Routes contributed by the Offers plugin. Registered with the PluginRegistry
 * (as a loadChildren loader) rather than hardcoded in the app's route table —
 * this is how a plugin exposes its own screens without the core app knowing about it.
 */
export const OFFERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./offers.component').then(m => m.OffersComponent),
  },
];
