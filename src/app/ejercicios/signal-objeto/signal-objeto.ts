import { Component, signal } from '@angular/core';

type Rol = 'admin' | 'editor' | 'viewer';

interface Usuario {
  nombre: string;
  email: string;
  rol: Rol;
}

@Component({
  selector: 'app-signal-objeto',
  imports: [],
  templateUrl: './signal-objeto.html',
  styleUrl: './signal-objeto.css',
})
export class SignalObjeto {
  usuario = signal<Usuario>({
    nombre: 'Maria Lopez',
    email: 'maria@empresa.com',
    rol: 'admin'
  });

  roles: Rol[] = ['admin', 'editor', 'viewer'];

  cambiarRol(nuevoRol: Rol) {
    this.usuario.update((actual) => ({ ...actual, rol: nuevoRol }));
  }
}
