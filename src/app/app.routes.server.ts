import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Server render-mode configuration.
 * - product/:id has a route parameter, so it is server-rendered on each request.
 * - All other routes (search, plugin/offers, redirects) are static and prerendered.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'product/:id', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Prerender },
];
