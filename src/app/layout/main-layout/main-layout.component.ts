import { Component, OnInit, Type, inject, signal, PendingTasks, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgComponentOutlet } from '@angular/common';
import { PluginRegistry } from '../../plugins/plugin-registry.service';

interface LayoutWidget {
  component: Type<unknown>;
  inputs: Record<string, unknown>;
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterModule, NgComponentOutlet],
  templateUrl: './main-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  private readonly registry = inject(PluginRegistry);
  private readonly pendingTasks = inject(PendingTasks);

  /** Widgets contributed by visible plugins, resolved from the registry. */
  readonly widgets = signal<LayoutWidget[]>([]);

  ngOnInit(): void {
    const plugins = this.registry.getVisiblePlugins();
    if (plugins.length === 0) {
      return;
    }
    // Keep the app unstable until the widgets load, so SSR/prerender include them.
    const taskDone = this.pendingTasks.add();
    Promise.all(
      plugins.map(async (p) => ({
        component: await p.widget!(),
        inputs: { theme: p.theme },
      })),
    )
      .then((widgets) => this.widgets.set(widgets))
      .finally(taskDone);
  }
}
