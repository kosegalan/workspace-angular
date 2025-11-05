import {
  Component,
  computed,
  Signal,
  signal,
  viewChildren,
} from '@angular/core';
import { FormValues } from '../items';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ReactiveFormDirective } from '../directives/reactive-form.directive';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-form-signal',
  imports: [
    MatRadioModule,
    ReactiveFormsModule,
    FormsModule,
    ReactiveFormDirective,
    JsonPipe,
  ],
  templateUrl: './form-signal.component.html',
  styleUrl: './form-signal.component.scss',
})
export class FormSignalComponent {
  observerItems = viewChildren<ReactiveFormDirective>(ReactiveFormDirective);
  buildForm: { id: string; value: Signal<any>; valid: Signal<boolean> }[] = [];

  form: FormValues = {
    '1': signal(''),
    '2': signal(''),
    '3': signal(''),
    '4': signal(''),
    '5': signal(''),
    '6': signal(''),
    '7': signal(''),
    '8': signal(''),
    '9': signal(''),
    '10': signal(''),
    '11': signal(''),
    '12': signal(''),
    '13': signal(''),
    '14': signal(''),
    '15': signal(''),
  };

  validRules: { [key: string]: Signal<boolean> } = {
    '1': computed(() => this.form['1']() && true),
    '2': computed(() => this.form['2']() && true),
  };

  constructor() {
    this.buildForm = Object.entries(this.form).map(([key, value]) => {
      const validFn = this.validRules[key] || signal(true);
      return { id: key, value: value, valid: validFn };

      this.form;
    });
  }

  computedValid = computed(() => {
    console.log('Recomputing form validity...');
    return this.buildForm.every((item) => item.valid());
  });

  computedStates = computed(() => {
    return this.observerItems().map((item) => item.itemState());
  });
}
