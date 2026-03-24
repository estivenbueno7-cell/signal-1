import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface EjercicioMenu {
  ruta: string;
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  ejercicios: EjercicioMenu[] = [
    {
      ruta: '/ejercicios/signal-contador',
      titulo: '1) signal(): contador',
      descripcion: 'Lectura con count() y escritura con set/update.'
    },
    {
      ruta: '/ejercicios/signal-objeto',
      titulo: '2) signal(): objeto',
      descripcion: 'Actualizar estado inmutable con spread.'
    },
    {
      ruta: '/ejercicios/computed-calculadora',
      titulo: '3) computed(): calculadora',
      descripcion: 'Valores derivados que se actualizan solos.'
    },
    {
      ruta: '/ejercicios/effect-logger',
      titulo: '4) effect(): logger',
      descripcion: 'Efecto secundario para registrar cambios.'
    },
    {
      ruta: '/ejercicios/effect-tema',
      titulo: '5) effect(): localStorage',
      descripcion: 'Sincronizar un signal con APIs del navegador.'
    }
  ];
}
