import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.page').then((m) => m.RegistroPage),
  },
  {
    path: 'participantes',
    loadComponent: () => import('./pages/participantes/participantes.page').then((m) => m.ParticipantesPage),
  },
  {
    path: 'equipos',
    loadComponent: () => import('./pages/equipos/equipos.page').then((m) => m.EquiposPage),
  },
  {
    path: 'tabla',
    loadComponent: () => import('./pages/tabla/tabla.page').then( m => m.TablaPage)
  },
];
