import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./contact-form/contact-form').then((m) => m.ContactForm),
  },
  {
    path: 'aria-showcase',
    loadComponent: () =>
      import('./aria-showcase/aria-showcase').then((m) => m.AriaShowcaseComponent),
  },
];
