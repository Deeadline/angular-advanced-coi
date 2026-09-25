import { computed, inject, InjectionToken, Signal } from '@angular/core';
import { EMPTY, filter, mergeMap, pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalMethod,
  signalStore,
  type,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import {
  addEntity,
  entityConfig,
  removeEntity,
  setAllEntities,
  updateEntity,
  upsertEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { loadingState, withLoadingState } from '@shared/state/with-loading-state';
import { DealsApi } from '../data/deals-api';
import { TaskDraft } from '../data/deal.mapper';
import { Deal, DealTask } from '../models/deal.model';

const dealConfig = entityConfig({ entity: type<Deal>(), collection: 'deal' });
const taskConfig = entityConfig({ entity: type<DealTask>(), collection: 'task' });

export const DealsStore = signalStore(
  withState({
    filterText: '',
    selectedDealId: null as string | null,
  }),
  withEntities(dealConfig),
  withEntities(taskConfig),

  withLoadingState({}), // Plugin / Directive

  withComputed((store) => ({
    selectedDeal: computed(() => {
      const id = store.selectedDealId();
      return id ? store.dealEntityMap()[id] : undefined;
    }),
    tasksForSelectedDeal: computed(() =>
      store.taskEntities().filter((task) => task.dealId === store.selectedDealId()),
    ),
  })),
  withMethods((store, dealsApi = inject(DealsApi)) => ({
    // switch: latest wins — a stale filter result can't replace a newer search
    loadDeals: rxMethod<string>(
      pipe(
        tap(() => patchState(store, loadingState.start('deals-list'))),
        switchMap((filterText) =>
          dealsApi.searchDeals(filterText).pipe(
            tapResponse({
              next: (deals) => {
                patchState(store, setAllEntities([...deals], dealConfig));
                patchState(store, loadingState.finish('deals-list'));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish('deals-list'));
              },
            }),
          ),
        ),
      ),
    ),

    // switch: latest wins — selecting a new deal cancels a stale in-flight fetch
    loadDeal: rxMethod<string | null>(
      pipe(
        filter((id): id is string => !!id),
        tap((id) => patchState(store, loadingState.start(`deal:${id}`))),
        switchMap((id) =>
          dealsApi.getDeal(id).pipe(
            tapResponse({
              next: (deal) => {
                patchState(store, upsertEntity(deal, dealConfig));
                patchState(store, loadingState.finish(`deal:${id}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`deal:${id}`));
              },
            }),
          ),
        ),
      ),
    ),

    loadTasks: rxMethod<string | null>(
      pipe(
        filter((id): id is string => !!id),
        tap((id) => patchState(store, loadingState.start(`tasks:${id}`))),
        switchMap((dealId) =>
          dealsApi.getTasks(dealId).pipe(
            tapResponse({
              next: (tasks) => {
                patchState(store, setAllEntities([...tasks], taskConfig));
                patchState(store, loadingState.finish(`tasks:${dealId}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`tasks:${dealId}`));
              },
            }),
          ),
        ),
      ),
    ),

    // signalMethod -> function ( id , () => id, signal<id> )
    selectDeal: signalMethod((id: string) => {
      patchState(store, { selectedDealId: id });
    }),

    onFilterInput(filterText: string): void {
      patchState(store, { filterText });
    },

    // exhaust: ignore re-trigger while a save for the selected deal is already in flight
    save: rxMethod<Partial<Deal>>(
      pipe(
        filter(() => {
          const dealId = store.selectedDealId();
          return !!dealId && !store.inFlightIds().includes(`save:${dealId}`);
        }),
        mergeMap((patch) => {
          const dealId = store.selectedDealId()!;
          patchState(store, loadingState.start(`save:${dealId}`));
          return dealsApi.updateDeal(dealId, patch).pipe(
            tapResponse({
              next: (deal) => {
                patchState(store, updateEntity({ id: deal.id, changes: deal }, dealConfig));
                patchState(store, loadingState.finish(`save:${dealId}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`save:${dealId}`));
              },
            }),
          );
        }),
      ),
    ),

    // exhaust: ignore re-trigger while an add is already in flight for the selected deal
    addTask: rxMethod<TaskDraft>(
      pipe(
        filter(() => {
          const dealId = store.selectedDealId();
          return !!dealId && !store.inFlightIds().includes(`task:add:${dealId}`);
        }),
        mergeMap((draft) => {
          const dealId = store.selectedDealId()!;
          patchState(store, loadingState.start(`task:add:${dealId}`));
          return dealsApi.addTask(dealId, draft).pipe(
            tapResponse({
              next: (task) => {
                patchState(store, addEntity(task, taskConfig));
                patchState(store, loadingState.finish(`task:add:${dealId}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`task:add:${dealId}`));
              },
            }),
          );
        }),
      ),
    ),

    // per-id: independent tasks may toggle concurrently, same task can't double-fire
    toggleTask: rxMethod<string>(
      pipe(
        filter((id) => !!store.selectedDealId() && !store.inFlightIds().includes(`task:${id}`)),
        mergeMap((id) => {
          const dealId = store.selectedDealId()!;
          const task = store.taskEntityMap()[id];
          if (!task) return EMPTY;

          patchState(store, loadingState.start(`task:${id}`));
          return dealsApi.updateTask(dealId, id, { done: !task.done }).pipe(
            tapResponse({
              next: (updated) => {
                patchState(store, updateEntity({ id, changes: updated }, taskConfig));
                patchState(store, loadingState.finish(`task:${id}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`task:${id}`));
              },
            }),
          );
        }),
      ),
    ),

    // per-id: independent tasks may delete concurrently, same task can't double-fire
    deleteTask: rxMethod<string>(
      pipe(
        filter((id) => !!store.selectedDealId() && !store.inFlightIds().includes(`task:${id}`)),
        mergeMap((id) => {
          const dealId = store.selectedDealId()!;
          patchState(store, loadingState.start(`task:${id}`));
          return dealsApi.deleteTask(dealId, id).pipe(
            tapResponse({
              next: () => {
                patchState(store, removeEntity(id, taskConfig));
                patchState(store, loadingState.finish(`task:${id}`));
              },
              error: (error: Error) => {
                patchState(store, loadingState.error(error));
                patchState(store, loadingState.finish(`task:${id}`));
              },
            }),
          );
        }),
      ),
    ),
  })),
  withHooks({
    onInit(store) {
      store.loadDeals(store.filterText);
      store.loadDeal(store.selectedDealId);
      store.loadTasks(store.selectedDealId);
    },
  }),
);

const dealsSelector = (state: { dealEntities: Signal<Deal[]> }) => {
  return state.dealEntities().filter(() => true);
};

export const useDealsFiltered = () => {
  const store = inject(DealsStore);

  return dealsSelector(store);
};

// Partial Store Visibility
export const partialStore = new InjectionToken<{ dealEntities: Signal<Deal[]> }>('partial Store');
