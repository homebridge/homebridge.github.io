import { Directive, ElementRef, inject, input, OnChanges } from '@angular/core'

declare let Prism: any

@Directive({
  selector: '[appPrism]',
  // So that a wide code block can be scrolled with the keyboard. Prism does the same for the ones in markdown
  host: { tabindex: '0' },
})
export class PrismDirective implements OnChanges {
  private el = inject(ElementRef)

  readonly appPrism = input('')

  ngOnChanges(): void {
    const codeElement = document.createElement('code')
    codeElement.innerHTML = this.appPrism()
    this.el.nativeElement.innerHTML = codeElement.outerHTML
    Prism.highlightElement(this.el.nativeElement)
  }
}
