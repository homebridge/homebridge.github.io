import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core'
import { Router } from '@angular/router'

import { headingId } from '../heading-id'

interface TocItem {
  heading: HTMLElement
  label: string
  href: string
  nested: boolean
}

/**
 * "On this page". It reads the headings from the page itself, so it works the
 * same for the markdown files and for the pages that are made from the data.
 */
@Component({
  selector: 'app-page-toc',
  templateUrl: './page-toc.component.html',
  styleUrl: './page-toc.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'findActive()',
  },
})
export class PageTocComponent {
  private router = inject(Router)

  public readonly content = input.required<HTMLElement>()

  public readonly items = signal<TocItem[]>([])
  public readonly active = signal(-1)

  constructor() {
    effect((onCleanup) => {
      const content = this.content()
      let frame = 0
      const observer = new MutationObserver(() => {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => this.readHeadings(content))
      })
      observer.observe(content, { childList: true, subtree: true })
      onCleanup(() => {
        cancelAnimationFrame(frame)
        observer.disconnect()
      })
    })
  }

  findActive(): void {
    const { scrollY, innerHeight } = window
    const items = this.items()
    const atTheEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    this.active.set(atTheEnd
      ? items.length - 1
      : items.filter(({ heading }) => heading.getBoundingClientRect().top < 120).length - 1)
  }

  private readHeadings(content: HTMLElement): void {
    const [page, part] = this.router.url.replace(/%23/g, '#').split('#')
    const headings = Array.from(content.querySelectorAll<HTMLElement>('h2, h3'))
    const hasTopLevel = headings.some(heading => heading.tagName === 'H2')

    this.items.set(headings.map((heading) => {
      const label = (heading.textContent ?? '').trim()
      if (!heading.id) {
        // A page that is made from the data. It comes after the router looked for the part in the address
        heading.id = headingId(label)
        if (heading.id === part) {
          heading.scrollIntoView()
        }
      }
      return {
        heading,
        label,
        href: `#${page}#${heading.id}`,
        nested: hasTopLevel && heading.tagName === 'H3',
      }
    }))
    this.findActive()
  }
}
