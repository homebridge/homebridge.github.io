import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, signal } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router'
import { filter, map } from 'rxjs/operators'

import { HapService } from '../hap.service'
import { SITES } from '../links'
import { MatterService } from '../matter.service'
import { SidebarService } from '../sidebar.service'
import { MENU, MenuSection } from './sidebar-menu'

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLinkActive,
    RouterLink,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  hapService = inject(HapService)
  matterService = inject(MatterService)
  sidebarService = inject(SidebarService)
  router = inject(Router)
  private element = inject<ElementRef<HTMLElement>>(ElementRef)

  public readonly sites = SITES

  // The current url as a signal, so the open section below follows every
  // navigation - a plain read of router.url would go stale under
  // OnPush change detection.
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    // The router says '/' until the first page is there
    {
      initialValue: this.router.navigated ? this.router.url : '',
    },
  )

  public readonly sections = computed<MenuSection[]>(() => {
    const generated = {
      services: this.hapService.services().map(service => ({
        label: service.displayName,
        link: `/service/${service.name}`,
      })),
      deviceTypes: this.matterService.deviceTypes().map(deviceType => ({
        label: deviceType.name,
        link: `/matter-device-type/${deviceType.name}`,
      })),
    }
    return MENU.map(section => ({
      ...section,
      items: typeof section.items === 'string'
        ? generated[section.items]
        : section.items,
    }))
  })

  /** The section of the open page. */
  public readonly activeSection = computed(() => {
    const page = this.currentUrl().replace(/(?:#|%23|\?).*/, '')
    return this.sections().find(section => section.items.some(({ link }) => link === page))
  })

  // By title. More than one section can be open
  private readonly openSections = signal<ReadonlySet<string>>(new Set())

  constructor() {
    // Opens the section of each page that is visited, also from the search or a link in the text
    effect(() => {
      this.currentUrl()
      const active = this.activeSection()
      if (active) {
        this.openSections.update(open => new Set(open).add(active.title))
        // After the group is drawn
        setTimeout(() => this.showActiveItem())
      }
    })
  }

  isOpen({ title }: MenuSection): boolean {
    return this.openSections().has(title)
  }

  toggle({ title }: MenuSection): void {
    this.openSections.update((open) => {
      const sections = new Set(open)
      if (!sections.delete(title)) {
        sections.add(title)
      }
      return sections
    })
  }

  /** The lists of services and device types are long, so the open page can be out of view */
  private showActiveItem(): void {
    const menu = this.element.nativeElement.querySelector('nav')
    const item = menu?.querySelector('[aria-current="page"]')
    if (!menu || !item) {
      return
    }
    const menuBox = menu.getBoundingClientRect()
    const itemBox = item.getBoundingClientRect()
    if (itemBox.top < menuBox.top || itemBox.bottom > menuBox.bottom) {
      menu.scrollTop += itemBox.top - menuBox.top - menuBox.height / 2
    }
  }
}
