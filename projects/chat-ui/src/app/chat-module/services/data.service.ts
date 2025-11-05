import { Injectable } from '@angular/core';
import {
  concatMap,
  from,
  Observable,
  of,
  Subject,
  switchMap,
  timer,
} from 'rxjs';

import { v4 as uuidv4 } from 'uuid';

export interface Message {
  id: string;
  content: string;
  sender?: string;
  timestamp?: Date;
}

const listMessages: Message[] = [
  {
    id: uuidv4(),
    content: 'Hello, how can I help you today?',
    sender: 'Support Agent',
    timestamp: new Date(),
  },
  {
    id: uuidv4(),
    content: 'I have an issue with my order.',
    sender: 'Customer',
    timestamp: new Date(),
  },
  {
    id: uuidv4(),
    content: 'Sure, can you provide your order ID?',
    sender: 'Support Agent',
    timestamp: new Date(),
  },
  {
    id: uuidv4(),
    content: 'Yes, it is 12345.',
    sender: 'Customer',
    timestamp: new Date(),
  },
  {
    id: uuidv4(),
    content: 'Thank you. Let me check that for you.',
    sender: 'Support Agent',
    timestamp: new Date(),
  },
];

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor() {
    let count = 0;
  }

  buildMessagesList() {
    return Array.from({ length: 10 }, () => {
      return {
        id: uuidv4(),
        content: 'Hello, how can I help you today?',
        sender: 'Support Agent',
        timestamp: new Date(),
      };
    });
  }

  listen() {
    return from(this.buildMessagesList()).pipe(
      concatMap((msg, index) => timer(0).pipe(switchMap(() => of(msg)))),
    );
  }
}
