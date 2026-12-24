import { ApplicationConfig, provideZoneChangeDetection, inject } from '@angular/core';
import { provideRouter, ROUTES } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes, fallbackRoutes } from './app.routes';
import { PluginRegistry } from './plugins/plugin-registry.service';

/**
 * Self-registration of the available plugins.
 */
function registerPlugins(registry: PluginRegistry): void {
  registry.register(
    'offers',
    () => import('./plugins/offers/offers.routes').then(m => m.OFFERS_ROUTES),
    {
      visible: true,
      theme: 'dark',
      layout: 'banner',
      widget: () => import('./plugins/offers/offers.component').then(m => m.OffersComponent),
    },
  );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    // Plugin routes: registered plugins contribute their routes into the Router config
    // at bootstrap (runs on both client and server, so SSR/prerender see them too).
    {
      provide: ROUTES,
      multi: true,
      useFactory: () => {
        const registry = inject(PluginRegistry);
        registerPlugins(registry);
        return registry.getRoutes();
      },
    },
    // Wildcard last, after the plugin routes.
    { provide: ROUTES, multi: true, useValue: fallbackRoutes },
  ],
};
