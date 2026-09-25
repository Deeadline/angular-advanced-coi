import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'deals', pathMatch: 'full' },
  { path: 'deals', loadChildren: () => import('./features/deals/deals.routes').then((m) => m.DEALS_ROUTES) },
  {
    path: 'contacts',
    loadChildren: () => import('./features/contacts/contacts.routes').then((m) => m.CONTACTS_ROUTES),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login-page/login-page').then((m) => m.LoginPage),
  },
];

