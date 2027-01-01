import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core'
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router'

import { HapService } from './hap.service'
import { SITES } from './links'
import { MatterService } from './matter.service'
import { PageTocComponent } from './page-toc/page-toc.component'
import { SearchComponent } from './search/search.component'
import { SidebarService } from './sidebar.service'
import { SidebarComponent } from './sidebar/sidebar.component'
import { ThemeService } from './theme.service'

@Component({
  selector: 'app-root',
  imports: [
    RouterLink,
    PageTocComponent,
    SearchComponent,
    SidebarComponent,
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class AppComponent {
  hapService = inject(HapService)
  matterService = inject(MatterService)
  sidebarService = inject(SidebarService)
  themeService = inject(ThemeService)

  public readonly sites = SITES
  public readonly communityLinks = [
    { label: 'GitHub', icon: 'fa-github', href: 'https://github.com/homebridge' },
    { label: 'Discord', icon: 'fa-discord', href: 'https://discord.gg/kqNCe2D' },
    { label: 'Reddit', icon: 'fa-reddit', href: 'https://www.reddit.com/r/homebridge/' },
  ]

  public readonly footerLinks = [
    ...SITES,
    ...this.communityLinks,
  ]

  /** Only for a small screen. On a wide one the search box is always there. */
  public readonly searchOpen = signal(false)

  public readonly themeLabel = computed(() =>
    this.themeService.theme() === 'dark'
      ? 'Switch to light mode'
      : 'Switch to dark mode',
  )

  private readonly search = viewChild.required(SearchComponent)
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton')

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.sidebarService.close()
        this.searchOpen.set(false)
      }
    })
  }

  toggleMenu(): void {
    this.searchOpen.set(false)
    this.sidebarService.toggle()
  }

  toggleSearch(): void {
    this.sidebarService.close()
    this.searchOpen.update(open => !open)
    if (this.searchOpen()) {
      // The box can only get the focus when it is no longer hidden
      setTimeout(() => this.search().focus())
    }
  }

  onEscape(): void {
    if (this.sidebarService.open()) {
      this.sidebarService.close()
      this.menuButton().nativeElement.focus()
    }
  }

  skipToPage(event: Event): void {
    // A normal link to #content would be a page address for the router
    event.preventDefault()
    document.getElementById('content')?.focus()
  }
}
