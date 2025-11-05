import {
  Component,
  computed,
  ElementRef,
  inject,
  model,
  ModelSignal,
  signal,
  viewChildren,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import {
  ElementState,
  VisibleInScrollDirective,
} from '../chat-module/directives/visible-in-scroll.directive';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormDirectiveDirective } from './directives/reactive-form-directive.directive';

@Component({
  selector: 'app-form',
  imports: [
    MatRadioModule,
    FormsModule,
    ReactiveFormsModule,
    VisibleInScrollDirective,
    ReactiveFormDirectiveDirective,
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
})
export class FormComponent {
  elRef = inject(ElementRef);
  get scrollContainer() {
    return this.elRef.nativeElement;
  }

  observerItems = viewChildren<ReactiveFormDirectiveDirective>(
    ReactiveFormDirectiveDirective,
  );

  messagesStates = model<ModelSignal<ElementState>[]>([]);

  items = signal([
    { id: '1', value: new FormControl('') },
    { id: '2', value: new FormControl('') },
    { id: '3', value: new FormControl('') },
    { id: '4', value: new FormControl('') },
    { id: '5', value: new FormControl('') },
    { id: '6', value: new FormControl('') },
    { id: '7', value: new FormControl('') },
    { id: '8', value: new FormControl('') },
    { id: '9', value: new FormControl('') },
    { id: '10', value: new FormControl('') },
  ]);

  itemsDict: { [key: string]: FormControl } = this.items().reduce(
    (acc, item) => {
      acc[item.id] = item.value;
      return acc;
    },
    {} as { [key: string]: FormControl },
  );

  form = new FormGroup({
    ...this.itemsDict,
  });

  unVisted() {
    const firstNeverVisible = this.messagesStates().find(
      (state) => !state().wasVisible,
    );

    if (!firstNeverVisible) return;

    firstNeverVisible().eleRef.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  nextUnChanged() {
    console.log('Observer Items:', this.observerItems().length);

    const firstUnChanged = this.observerItems().find((item, index) => {
      console.log('Item state value:', item.state().value);
      if (!item.state().value) console.log('Item state:', index);
      return !item.state().value;
    });

    if (!firstUnChanged) return;

    firstUnChanged.elRef.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  formState = toSignal(this.form.valueChanges, {
    initialValue: this.form.value,
  });

  allResponses = computed(() => {
    const allValid = Object.values(this.formState()).every(
      (controlValue) => controlValue && true,
    );
    console.log('All responses valid:', allValid);
    return allValid;
  });
}
