import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/shorten/shorten').then(m => m.Shorten)
  }
];
