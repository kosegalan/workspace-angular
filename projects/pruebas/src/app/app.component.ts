import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  BehaviorSubject,
  concatMap,
  delay,
  delayWhen,
  map,
  pipe,
  Subject,
  timer,
} from 'rxjs';
import { IteratorItemComponent } from './iterator-item-module/iterator-item/iterator-item.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, IteratorItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'pruebas';

  emisor = new Subject<string>();

  value = signal<string>('');

  ultimo() {
    console.log('ultimo');
  }

  primero() {
    console.log('primero');
  }

  accion() {
    this.emisor.next('hola');
  }

  ngOnInit() {
    this.emisor
      .asObservable()
      .pipe(
        map((value) => `${value} adios`),
        delay(1000),
      )
      .subscribe((value) => this.value.set(value));
  }
}
