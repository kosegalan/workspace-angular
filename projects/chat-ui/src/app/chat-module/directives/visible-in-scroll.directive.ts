import {
  Directive,
  ElementRef,
  inject,
  input,
  model,
  ModelSignal,
  output,
  signal,
} from '@angular/core';

export interface ElementState {
  wasVisible: boolean;
  isVisible: boolean;
  eleRef: ElementRef;
}

@Directive({
  selector: '[appVisibleInScroll]',
})
export class VisibleInScrollDirective {
  elRef = inject(ElementRef);

  channel = model<ModelSignal<ElementState>[]>();
  scrollContainer = input<HTMLElement | null>(null);
  elementState = model<ElementState>({
    wasVisible: false,
    isVisible: false,
    eleRef: this.elRef,
  });

  constructor() {}

  ngAfterViewInit() {
    this.connectChannel();
    this.startObserveVisibility();
  }

  connectChannel() {
    this.channel.update((prev) =>
      prev ? [...prev, this.elementState] : [this.elementState],
    );
  }

  startObserveVisibility() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isVisible = entry.isIntersecting;
          this.elementState.update((prev) => ({
            ...prev,
            wasVisible: prev.wasVisible || isVisible,
            isVisible: isVisible,
          }));
        });
      },
      { root: this.scrollContainer() || null },
    );

    observer.observe(this.elRef.nativeElement);
  }
}
