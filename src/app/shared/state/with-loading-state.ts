import { computed } from '@angular/core';
import {
  signalStoreFeature,
  withState,
  withComputed,
  withMethods,
  PartialStateUpdater,
} from '@ngrx/signals';

type LoadingState = {
  inFlightIds: string[];
  error: string | null;
  //   filterText?:''
};

// Generic in-flight tracking keyed by any operation id (e.g. 'deals-list', `save:${dealId}`, `task:${taskId}`).
export const withLoadingState = (options?: {}) => {
  return signalStoreFeature(
    //
    withState<LoadingState>({ inFlightIds: [], error: null }),
    //
    withComputed((store) => ({
      selectLoading: computed(() => store.inFlightIds().length > 0),
      selectError: computed(() => store.error()),
    })),
    //
    withMethods((store) => ({
      selectLoadingById(id: () => string | undefined) {
        return computed(() => {
          const _id = id();
          if (!_id) return false;
          return store.inFlightIds().includes(_id);
        });
      },
    })),
  );
};

// Currying / Partial function application
export const loadingError =
  (error: Error): PartialStateUpdater<{ error: string | null }> =>
  (_state) => ({ error: error?.message ?? 'Operation failed' });

export const loadingStart =
  (id: string): PartialStateUpdater<{ inFlightIds: string[] }> =>
  (state) => ({
    // inFlightIds: state.inFlightIds.union(new Set(id))
    inFlightIds: [...new Set([...state.inFlightIds, id])],
    error: null,
  });

export const loadingFinish =
  (id: string): PartialStateUpdater<{ inFlightIds: string[] }> =>
  (state) => ({
    inFlightIds: state.inFlightIds.filter((x) => x !== id),
    error: null,
  });

export const loadingState = {
  start: loadingStart,
  error: loadingError,
  finish: loadingFinish,
};
