import { TestBed } from '@angular/core/testing';
import { PluginRegistry } from './plugin-registry.service';

describe('PluginRegistry (business layer)', () => {
  let registry: PluginRegistry;

  beforeEach(() => {
    registry = TestBed.inject(PluginRegistry);
  });

  it('registers a plugin and marks it visible by default', () => {
    registry.register('offers', () => Promise.resolve([]));
    expect(registry.isVisible('offers')).toBe(true);
    expect(registry.getRegistered()).toContain('offers');
  });

  // REQUIRED TEST 4
  it('hides a plugin via updateConfig', () => {
    registry.register('offers', () => Promise.resolve([]));
    registry.updateConfig('offers', { visible: false });
    expect(registry.isVisible('offers')).toBe(false);
  });

  it('getConfig returns the stored plugin config', () => {
    registry.register('offers', () => Promise.resolve([]), { theme: 'dark', layout: 'banner' });
    const config = registry.getConfig('offers');
    expect(config?.theme).toBe('dark');
    expect(config?.layout).toBe('banner');
  });

  it('isVisible returns false for an unregistered plugin', () => {
    expect(registry.isVisible('non-existent')).toBe(false);
  });

  it('load rejects for an unregistered plugin', async () => {
    await expect(registry.load('unknown')).rejects.toThrow(
      '[PluginRegistry] Plugin "unknown" is not registered.',
    );
  });

  it('registers multiple plugins independently', () => {
    registry.register('offers', () => Promise.resolve([]));
    registry.register('recommendations', () => Promise.resolve([]));
    expect(registry.getRegistered()).toContain('offers');
    expect(registry.getRegistered()).toContain('recommendations');
    expect(registry.getRegistered().length).toBe(2);
  });

  it('updateConfig updates only the specified property', () => {
    registry.register('offers', () => Promise.resolve([]), { theme: 'dark', layout: 'carousel' });
    registry.updateConfig('offers', { theme: 'light' });
    const config = registry.getConfig('offers');
    expect(config?.theme).toBe('light');
    expect(config?.layout).toBe('carousel'); // unchanged
  });

  it('getRoutes exposes a lazy route per registered plugin', () => {
    const loader = () => Promise.resolve([]);
    registry.register('offers', loader);
    const routes = registry.getRoutes();
    expect(routes).toContainEqual({ path: 'plugin/offers', loadChildren: loader });
  });

  it('getVisiblePlugins returns only visible plugins that declare a widget', () => {
    const widget = () => Promise.resolve(class {} as any);
    registry.register('offers', () => Promise.resolve([]), { widget });        // visible + widget
    registry.register('loyalty', () => Promise.resolve([]), { visible: false, widget }); // hidden
    registry.register('search-api', () => Promise.resolve([]));                 // visible, no widget

    const visible = registry.getVisiblePlugins();
    expect(visible.map(p => p.name)).toEqual(['offers']);
  });
});
