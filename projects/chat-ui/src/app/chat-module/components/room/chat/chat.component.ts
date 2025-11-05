import {
  Component,
  effect,
  ElementRef,
  inject,
  input,
  model,
  ModelSignal,
  signal,
} from '@angular/core';
import { Message } from '../../../services/data.service';
import {
  ElementState,
  VisibleInScrollDirective,
} from '../../../directives/visible-in-scroll.directive';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-chat',
  imports: [VisibleInScrollDirective],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent {
  messages = input.required<Message[]>();
  messagesStates = model<ModelSignal<ElementState>[]>([]);

  elRef = inject(ElementRef);
  get scrollContainer() {
    return this.elRef.nativeElement;
  }

  console(info: any) {
    console.log(' Element State:', info);
  }

  goFirstUnwatched() {
    const firstNeverVisible = this.messagesStates().find(
      (state) => !state().wasVisible,
    );

    if (!firstNeverVisible) return;

    firstNeverVisible().eleRef.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  constructor() {
    effect(() => {
      const states = this.messagesStates();
      states.forEach((state) => {
        console.log(state().wasVisible);
      });
    });
  }
}
