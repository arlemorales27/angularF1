// ============================================================
// RUTAS DE LA APLICACIÓN — app.routes.ts
// Cada ruta carga un capítulo del libro "Angular 22 Fundamentos".
// Usamos lazy loading (loadComponent) para que cada capítulo
// se descargue SOLO cuando el usuario navega a él.
// ============================================================
import { Routes } from '@angular/router';

export const routes: Routes = [
  // Ruta raíz → redirige al capítulo 1
  { path: '', redirectTo: 'cap1', pathMatch: 'full' },

  // Capítulo 1 — Entorno y CLI moderno
  {
    path: 'cap1',
    loadComponent: () =>
      import('./cap1-cli/cap1-cli').then(m => m.Cap1Cli),
  },

  // Capítulo 2 — Componentes standalone
  {
    path: 'cap2',
    loadComponent: () =>
      import('./cap2-componentes/cap2-componentes').then(m => m.Cap2Componentes),
  },

  // Capítulo 3 — Templates y Data Binding
  {
    path: 'cap3',
    loadComponent: () =>
      import('./cap3-binding/cap3-binding').then(m => m.Cap3Binding),
  },

  // Capítulo 4 — Control Flow moderno (@if, @for, @switch, @defer)
  {
    path: 'cap4',
    loadComponent: () =>
      import('./cap4-control-flow/cap4-control-flow').then(m => m.Cap4ControlFlow),
  },

  // Capítulo 5 — Directivas integradas y personalizadas
  {
    path: 'cap5',
    loadComponent: () =>
      import('./cap5-directivas/cap5-directivas').then(m => m.Cap5Directivas),
  },

  // Capítulo 6 — Pipes: transformar datos en la vista
  {
    path: 'cap6',
    loadComponent: () =>
      import('./cap6-pipes/cap6-pipes').then(m => m.Cap6Pipes),
  },

  // Ruta comodín: si la URL no coincide con ninguna, vuelve al cap1
  { path: '**', redirectTo: 'cap1' },
];
