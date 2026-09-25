import { Routes } from '@angular/router';
import { DealsPage } from './pages/deals-page/deals-page';
import { DealsStore } from './state/deals.store';

export const DEALS_ROUTES: Routes = [
  {
    path: '',
    providers: [DealsStore],
    children: [
      {
        path: '',
        component: DealsPage,
        children: [
          // { path: ':id', component: DealsPage },
        ],
      },
      { path: ':id', component: DealsPage },
    ],
  },
];
