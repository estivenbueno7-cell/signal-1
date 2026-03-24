import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal-contador',
  imports: [],
  templateUrl: './signal-contador.html',
  styleUrl: './signal-contador.css',
})
export class SignalContador {
  count = signal(0);

  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    this.count.update((value) => value - 1);
  }

  reset() {
    this.count.set(0);
  }
}
