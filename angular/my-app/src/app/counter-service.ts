import { computed, Injectable, WritableSignal, Signal } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  private counter: WritableSignal<number> = signal(0);
  readonly counterSignal = this.counter.asReadonly();

  readonly isEven : Signal<boolean> = computed(() => this.counter() % 2 === 0);

  increment() {
    this.counter.set(this.counter() + 1);
  }
  decrement() {
    this.counter.set(this.counter() - 1);
  }
  getCounter() {
    return this.counter();
  }
}
