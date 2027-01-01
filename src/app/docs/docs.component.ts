import { ViewportScroller } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
  viewChild,
} from '@angular/core'
import { Title } from '@angular/platform-browser'
import { NavigationEnd, Router } from '@angular/router'
import { MarkdownComponent } from 'ngx-markdown'
import { Subscription } from 'rxjs'

import { headingId } from '../heading-id'

// The list of checks is made by a script in the plugins repo, so that page is read from there
const CHECKS_PAGE = '/certification/checks.md'
const CHECKS_REPO = 'homebridge/plugins'

@Component({
  selector: 'app-docs',
  imports: [MarkdownComponent],
  templateUrl: './docs.component.html',
  styleUrl: './docs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocsComponent implements OnInit, OnDestroy {
  private router = inject(Router)
  private viewportScroller = inject(ViewportScroller)
  private titleService = inject(Title)

  public readonly page = signal<string>('')
  public readonly notFound = signal(false)
  public readonly source = computed(() => this.page() === CHECKS_PAGE
    ? `https://raw.githubusercontent.com/${CHECKS_REPO}/latest/CHECKS.md`
    : `docs${this.page()}`)

  public readonly githubLink = computed(() => this.page() === CHECKS_PAGE
    ? `https://github.com/${CHECKS_REPO}/blob/latest/CHECKS.md`
    : `https://github.com/homebridge/homebridge.github.io/tree/source/src/docs${this.page()}`)

  private hash = ''
  private url = ''

  private navigationSubscription?: Subscription

  private readonly markdownOutput = viewChild<ElementRef>('markdownOutput')

  ngOnInit(): void {
    this.titleService.setTitle('Homebridge API')

    // All the /api pages sit under the single 'api' route, and from Angular 16
    // the router no longer re-emits on that route's own observables when only
    // the part of the url below it changes. The reload is therefore driven
    // from the router's NavigationEnd events rather than the activated route.
    this.loadPageFromUrl()
    this.navigationSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.loadPageFromUrl()
      }
    })
  }

  ngOnDestroy(): void {
    this.navigationSubscription?.unsubscribe()
  }

  private loadPageFromUrl(): void {
    this.notFound.set(false)

    this.url = this.router.url.replace(/%23/g, '#')
    this.hash = this.url.substr(this.url.lastIndexOf('#'))

    if (this.url.includes('#')) {
      this.url = this.url.substr(0, this.url.lastIndexOf('#'))
    }
    this.page.set(this.url === '/'
      ? '/' + 'home.md'
      : `${this.url}.md`)
  }

  onLoad(page: string) {
    const output: HTMLElement | undefined = this.markdownOutput()?.nativeElement
    if (!output) {
      return
    }

    // add anchor links to heading elements
    const headings: HTMLHeadingElement[]
      = output.querySelectorAll('h2,h3,h4,h5,h6') as unknown as HTMLHeadingElement[]
    const ids = new Set<string>()
    for (const heading of Array.from(headings)) {
      // The first heading with a name keeps the plain address, a second one gets a number
      const name = headingId(heading.textContent ?? '')
      let id = name
      for (let i = 2; ids.has(id); i += 1) {
        id = `${name}-${i}`
      }
      ids.add(id)

      const linkIcon = document.createElement('i')
      linkIcon.classList.add('fa')
      linkIcon.classList.add('fa-link')
      linkIcon.classList.add('anchor-link')

      const anchorLink = document.createElement('a')
      anchorLink.setAttribute('href', `#${this.url}#${id}`)
      anchorLink.setAttribute('aria-label', 'Link to this part')
      anchorLink.append(linkIcon)

      heading.append(' ')
      heading.append(anchorLink)
      heading.setAttribute('id', id)
    }

    // convert relative # anchor links
    const links: HTMLAnchorElement[]
      = output.querySelectorAll('a') as unknown as HTMLAnchorElement[]
    for (const link of Array.from(links)) {
      const currentHref = link.getAttribute('href')
      if (currentHref && currentHref.startsWith('#') && !currentHref.startsWith('#/')) {
        link.setAttribute('href', `#${this.url}${currentHref}`)
      }
    }

    // scroll the current anchor into view
    if (this.hash.length > 1) {
      const anchor = decodeURIComponent(this.hash.slice(1))
      this.viewportScroller.scrollToAnchor(anchor)
    }
  }

  onError() {
    this.notFound.set(true)
  }
}
