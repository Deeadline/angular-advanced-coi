import { Routes } from '@angular/router';
import { DealsPage } from './pages/deals-page/deals-page';

export const DEALS_ROUTES: Routes = [
  {
    path: '',
    component: DealsPage,
    children: [
      // { path: ':id', component: DealsPage },
    ],
  },
  { path: ':id', component: DealsPage },
];
