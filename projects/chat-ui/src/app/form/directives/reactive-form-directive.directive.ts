import {
  Directive,
  ElementRef,
  inject,
  Input,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { FormControl, NgControl } from '@angular/forms';

export interface FormControlState {
  value: any;
  valid: boolean | null;
  invalid: boolean | null;
  touched: boolean | null;
  untouched: boolean | null;
  dirty: boolean | null;
  pristine: boolean | null;
}

@Directive({
  selector: '[appReactiveFormDirective]',
})
export class ReactiveFormDirectiveDirective {
  elRef = inject(ElementRef);
  control = inject(NgControl);

  state = signal<FormControlState>({
    value: null,
    valid: false,
    invalid: false,
    touched: false,
    untouched: true,
    dirty: false,
    pristine: true,
  });

  constructor() {}

  ngAfterViewInit(): void {
    this.updateState();
    this.listenToUpdates();
  }

  listenToUpdates() {
    if (!this.control || !this.control.control) return;

    this.control.control.valueChanges.subscribe(() => {
      this.updateState();
    });

    this.control.control.statusChanges.subscribe(() => {
      this.updateState();
    });
  }

  updateState() {
    console.log('Updating state for control with value:', this.control.value);
    this.state.set({
      value: this.control.value,
      valid: this.control.valid,
      invalid: this.control.invalid,
      touched: this.control.touched,
      untouched: this.control.untouched,
      dirty: this.control.dirty,
      pristine: this.control.pristine,
    });
  }
}
