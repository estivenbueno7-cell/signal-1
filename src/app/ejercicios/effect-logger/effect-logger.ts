import { Component, effect, signal } from '@angular/core';

interface Registro {
  hora: string;
  mensaje: string;
}

@Component({
  selector: 'app-effect-logger',
  imports: [],
  templateUrl: './effect-logger.html',
  styleUrl: './effect-logger.css',
})
export class EffectLogger {
  nombre = signal('');
  historial = signal<Registro[]>([]);

  constructor() {
    effect(() => {
      const nuevoNombre = this.nombre().trim();

      if (!nuevoNombre) {
        return;
      }

      console.log('[LOG] Nombre cambió a:', nuevoNombre);

      this.historial.update((lista) => [
        ...lista,
        {
          hora: new Date().toLocaleTimeString(),
          mensaje: `Nombre cambió a "${nuevoNombre}"`
        }
      ]);
    });
  }

  limpiar() {
    this.historial.set([]);
  }
}
