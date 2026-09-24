import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'deals', pathMatch: 'full' },
  { path: 'deals', loadChildren: () => import('./features/deals/deals.routes').then((m) => m.DEALS_ROUTES) },
];

