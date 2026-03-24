import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect-tema',
  imports: [],
  templateUrl: './effect-tema.html',
  styleUrl: './effect-tema.css',
})
export class EffectTema {
  tema = signal<'claro' | 'oscuro'>(this.readTemaInicial());

  constructor() {
    effect(() => {
      const temaActual = this.tema();

      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('tema', temaActual);
      }

      if (typeof document !== 'undefined') {
        document.body.classList.toggle('dark-theme', temaActual === 'oscuro');
      }
    });
  }

  alternarTema() {
    this.tema.update((valor) => (valor === 'claro' ? 'oscuro' : 'claro'));
  }

  private readTemaInicial(): 'claro' | 'oscuro' {
    if (typeof localStorage === 'undefined') {
      return 'claro';
    }
    return (localStorage.getItem('tema') as 'claro' | 'oscuro' | null) ?? 'claro';
  }
}
