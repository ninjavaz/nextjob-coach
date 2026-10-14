import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'showcase',
    loadComponent: () => import('./showcase/showcase').then((m) => m.Showcase),
  },
];
