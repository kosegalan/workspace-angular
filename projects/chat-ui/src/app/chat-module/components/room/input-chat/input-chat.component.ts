import { Component, model, output, signal } from '@angular/core';
import { Message } from '../../../services/data.service';
import { FormsModule } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-input-chat',
  imports: [FormsModule],
  templateUrl: './input-chat.component.html',
  styleUrl: './input-chat.component.scss',
})
export class InputChatComponent {
  messageEmit = output<Message>();
  text = model<string | null>(null);

  sendMessage() {
    const msgText = this.text();
    if (!msgText) return;

    const newMsg = {
      id: uuidv4(),
      content: msgText,
      sender: 'Yo',
      timestamp: new Date(),
    };
    this.messageEmit.emit(newMsg);
    this.text.set(null);
  }
}
