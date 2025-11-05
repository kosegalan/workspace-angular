import { Component, computed, effect, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BipolarLikertComponent } from './components-experiments/bipolar-likert/bipolar-likert.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, BipolarLikertComponent],
  templateUrl: './app.html',
  styleUrl: 'app.scss',
})
export class App {
  protected readonly title = signal('custom-design');
  person = model({ name: 'Adrian', age: 33 });
  items = signal(Array.from({ length: 10 }));

  start = signal(0);
  end = computed(() => {
    console.log('reactive computation');
    return this.start() + 5;
  });

  computedValue = computed(() => {
    return this.person().name + ' - ' + this.person().age;
  });

  constructor() {
    effect(() => {
      console.log(`effect + ${this.computedValue()}`);
    });
  }

  add() {
    this.start.update((v) => v + 1);
  }

  show() {
    console.log(`computed + ${this.computedValue()}`);
  }
}
