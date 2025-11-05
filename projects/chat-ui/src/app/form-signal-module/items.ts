import { signal, Signal, WritableSignal } from '@angular/core';

export type FormValues = {
  [key: string]: WritableSignal<any>;
};
export interface ItemState {
  isValid: boolean | undefined;
  touched: boolean;
  dirty?: boolean;
  pristine?: boolean;
}

export interface ItemRenderData {
  id: string;
  label?: string;
}
