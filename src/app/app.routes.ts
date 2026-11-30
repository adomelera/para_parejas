import { Routes } from '@angular/router';

import { PAGE_SEO } from './data/seo-data';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./views/home-view/home-view').then((m) => m.HomeViewComponent),
    title: PAGE_SEO.home.title,
    data: { seo: PAGE_SEO.home }
  },
  {
    path: 'sesiones',
    loadComponent: () =>
      import('./views/sessions-view/sessions-view').then((m) => m.SessionsViewComponent),
    title: PAGE_SEO.sesiones.title,
    data: { seo: PAGE_SEO.sesiones }
  },
  {
    path: 'talleres',
    loadComponent: () =>
      import('./views/workshops-view/workshops-view').then((m) => m.WorkshopsViewComponent),
    title: PAGE_SEO.talleres.title,
    data: { seo: PAGE_SEO.talleres }
  },
  {
    path: 'reservar',
    loadComponent: () =>
      import('./views/booking-view/booking-view').then((m) => m.BookingViewComponent),
    title: PAGE_SEO.reservar.title,
    data: { seo: PAGE_SEO.reservar }
  },
  {
    path: 'espacio',
    loadComponent: () =>
      import('./views/space-view/space-view').then((m) => m.SpaceViewComponent),
    title: PAGE_SEO.espacio.title,
    data: { seo: PAGE_SEO.espacio }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
