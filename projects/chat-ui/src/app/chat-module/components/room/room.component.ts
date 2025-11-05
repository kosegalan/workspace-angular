import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  signal,
  viewChild,
  ViewChild,
} from '@angular/core';
import { DataService, Message } from '../../services/data.service';
import { ChatComponent } from './chat/chat.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InputChatComponent } from './input-chat/input-chat.component';

@Component({
  selector: 'app-room',
  imports: [ChatComponent, InputChatComponent],
  templateUrl: './room.component.html',
  styleUrl: './room.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomComponent {
  chatComponent = viewChild.required(ChatComponent);
  destroyRef = inject(DestroyRef);
  sessionMessages = signal<Message[]>([]);

  constructor(private dataService: DataService) {
    afterRenderEffect(() => {
      this.sessionMessages();
      //this.updateScroll();
      const scroll = this.chatComponent().scrollContainer as HTMLElement;
    });
  }

  ngOnInit() {
    this.dataService.listen().subscribe((message) => {
      this.addMessage(message);
    });
  }

  addMessage(message: Message) {
    this.sessionMessages.update((prevMessages) => [...prevMessages, message]);
  }

  updateScroll() {
    const scroll = this.chatComponent().scrollContainer as HTMLElement;
    console.log('scrollHeight:', scroll.scrollHeight);
    console.log('clientHeight:', scroll.clientHeight);
    scroll.scrollTo({ top: scroll.scrollHeight, behavior: 'smooth' });
  }

  goUnVisited() {
    this.chatComponent().goFirstUnwatched();
  }
}
