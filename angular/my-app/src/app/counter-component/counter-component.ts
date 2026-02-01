import { Component, computed, signal, Signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-counter-component',
  imports: [],
  templateUrl: './counter-component.html',
  styleUrl: './counter-component.scss',
})
export class CounterComponent {
  // WritableSignal for the count value
  count: WritableSignal<number> = signal(0);

  // Computed (derived) Signal that checks if count is even
  isEven: Signal<boolean> = computed(() => this.count() % 2 === 0);

  increase(): void {
    this.count.update(value => value + 1);
  }

  decrease(): void {
    this.count.update(value => value - 1);
  }
}
