import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RoomComponent } from './chat-module/components/room/room.component';
import { FormComponent } from './form/form.component';
import { FormSignalComponent } from './form-signal-module/form-signal/form-signal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RoomComponent, FormComponent, FormSignalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('chat-ui');
}
