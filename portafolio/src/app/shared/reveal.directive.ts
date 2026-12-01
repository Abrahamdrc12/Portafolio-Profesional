import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Hace aparecer el elemento con una animación suave cuando entra en pantalla. */
@Directive({
  selector: '[reveal]',
  host: { class: 'reveal', '[style.transition-delay.ms]': 'delay()' },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly delay = input(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.el.nativeElement.classList.add('in');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.el.nativeElement.classList.add('in');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
