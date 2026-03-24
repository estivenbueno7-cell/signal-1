import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/inicio/inicio').then((m) => m.Inicio)
  },
  {
    path: 'ejercicios/signal-contador',
    loadComponent: () =>
      import('./ejercicios/signal-contador/signal-contador').then((m) => m.SignalContador)
  },
  {
    path: 'ejercicios/signal-objeto',
    loadComponent: () =>
      import('./ejercicios/signal-objeto/signal-objeto').then((m) => m.SignalObjeto)
  },
  {
    path: 'ejercicios/computed-calculadora',
    loadComponent: () =>
      import('./ejercicios/computed-calculadora/computed-calculadora').then((m) => m.ComputedCalculadora)
  },
  {
    path: 'ejercicios/effect-logger',
    loadComponent: () =>
      import('./ejercicios/effect-logger/effect-logger').then((m) => m.EffectLogger)
  },
  {
    path: 'ejercicios/effect-tema',
    loadComponent: () =>
      import('./ejercicios/effect-tema/effect-tema').then((m) => m.EffectTema)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
