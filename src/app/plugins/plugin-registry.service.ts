import { Injectable, Type } from '@angular/core';
import { Route, Routes } from '@angular/router';

/** Loads the routes a plugin contributes (compatible with Angular's `loadChildren`). */
export type PluginRoutesLoader = () => Promise<Routes>;

/** Loads a standalone component a plugin renders as a layout widget (e.g. a banner). */
export type PluginWidgetLoader = () => Promise<Type<unknown>>;

export interface PluginConfig {
  name: string;
  visible: boolean;
  theme: 'light' | 'dark';
  layout: 'banner' | 'carousel';
  /** Optional widget component rendered in the layout for this plugin. */
  widget?: PluginWidgetLoader;
}

/**
 * PluginRegistry — central registry for dynamically loadable feature modules.
 *
 * New modules (Offers, Recommendations, Loyalty, etc.) self-register here at startup.
 * Their routes flow into the Router via `getRoutes()` (wired through the `ROUTES`
 * provider in app.config.ts), and their widgets into the layout via `getVisiblePlugins()`.
 * This satisfies the Open/Closed Principle:
 *   - Open for extension: add a new plugin by registering it — no core edits
 *   - Closed for modification: app routing/layout/bootstrap is never touched
 *
 * In production, plugin visibility could be driven by a remote feature-flag service,
 * allowing runtime enable/disable without redeployment.
 */
@Injectable({ providedIn: 'root' })
export class PluginRegistry {
  private routeLoaders = new Map<string, PluginRoutesLoader>();
  private configs = new Map<string, PluginConfig>();

  /** Register a plugin: its lazy routes loader and its configuration. */
  register(name: string, routesLoader: PluginRoutesLoader, config?: Partial<PluginConfig>): void {
    this.routeLoaders.set(name, routesLoader);
    this.configs.set(name, {
      name,
      visible: true,
      theme: 'light',
      layout: 'carousel',
      ...config,
    });
  }

  /** Load a registered plugin's routes. */
  async load(name: string): Promise<Routes> {
    const loader = this.routeLoaders.get(name);
    if (!loader) {
      throw new Error(`[PluginRegistry] Plugin "${name}" is not registered.`);
    }
    return loader();
  }

  /** Check if a plugin is registered and visible. */
  isVisible(name: string): boolean {
    return this.configs.get(name)?.visible ?? false;
  }

  /** Get plugin config. */
  getConfig(name: string): PluginConfig | undefined {
    return this.configs.get(name);
  }

  /** Update plugin config (show/hide, theme, layout). */
  updateConfig(name: string, updates: Partial<PluginConfig>): void {
    const current = this.configs.get(name);
    if (current) {
      this.configs.set(name, { ...current, ...updates });
    }
  }

  /** Angular router routes for all registered plugins, mounted under `plugin/<name>`. */
  getRoutes(): Route[] {
    return Array.from(this.routeLoaders.entries()).map(([name, loadChildren]) => ({
      path: `plugin/${name}`,
      loadChildren,
    }));
  }

  /** Configs of visible plugins that declare a widget, for the layout to render. */
  getVisiblePlugins(): PluginConfig[] {
    return Array.from(this.configs.values()).filter(c => c.visible && !!c.widget);
  }

  /** List all registered plugin names. */
  getRegistered(): string[] {
    return Array.from(this.routeLoaders.keys());
  }
}
