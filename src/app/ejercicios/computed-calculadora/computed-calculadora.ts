import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-computed-calculadora',
  imports: [],
  templateUrl: './computed-calculadora.html',
  styleUrl: './computed-calculadora.css',
})
export class ComputedCalculadora {
  precio = signal(100);
  cantidad = signal(3);
  impuesto = signal(0.19);

  subtotal = computed(() => this.precio() * this.cantidad());
  total = computed(() => this.subtotal() * (1 + this.impuesto()));

  descuento = computed(() => {
    if (this.cantidad() >= 10) {
      return 0.15;
    }
    if (this.cantidad() >= 5) {
      return 0.1;
    }
    return 0;
  });

  totalConDescuento = computed(() => this.total() * (1 - this.descuento()));

  setPrecio(value: string) {
    this.precio.set(this.toSafeNumber(value));
  }

  setCantidad(value: string) {
    const parsed = Math.floor(this.toSafeNumber(value));
    this.cantidad.set(parsed > 0 ? parsed : 1);
  }

  setImpuesto(value: string) {
    const parsed = this.toSafeNumber(value);
    this.impuesto.set(parsed >= 0 ? parsed : 0);
  }

  private toSafeNumber(value: string): number {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }
}
