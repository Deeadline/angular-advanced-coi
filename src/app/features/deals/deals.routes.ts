import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { DealsPage } from './pages/deals-page/deals-page';
import { DealsStore } from './state/deals.store';
import { computed, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';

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
      {
        path: ':id',
        component: DealsPage,
        resolve: {
          deal(route: ActivatedRouteSnapshot) {
            const id = route.paramMap.get('id')!;
            const store = inject(DealsStore);
            store.loadDeal(id); // + Stale while revalidate

            return toObservable(computed(() => store.taskEntityMap()[id]));
          },
        },
      },
    ],
  },
];
