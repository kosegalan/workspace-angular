import {
  computed,
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { ItemState } from '../items';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appReactiveForm]',
  host: {
    '[class.ng-valid]': 'valid()',
    '[class.ng-invalid]': '!valid()',
  },
})
export class ReactiveFormDirective {
  elRef = inject(ElementRef);

  valid = input<boolean>(true);
  touched = signal<boolean>(false);
  dirty = signal(false);

  itemState = computed<ItemState>(() => {
    const itemState = {
      id: this.elRef.nativeElement.id,
      isValid: this.valid(),
      touched: this.touched(),
      dirty: this.dirty(),
    };
    console.log('Item State Updated:', itemState);
    return itemState;
  });

  constructor() {}

  @HostListener('input', ['$event.target.value'])
  onInput() {
    this.touched.set(true);
    this.markDirtyTouched();
  }

  @HostListener('blur')
  onBlur() {
    this.markTouched();
  }

  // Selects y Angular Material radios / checkboxes
  @HostListener('change')
  onChange() {
    this.touched.set(true);
    this.markDirtyTouched();
  }

  private markDirtyTouched() {
    if (!this.dirty()) this.dirty.set(true);
    if (!this.touched()) this.touched.set(true);
  }

  private markTouched() {
    if (!this.touched()) this.touched.set(true);
  }
}
