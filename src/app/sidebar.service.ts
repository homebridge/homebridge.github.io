import { Injectable, signal } from '@angular/core'

/**
 * Whether the menu is open on a small screen. On a wide screen the menu is
 * always there, which the css does by itself. The button in the header and the
 * menu both use this.
 */
@Injectable({ providedIn: 'root' })
export class SidebarService {
  public readonly open = signal(false)

  constructor() {
    // The same width as in the scss of the app and the sidebar
    window.matchMedia('(min-width: 992px)').addEventListener('change', () => this.close())
  }

  toggle(): void {
    this.open.update(open => !open)
  }

  close(): void {
    this.open.set(false)
  }
}
