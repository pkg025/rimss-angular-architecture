import { ApplicationConfig, provideZoneChangeDetection, provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';
import { PluginRegistry } from './plugins/plugin-registry.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideAppInitializer(() => {
      const registry = inject(PluginRegistry);
      registry.register(
        'offers',
        () => import('./plugins/offers/offers.component')
              .then(m => m.OffersComponent),
        { visible: true, theme: 'dark', layout: 'banner' }
      );
    }),
  ],
};
